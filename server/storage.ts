import { type StudyGuide, type InsertStudyGuide } from "@shared/schema";
import { randomUUID } from "crypto";
import { StudyGuideModel } from "./models/StudyGuide";
import { isMongoConnected } from "./database";

export interface IStorage {
  getStudyGuide(id: string): Promise<StudyGuide | undefined>;
  getAllStudyGuides(): Promise<StudyGuide[]>;
  createStudyGuide(guide: InsertStudyGuide): Promise<StudyGuide>;
  deleteStudyGuide(id: string): Promise<boolean>;
}

export class MongoStorage implements IStorage {
  async getStudyGuide(id: string): Promise<StudyGuide | undefined> {
    try {
      const guide = await StudyGuideModel.findById(id);
      if (!guide) return undefined;
      
      return {
        id: guide._id.toString(),
        title: guide.title,
        topic: guide.topic,
        duration: guide.duration,
        difficulty: guide.difficulty,
        includeQuizzes: guide.includeQuizzes,
        includeFlashcards: guide.includeFlashcards,
        includeTimeline: guide.includeTimeline,
        includeSummary: guide.includeSummary,
        content: guide.content,
        createdAt: guide.createdAt,
      };
    } catch (error) {
      console.error("Error getting study guide:", error);
      return undefined;
    }
  }

  async getAllStudyGuides(): Promise<StudyGuide[]> {
    try {
      const guides = await StudyGuideModel.find().sort({ createdAt: -1 });
      return guides.map(guide => ({
        id: guide._id.toString(),
        title: guide.title,
        topic: guide.topic,
        duration: guide.duration,
        difficulty: guide.difficulty,
        includeQuizzes: guide.includeQuizzes,
        includeFlashcards: guide.includeFlashcards,
        includeTimeline: guide.includeTimeline,
        includeSummary: guide.includeSummary,
        content: guide.content,
        createdAt: guide.createdAt,
      }));
    } catch (error) {
      console.error("Error getting study guides:", error);
      return [];
    }
  }

  async createStudyGuide(insertGuide: InsertStudyGuide): Promise<StudyGuide> {
    try {
      const guide = new StudyGuideModel(insertGuide);
      const savedGuide = await guide.save();
      
      return {
        id: savedGuide._id.toString(),
        title: savedGuide.title,
        topic: savedGuide.topic,
        duration: savedGuide.duration,
        difficulty: savedGuide.difficulty,
        includeQuizzes: savedGuide.includeQuizzes,
        includeFlashcards: savedGuide.includeFlashcards,
        includeTimeline: savedGuide.includeTimeline,
        includeSummary: savedGuide.includeSummary,
        content: savedGuide.content,
        createdAt: savedGuide.createdAt,
      };
    } catch (error) {
      console.error("Error creating study guide:", error);
      throw error;
    }
  }

  async deleteStudyGuide(id: string): Promise<boolean> {
    try {
      const result = await StudyGuideModel.findByIdAndDelete(id);
      return !!result;
    } catch (error) {
      console.error("Error deleting study guide:", error);
      return false;
    }
  }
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
      content: insertGuide.content || { sections: [] },
    };
    this.studyGuides.set(id, guide);
    return guide;
  }

  async deleteStudyGuide(id: string): Promise<boolean> {
    return this.studyGuides.delete(id);
  }
}

// Initialize storage - will be set up properly in routes after DB connection
export let storage: IStorage = new MemStorage();

export function initializeStorage() {
  if (isMongoConnected()) {
    storage = new MongoStorage();
    console.log('Using MongoDB storage');
  } else {
    storage = new MemStorage();
    console.log('Using in-memory storage');
  }
}
