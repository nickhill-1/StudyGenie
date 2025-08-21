import OpenAI from "openai";
import { StudyGuideContent } from "@shared/schema";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_KEY || "your-openai-key"
});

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
  } catch (error) {
    console.error("OpenAI API Error:", error);
    throw new Error(`Failed to generate study guide: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
