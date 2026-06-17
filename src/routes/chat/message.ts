import { z } from "zod";

import { Product } from "@/models/product.model";
import { generateChatReply } from "@/services/chat.service.server";
import {
  getAllProductsForChat,
  getProductsByIds,
} from "@/services/product.service";

const ChatMessageSchema = z.object({
  message: z.string().trim().min(2).max(500),
  history: z.string().optional(),
});

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();

  const parsedData = ChatMessageSchema.safeParse({
    message: String(formData.get("message") || ""),
    history: formData.get("history")
      ? String(formData.get("history"))
      : undefined,
  });

  if (!parsedData.success) {
    return Response.json(
      {
        success: false,
        reply: "Escribe una consulta de al menos 2 caracteres.",
        products: [],
      },
      { status: 400 }
    );
  }

  try {
    let parsedHistory = [];
    if (parsedData.data.history) {
      try {
        parsedHistory = JSON.parse(parsedData.data.history);
      } catch (e) {
        console.error("Error al parsear el historial del chat", e);
      }
    }

    const allProducts = await getAllProductsForChat();

    const reply = await generateChatReply({
      userMessage: parsedData.data.message,
      products: allProducts,
      history: parsedHistory,
    });

    // Extraer IDs de productos de los enlaces en formato /products/ID
    const linkRegex = /\/products\/(\d+)/g;
    const matches = [...reply.matchAll(linkRegex)];
    const productIds = Array.from(
      new Set(matches.map((match) => parseInt(match[1], 10)))
    ).filter((id) => !isNaN(id));

    let recommendedProducts: Product[] = [];
    if (productIds.length > 0) {
      recommendedProducts = await getProductsByIds(productIds);
    }

    const productsWithLinks = recommendedProducts.map((product) => ({
      id: product.id,
      title: product.title,
      price: product.price,
      imgSrc: product.imgSrc,
      link: `/products/${product.id}`,
    }));

    return Response.json({
      success: true,
      reply,
      products: productsWithLinks,
    });
  } catch (error) {
    console.error("Error procesando el chat", error);

    return Response.json(
      {
        success: false,
        reply:
          "No pude procesar tu consulta en este momento. Intenta nuevamente.",
        products: [],
      },
      { status: 500 }
    );
  }
}
