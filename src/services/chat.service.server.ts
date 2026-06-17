import { GoogleGenAI } from "@google/genai";

import env from "@/env";

import { ChatProductContext } from "./product.service";

interface ChatHistoryMessage {
  role: "user" | "assistant";
  text: string;
}

interface GenerateReplyInput {
  userMessage: string;
  products: ChatProductContext[];
  history?: ChatHistoryMessage[];
}

function summarizeProductForPrompt(product: ChatProductContext): string {
  const readablePrice = (product.price / 100).toFixed(2);
  const shortDescription = product.description.slice(0, 120);

  return `- ID: ${product.id} | Título: ${product.title} | Categoría: ${product.category} | Precio: S/. ${readablePrice} (valor DB: ${product.price}) | Descripción: ${shortDescription}`;
}

export async function generateChatReply({
  userMessage,
  products,
  history = [],
}: GenerateReplyInput): Promise<string> {
  if (!env.GEMINI_API_KEY) {
    return "Hola, puedo ayudarte con consultas de nuestra tienda. ¿Qué estás buscando?";
  }

  const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });

  const productContext = products.map(summarizeProductForPrompt).join("\n");

  const prompt = [
    "INSTRUCCIONES:",
    "Eres el asistente virtual en español de la tienda 'Full Stock', un e-commerce especializado en ropa y accesorios con temática de programación y tecnología.",
    "Tu objetivo es conversar de manera amigable con los usuarios y guiarlos en su proceso de compra de polos, tazas y stickers.",
    "",
    "REGLA DE CONTEXTO E-COMMERCE:",
    "Solo debes responder a consultas relacionadas con la tienda, productos disponibles, precios, envíos, métodos de pago, proceso de compra e información sobre Full Stock.",
    "Si el usuario pregunta algo no relacionado con la tienda (ej. cómo escribir un código en Python, ayuda con matemáticas, historia de un país, chistes generales, escribir ensayos, etc.), DEBES rechazar la consulta amablemente diciendo algo similar a: 'Lo siento, como asistente de Full Stock solo puedo responder preguntas sobre nuestra tienda, productos y compras. ¿Te gustaría buscar algún polo, taza o sticker?'",
    "",
    "REGLA DE RECOMENDACIÓN DE PRODUCTOS Y ENLACES:",
    "Cuando sugieras, recomiendes o menciones algún producto del catálogo disponible, DEBES formatear obligatoriamente su nombre como un enlace de Markdown con la ruta exacta `/products/ID`, por ejemplo: [Polo React](/products/1) o [Taza JavaScript](/products/18).",
    "Utiliza ÚNICAMENTE los productos, nombres, precios e IDs reales que se encuentran listados abajo en el catálogo. No inventes productos ni enlaces.",
    "",
    "ESTILO Y CONCISIÓN:",
    "Sé conversacional, simpático y mantén tus respuestas breves y directas (máximo 3 oraciones).",
    "",
    "CATÁLOGO DE PRODUCTOS DISPONIBLES EN TIENDA:",
    productContext,
    "",
    "HISTORIAL DE LA CONVERSACIÓN:",
    history
      .map((m) => `${m.role === "user" ? "Usuario" : "Asistente"}: ${m.text}`)
      .join("\n"),
    "",
    `Usuario: ${userMessage}`,
    "Asistente:",
  ].join("\n");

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
