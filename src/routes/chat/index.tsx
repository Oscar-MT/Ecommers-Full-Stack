import { MessageCircle, Send, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useFetcher } from "react-router";

import { Button } from "@/components/ui";
import { formatPrice } from "@/lib/utils";

type ChatProduct = {
  id: number;
  title: string;
  price: number;
  link: string;
};

type ChatResponse = {
  success: boolean;
  reply: string;
  products: ChatProduct[];
};

type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  text: string;
  products?: ChatProduct[];
};

const INITIAL_MESSAGE: ChatMessage = {
  id: 1,
  role: "assistant",
  text: "Hola, puedo ayudarte a encontrar productos. Escribe lo que buscas.",
};

export default function ChatWidget() {
  const fetcher = useFetcher<ChatResponse>();

  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);

  const isSubmitting = fetcher.state !== "idle";

  const canSubmit = useMemo(() => {
    return inputValue.trim().length >= 2 && !isSubmitting;
  }, [inputValue, isSubmitting]);

  useEffect(() => {
    if (!fetcher.data) {
      return;
    }

    setMessages((previousMessages) => [
      ...previousMessages,
      {
        id: Date.now(),
        role: "assistant",
        text: fetcher.data.reply,
        products: fetcher.data.products,
      },
    ]);
  }, [fetcher.data]);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedValue = inputValue.trim();

    if (trimmedValue.length < 2 || isSubmitting) {
      return;
    }

    setMessages((previousMessages) => [
      ...previousMessages,
      {
        id: Date.now() - 1,
        role: "user",
        text: trimmedValue,
      },
    ]);

    fetcher.submit({ message: trimmedValue }, { method: "post", action: "/chat/message" });
    setInputValue("");
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen ? (
        <div className="w-[22rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-border bg-background shadow-xl">
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <p className="text-sm font-semibold">Asistente de tienda</p>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-md p-1 text-muted-foreground hover:bg-muted-background"
              aria-label="Cerrar chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-80 space-y-3 overflow-y-auto bg-muted-background/50 p-3">
            {messages.map((message) => (
              <div
                key={message.id}
                className={message.role === "user" ? "text-right" : "text-left"}
              >
                <div
                  className={
                    message.role === "user"
                      ? "inline-block max-w-[90%] rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground"
                      : "inline-block max-w-[90%] rounded-lg border border-border bg-background px-3 py-2 text-sm"
                  }
                >
                  {message.text}
                </div>

                {message.products && message.products.length > 0 ? (
                  <ul className="mt-2 space-y-1 text-left">
                    {message.products.map((product) => (
                      <li key={product.id}>
                        <Link
                          to={product.link}
                          className="block rounded-md border border-border bg-background px-2 py-1 text-xs hover:bg-muted-background"
                        >
                          <span className="font-medium">{product.title}</span>
                          <span className="ml-2 text-muted-foreground">
                            {formatPrice(product.price)}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}

            {isSubmitting ? (
              <p className="text-xs text-muted-foreground">Buscando productos...</p>
            ) : null}
          </div>

          <fetcher.Form onSubmit={onSubmit} className="flex gap-2 border-t border-border p-3">
            <input
              value={inputValue}
              onChange={(event) => setInputValue(event.target.value)}
              placeholder="Ejemplo: polo negro"
              className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm outline-none focus:border-accent-foreground"
              maxLength={500}
              aria-label="Mensaje para el chat"
            />
            <Button type="submit" disabled={!canSubmit} size="icon" aria-label="Enviar">
              <Send className="h-4 w-4" />
            </Button>
          </fetcher.Form>
        </div>
      ) : null}

      {!isOpen ? (
        <Button
          type="button"
          onClick={() => setIsOpen(true)}
          className="rounded-full shadow-lg"
          size="icon"
          aria-label="Abrir chat"
        >
          <MessageCircle className="h-5 w-5" />
        </Button>
      ) : null}
    </div>
  );
}
