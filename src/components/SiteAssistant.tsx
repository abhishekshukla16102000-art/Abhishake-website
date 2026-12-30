"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { LoaderCircle } from "lucide-react";

type Variant = "general" | "sps";
type Source = { title: string; href: string };
type ChatMessage = {
  id: number;
  role: "assistant" | "visitor";
  text: string;
  sources?: Source[];
};

const avatar = "/profile_navy_chin.png";

const suggestions: Record<Variant, string[]> = {
  general: [
    "What services does Abhishek offer?",
    "Tell me about his experience",
    "How can I contact Abhishek?",
  ],
  sps: [
    "What BPO services does SPS offer?",
    "Can you support USA, Canada and UK projects?",
    "Can I discuss consulting with Abhishek?",
  ],
};

export default function SiteAssistant({ variant = "general" }: { variant?: Variant }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isBusy, setIsBusy] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      role: "assistant",
      text: variant === "sps"
        ? "Hello! I'm the SPS Nexus Tech website assistant. Ask me about human-led support, project assessment, USA, Canada and UK enquiries, or founder-led CX and operations consulting."
        : "Hello! I'm the website assistant. Ask me about Abhishek's work, services, experience or SPS Nexus Tech.",
    },
  ]);
  const [nextId, setNextId] = useState(2);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isOpen, isBusy]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  async function sendMessage(value: string) {
    const question = value.trim();
    if (!question || isBusy) return;

    const visitorId = nextId;
    const assistantId = nextId + 1;
    setNextId((current) => current + 2);
    setInput("");
    setIsBusy(true);
    setMessages((current) => [
      ...current,
      { id: visitorId, role: "visitor", text: question },
    ]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, variant }),
      });

      const payload = await response.json().catch(() => null) as
        | { answer?: unknown; sources?: unknown; error?: unknown }
        | null;

      if (!response.ok) {
        const message = typeof payload?.error === "string"
          ? payload.error
          : "The assistant could not answer just now. Please try again.";
        throw new Error(message);
      }

      const answer = typeof payload?.answer === "string" ? payload.answer.trim() : "";
      if (!answer) {
        throw new Error("The assistant returned an empty answer. Please try again.");
      }

      const sources = Array.isArray(payload?.sources)
        ? payload.sources.filter((item): item is Source =>
            Boolean(item) &&
            typeof item === "object" &&
            typeof (item as Source).title === "string" &&
            typeof (item as Source).href === "string"
          ).slice(0, 3)
        : [];

      setMessages((current) => [
        ...current,
        { id: assistantId, role: "assistant", text: answer, sources },
      ]);
    } catch {
      setMessages((current) => [
        ...current,
        {
          id: assistantId,
          role: "assistant",
          text: "I couldn't reach the website information service just now. Please try again, or contact our team directly using the links below.",
          sources: [
            { title: "SPS Nexus Tech project enquiry", href: "/customer-support-outsourcing#project-enquiry" },
            { title: "Email our team", href: "mailto:abhishek@iabhishekshukla.com" },
          ],
        },
      ]);
    } finally {
      setIsBusy(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  const title = variant === "sps" ? "SPS NEXUS TECH" : "Abhishek Shukla";

  return (
    <div className="fixed bottom-4 right-4 z-[90] font-sans sm:bottom-6 sm:right-6">
      {isOpen && (
        <section
          aria-label={title + " assistant"}
          className="mb-3 flex h-[min(650px,calc(100dvh-112px))] w-[min(410px,calc(100vw-32px))] flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-950/25"
        >
          <header className="flex items-center gap-3 bg-slate-950 px-5 py-4 text-white">
            <img
              src={avatar}
              alt="Abhishek Shukla"
              className="h-11 w-11 shrink-0 rounded-full border-2 border-sky-300 object-cover object-top"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{title}</p>
              <p className="mt-1 text-xs text-slate-300">
                {variant === "sps" ? "Outsourcing and project information" : "Website assistant"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-xl leading-none text-white transition hover:bg-white/10"
              aria-label="Close chat"
            >
              ×
            </button>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 px-4 py-4" aria-live="polite">
            {messages.map((message) => (
              <div key={message.id} className={message.role === "visitor" ? "flex justify-end" : "flex items-start justify-start gap-2"}>
                {message.role === "assistant" && (
                  <img
                    src={avatar}
                    alt=""
                    aria-hidden="true"
                    className="mt-1 h-8 w-8 shrink-0 rounded-full border border-slate-200 object-cover object-top"
                  />
                )}
                <div
                  className={
                    message.role === "visitor"
                      ? "max-w-[88%] rounded-2xl rounded-br-md bg-slate-900 px-4 py-3 text-sm leading-6 text-white"
                      : "max-w-[88%] rounded-2xl rounded-bl-md border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700 shadow-sm"
                  }
                >
                  <p className="whitespace-pre-wrap">{message.text}</p>
                  {message.sources && message.sources.length > 0 && (
                    <div className="mt-3 flex flex-col items-start gap-2 border-t border-slate-100 pt-3">
                      {message.sources.map((source) => (
                        <a
                          key={source.href + source.title}
                          href={source.href}
                          className="text-xs font-semibold text-sky-800 underline decoration-sky-200 underline-offset-4 transition hover:text-sky-600"
                        >
                          {source.title} →
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isBusy && (
              <div className="ml-10 flex items-center gap-2 text-xs font-medium text-slate-500" role="status">
                <LoaderCircle size={15} className="animate-spin" />
                Checking SPS Nexus Tech information...
              </div>
            )}

            {messages.length === 1 && !isBusy && (
              <div className="ml-10 flex flex-wrap gap-2 pt-1">
                {suggestions[variant].map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => void sendMessage(suggestion)}
                    disabled={isBusy}
                    className="rounded-full border border-slate-200 bg-white px-3 py-2 text-left text-xs font-medium text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 disabled:opacity-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={handleSubmit} className="border-t border-slate-200 bg-white p-3">
            <div className="flex items-center gap-2 rounded-2xl border border-slate-300 bg-white p-1.5 focus-within:border-sky-500 focus-within:ring-2 focus-within:ring-sky-100">
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about services or a project..."
                aria-label="Ask a question"
                autoComplete="off"
                className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                maxLength={500}
                disabled={isBusy}
              />
              <button
                type="submit"
                disabled={!input.trim() || isBusy}
                className="rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {isBusy ? "Sending..." : "Send"}
              </button>
            </div>
          </form>
        </section>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close website assistant" : "Open website assistant"}
          className="inline-flex items-center gap-2 rounded-full bg-slate-950 py-2 pl-2 pr-5 text-sm font-semibold text-white shadow-xl shadow-slate-950/20 transition hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus:ring-4 focus:ring-sky-200"
        >
          <img
            src={avatar}
            alt=""
            aria-hidden="true"
            className="h-9 w-9 rounded-full border-2 border-sky-300 object-cover object-top"
          />
          {isOpen ? "Close chat" : "Ask SPS"}
        </button>
      </div>
    </div>
  );
}
