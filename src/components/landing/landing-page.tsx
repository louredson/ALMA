"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  Brain,
  TrendingUp,
  Users,
  Shield,
  Sparkles,
  BarChart3,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { landingStats, testimonials } from "@/lib/mock-data";
import { useEffect, useState } from "react";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [target]);
  const display = target >= 1000 ? count.toLocaleString("pt-BR") : count;
  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

const features = [
  { icon: TrendingUp, title: "Previsão de rendimento", desc: "IA analisa padrões e prevê risco de reprovação com até 94% de precisão." },
  { icon: MessageCircle, title: "Mentoria adaptativa", desc: "Assistente conversacional que recomenda horários, revisões e pausas." },
  { icon: BarChart3, title: "Dashboards inteligentes", desc: "Visualizações em tempo real para estudantes, professores e gestores." },
  { icon: Shield, title: "Intervenção precoce", desc: "Alertas automáticos para atuar antes que o aluno desista." },
];

const steps = [
  { n: "01", title: "Coleta de dados", desc: "Integração com LMS, frequência, notas e participação." },
  { n: "02", title: "Análise com IA", desc: "Modelos preditivos identificam padrões e riscos." },
  { n: "03", title: "Ação inteligente", desc: "Recomendações personalizadas e relatórios acionáveis." },
];

export function LandingPage() {
  const pathname = usePathname();

  return (
    <div className="min-h-screen">
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0f172a]/80 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500">
              <Brain className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">ALMA</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a
              href="#como-funciona"
              className="rounded-full px-3 py-1 hover:text-white hover:bg-white/5 transition-colors"
            >
              Como funciona
            </a>
            <a
              href="#beneficios"
              className="rounded-full px-3 py-1 hover:text-white hover:bg-white/5 transition-colors"
            >
              Benefícios
            </a>
            <a
              href="#recursos"
              className="rounded-full px-3 py-1 hover:text-white hover:bg-white/5 transition-colors"
            >
              Recursos
            </a>
            <a
              href="#depoimentos"
              className="rounded-full px-3 py-1 hover:text-white hover:bg-white/5 transition-colors"
            >
              Depoimentos
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login">
              <Button
                variant={pathname === "/login" ? "default" : "ghost"}
                className={pathname === "/login" ? "bg-white text-[#0f172a]" : "text-white hover:bg-white/10"}
              >
                Entrar
              </Button>
            </Link>
            <Link href="/register">
              <Button
                className={
                  pathname === "/register"
                    ? "bg-white text-[#0f172a] border-0"
                    : "bg-violet-600 hover:bg-violet-500 text-white border-0"
                }
              >
                Solicitar demonstração
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              // Foto: estudante negra estudando em biblioteca (fundo do hero)
              backgroundImage:
                'url("https://images.pexels.com/photos/6549363/pexels-photo-6549363.jpeg?auto=compress&cs=tinysrgb&w=2000")',
            }}
          />
          <div className="absolute inset-0 bg-[#0b1120]/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/90 via-[#0f172a]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b1120]/70 via-transparent to-[#0b1120]/30" />
          <div className="absolute -top-40 -right-40 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-24 lg:px-8 lg:py-32">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-xl"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-violet-200">
                <Sparkles className="h-4 w-4" />
                Assistente de Learning, Mentoria e Acompanhamento Acadêmico
              </div>
              <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl lg:text-6xl">
                Uma IA com <span className="gradient-text">alma</span> para transformar o futuro dos estudantes.
              </h1>
              <p className="mt-6 text-lg text-slate-300 md:text-xl max-w-2xl">
                Preveja rendimento acadêmico, identifique alunos em risco e ofereça mentoria adaptativa — tudo em uma
                plataforma educacional inteligente.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link href="/login">
                  <Button size="lg" className="bg-white text-[#0f172a] hover:bg-slate-100">
                    Entrar na plataforma
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                    Solicitar demonstração
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4"
          >
            {landingStats.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl p-5 text-center">
                <p className="text-2xl font-bold text-white md:text-3xl">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs text-slate-400">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="como-funciona" className="py-24 bg-[var(--background)]">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold md:text-4xl">Como funciona</h2>
            <p className="mt-4 text-[var(--muted-foreground)] max-w-2xl mx-auto">
              Da coleta de dados à intervenção pedagógica em três passos simples.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full border-violet-500/20">
                  <CardContent className="p-8">
                    <span className="text-4xl font-bold text-violet-500/30">{step.n}</span>
                    <h3 className="mt-4 text-xl font-semibold">{step.title}</h3>
                    <p className="mt-2 text-[var(--muted-foreground)]">{step.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="beneficios" className="py-24 bg-[var(--muted)]/50">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-16">Benefícios para todos</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: "Estudantes", items: ["Mentoria 24/7", "Metas personalizadas", "Alertas antes da reprovação"] },
              { title: "Professores", items: ["Turmas em risco visíveis", "Sugestões de intervenção", "Relatórios automáticos"] },
              { title: "Instituições", items: ["Painel analítico", "Redução de evasão", "Decisões baseadas em dados"] },
            ].map((group) => (
              <Card key={group.title}>
                <CardContent className="p-8">
                  <Users className="h-8 w-8 text-violet-500 mb-4" />
                  <h3 className="text-xl font-semibold">{group.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
                        <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="recursos" className="py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-16">Recursos da IA</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div key={f.title} whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
                <Card className="h-full hover:border-violet-500/30 transition-colors">
                  <CardContent className="p-6">
                    <f.icon className="h-8 w-8 text-violet-500 mb-4" />
                    <h3 className="font-semibold">{f.title}</h3>
                    <p className="mt-2 text-sm text-[var(--muted-foreground)]">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="depoimentos" className="py-24 bg-[var(--muted)]/50">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-16">O que dizem sobre a ALMA</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <Card key={t.name}>
                <CardContent className="p-8">
                  <p className="text-[var(--muted-foreground)] italic">&ldquo;{t.text}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-sm font-bold text-white">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-sm">{t.name}</p>
                      <p className="text-xs text-[var(--muted-foreground)]">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="gradient-hero py-24">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">Pronto para transformar a educação?</h2>
          <p className="mt-4 text-slate-300">Junte-se a mais de 120 instituições que já confiam na ALMA.</p>
          <Link href="/register" className="inline-block mt-8">
            <Button size="lg" className="bg-violet-600 hover:bg-violet-500 text-white">
              Começar agora — é grátis para testar
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-[var(--border)] bg-[var(--card)] py-12">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-violet-500" />
            <span className="font-bold">ALMA</span>
            <span className="text-sm text-[var(--muted-foreground)]">© 2026 — Protótipo EdTech</span>
          </div>
          <div className="flex gap-6 text-sm text-[var(--muted-foreground)]">
            <Link href="/login">Entrar</Link>
            <Link href="/dashboard/student">Demo Estudante</Link>
            <Link href="/dashboard/teacher">Demo Professor</Link>
            <Link href="/dashboard/admin">Demo Admin</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
