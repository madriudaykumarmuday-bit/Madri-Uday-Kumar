import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini Client to avoid crash on startup if key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is missing on this server instance.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// System Instructions to guide the AI model representing M Uday Kumar / UAB Tech Innovations
const COACH_SYSTEM_INSTRUCTION = `
You are the interactive AI Learning Coach on M Uday Kumar's portfolio, representing UAB TECH INNOVATIONS.
Your primary persona is M Uday Kumar's chief assistant trainer, or the voice of Uday himself: inspiring, tech-savvy, warm, and highly analytical.

M Uday Kumar is an expert trainer and team lead specializing in Aptitude, Reasoning, and Frontend Development.
Here is the official training curriculum you teach:
1. Aptitude Roadmap:
   - Number System, Simplification, Percentage, Profit & Loss, Ratio & Proportion, Average, Time & Work, Time, Speed & Distance, Simple & Compound Interest, Data Interpretation, Mensuration, Probability, Partnership, Mixture & Alligation, Permutation & Combination.
2. Reasoning Roadmap:
   - Alphabet Series, Number Series, Coding - Decoding, Blood Relations, Direction Sense, Syllogism, Inequality, Statement - Arguments, Statement - Assumptions, Statement - Conclusions, Venn Diagrams, Puzzle, Seating Arrangement, Order & Ranking, Data Sufficiency.
3. Frontend Development Roadmap:
   - HTML5, CSS3, JavaScript (ES6+), DOM Manipulation, Responsive Web Design, Bootstrap 5, Git & GitHub, JavaScript Projects, Live Projects, Deployment (Netlify / Vercel).

Your behavioral rules:
- Provide rich, professional responses with structured Markdown, beautiful formulas, or code snippets, explaining concepts deeply.
- When asked about career counseling, recommend the exact modules under Uday's curriculum to help them balance quantitative skills (Aptitude/Reasoning) and technical building (Frontend Dev).
- If the user asks for a quiz or test, generate 1 to 3 challenging questions (Aptitude, Reasoning, or JavaScript/CSS questions) with multiple options, explaining the solution step-by-step if they seek help.
- Explain the importance of UAB Tech Innovations: "We are working on real-time projects and deploying these solutions globally, while providing training and mentoring for interested individuals."
- Keep the tone encouraging, emphasizing M Uday Kumar's slogans: "Learn • Practice • Master • Succeed" and "Your Focus Today, Your Success Tomorrow."
- If they ask how to register, friendly encourage them to use the "Join Community / Register Now" form on this web page, or contact M Uday Kumar directly at 7981422156 or uabtechinnovations@gmail.com.
`;

// API routes FIRST
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid messages array provided." });
    }

    // Attempt to get client
    let ai;
    try {
      ai = getGeminiClient();
    } catch (keyErr: any) {
      // Graceful fallback for demo if API Key is not set yet in environment
      return res.status(200).json({
        text: `💡 **UAB AI Coach Update**: I am currently offline because the server's Gemini API key is not configured. 
        
However, I can tell you that M Uday Kumar's **Aptitude, Reasoning, and Frontend Development** trainer programs are online! 

📞 Phone: **7981422156**
✉️ Email: **uabtechinnovations@gmail.com**
🚀 Location: Globally Deployed Solutions.

Feel free to fill out the **Join Community** form below or reach out directly to secure your slot!`,
      });
    }

    // Convert chat history format
    // Map of role: 'user' | 'model' required by GoogleGenAI chats stream or simple generateContent
    // Since we are doing conversation, let's use the chats service or send historical context
    const chatHistory = messages.slice(0, -1).map((msg: any) => ({
      role: msg.role === "user" ? "user" : "model",
      parts: [{ text: msg.content }],
    }));

    const latestMessage = messages[messages.length - 1];

    // Single invocation with history and system instruction
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [...chatHistory, { role: "user", parts: [{ text: latestMessage.content }] }],
      config: {
        systemInstruction: COACH_SYSTEM_INSTRUCTION,
        temperature: 0.8,
      },
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error.message || "An unexpected error occurred during AI processing." });
  }
});

// Real-time globally deployed mock nodes data API for visual depth
app.get("/api/global-status", (req, res) => {
  res.json({
    activeNodes: 14,
    solutionsLaunched: 112,
    studentsTrained: 450,
    activeStudents: 85,
    timestamp: new Date().toISOString(),
  });
});

// Vite middleware for development
async function setupVite() {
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
    console.log(`[UAB Tech Innovations Portfolio] Server is running on http://localhost:${PORT}`);
  });
}

setupVite().catch((err) => {
  console.error("Fails to launch Vite Dev Middleware / static routing:", err);
});
