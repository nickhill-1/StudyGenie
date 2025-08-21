import OpenAI from "openai";
import { StudyGuideContent } from "@shared/schema";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_KEY || "sk-test"
});

// Fallback content generator when OpenAI is not available
function generateFallbackContent(
  topic: string,
  duration: string,
  difficulty: string,
  preferences: {
    includeQuizzes: boolean;
    includeFlashcards: boolean;
    includeTimeline: boolean;
    includeSummary: boolean;
  }
): StudyGuideContent {
  const content: StudyGuideContent = {
    sections: [
      {
        title: `Introduction to ${topic}`,
        duration: "45 min",
        content: [
          `Learn the fundamental concepts of ${topic}`,
          `Understand the key principles and terminology`,
          `Explore real-world applications and examples`,
          `Practice basic exercises to reinforce learning`
        ]
      },
      {
        title: `Core Concepts in ${topic}`,
        duration: "60 min", 
        content: [
          `Deep dive into the main theories and frameworks`,
          `Analyze different approaches and methodologies`,
          `Compare and contrast various perspectives`,
          `Study case studies and practical implementations`
        ]
      },
      {
        title: `Advanced Topics in ${topic}`,
        duration: "45 min",
        content: [
          `Explore complex scenarios and edge cases`,
          `Learn advanced techniques and best practices`,
          `Study recent developments and innovations`,
          `Prepare for practical application and assessment`
        ]
      }
    ]
  };

  if (preferences.includeQuizzes) {
    content.quiz = {
      questions: [
        {
          question: `What is the most important concept to understand about ${topic}?`,
          options: [
            "The basic definition and scope",
            "Advanced theoretical frameworks", 
            "Historical development",
            "Future applications"
          ],
          correctAnswer: 0
        },
        {
          question: `Which skill is most essential when working with ${topic}?`,
          options: [
            "Memorization of facts",
            "Critical thinking and analysis",
            "Quick calculations",
            "Creative interpretation"
          ],
          correctAnswer: 1
        },
        {
          question: `How can you best apply knowledge of ${topic} in practice?`,
          options: [
            "Follow standard procedures exactly",
            "Adapt principles to specific contexts",
            "Use only theoretical approaches",
            "Avoid practical applications"
          ],
          correctAnswer: 1
        }
      ]
    };
  }

  return content;
}

export async function generateStudyGuide(
  topic: string,
  duration: string,
  difficulty: string,
  preferences: {
    includeQuizzes: boolean;
    includeFlashcards: boolean;
    includeTimeline: boolean;
    includeSummary: boolean;
  }
): Promise<StudyGuideContent> {
  // Check if OpenAI API key is properly configured
  const apiKey = process.env.OPENAI_API_KEY || process.env.OPENAI_KEY;
  if (!apiKey || apiKey === "sk-test" || apiKey.length < 10) {
    console.log("OpenAI API key not configured, using fallback content generator");
    return generateFallbackContent(topic, duration, difficulty, preferences);
  }

  const prompt = `Generate a comprehensive study guide for the topic: "${topic}"

Requirements:
- Study duration: ${duration}
- Difficulty level: ${difficulty}
- Include quizzes: ${preferences.includeQuizzes}
- Include flashcards: ${preferences.includeFlashcards}
- Include timeline: ${preferences.includeTimeline}
- Include summaries: ${preferences.includeSummary}

Please structure the response as JSON with this format:
{
  "sections": [
    {
      "title": "Section Title",
      "duration": "30 min",
      "content": ["Key point 1", "Key point 2", "Key point 3"]
    }
  ],
  "quiz": {
    "questions": [
      {
        "question": "Question text?",
        "options": ["Option A", "Option B", "Option C", "Option D"],
        "correctAnswer": 1
      }
    ]
  }
}

Create 3-5 comprehensive sections that cover the topic thoroughly. Each section should have clear learning objectives and key points. If quizzes are requested, include 3-5 multiple choice questions. Make sure the content matches the specified difficulty level and can be completed within the given timeframe.`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o", // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      messages: [
        {
          role: "system",
          content: "You are an expert educational content creator. Generate structured, comprehensive study guides in JSON format."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 2000,
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error("No content generated from OpenAI");
    }

    return JSON.parse(content) as StudyGuideContent;
  } catch (error: any) {
    console.error("OpenAI API Error:", error);
    
    // Handle specific quota/billing errors
    if (error?.status === 429 || error?.message?.includes('quota') || error?.message?.includes('billing')) {
      console.log("OpenAI quota exceeded, using fallback content generator");
      return generateFallbackContent(topic, duration, difficulty, preferences);
    }
    
    // Handle other API errors by falling back
    if (error?.status >= 400) {
      console.log("OpenAI API error, using fallback content generator");
      return generateFallbackContent(topic, duration, difficulty, preferences);
    }
    
    // For other errors, still fall back but log the error
    console.log("Unexpected error, using fallback content generator");
    return generateFallbackContent(topic, duration, difficulty, preferences);
  }
}
