import { z } from "zod";

export const createStudyGuideSchema = z.object({
  topic: z.string().min(1, "Topic is required"),
  duration: z.string().min(1, "Duration is required"),
  difficulty: z.string().min(1, "Difficulty is required"),
  includeQuizzes: z.boolean().default(false),
  includeFlashcards: z.boolean().default(false),
  includeTimeline: z.boolean().default(false),
  includeSummary: z.boolean().default(false),
});

export const insertStudyGuideSchema = createStudyGuideSchema.extend({
  title: z.string().min(1, "Title is required"),
  content: z.any(), // JSON content
});

export type CreateStudyGuide = z.infer<typeof createStudyGuideSchema>;
export type InsertStudyGuide = z.infer<typeof insertStudyGuideSchema>;

export interface StudyGuide {
  id: string;
  title: string;
  topic: string;
  duration: string;
  difficulty: string;
  includeQuizzes: boolean;
  includeFlashcards: boolean;
  includeTimeline: boolean;
  includeSummary: boolean;
  content: StudyGuideContent;
  createdAt: Date;
}

export interface StudyGuideSection {
  title: string;
  duration: string;
  content: string[];
}

export interface StudyGuideContent {
  sections: StudyGuideSection[];
  quiz?: {
    questions: {
      question: string;
      options: string[];
      correctAnswer: number;
    }[];
  };
}
