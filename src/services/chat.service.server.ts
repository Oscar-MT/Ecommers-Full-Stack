import { GoogleGenAI } from "@google/genai";

import env from "@/env";

import { ChatProductMatch } from "./product.service";

interface GenerateReplyInput {
  userMessage: string;
  products: ChatProductMatch[];
}

function summarizeProductForPrompt(product: ChatProductMatch): string {
  const shortDescription = product.description.slice(0, 120);

  return `- id: ${product.id} | title: ${product.title} | category: ${product.category.title} | price: ${product.price} | description: ${shortDescription}`;
}

export async function generateChatReply({
  userMessage,
  products,
}: GenerateReplyInput): Promise<string> {
  if (!env.GEMINI_API_KEY) {
    return "Encontré productos para ti. Revisa las recomendaciones en la lista.";
  }

  const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });

  const productContext = products.map(summarizeProductForPrompt).join("\n");

  const prompt = [
    "Eres un asistente de ecommerce en español.",
    "Responde en maximo 2 oraciones, con tono claro y breve.",
    "No inventes productos ni precios.",
    "Menciona que los links con detalle aparecen debajo.",
    "Consulta del usuario:",
    userMessage,
    "Productos disponibles:",
    productContext,
  ].join("\n\n");

  const response = await ai.models.generateContent({
    model: env.GEMINI_MODEL,
    contents: prompt,
  });

  const text = response.text?.trim();

  if (!text) {
    return "Aquí tienes productos que coinciden con tu consulta.";
  }

  return text;
}
