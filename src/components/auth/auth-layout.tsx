"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Brain } from "lucide-react";

export function AuthLayout({
  children,
  title,
  subtitle,
}: {
  children: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="gradient-hero hidden lg:flex flex-col justify-between p-12">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <span className="text-2xl font-bold text-white">ALMA</span>
        </Link>
        <div>
          <h2 className="text-3xl font-bold text-white leading-tight">
            Uma IA com alma para transformar o futuro dos estudantes.
          </h2>
          <p className="mt-4 text-slate-300">
            Previsão acadêmica, mentoria adaptativa e dashboards inteligentes em uma única plataforma.
          </p>
        </div>
        <p className="text-sm text-slate-400">© 2026 ALMA EdTech — Protótipo</p>
      </div>
      <div className="flex items-center justify-center p-6 lg:p-12 bg-[var(--background)]">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden mb-8 flex items-center gap-2">
            <Brain className="h-8 w-8 text-violet-500" />
            <span className="text-2xl font-bold">ALMA</span>
          </div>
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="mt-2 text-[var(--muted-foreground)]">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </motion.div>
      </div>
    </div>
  );
}
