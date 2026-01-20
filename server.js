import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const APP_SECRET = process.env.APP_SECRET;

app.post("/chat", async (req, res) => {
  const token = req.headers["x-app-token"];
  if (token !== APP_SECRET) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const { messages } = req.body;

    const completion = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages,
    });

    res.json({
      reply: completion.choices[0].message.content,
    });
  } catch (e) {
    res.status(500).json({ error: "AI error" });
  }
});

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log("Server running on", PORT);
});
