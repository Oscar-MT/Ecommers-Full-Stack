import { z } from "zod";

import { generateChatReply } from "@/services/chat.service.server";
import { searchProductsByText } from "@/services/product.service";

const ChatMessageSchema = z.object({
  message: z.string().trim().min(2).max(500),
});

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();

  const parsedData = ChatMessageSchema.safeParse({
    message: String(formData.get("message") || ""),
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
    const products = await searchProductsByText(parsedData.data.message, 5);

    if (!products.length) {
      return Response.json({
        success: true,
        reply:
          "No encontré coincidencias por ahora. Prueba con otra palabra como 'polo', 'taza' o 'sticker'.",
        products: [],
      });
    }

    const reply = await generateChatReply({
      userMessage: parsedData.data.message,
      products,
    });

    const productsWithLinks = products.map((product) => ({
      id: product.id,
      title: product.title,
      price: product.price,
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
        reply: "No pude procesar tu consulta en este momento. Intenta nuevamente.",
        products: [],
      },
      { status: 500 }
    );
  }
}
