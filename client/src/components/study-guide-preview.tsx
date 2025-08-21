import { useState, useEffect } from "react";
import { BookOpen, Save, Share, Printer, Download, CalendarPlus, Edit, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StudyGuide, StudyGuideContent } from "@shared/schema";

interface StudyGuidePreviewProps {
  guide?: StudyGuide | null;
  isGenerating?: boolean;
}

export default function StudyGuidePreview({ guide, isGenerating = false }: StudyGuidePreviewProps) {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (guide) {
      setShowContent(true);
    }
  }, [guide]);

  const content = guide?.content as StudyGuideContent;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center mr-3">
            <BookOpen className="text-secondary" size={16} />
          </div>
          <h3 className="text-2xl font-semibold text-charcoal">Generated Study Guide</h3>
        </div>
        {guide && (
          <div className="flex space-x-2">
            <Button variant="ghost" size="icon" title="Save Guide" data-testid="button-save">
              <Save size={16} />
            </Button>
            <Button variant="ghost" size="icon" title="Share Guide" data-testid="button-share">
              <Share size={16} />
            </Button>
            <Button variant="ghost" size="icon" title="Print Guide" data-testid="button-print">
              <Printer size={16} />
            </Button>
          </div>
        )}
      </div>

      {isGenerating && (
        <div className="text-center py-12 animate-pulse-soft">
          <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <Wand2 className="text-white text-xl animate-spin" size={24} />
          </div>
          <h4 className="text-lg font-semibold text-charcoal mb-2">Generating Your Study Guide</h4>
          <p className="text-gray-600">This may take a few moments...</p>
        </div>
      )}

      {!isGenerating && !guide && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="text-gray-400" size={24} />
          </div>
          <h4 className="text-lg font-semibold text-charcoal mb-2">No Study Guide Yet</h4>
          <p className="text-gray-600">Fill out the form to generate your first study guide</p>
        </div>
      )}

      {guide && showContent && (
        <div className="study-guide-content" data-testid="study-guide-content">
          <div className="border-l-4 border-primary pl-4 mb-6">
            <h4 className="text-xl font-bold text-charcoal mb-2">{guide.title}</h4>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <span data-testid="text-duration">Study Time: {guide.duration}</span>
              <span data-testid="text-difficulty">{guide.difficulty} Level</span>
            </div>
          </div>

          {content?.sections && (
            <div className="space-y-6">
              {content.sections.map((section, index) => (
                <div key={index} className="bg-light-gray rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center mr-3 text-sm font-bold">
                      {index + 1}
                    </div>
                    <h5 className="text-lg font-semibold text-charcoal flex-1" data-testid={`text-section-title-${index}`}>
                      {section.title}
                    </h5>
                    <span className="text-sm text-gray-500" data-testid={`text-section-duration-${index}`}>
                      {section.duration}
                    </span>
                  </div>
                  <div className="space-y-2 text-gray-700">
                    {section.content.map((point, pointIndex) => (
                      <p key={pointIndex} className="text-sm">• {point}</p>
                    ))}
                  </div>
                </div>
              ))}

              {content.quiz && content.quiz.questions.length > 0 && (
                <div className="bg-light-gray rounded-xl p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-secondary text-white rounded-lg flex items-center justify-center mr-3">
                      <span className="text-xs font-bold">Q</span>
                    </div>
                    <h5 className="text-lg font-semibold text-charcoal">Practice Quiz</h5>
                    <span className="ml-auto text-sm text-gray-500">30 min</span>
                  </div>
                  <div className="space-y-4">
                    {content.quiz.questions.slice(0, 2).map((question, qIndex) => (
                      <div key={qIndex} className="p-4 bg-white rounded-lg border border-gray-200">
                        <p className="font-medium text-charcoal mb-2" data-testid={`text-question-${qIndex}`}>
                          Question {qIndex + 1}: {question.question}
                        </p>
                        <div className="space-y-1 text-sm text-gray-600">
                          {question.options.map((option, optIndex) => (
                            <p key={optIndex}>
                              {String.fromCharCode(65 + optIndex)}) {option}
                            </p>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex flex-wrap gap-3">
              <Button className="bg-primary text-white hover:bg-blue-600" data-testid="button-download">
                <Download className="mr-2" size={16} />
                Download PDF
              </Button>
              <Button className="bg-secondary text-white hover:bg-green-600" data-testid="button-calendar">
                <CalendarPlus className="mr-2" size={16} />
                Add to Calendar
              </Button>
              <Button variant="outline" data-testid="button-customize">
                <Edit className="mr-2" size={16} />
                Customize
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
