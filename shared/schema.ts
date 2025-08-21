import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const studyGuides = pgTable("study_guides", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  topic: text("topic").notNull(),
  duration: text("duration").notNull(),
  difficulty: text("difficulty").notNull(),
  includeQuizzes: boolean("include_quizzes").default(false),
  includeFlashcards: boolean("include_flashcards").default(false),
  includeTimeline: boolean("include_timeline").default(false),
  includeSummary: boolean("include_summary").default(false),
  content: jsonb("content").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertStudyGuideSchema = createInsertSchema(studyGuides).omit({
  id: true,
  createdAt: true,
});

export const createStudyGuideSchema = insertStudyGuideSchema.pick({
  topic: true,
  duration: true,
  difficulty: true,
  includeQuizzes: true,
  includeFlashcards: true,
  includeTimeline: true,
  includeSummary: true,
});

export type InsertStudyGuide = z.infer<typeof insertStudyGuideSchema>;
export type CreateStudyGuide = z.infer<typeof createStudyGuideSchema>;
export type StudyGuide = typeof studyGuides.$inferSelect;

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
