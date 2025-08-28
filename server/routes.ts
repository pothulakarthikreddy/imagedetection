import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { generateForgeryExplanation, generateInteractiveResponse } from "./ai-service";

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Image forgery detection endpoint
  app.post("/detect-forgery", upload.fields([
    { name: "image1", maxCount: 1 },
    { name: "image2", maxCount: 1 }
  ]), async (req, res) => {
    try {
      const files = req.files as { [fieldname: string]: Express.Multer.File[] };
      
      if (!files.image1 && !files.image2) {
        return res.status(400).json({ 
          error: "At least one image is required" 
        });
      }

      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock analysis results
      const mockResult = {
        status: Math.random() > 0.5 ? "original" : "forgery",
        histogramSimilarity: Math.random() * 100,
        hashComparison: Math.random() * 100,
        details: [
          "No suspicious artifacts detected",
          "Consistent metadata across regions", 
          "Natural compression patterns"
        ]
      };

      res.json(mockResult);
    } catch (error) {
      console.error("Detection error:", error);
      res.status(500).json({ 
        error: "Failed to process images" 
      });
    }
  });

  // AI explanation endpoint
  app.post("/api/ai-explanation", async (req, res) => {
    try {
      const { analysisResult, userQuestion } = req.body;
      
      if (!analysisResult) {
        return res.status(400).json({ 
          error: "Analysis result is required" 
        });
      }

      const explanation = await generateForgeryExplanation(analysisResult, userQuestion);
      
      res.json({ explanation });
    } catch (error) {
      console.error("AI explanation error:", error);
      res.status(500).json({ 
        error: "Failed to generate AI explanation" 
      });
    }
  });

  // AI chat endpoint
  app.post("/api/ai-chat", async (req, res) => {
    try {
      const { question, analysisResult, conversationHistory } = req.body;
      
      if (!question || !analysisResult) {
        return res.status(400).json({ 
          error: "Question and analysis result are required" 
        });
      }

      const response = await generateInteractiveResponse(
        question, 
        analysisResult, 
        conversationHistory || []
      );
      
      res.json({ response });
    } catch (error) {
      console.error("AI chat error:", error);
      res.status(500).json({ 
        error: "Failed to generate AI response" 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
