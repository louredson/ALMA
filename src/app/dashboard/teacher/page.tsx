"use client";

import { Users, AlertTriangle, GraduationCap, BarChart3, Lightbulb } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChartWrapper } from "@/components/charts/chart-wrapper";
import { ClassPieChart, ParticipationBarChart } from "@/components/charts/performance-charts";
import { students, classes } from "@/lib/mock-data";
import { riskColor, riskLabel, cn } from "@/lib/utils";
import Link from "next/link";

export default function TeacherDashboard() {
  const atRisk = students.filter((s) => s.risk === "high" || s.risk === "critical");
  const pieData = classes.map((c) => ({ name: c.name, value: c.atRisk }));

  return (
    <DashboardShell role="teacher" userName="Prof. Ricardo Lima" userAvatar="RL" subtitle="Coordenador · Engenharia de Software">
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Total de alunos" value="120" icon={Users} variant="purple" delay={0} />
          <StatCard title="Em risco" value={String(atRisk.length)} subtitle="Requerem intervenção" icon={AlertTriangle} variant="danger" delay={0.05} />
          <StatCard title="Participação média" value="76%" icon={BarChart3} variant="default" trend={{ value: 4, positive: true }} delay={0.1} />
          <StatCard title="Frequência média" value="88%" icon={GraduationCap} variant="success" delay={0.15} />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Alunos em risco</CardTitle>
              <CardDescription>Prioridade de intervenção</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {atRisk.map((s) => (
                  <div key={s.id} className="flex items-center justify-between rounded-xl border border-[var(--border)] p-4">
                    <div>
                      <p className="font-medium">{s.name}</p>
                      <p className="text-xs text-[var(--muted-foreground)]">Média {s.grade} · Freq. {s.attendance}%</p>
                    </div>
                    <span className={cn("rounded-full border px-2.5 py-0.5 text-xs font-medium", riskColor(s.risk))}>
                      {riskLabel(s.risk)}
                    </span>
                  </div>
                ))}
              </div>
              <Link href="/dashboard/student/profile">
                <Button variant="outline" className="w-full mt-4">Ver perfil detalhado</Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Sugestões de intervenção (IA)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                "Agendar tutoria em grupo para Cálculo III — 8 alunos abaixo da média.",
                "Enviar mensagem motivacional para Elena Ribeiro — risco crítico detectado.",
                "Aumentar atividades participativas em Estruturas de Dados.",
              ].map((text, i) => (
                <div key={i} className="flex gap-3 rounded-xl bg-violet-500/5 border border-violet-500/20 p-4 text-sm">
                  <Lightbulb className="h-5 w-5 text-violet-500 shrink-0" />
                  <p>{text}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Lista de alunos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] text-left text-[var(--muted-foreground)]">
                    <th className="pb-3 pr-4">Nome</th>
                    <th className="pb-3 pr-4">Curso</th>
                    <th className="pb-3 pr-4">Média</th>
                    <th className="pb-3 pr-4">Freq.</th>
                    <th className="pb-3 pr-4">Part.</th>
                    <th className="pb-3">Risco</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s) => (
                    <tr key={s.id} className="border-b border-[var(--border)]/50 hover:bg-[var(--muted)]/50">
                      <td className="py-3 font-medium">{s.name}</td>
                      <td className="py-3 text-[var(--muted-foreground)]">{s.course}</td>
                      <td className="py-3">{s.grade}</td>
                      <td className="py-3">{s.attendance}%</td>
                      <td className="py-3">{s.participation}%</td>
                      <td className="py-3">
                        <span className={cn("rounded-full border px-2 py-0.5 text-xs", riskColor(s.risk))}>
                          {riskLabel(s.risk)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-3">
          {classes.map((c) => (
            <Card key={c.id}>
              <CardContent className="p-6">
                <h3 className="font-semibold">{c.name}</h3>
                <p className="text-sm text-[var(--muted-foreground)]">{c.students} alunos</p>
                <div className="mt-4 flex justify-between text-sm">
                  <span>Média: <strong>{c.avgGrade}</strong></span>
                  <Badge variant="danger">{c.atRisk} em risco</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Alunos em risco por turma</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartWrapper height={260}>
                <ClassPieChart data={pieData} />
              </ChartWrapper>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Participação por aluno</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartWrapper height={260}>
                <ParticipationBarChart
                  data={students.slice(0, 5).map((s) => ({ name: s.name.split(" ")[0], value: s.participation }))}
                />
              </ChartWrapper>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link href="/dashboard/reports">
            <Button>Gerar relatório rápido</Button>
          </Link>
          <Link href="/dashboard/prediction">
            <Button variant="outline">Análise preditiva</Button>
          </Link>
        </div>
      </div>
    </DashboardShell>
  );
}
