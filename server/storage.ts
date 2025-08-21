import { type StudyGuide, type InsertStudyGuide } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getStudyGuide(id: string): Promise<StudyGuide | undefined>;
  getAllStudyGuides(): Promise<StudyGuide[]>;
  createStudyGuide(guide: InsertStudyGuide): Promise<StudyGuide>;
  deleteStudyGuide(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private studyGuides: Map<string, StudyGuide>;

  constructor() {
    this.studyGuides = new Map();
  }

  async getStudyGuide(id: string): Promise<StudyGuide | undefined> {
    return this.studyGuides.get(id);
  }

  async getAllStudyGuides(): Promise<StudyGuide[]> {
    return Array.from(this.studyGuides.values()).sort((a, b) => 
      new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
    );
  }

  async createStudyGuide(insertGuide: InsertStudyGuide): Promise<StudyGuide> {
    const id = randomUUID();
    const guide: StudyGuide = { 
      ...insertGuide,
      id,
      createdAt: new Date(),
      includeQuizzes: insertGuide.includeQuizzes ?? false,
      includeFlashcards: insertGuide.includeFlashcards ?? false,
      includeTimeline: insertGuide.includeTimeline ?? false,
      includeSummary: insertGuide.includeSummary ?? false,
    };
    this.studyGuides.set(id, guide);
    return guide;
  }

  async deleteStudyGuide(id: string): Promise<boolean> {
    return this.studyGuides.delete(id);
  }
}

export const storage = new MemStorage();
