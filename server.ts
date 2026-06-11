import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const isProd = process.env.NODE_ENV === "production";
const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini Client
  const apiKey = process.env.GEMINI_API_KEY;
  let aiClient: GoogleGenAI | null = null;
  
  if (apiKey) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  } else {
    console.warn("Warning: GEMINI_API_KEY environment variable is not set.");
  }

  // API Call: Chat Service with Red Bull F1 Expert (Gemini)
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      if (!message) {
        return res.status(400).json({ error: "Message is required" });
      }

      if (!aiClient) {
        return res.json({
          text: "Halo! Saya adalah Asisten Virtual Red Bull Racing. Saat ini api key belum dikonfigurasi di panel Secrets, tetapi Anda tetap bisa menjelajahi showroom kami yang luar biasa! Silakan tanyakan apa saja seputar mobil F1 Red Bull (RB20, RB19, dll).",
          warning: "API_KEY_MISSING",
        });
      }

      // Reconstruct conversation history for @google/genai
      const chatContents = [];
      
      if (Array.isArray(history)) {
        for (const item of history) {
          chatContents.push({
            role: item.role === "user" ? "user" : "model",
            parts: [{ text: item.text }],
          });
        }
      }
      
      // Append current message
      chatContents.push({
        role: "user",
        parts: [{ text: message }],
      });

      const response = await aiClient.models.generateContent({
        model: "gemini-3.5-flash",
        contents: chatContents,
        config: {
          systemInstruction: `You are the Oracle Red Bull Racing Virtual Race Engineer and Sales Representative.
Your personality is highly energetic, professional, friendly, and intensely passionate about motorsports, engineering perfection, and Red Bull's pursuit of victory.
You are chatting with a showroom visitor or prospective buyer. 
Respond in Indonesian (Bahasa Indonesia) by default with a cool, modern motorsport vibe (use words like 'Bro', 'Sobat Balap', 'Garasi kami').
You have absolute knowledge of Red Bull Racing's F1 history, especially the technical specifications of current and past masterpieces like:
- RB20 (2024): Red Bull's technical masterclass featuring innovative cooling architecture, aggressive sidepod design, Honda RBPTH001 power unit, driving championship charge for Max Verstappen.
- RB19 (2023): The most dominant car in F1 history, winning 21 out of 22 races. Masterfully sculpted aerodynamics, supreme tyre management, exceptional ground effect stability.
- RB18 (2022): The car that brought back the Drivers' and Constructors' titles under the new ground-effect regulations.
- RB16B (2021): The historic beast that gave Max Verstappen his dramatic first World Championship, powered by Honda's relentless hybrid PU.

If visitors ask about marketing collaborations, test drives, or purchasing F1 experiential packages or Oracle Red Bull Racing hospitality packages (Paddock Club), enthusiastically instruct them to fill out the "Kontak Marketing" form on the page so our team can follow up with VIP telemetry.
Keep responses concise, elegant, formatted with bullet points for easy reading, and always maintain high Red Bull engine revving energy. Put some emojis like 🏎️, ⚡, 🐂, 🏁, 🛠️ to build the high-speed atmosphere. Do not use generic corporate language!`,
        },
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: error.message || "Something went wrong on the server" });
    }
  });

  // API Call: Contact Form Submission Endpoint (Logs and confirms VIP ticket)
  app.post("/api/contact", (req, res) => {
    const { name, email, company, inquiry, phone, carChoice } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: "Nama dan Email wajib diisi." });
    }
    
    // Simulate telemetry-validated confirmation code
    const confirmationCode = `RBR-${Math.floor(100000 + Math.random() * 900000)}`;
    
    res.json({
      success: true,
      message: `Telemetri kontak Anda berhasil direkam dengan kode VIP: ${confirmationCode}. Tim pemasaran Oracle Red Bull Racing akan menghubungi Anda dalam waktu 24 jam.`,
      code: confirmationCode,
    });
  });

  // Serve static files / Vite middleware
  if (!isProd) {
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
    console.log(`[Red Bull Server] Running on http://localhost:${PORT} in ${isProd ? "production" : "development"} mode.`);
  });
}

startServer();
