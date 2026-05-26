"use client";

import { motion } from "framer-motion";
import {
  TrendingUp,
  AlertTriangle,
  Calendar,
  Target,
  Heart,
  Trophy,
  BookOpen,
  Bell,
} from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { StatCard } from "@/components/dashboard/stat-card";
import { StudyHeatmap } from "@/components/dashboard/heatmap";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ChartWrapper } from "@/components/charts/chart-wrapper";
import { WeeklyLineChart, SkillsRadarChart } from "@/components/charts/performance-charts";
import {
  currentStudent,
  upcomingTasks,
  aiRecommendations,
  gradeHistory,
  timelineEvents,
  emotionalState,
} from "@/lib/mock-data";
import { riskLabel } from "@/lib/utils";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function StudentDashboard() {
  return (
    <DashboardShell
      role="student"
      userName={currentStudent.name}
      userAvatar={currentStudent.avatar}
      subtitle={`${currentStudent.course} · ${currentStudent.semester}`}
    >
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Desempenho geral" value="8.4" subtitle="Média ponderada" icon={TrendingUp} variant="purple" trend={{ value: 5, positive: true }} delay={0} />
          <StatCard title="Risco de reprovação" value="11%" subtitle={riskLabel("low")} icon={AlertTriangle} variant="success" delay={0.05} />
          <StatCard title="Frequência" value="94%" icon={Calendar} variant="success" trend={{ value: 2, positive: true }} delay={0.1} />
          <StatCard title="Participação" value="89%" icon={Target} variant="purple" delay={0.15} />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Evolução semanal</CardTitle>
              <CardDescription>Notas, frequência e participação ao longo do semestre</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartWrapper height={280}>
                <WeeklyLineChart />
              </ChartWrapper>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Competências</CardTitle>
              <CardDescription>Radar de habilidades</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartWrapper height={280}>
                <SkillsRadarChart />
              </ChartWrapper>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-pink-500" />
                Estado emocional
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold">{emotionalState.mood}</p>
                  <p className="text-sm text-[var(--muted-foreground)]">Índice de bem-estar: {emotionalState.score}/100</p>
                </div>
                <Badge variant="success">↑ Melhorando</Badge>
              </div>
              <Progress value={emotionalState.score} className="mt-4" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5 text-violet-500" />
                Meta semanal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">78%</p>
              <p className="text-sm text-[var(--muted-foreground)]">6 de 8 tarefas concluídas</p>
              <Progress value={78} className="mt-4" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5 text-amber-500" />
                Ranking pessoal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">#12</p>
              <p className="text-sm text-[var(--muted-foreground)]">de 42 na turma de Eng. Software</p>
              <p className="mt-2 text-xs text-emerald-600">+3 posições este mês</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Heatmap de estudo</CardTitle>
              <CardDescription>Intensidade por dia e período</CardDescription>
            </CardHeader>
            <CardContent>
              <StudyHeatmap />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Recomendações da IA</CardTitle>
                <CardDescription>Personalizadas para você</CardDescription>
              </div>
              <Link href="/dashboard/mentorship">
                <Button size="sm" variant="secondary">Abrir mentoria</Button>
              </Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {aiRecommendations.map((rec) => (
                <motion.div
                  key={rec.id}
                  whileHover={{ x: 4 }}
                  className="rounded-xl border border-[var(--border)] p-4 text-sm"
                >
                  <Badge variant="purple" className="mb-2">{rec.type}</Badge>
                  <p>{rec.text}</p>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Próximas tarefas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingTasks.map((task) => (
                <div key={task.id} className="flex items-start justify-between gap-2 rounded-xl border border-[var(--border)] p-3">
                  <div>
                    <p className="font-medium text-sm">{task.title}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">{task.subject}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant={task.priority === "high" ? "danger" : task.priority === "medium" ? "warning" : "outline"}>
                      {task.due}
                    </Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Histórico de notas</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[var(--border)] text-left text-[var(--muted-foreground)]">
                      <th className="pb-2">Disciplina</th>
                      <th className="pb-2">N1</th>
                      <th className="pb-2">N2</th>
                      <th className="pb-2">Média</th>
                    </tr>
                  </thead>
                  <tbody>
                    {gradeHistory.map((g) => (
                      <tr key={g.subject} className="border-b border-[var(--border)]/50">
                        <td className="py-2 font-medium">{g.subject}</td>
                        <td className="py-2">{g.n1}</td>
                        <td className="py-2">{g.n2}</td>
                        <td className="py-2 font-semibold text-violet-600">{g.media}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Alertas inteligentes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-3 text-sm">
                <p className="font-medium text-amber-700 dark:text-amber-400">Frequência em Cálculo</p>
                <p className="text-xs text-[var(--muted-foreground)] mt-1">1 falta recente — risco moderado se continuar</p>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3 text-sm">
                <p className="font-medium text-emerald-700 dark:text-emerald-400">Meta quase atingida</p>
                <p className="text-xs text-[var(--muted-foreground)] mt-1">Faltam 2 tarefas para 100% da meta semanal</p>
              </div>
              <Link href="/dashboard/prediction">
                <Button variant="outline" className="w-full mt-2">Ver previsão completa</Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Timeline acadêmica
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="relative space-y-6 pl-6 before:absolute before:left-[7px] before:top-2 before:h-[calc(100%-16px)] before:w-0.5 before:bg-[var(--border)]">
              {timelineEvents.map((event, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div
                    className={`absolute -left-6 top-1 h-3 w-3 rounded-full ${
                      event.type === "success" ? "bg-emerald-500" : event.type === "warning" ? "bg-amber-500" : "bg-violet-500"
                    }`}
                  />
                  <p className="text-xs text-[var(--muted-foreground)]">{event.date}</p>
                  <p className="font-medium">{event.title}</p>
                  <p className="text-sm text-[var(--muted-foreground)]">{event.desc}</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
