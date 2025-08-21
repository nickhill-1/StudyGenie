import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { PencilIcon, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { createStudyGuideSchema, type CreateStudyGuide } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";

interface StudyGuideFormProps {
  onGuideGenerated?: (guide: any) => void;
}

export default function StudyGuideForm({ onGuideGenerated }: StudyGuideFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<CreateStudyGuide>({
    resolver: zodResolver(createStudyGuideSchema),
    defaultValues: {
      topic: "",
      duration: "4 hours",
      difficulty: "Intermediate",
      includeQuizzes: false,
      includeFlashcards: false,
      includeTimeline: false,
      includeSummary: false,
    },
  });

  const createGuideMutation = useMutation({
    mutationFn: async (data: CreateStudyGuide) => {
      const response = await apiRequest("POST", "/api/study-guides", data);
      return response.json();
    },
    onSuccess: (data) => {
      // Check if this was generated with OpenAI or fallback
      const wasOpenAI = data.content?.sections?.[0]?.content?.some((content: string) => 
        content.includes("comprehensive") || content.includes("theoretical") || content.includes("analyze")
      );
      
      toast({
        title: "Study Guide Generated!",
        description: wasOpenAI 
          ? "Your Gemini AI-powered study guide is ready with detailed content." 
          : "Study guide created successfully. Enhanced AI features will be available once Gemini API limits are restored.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/study-guides"] });
      onGuideGenerated?.(data);
      form.reset();
    },
    onError: (error: Error) => {
      const isQuotaError = error.message?.includes('quota') || error.message?.includes('billing');
      
      toast({
        title: isQuotaError ? "Using Backup System" : "Generation Failed",
        description: isQuotaError 
          ? "Gemini API limit reached. Study guides will use our backup content generator until limits are restored."
          : error.message || "Failed to generate study guide. Please try again.",
        variant: isQuotaError ? "default" : "destructive",
      });
    },
  });

  const onSubmit = (data: CreateStudyGuide) => {
    createGuideMutation.mutate(data);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 animate-slide-up">
      <div className="flex items-center mb-6">
        <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center mr-3">
          <PencilIcon className="text-primary" size={16} />
        </div>
        <h3 className="text-2xl font-semibold text-charcoal">Create Study Guide</h3>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="topic"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-sm font-medium text-charcoal">Study Topic</FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    placeholder="Enter your study topic, e.g., 'Photosynthesis in Biology' or 'World War II causes and effects'"
                    className="resize-none"
                    rows={3}
                    data-testid="input-topic"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="duration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-charcoal">Study Duration</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-duration">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="2 hours">2 hours</SelectItem>
                      <SelectItem value="4 hours">4 hours</SelectItem>
                      <SelectItem value="1 day">1 day</SelectItem>
                      <SelectItem value="3 days">3 days</SelectItem>
                      <SelectItem value="1 week">1 week</SelectItem>
                      <SelectItem value="2 weeks">2 weeks</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="difficulty"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-charcoal">Difficulty Level</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-difficulty">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                      <SelectItem value="Expert">Expert</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div>
            <FormLabel className="text-sm font-medium text-charcoal mb-3 block">Study Preferences</FormLabel>
            <div className="grid grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="includeQuizzes"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-3">
                    <FormControl>
                      <Checkbox
                        checked={field.value || false}
                        onCheckedChange={field.onChange}
                        data-testid="checkbox-quizzes"
                      />
                    </FormControl>
                    <FormLabel className="text-sm text-charcoal font-normal">
                      Include Quizzes
                    </FormLabel>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="includeFlashcards"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-3">
                    <FormControl>
                      <Checkbox
                        checked={field.value || false}
                        onCheckedChange={field.onChange}
                        data-testid="checkbox-flashcards"
                      />
                    </FormControl>
                    <FormLabel className="text-sm text-charcoal font-normal">
                      Flashcards
                    </FormLabel>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="includeTimeline"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-3">
                    <FormControl>
                      <Checkbox
                        checked={field.value || false}
                        onCheckedChange={field.onChange}
                        data-testid="checkbox-timeline"
                      />
                    </FormControl>
                    <FormLabel className="text-sm text-charcoal font-normal">
                      Timeline View
                    </FormLabel>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="includeSummary"
                render={({ field }) => (
                  <FormItem className="flex items-center space-x-3">
                    <FormControl>
                      <Checkbox
                        checked={field.value || false}
                        onCheckedChange={field.onChange}
                        data-testid="checkbox-summary"
                      />
                    </FormControl>
                    <FormLabel className="text-sm text-charcoal font-normal">
                      Key Summaries
                    </FormLabel>
                  </FormItem>
                )}
              />
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-gradient-to-r from-primary to-secondary text-white py-4 px-6 rounded-xl font-semibold hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200"
            disabled={createGuideMutation.isPending}
            data-testid="button-generate"
          >
            {createGuideMutation.isPending ? (
              <>
                <Wand2 className="mr-2 animate-spin" size={16} />
                Generating...
              </>
            ) : (
              <>
                <Wand2 className="mr-2" size={16} />
                Generate Study Guide
              </>
            )}
          </Button>
        </form>
      </Form>
    </div>
  );
}
