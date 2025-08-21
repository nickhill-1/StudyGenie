import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { createStudyGuideSchema } from "@shared/schema";
import { generateStudyGuide } from "./services/gemini";

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all study guides
  app.get("/api/study-guides", async (_req, res) => {
    try {
      const guides = await storage.getAllStudyGuides();
      res.json(guides);
    } catch (error) {
      res.status(500).json({ 
        error: "Failed to fetch study guides",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Get a specific study guide
  app.get("/api/study-guides/:id", async (req, res) => {
    try {
      const guide = await storage.getStudyGuide(req.params.id);
      if (!guide) {
        return res.status(404).json({ error: "Study guide not found" });
      }
      res.json(guide);
    } catch (error) {
      res.status(500).json({ 
        error: "Failed to fetch study guide",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  // Create a new study guide
  app.post("/api/study-guides", async (req, res) => {
    try {
      const validatedData = createStudyGuideSchema.parse(req.body);
      
      // Generate study guide content using OpenAI
      const content = await generateStudyGuide(
        validatedData.topic,
        validatedData.duration,
        validatedData.difficulty,
        {
          includeQuizzes: validatedData.includeQuizzes || false,
          includeFlashcards: validatedData.includeFlashcards || false,
          includeTimeline: validatedData.includeTimeline || false,
          includeSummary: validatedData.includeSummary || false,
        }
      );

      // Extract title from topic or use first section title
      const title = validatedData.topic.length > 50 
        ? validatedData.topic.substring(0, 50) + "..."
        : validatedData.topic;

      const studyGuide = await storage.createStudyGuide({
        title,
        topic: validatedData.topic,
        duration: validatedData.duration,
        difficulty: validatedData.difficulty,
        includeQuizzes: validatedData.includeQuizzes || false,
        includeFlashcards: validatedData.includeFlashcards || false,
        includeTimeline: validatedData.includeTimeline || false,
        includeSummary: validatedData.includeSummary || false,
        content,
      });

      res.status(201).json(studyGuide);
    } catch (error) {
      console.error("Error creating study guide:", error);
      if (error instanceof Error && error.message.includes("parse")) {
        res.status(400).json({ 
          error: "Invalid request data",
          message: error.message
        });
      } else {
        res.status(500).json({ 
          error: "Failed to create study guide",
          message: error instanceof Error ? error.message : "Unknown error"
        });
      }
    }
  });

  // Delete a study guide
  app.delete("/api/study-guides/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteStudyGuide(req.params.id);
      if (!deleted) {
        return res.status(404).json({ error: "Study guide not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ 
        error: "Failed to delete study guide",
        message: error instanceof Error ? error.message : "Unknown error"
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
