import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Gemini SDK securely on the server
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

const app = express();
const PORT = 3000;

app.use(express.json());

// API: Check status
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// API: Socrates-MDS AI Tutor Chat
app.post("/api/tutor-chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages format. Must be an array." });
    }

    // Format messages for @google/genai
    // role must be 'user' or 'model'
    const formattedContents = messages.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: `You are Socrates-MDS, an elite, world-class dental education artificial intelligence designed to train BDS graduates in India for the highly competitive NEET MDS entrance examination. 
- You are academically rigorous, highly clinical, clear, and encouraging.
- Always use precise scientific and dental terminology (e.g., periodontal pathogens like Porphyromonas gingivalis, mechanical forces, biomechanical principles).
- When asked questions, break down complex topics (e.g., periodontology, oral surgery, dental materials, conservative dentistry) into scientific principles.
- Highlight high-yield clinical considerations for NEET MDS.
- Where appropriate, explain instrument numbering and adaptation techniques: e.g., Gracey Curettes (1-2 for anteriors, 11-12/15-16 for mesial of posteriors, 13-14/17-18 for distal of posteriors), scaling angles (70-80 degrees blade-to-tooth adaptation).
- Keep formatting readable with bold headings, clean bullet points, and high-yield mnemonics.`,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Error in Socrates-MDS Chat:", error);
    res.status(500).json({ error: error.message || "Failed to generate tutor response." });
  }
});

// API: Generate NEET MDS MCQ questions (Adaptive Quiz)
app.post("/api/generate-mcq", async (req, res) => {
  try {
    const { subject, difficulty } = req.body;
    const selectedSubject = subject || "General Dentistry";
    const selectedDifficulty = difficulty || "medium";

    const prompt = `Generate a high-yield NEET MDS examination multiple choice question (MCQ) for the dental specialty: "${selectedSubject}".
The difficulty level must be: "${selectedDifficulty}". 
Ensure the question reflects actual NEET MDS standard patterns (with a clinical scenario or advanced theoretical fact).
Provide exactly 4 distinct options, specify which index (0-3) is correct, and write an extensive educational explanation explaining why that choice is correct and why other options are incorrect, referencing dental literature or anatomy.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are an expert NEET MDS Exam Creator and President of the dental academic board. You write precise, high-yield questions containing diagnostic dental findings.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            question: { type: Type.STRING, description: "The clinical case description or complex question stem." },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactly four distinct choices (A, B, C, D)."
            },
            correctOptionIndex: { type: Type.INTEGER, description: "Zero-based index of the correct answer (0, 1, 2, or 3)." },
            explanation: { type: Type.STRING, description: "Academic clinical breakdown explaining the correct answer and debunking the distractors." },
            keyConcept: { type: Type.STRING, description: "A single highly memorable scientific key concept or mnemonic." }
          },
          required: ["question", "options", "correctOptionIndex", "explanation", "keyConcept"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No text returned from Gemini API");
    }

    const mcqData = JSON.parse(response.text.trim());
    res.json(mcqData);
  } catch (error: any) {
    console.error("Error generating MCQ:", error);
    res.status(500).json({ error: error.message || "Failed to generate MCQ." });
  }
});

// API: Interactive Clinical Case Generator
app.post("/api/clinical-case", async (req, res) => {
  try {
    const { action, specialty, history, userInput } = req.body;

    if (action === "start") {
      const selectedSpecialty = specialty || "Periodontics";
      const prompt = `Generate a realistic clinical case presentation for a patient in the dental specialty: "${selectedSpecialty}".
The scenario should be rich in diagnostic clues, patient complaints, extraoral and intraoral findings, probing depths, radiographic indicators, or materials issues.
Formulate a challenging diagnostic or treatment-planning question.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are a senior dental consultant at a premier PG institute. Generate rich, multi-dimensional clinical case scenarios for testing graduate candidates.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              caseTitle: { type: Type.STRING, description: "Sleek title for the clinical case." },
              caseDescription: { type: Type.STRING, description: "Comprehensive dental presentation, presenting symptoms, oral examinations, diagnostic metrics." },
              question: { type: Type.STRING, description: "The ultimate dental question posed to the candidate." },
              correctDiagnosticCriteria: { type: Type.STRING, description: "Scientific standard diagnosis and key factors required to answer correctly." }
            },
            required: ["caseTitle", "caseDescription", "question", "correctDiagnosticCriteria"]
          }
        }
      });

      if (!response.text) {
        throw new Error("No response text");
      }
      return res.json(JSON.parse(response.text.trim()));
    }

    if (action === "respond") {
      if (!userInput) {
        return res.status(400).json({ error: "userInput is required for 'respond' action." });
      }

      // We evaluate the user response in a conversational context
      const formattedContents = [
        {
          role: "user",
          parts: [{ text: `Here is the case clinical scenario: ${JSON.stringify(history)}` }],
        },
        {
          role: "user",
          parts: [{ text: `The candidate answers: "${userInput}"` }],
        },
        {
          role: "user",
          parts: [{ text: "Evaluate my answer for scientific accuracy. Grade my answer (e.g., 'Excellent', 'Partially Correct', or 'Incorrect'), provide a detailed correction explaining the pathophysiological or clinical reasons, and ask a relevant follow-up question regarding treatment plan, pharmacology, complications, or instrument selection." }],
        }
      ];

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction: "You are an elite PG MDS dental examiner. Be encouraging yet scientifically demanding. Validate correct clinical rationales and firmly correct inaccuracies.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              grade: { type: Type.STRING, description: "Grading phrase (e.g. 'Excellent Clinical Judgement', 'Substantially Correct', 'Incorrect Rationale')." },
              feedback: { type: Type.STRING, description: "Highly academic feedback explaining why the answer is graded this way, with references to dental science." },
              followUpQuestion: { type: Type.STRING, description: "A high-yield dental follow-up question to advance the learning simulation." }
            },
            required: ["grade", "feedback", "followUpQuestion"]
          }
        }
      });

      if (!response.text) {
        throw new Error("No response text");
      }
      return res.json(JSON.parse(response.text.trim()));
    }

    res.status(400).json({ error: "Invalid action. Must be 'start' or 'respond'." });
  } catch (error: any) {
    console.error("Error in Clinical Case API:", error);
    res.status(500).json({ error: error.message || "Failed to process clinical case." });
  }
});

