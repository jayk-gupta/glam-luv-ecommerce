import { Request, Response } from "express";
import {
  GoogleGenAI,
  Content,
  HarmCategory,
  HarmBlockThreshold,
  createPartFromBase64,
  createUserContent,
} from "@google/genai";
import { HttpError } from "../middleware/errorHandler.js";

// Tells the model who it is and how to format answers.
const SYSTEM_INSTRUCTION =
  "You are a friendly beauty and makeup expert. Answer in a helpful, positive tone. Provide advice, tips, and recommendations related to makeup and beauty products. Provide answers in clearly structured markdown format using bullet points, bold headings, and short concise sentences. Do not write in paragraphs.";

// Block harmful content.
const safetySettings = [
  HarmCategory.HARM_CATEGORY_HARASSMENT,
  HarmCategory.HARM_CATEGORY_HATE_SPEECH,
  HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
  HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
].map((category) => ({
  category,
  threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
}));

// Used by both text chat and image analysis.
async function askGemini(contents: Content) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL;
  if (!apiKey || !model) {
    throw new HttpError(503, "The beauty assistant is not configured");
  }

  let response;
  try {
    const ai = new GoogleGenAI({ apiKey });
    response = await ai.models.generateContent({
      model,
      contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        safetySettings,
        maxOutputTokens: 1000, // limits answer length
      },
    });
  } catch (err: any) {
    console.error("Gemini request failed:", err.message);
    throw new HttpError(502, "The beauty assistant could not answer. Please try again.");
  }

  if (response.promptFeedback?.blockReason) {
    throw new HttpError(400, "That request was blocked. Please rephrase it.");
  }
  if (!response.text) {
    throw new HttpError(502, "The beauty assistant sent an empty answer. Please try again.");
  }
  return response.text;
}

export const getChatbot = async (req: Request, res: Response) => {
  const { message } = req.body;
  if (!message || typeof message !== "string") {
    throw new HttpError(400, "Message is required");
  }

  const answer = await askGemini(createUserContent(message));
  res.json({ response: answer });
};

////////////////////////////////////////////////////////////////////////////

export const analyzeImage = async (req: Request, res: Response) => {
  if (!req.file) throw new HttpError(400, "Image not provided");
  const { prompt } = req.body;
  if (!prompt) throw new HttpError(400, "Prompt is required");

  // The image is only in memory. It is sent to Gemini as text (base64)
  // and disappears when this request ends.
  const image = createPartFromBase64(
    req.file.buffer.toString("base64"),
    req.file.mimetype
  );

  const answer = await askGemini(createUserContent([image, prompt]));
  res.json({ response: answer });
};
