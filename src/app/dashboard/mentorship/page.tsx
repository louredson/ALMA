"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, Bot } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { chatMessages, currentStudent } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const suggestions = [
  "Monte um cronograma de revisão para esta semana",
  "Quais matérias preciso priorizar?",
  "Sugira pausas para hoje",
  "Como melhorar minha participação?",
];

export default function MentorshipPage() {
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages((prev) => [
      ...prev,
      { role: "user" as const, content: input },
      {
        role: "assistant" as const,
        content:
          "Entendi! Com base no seu desempenho, sugiro dedicar 45 min a Estruturas de Dados hoje às 19h e fazer uma pausa de 15 min às 20h30. Quer que eu adicione ao seu calendário?",
      },
    ]);
    setInput("");
  };

  return (
    <DashboardShell role="student" userName={currentStudent.name} userAvatar={currentStudent.avatar} subtitle="Mentoria IA — seu mentor adaptativo">
      <div className="flex h-[calc(100vh-8rem)] flex-col rounded-2xl border border-[var(--border)] bg-[var(--card)] overflow-hidden">
        <div className="border-b border-[var(--border)] bg-gradient-to-r from-violet-500/10 to-blue-500/10 px-6 py-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500">
            <Bot className="h-5 w-5 text-white" />
          </div>
          <div>
            <h2 className="font-semibold flex items-center gap-2">
              ALMA Mentora
              <Sparkles className="h-4 w-4 text-violet-500" />
            </h2>
            <p className="text-xs text-[var(--muted-foreground)]">Online · Respostas personalizadas</p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin">
          <AnimatePresence>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "max-w-[85%] rounded-2xl px-4 py-3 text-sm",
                    msg.role === "user"
                      ? "bg-violet-600 text-white rounded-br-md"
                      : "bg-[var(--muted)] rounded-bl-md"
                  )}
                >
                  {msg.content}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="border-t border-[var(--border)] p-4">
          <div className="flex flex-wrap gap-2 mb-3">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => setInput(s)}
                className="rounded-full border border-[var(--border)] px-3 py-1 text-xs hover:bg-[var(--muted)] transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Pergunte à ALMA..."
              className="flex-1"
            />
            <Button onClick={sendMessage} size="icon">
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
