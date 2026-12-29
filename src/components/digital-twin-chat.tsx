"use client";

import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react";
import { site, twinPrompts } from "@/lib/content";

type ChatRole = "user" | "assistant";

type ChatMessage = {
  id: string;
  role: ChatRole;
  content: string;
};

function createId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function toPlainText(value: string) {
  return value
    .replace(/\*\*(.*?)\*\*/g, "$1")
    .replace(/__(.*?)__/g, "$1")
    .replace(/^\s*[-*]\s+/gm, "")
    .replace(/\*(.*?)\*/g, "$1");
}

export function DigitalTwinChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const node = scrollerRef.current;
    if (node) {
      node.scrollTop = node.scrollHeight;
    }
  }, [messages, pending]);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  async function send(content: string) {
    const question = content.trim();
    if (!question || pending) {
      return;
    }

    const userMessage: ChatMessage = {
      id: createId(),
      role: "user",
      content: question,
    };
    const assistantId = createId();
    const nextMessages = [...messages, userMessage];

    setMessages([...nextMessages, { id: assistantId, role: "assistant", content: "" }]);
    setDraft("");
    setError(null);
    setPending(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/twin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map(({ role, content: text }) => ({
            role,
            content: text,
          })),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as
          | { error?: string }
          | null;
        throw new Error(payload?.error || "The Digital Twin could not answer just now.");
      }

      if (!response.body) {
        throw new Error("The Digital Twin returned an empty reply.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let assembled = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          break;
        }

        assembled += decoder.decode(value, { stream: true });
        const snapshot = assembled;
        setMessages((current) =>
          current.map((message) =>
            message.id === assistantId ? { ...message, content: snapshot } : message,
          ),
        );
      }

      assembled += decoder.decode();
      if (!assembled.trim()) {
        throw new Error("The Digital Twin returned an empty reply.");
      }

      setMessages((current) =>
        current.map((message) =>
          message.id === assistantId ? { ...message, content: assembled } : message,
        ),
      );
    } catch (reason) {
      if (controller.signal.aborted) {
        return;
      }

      const message =
        reason instanceof Error
          ? reason.message
          : "The Digital Twin could not answer just now.";
      setError(message);
      setMessages((current) => current.filter((item) => item.id !== assistantId));
    } finally {
      setPending(false);
      abortRef.current = null;
    }
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(draft);
  }

  function onKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void send(draft);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <aside className="frame h-fit p-6">
        <p className="kicker">Digital Twin</p>
        <div className="mt-5 grid h-14 w-14 place-items-center border border-line-strong bg-ink font-display text-lg tracking-tight">
          TL
        </div>
        <h2 className="mt-5 font-display text-3xl tracking-tight">{site.name}</h2>
        <p className="mt-2 text-bone-dim">{site.role}</p>
        <dl className="mt-6 space-y-4 text-sm">
          <div>
            <dt className="text-muted">Clearance</dt>
            <dd className="mt-1">{site.clearance}</dd>
          </div>
          <div>
            <dt className="text-muted">Base</dt>
            <dd className="mt-1">{site.location}</dd>
          </div>
          <div>
            <dt className="text-muted">Status</dt>
            <dd className="mt-1">{site.availability}</dd>
          </div>
        </dl>
        <p className="mt-6 text-sm leading-6 text-muted">
          Answers stay grounded in the published career profile. For résumés or a
          live conversation, write directly.
        </p>
        <a href={`mailto:${site.email}`} className="btn btn-ghost mt-6 w-full">
          Email Tina
        </a>
      </aside>

      <section className="frame flex min-h-[34rem] flex-col">
        <div className="border-b border-line px-5 py-4 sm:px-6">
          <p className="kicker">Conversation</p>
          <p className="mt-2 text-sm text-bone-dim">
            Ask about roles, training, production work, or the kind of team I want next.
          </p>
        </div>

        <div
          ref={scrollerRef}
          className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6"
          aria-live="polite"
        >
          {messages.length === 0 ? (
            <div className="space-y-5">
              <p className="serif text-2xl italic leading-snug text-bone">
                I can walk you through the path from operations and film production
                to full stack software.
              </p>
              <div className="flex flex-wrap gap-2">
                {twinPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    className="border border-line-strong px-3 py-2 text-left text-sm text-bone-dim transition hover:border-bone hover:text-bone"
                    onClick={() => void send(prompt)}
                    disabled={pending}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <article
                key={message.id}
                className={`max-w-[42rem] border px-4 py-3 ${
                  message.role === "user"
                    ? "ml-auto border-line-strong bg-panel-2"
                    : "border-line bg-ink-2"
                }`}
              >
                <p className="kicker text-[0.62rem]">
                  {message.role === "user" ? "You" : "Digital Twin"}
                </p>
                <p className="mt-2 whitespace-pre-wrap leading-7 text-bone-dim">
                  {toPlainText(message.content) || (pending ? "Thinking…" : "")}
                </p>
              </article>
            ))
          )}
        </div>

        <form onSubmit={onSubmit} className="border-t border-line p-4 sm:p-5">
          {error ? (
            <p className="mb-3 text-sm text-signal" role="alert">
              {error}
            </p>
          ) : null}
          <label htmlFor="twin-question" className="sr-only">
            Ask the Digital Twin a career question
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <textarea
              id="twin-question"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onKeyDown}
              rows={2}
              maxLength={2000}
              placeholder="Ask about my career…"
              className="min-h-16 flex-1 resize-none border border-line bg-ink px-4 py-3 text-bone outline-none placeholder:text-muted focus:border-line-strong"
              disabled={pending}
            />
            <button
              type="submit"
              className="btn btn-primary sm:self-end"
              disabled={pending || !draft.trim()}
            >
              {pending ? "Answering" : "Send"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
