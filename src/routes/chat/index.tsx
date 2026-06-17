import {
  Bot,
  ChevronRight,
  MessageCircle,
  Send,
  ShoppingBag,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useFetcher } from "react-router";

import { Button } from "@/components/ui";
import { formatPrice } from "@/lib/utils";

type ChatProduct = {
  id: number;
  title: string;
  price: number;
  imgSrc?: string;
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
  text: "¡Hola! Soy el asistente de Full Stock. Te puedo sugerir polos, tazas o stickers de programación. ¿En qué te puedo ayudar hoy?",
};

const SUGGESTIONS = [
  { label: "🛍️ Ver polos", text: "Quiero ver los polos que tienen" },
  { label: "☕ Tazas dev", text: "Muéstrame las tazas disponibles" },
  { label: "✨ Stickers", text: "Qué stickers tienen en la tienda?" },
  { label: "🚚 Envíos", text: "¿Cuáles son las políticas de envío?" },
];

export default function ChatWidget() {
  const fetcher = useFetcher<ChatResponse>();

  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isSubmitting, isOpen]);

  function handleSendText(text: string) {
    if (isSubmitting) return;

    setMessages((previousMessages) => [
      ...previousMessages,
      {
        id: Date.now() - 1,
        role: "user",
        text,
      },
    ]);

    const history = messages.map((m) => ({ role: m.role, text: m.text }));
    fetcher.submit(
      {
        message: text,
        history: JSON.stringify(history),
      },
      { method: "post", action: "/chat/message" }
    );
  }

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedValue = inputValue.trim();

    if (trimmedValue.length < 2 || isSubmitting) {
      return;
    }

    handleSendText(trimmedValue);
    setInputValue("");
  }

  const renderMessageText = (text: string) => {
    const parts = [];
    let lastIndex = 0;
    let match;
    const regex = /\[([^\]]+)\]\(([^)]+)\)/g;

    while ((match = regex.exec(text)) !== null) {
      const matchIndex = match.index;
      if (matchIndex > lastIndex) {
        parts.push(text.substring(lastIndex, matchIndex));
      }

      const linkText = match[1];
      const linkUrl = match[2];

      if (linkUrl.startsWith("/")) {
        parts.push(
          <Link
            key={matchIndex}
            to={linkUrl}
            className="text-accent-11 font-semibold underline hover:text-accent-10 transition-colors"
          >
            {linkText}
          </Link>
        );
      } else {
        parts.push(
          <a
            key={matchIndex}
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent-11 font-semibold underline hover:text-accent-10 transition-colors"
          >
            {linkText}
          </a>
        );
      }

      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push(text.substring(lastIndex));
    }

    return parts.length > 0 ? parts : text;
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3 font-sans">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .chat-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .chat-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .chat-scrollbar::-webkit-scrollbar-thumb {
          background: var(--neutral-4);
          border-radius: 99px;
        }
        .chat-scrollbar::-webkit-scrollbar-thumb:hover {
          background: var(--neutral-6);
        }
      `,
        }}
      />

      {isOpen ? (
        <div className="flex w-[24rem] max-w-[calc(100vw-2rem)] h-[32rem] flex-col overflow-hidden rounded-2xl border border-border bg-background/95 shadow-2xl backdrop-blur-md transition-all duration-300">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-background/85 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-primary-background text-primary-foreground font-semibold">
                <Bot className="h-4.5 w-4.5" />
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-emerald-500 animate-pulse"></span>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground leading-tight">
                  Asistente Full Stock
                </p>
                <p className="text-[10px] text-muted-foreground font-medium">
                  En línea para ayudarte
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted-background transition-colors"
              aria-label="Cerrar chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 space-y-4 overflow-y-auto bg-muted-background/20 p-4 chat-scrollbar">
            {messages.map((message) => (
              <div
                key={message.id}
                className={
                  message.role === "user"
                    ? "flex justify-end pl-10"
                    : "flex flex-col gap-1.5 pr-10 text-left"
                }
              >
                <div
                  className={
                    message.role === "user"
                      ? "inline-block rounded-2xl rounded-tr-none bg-primary-background px-4 py-2.5 text-sm text-primary-foreground shadow-sm break-words"
                      : "inline-block rounded-2xl rounded-tl-none border border-border/40 bg-background px-4 py-2.5 text-sm text-foreground shadow-sm break-words"
                  }
                >
                  {message.role === "user"
                    ? message.text
                    : renderMessageText(message.text)}
                </div>

                {message.role === "assistant" &&
                message.products &&
                message.products.length > 0 ? (
                  <div className="mt-1.5 space-y-2">
                    <p className="text-[10px] font-bold text-muted-foreground tracking-wider uppercase">
                      Recomendaciones:
                    </p>
                    <div className="grid gap-2">
                      {message.products.map((product) => (
                        <Link
                          key={product.id}
                          to={product.link}
                          className="flex items-center gap-3 rounded-xl border border-border bg-background p-2 transition-all hover:border-accent-9 hover:shadow-md hover:bg-muted-background/30 group"
                        >
                          {product.imgSrc ? (
                            <img
                              src={product.imgSrc}
                              alt={product.title}
                              className="h-10 w-10 shrink-0 rounded-lg object-cover bg-muted-background"
                            />
                          ) : (
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted-background text-muted-foreground">
                              <ShoppingBag className="h-5 w-5" />
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-semibold text-foreground truncate group-hover:text-accent-11 transition-colors">
                              {product.title}
                            </p>
                            <p className="text-[11px] text-muted-foreground font-medium">
                              {formatPrice(product.price)}
                            </p>
                          </div>
                          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-accent-11 group-hover:translate-x-0.5 transition-all" />
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            ))}

            {isSubmitting ? (
              <div className="flex items-center gap-2 pr-10 text-left">
                <div className="inline-block rounded-2xl rounded-tl-none border border-border/40 bg-background px-4 py-3 shadow-sm">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60"
                      style={{ animationDelay: "0ms" }}
                    ></span>
                    <span
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60"
                      style={{ animationDelay: "150ms" }}
                    ></span>
                    <span
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60"
                      style={{ animationDelay: "300ms" }}
                    ></span>
                  </div>
                </div>
              </div>
            ) : null}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Chips */}
          <div className="flex gap-1.5 overflow-x-auto px-4 pb-2 pt-2 bg-muted-background/10 border-t border-border/30 chat-scrollbar shrink-0">
            {SUGGESTIONS.map((sug, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSendText(sug.text)}
                disabled={isSubmitting}
                className="shrink-0 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-muted-foreground hover:bg-muted-background hover:text-foreground transition-colors disabled:opacity-50"
              >
                {sug.label}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <fetcher.Form
            onSubmit={onSubmit}
            className="border-t border-border bg-background p-3 shrink-0"
          >
            <div className="flex gap-2">
              <input
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                placeholder="Haz una pregunta..."
                className="flex-1 h-9 rounded-xl border border-border bg-background px-3 py-1.5 text-xs outline-none transition-all focus:border-accent-9 focus:ring-1 focus:ring-accent-9 placeholder:text-muted-foreground"
                maxLength={500}
                aria-label="Mensaje para el chat"
                disabled={isSubmitting}
              />
              <Button
                type="submit"
                disabled={!canSubmit}
                variant="default"
                size="icon"
                className="h-9 w-9 rounded-xl shadow-sm hover:scale-105 active:scale-95 transition-transform"
                aria-label="Enviar"
              >
                <Send className="h-3.5 w-3.5" />
              </Button>
            </div>
          </fetcher.Form>
        </div>
      ) : null}

      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-background text-primary-foreground shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 hover:shadow-primary-background/30"
          aria-label="Abrir chat"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      ) : null}
    </div>
  );
}
