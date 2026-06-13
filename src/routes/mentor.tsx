import { createFileRoute } from "@tanstack/react-router";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useEffect, useRef, useState } from "react";
import { Bot, Send, Trash2, User as UserIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import ReactMarkdown from "react-markdown";

export const Route = createFileRoute("/mentor")({
  head: () => ({
    meta: [
      { title: "AI Mentor — NayePankh Foundation" },
      { name: "description", content: "Chat with NayePankh's 24/7 AI mentor for career, internship and learning guidance." },
      { property: "og:title", content: "AI Student Mentor" },
      { property: "og:description", content: "Your personal AI career mentor, available 24/7." },
    ],
  }),
  component: Mentor,
});

const STORAGE_KEY = "nayepankh.mentor.messages";

const suggestions = [
  "What should I learn for an ML internship?",
  "Build me a 12-week roadmap for full-stack web dev.",
  "How do I make my GitHub portfolio stand out?",
  "Suggest 3 beginner-friendly AI project ideas.",
];

function Mentor() {
  const [initial, setInitial] = useState<UIMessage[] | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      setInitial(raw ? (JSON.parse(raw) as UIMessage[]) : []);
    } catch { setInitial([]); }
  }, []);

  if (initial === null) {
    return <div className="flex h-[70dvh] items-center justify-center"><Loader2 className="h-6 w-6 animate-spin text-primary" /></div>;
  }
  return <Chat initial={initial} />;
}

function Chat({ initial }: { initial: UIMessage[] }) {
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const { messages, sendMessage, status, setMessages } = useChat({
    id: "mentor-single",
    messages: initial,
    transport: new DefaultChatTransport({ api: "/api/chat" }),
    onError: (e) => console.error(e),
  });

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(messages)); } catch {}
  }, [messages]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  useEffect(() => { inputRef.current?.focus(); }, []);

  const submit = async () => {
    const text = input.trim();
    if (!text || status === "submitted" || status === "streaming") return;
    setInput("");
    await sendMessage({ text });
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const clear = () => { setMessages([]); localStorage.removeItem(STORAGE_KEY); };

  return (
    <div className="container-px mx-auto max-w-4xl py-10">
      <div className="mb-6 flex items-end justify-between gap-3">
        <div>
          <Badge variant="outline" className="mb-2 rounded-full"><Bot className="mr-1 h-3 w-3 text-primary" /> AI Mentor</Badge>
          <h1 className="font-display text-3xl font-extrabold">Talk to your AI Mentor</h1>
          <p className="mt-1 text-sm text-muted-foreground">Ask about careers, internships, projects or any technical topic.</p>
        </div>
        {messages.length > 0 && (
          <Button variant="outline" size="sm" onClick={clear}><Trash2 className="mr-1 h-4 w-4" /> Clear</Button>
        )}
      </div>

      <div className="glass flex h-[65dvh] flex-col rounded-3xl shadow-soft">
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.length === 0 && (
            <div className="grid h-full place-items-center text-center">
              <div className="max-w-md">
                <div className="mx-auto mb-3 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-soft">
                  <Bot className="h-7 w-7" />
                </div>
                <h3 className="font-display text-lg font-semibold">How can I help you grow today?</h3>
                <p className="mt-1 text-sm text-muted-foreground">Try one of these:</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {suggestions.map((s) => (
                    <button key={s} onClick={() => sendMessage({ text: s })} className="rounded-full border bg-card px-3 py-1.5 text-xs text-foreground hover:border-primary hover:text-primary transition-colors">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {messages.map((m) => {
            const text = m.parts.map((p) => (p.type === "text" ? p.text : "")).join("");
            const isUser = m.role === "user";
            return (
              <div key={m.id} className={`flex gap-3 ${isUser ? "flex-row-reverse" : ""}`}>
                <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${isUser ? "bg-primary text-primary-foreground" : "bg-gradient-primary text-primary-foreground"}`}>
                  {isUser ? <UserIcon className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${isUser ? "bg-primary text-primary-foreground" : "bg-card border"}`}>
                  {isUser ? (
                    <p className="whitespace-pre-wrap">{text}</p>
                  ) : (
                    <article className="prose prose-sm max-w-none dark:prose-invert"><ReactMarkdown>{text || "…"}</ReactMarkdown></article>
                  )}
                </div>
              </div>
            );
          })}
          {(status === "submitted" || status === "streaming") && messages[messages.length - 1]?.role === "user" && (
            <div className="flex gap-3">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-primary text-primary-foreground"><Bot className="h-4 w-4" /></div>
              <div className="rounded-2xl border bg-card px-4 py-2.5 text-sm text-muted-foreground">Thinking…</div>
            </div>
          )}
        </div>

        <form onSubmit={(e) => { e.preventDefault(); submit(); }} className="border-t bg-background/60 p-3">
          <div className="flex items-end gap-2">
            <Textarea
              ref={inputRef}
              rows={1}
              placeholder="Ask anything…"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }}
              className="min-h-10 resize-none"
            />
            <Button type="submit" disabled={!input.trim() || status === "submitted" || status === "streaming"} className="bg-gradient-primary text-primary-foreground">
              {status === "streaming" || status === "submitted" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
