import OpenAI from "openai";
import { StudyGuideContent } from "@shared/schema";

const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_KEY || "sk-test"
});

// Enhanced fallback content generator when OpenAI is not available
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
  
  // Adjust content complexity based on difficulty
  const getDifficultyContent = (level: string) => {
    switch (level.toLowerCase()) {
      case 'beginner':
        return {
          intro: `Master the fundamentals of ${topic} with clear explanations and step-by-step guidance`,
          explore: `Build your understanding through practical examples and simple exercises`,
          apply: `Practice with guided activities designed for beginners`,
          assess: `Review key concepts with beginner-friendly self-assessment questions`
        };
      case 'advanced':
        return {
          intro: `Analyze complex theoretical frameworks and advanced principles in ${topic}`,
          explore: `Examine cutting-edge research, methodologies, and industry innovations`,
          apply: `Solve challenging problems using sophisticated analytical approaches`,
          assess: `Synthesize knowledge through comprehensive case study analysis`
        };
      case 'expert':
        return {
          intro: `Critique current paradigms and explore emerging theories in ${topic}`,
          explore: `Lead discussions on controversial aspects and future directions`,
          apply: `Design novel solutions to unprecedented challenges in the field`,
          assess: `Evaluate and propose improvements to existing expert-level frameworks`
        };
      default: // intermediate
        return {
          intro: `Deepen your understanding of key concepts and principles in ${topic}`,
          explore: `Connect theoretical knowledge with practical applications and real-world scenarios`,
          apply: `Develop problem-solving skills through intermediate-level challenges`,
          assess: `Test your comprehension with application-based questions and scenarios`
        };
    }
  };

  // Parse duration to adjust content
  const getDurationSplit = (duration: string) => {
    const hours = duration.toLowerCase().includes('hour') ? parseInt(duration) || 4 : 0;
    const days = duration.toLowerCase().includes('day') ? parseInt(duration) || 0 : 0;
    const weeks = duration.toLowerCase().includes('week') ? parseInt(duration) || 0 : 0;
    
    if (weeks > 0) return { section1: "2 hours", section2: "2.5 hours", section3: "2 hours", section4: "1.5 hours" };
    if (days > 2) return { section1: "90 min", section2: "90 min", section3: "75 min", section4: "45 min" };
    if (hours >= 4 || days > 0) return { section1: "60 min", section2: "75 min", section3: "60 min", section4: "45 min" };
    return { section1: "30 min", section2: "40 min", section3: "35 min", section4: "25 min" };
  };

  const difficultyContent = getDifficultyContent(difficulty);
  const timeSplit = getDurationSplit(duration);

  const content: StudyGuideContent = {
    sections: [
      {
        title: `Foundations of ${topic}`,
        duration: timeSplit.section1,
        content: [
          difficultyContent.intro,
          `Identify and define the core terminology and vocabulary used in ${topic}`,
          `Examine the historical development and key milestones in ${topic}`,
          `Understand the scope and applications of ${topic} in various contexts`,
          `Create a conceptual framework for organizing your knowledge of ${topic}`
        ]
      },
      {
        title: `Key Principles and Methods in ${topic}`,
        duration: timeSplit.section2,
        content: [
          difficultyContent.explore,
          `Analyze the fundamental principles that govern ${topic}`,
          `Compare different approaches and methodologies used in ${topic}`,
          `Study successful implementations and learn from case studies`,
          `Practice applying core methods through hands-on exercises`,
          `Identify common patterns and best practices in ${topic}`
        ]
      },
      {
        title: `Practical Applications of ${topic}`,
        duration: timeSplit.section3,
        content: [
          difficultyContent.apply,
          `Work through real-world scenarios where ${topic} is applied`,
          `Develop problem-solving strategies specific to ${topic}`,
          `Learn to adapt theoretical knowledge to practical situations`,
          `Practice decision-making processes related to ${topic}`,
          `Build confidence through progressively challenging exercises`
        ]
      },
      {
        title: `Mastery and Assessment in ${topic}`,
        duration: timeSplit.section4,
        content: [
          difficultyContent.assess,
          `Review and consolidate your understanding of all key concepts`,
          `Test your knowledge through various assessment methods`,
          `Identify areas for further study and improvement`,
          `Develop strategies for continued learning and skill development`,
          `Prepare for practical application or formal evaluation in ${topic}`
        ]
      }
    ]
  };

  if (preferences.includeQuizzes) {
    content.quiz = {
      questions: [
        {
          question: `What is the primary foundation for understanding ${topic}?`,
          options: [
            "Memorizing all technical terminology and definitions",
            "Understanding core principles and their practical applications", 
            "Learning historical facts and timeline details",
            "Focusing only on the most recent developments"
          ],
          correctAnswer: 1
        },
        {
          question: `When applying ${topic} concepts to solve problems, what approach is most effective?`,
          options: [
            "Always use the same standard method regardless of context",
            "Rely primarily on intuition and avoid systematic approaches",
            "Adapt methods based on specific situation requirements and constraints",
            "Focus only on theoretical solutions without practical considerations"
          ],
          correctAnswer: 2
        },
        {
          question: `How can you best demonstrate mastery of ${topic}?`,
          options: [
            "By reciting facts and definitions from memory",
            "By explaining concepts clearly and solving varied problems effectively",
            "By knowing the most complex formulas and theories",
            "By criticizing other approaches without offering alternatives"
          ],
          correctAnswer: 1
        },
        {
          question: `What is most important when learning ${topic} at the ${difficulty} level?`,
          options: [
            difficulty === 'beginner' ? "Building strong foundational understanding" : difficulty === 'advanced' ? "Integrating complex theoretical frameworks" : "Developing critical analysis skills",
            "Memorizing as much information as possible quickly",
            "Avoiding challenging material until later",
            "Focusing only on practical applications"
          ],
          correctAnswer: 0
        },
        {
          question: `Which learning strategy is most effective for studying ${topic}?`,
          options: [
            "Passive reading and highlighting text",
            "Active practice with immediate feedback and reflection",
            "Studying in isolation without discussing concepts",
            "Focusing only on areas you already understand well"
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
    console.log("OpenAI API key not configured, using enhanced fallback content generator");
    return generateFallbackContent(topic, duration, difficulty, preferences);
  }

  // Enhanced prompt for better ChatGPT responses
  const prompt = `As an expert educational content creator, generate a comprehensive, high-quality study guide for: "${topic}"

Study Parameters:
- Duration: ${duration}
- Difficulty: ${difficulty} level
- Include Quizzes: ${preferences.includeQuizzes ? 'Yes' : 'No'}
- Include Flashcards: ${preferences.includeFlashcards ? 'Yes' : 'No'}  
- Include Timeline: ${preferences.includeTimeline ? 'Yes' : 'No'}
- Include Summaries: ${preferences.includeSummary ? 'Yes' : 'No'}

Create a structured study guide with 3-5 comprehensive sections. Each section should:
- Have a clear, descriptive title
- Include realistic study duration 
- Provide 4-6 detailed, actionable learning points
- Match the specified difficulty level
- Be engaging and educational

${preferences.includeQuizzes ? 'Include 4-6 challenging multiple-choice questions with 4 options each. Questions should test understanding, not just memorization.' : ''}

Response format (strict JSON):
{
  "sections": [
    {
      "title": "Engaging Section Title",
      "duration": "realistic time estimate",
      "content": [
        "Detailed learning point with specific examples",
        "Actionable study task or concept explanation", 
        "Real-world application or case study",
        "Practice exercise or self-assessment tip"
      ]
    }
  ]${preferences.includeQuizzes ? ',\n  "quiz": {\n    "questions": [\n      {\n        "question": "Thought-provoking question about key concepts?",\n        "options": ["Plausible option A", "Correct detailed option B", "Reasonable option C", "Logical option D"],\n        "correctAnswer": 1\n      }\n    ]\n  }' : ''}
}

Make this study guide exceptional - detailed, engaging, and perfectly tailored to ${difficulty} level learners studying ${topic}.`;

  // Try multiple models for better success rate
  const models = ["gpt-4o", "gpt-4o-mini", "gpt-3.5-turbo"];
  
  for (let i = 0; i < models.length; i++) {
    try {
      console.log(`Attempting to generate study guide with ${models[i]}...`);
      
      const response = await openai.chat.completions.create({
        model: models[i], // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
        messages: [
          {
            role: "system",
            content: "You are an expert educational content creator with deep knowledge across all subjects. Generate comprehensive, engaging study guides in valid JSON format. Focus on practical learning and real understanding."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        response_format: { type: "json_object" },
        temperature: 0.7,
        max_tokens: 3000, // Increased for more detailed content
      });

      const content = response.choices[0].message.content;
      if (!content) {
        throw new Error("No content generated from OpenAI");
      }

      const parsedContent = JSON.parse(content) as StudyGuideContent;
      
      // Validate the generated content
      if (!parsedContent.sections || parsedContent.sections.length === 0) {
        throw new Error("Invalid content structure - no sections found");
      }

      console.log(`Successfully generated study guide using ${models[i]}`);
      return parsedContent;

    } catch (error: any) {
      console.error(`Error with ${models[i]}:`, error?.message || error);
      
      // Handle specific quota/billing errors
      if (error?.status === 429) {
        if (error?.message?.includes('quota') || error?.message?.includes('billing')) {
          console.log(`${models[i]} quota exceeded, trying next model or fallback...`);
        } else {
          // Rate limiting - wait and retry once
          console.log(`${models[i]} rate limited, waiting before retry...`);
          await new Promise(resolve => setTimeout(resolve, 1000));
          continue;
        }
      }
      
      // If this is the last model, use fallback
      if (i === models.length - 1) {
        console.log("All OpenAI models failed, using enhanced fallback content generator");
        return generateFallbackContent(topic, duration, difficulty, preferences);
      }
    }
  }
  
  // Fallback if all models fail
  console.log("All attempts failed, using enhanced fallback content generator");
  return generateFallbackContent(topic, duration, difficulty, preferences);
}