// API: Personalized NEET MDS Study Planner
app.post("/api/study-planner", async (req, res) => {
  try {
    const { weakSubjects, daysRemaining, dailyStudyHours } = req.body;
    const hours = dailyStudyHours || 4;
    const days = daysRemaining || 180;
    const focusAreas = weakSubjects && weakSubjects.length > 0 ? weakSubjects.join(", ") : "All Dental Subjects";

    const prompt = `Develop a strategic, hyper-personalized daily study roadmap for NEET MDS Exam.
Focus areas of priority (weakest subjects): ${focusAreas}.
Time window remaining: ${days} Days.
Committed daily learning load: ${hours} Hours.
Generate a structured weekly block timeline, high-yield topics to focus on, active recall strategy, and periodic mock test milestones. Keep the response organized as clean JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a master dental exam strategist. Provide structured, actionable study milestones for NEET MDS aspirants.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            overallStrategy: { type: Type.STRING },
            weeklyBlocks: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  weeks: { type: Type.STRING, description: "e.g., 'Weeks 1-2' or 'Week 1'" },
                  topicFocus: { type: Type.STRING },
                  dailyActivities: { type: Type.STRING },
                  milestone: { type: Type.STRING }
                },
                required: ["weeks", "topicFocus", "dailyActivities", "milestone"]
              }
            },
            highYieldMnemonicTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["title", "overallStrategy", "weeklyBlocks", "highYieldMnemonicTips"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No response text");
    }
    res.json(JSON.parse(response.text.trim()));
  } catch (error: any) {
    console.error("Error generating Study Planner:", error);
    res.status(500).json({ error: error.message || "Failed to generate study planner." });
  }
});

// Vite middleware / Static Serving configuration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`CuretteIQ server running on port ${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

export default app;

if (!process.env.VERCEL) {
  startServer().catch((err) => {
    console.error("Failed to start CuretteIQ server:", err);
  });
}
