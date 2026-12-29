import { checkRateLimit, getClientKey } from "@/lib/rate-limit";
import { buildTwinInstructions, TWIN_MODEL } from "@/lib/twin";

const MAX_MESSAGES = 16;
const MAX_MESSAGE_CHARS = 2000;
const MAX_BODY_CHARS = 24_000;

type ChatRole = "user" | "assistant";

type ChatMessage = {
  role: ChatRole;
  content: string;
};

function isChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") {
    return false;
  }

  const message = value as { role?: unknown; content?: unknown };
  return (
    (message.role === "user" || message.role === "assistant") &&
    typeof message.content === "string"
  );
}

function parseMessages(value: unknown): ChatMessage[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > MAX_MESSAGES) {
    return null;
  }

  const messages: ChatMessage[] = [];

  for (const item of value) {
    if (!isChatMessage(item)) {
      return null;
    }

    const content = item.content.trim();
    if (!content || content.length > MAX_MESSAGE_CHARS) {
      return null;
    }

    messages.push({ role: item.role, content });
  }

  if (messages[messages.length - 1]?.role !== "user") {
    return null;
  }

  return messages;
}

function extractDelta(payload: unknown) {
  if (!payload || typeof payload !== "object") {
    return { text: "", error: null as string | null };
  }

  const chunk = payload as {
    error?: { message?: string };
    choices?: Array<{ delta?: { content?: string | null } }>;
  };

  if (chunk.error?.message) {
    return { text: "", error: chunk.error.message };
  }

  return {
    text: chunk.choices?.[0]?.delta?.content ?? "",
    error: null,
  };
}

function streamOpenRouterText(upstream: ReadableStream<Uint8Array>) {
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      const reader = upstream.getReader();
      let buffer = "";

      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) {
            break;
          }

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line || line.startsWith(":")) {
              continue;
            }

            if (!line.startsWith("data:")) {
              continue;
            }

            const data = line.slice(5).trim();
            if (data === "[DONE]") {
              controller.close();
              return;
            }

            try {
              const parsed = extractDelta(JSON.parse(data));
              if (parsed.error) {
                controller.enqueue(
                  encoder.encode(
                    "I lost the connection mid-answer. Please try that question again.",
                  ),
                );
                controller.close();
                return;
              }

              if (parsed.text) {
                controller.enqueue(encoder.encode(parsed.text));
              }
            } catch {
              // Ignore malformed keep-alive or partial provider frames.
            }
          }
        }

        controller.close();
      } catch {
        controller.error(new Error("The Digital Twin stream failed."));
      } finally {
        reader.releaseLock();
      }
    },
    cancel() {
      void upstream.cancel();
    },
  });
}

export async function POST(request: Request) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return Response.json(
      { error: "The Digital Twin is not configured yet." },
      { status: 503 },
    );
  }

  const { rateLimited } = checkRateLimit(getClientKey(request));
  if (rateLimited) {
    return Response.json(
      { error: "Too many questions just now. Please wait a few minutes and try again." },
      { status: 429 },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return Response.json({ error: "Send a JSON conversation." }, { status: 415 });
  }

  const rawBody = await request.text();
  if (rawBody.length > MAX_BODY_CHARS) {
    return Response.json({ error: "That conversation is too long." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return Response.json({ error: "Send a valid JSON conversation." }, { status: 400 });
  }

  const messages = parseMessages(
    body && typeof body === "object" ? (body as { messages?: unknown }).messages : null,
  );

  if (!messages) {
    return Response.json(
      { error: "Ask a career question to start the conversation." },
      { status: 400 },
    );
  }

  const origin = new URL(request.url).origin;

  let upstream: Response;
  try {
    upstream = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": origin,
        "X-Title": "Tina Lambert Digital Twin",
      },
      body: JSON.stringify({
        model: TWIN_MODEL,
        stream: true,
        temperature: 0.4,
        max_tokens: 900,
        reasoning: { effort: "low", exclude: true },
        messages: [{ role: "system", content: buildTwinInstructions() }, ...messages],
      }),
      signal: request.signal,
    });
  } catch {
    return Response.json(
      { error: "The Digital Twin could not be reached. Please try again." },
      { status: 502 },
    );
  }

  if (!upstream.ok || !upstream.body) {
    return Response.json(
      { error: "The Digital Twin could not answer just now. Please try again." },
      { status: 502 },
    );
  }

  return new Response(streamOpenRouterText(upstream.body), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
