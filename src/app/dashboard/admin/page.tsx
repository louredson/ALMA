"use client";

import { Users, TrendingUp, AlertTriangle, BookOpen, Activity } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChartWrapper } from "@/components/charts/chart-wrapper";
import { SemesterBarChart } from "@/components/charts/performance-charts";
import { institutionStats, coursesAtRisk, systemLogs, students } from "@/lib/mock-data";
import { riskColor, riskLabel, cn } from "@/lib/utils";

export default function AdminDashboard() {
  const critical = students.filter((s) => s.risk === "critical" || s.risk === "high");

  return (
    <DashboardShell role="admin" userName="Dr. Helena Vargas" userAvatar="HV" subtitle="Reitoria · Visão institucional">
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard title="Estudantes" value={institutionStats.totalStudents.toLocaleString("pt-BR")} icon={Users} variant="purple" delay={0} />
          <StatCard title="Taxa de aprovação" value={`${institutionStats.approvalRate}%`} icon={TrendingUp} variant="success" trend={{ value: 2, positive: true }} delay={0.05} />
          <StatCard title="Alunos críticos" value={String(institutionStats.atRiskStudents)} icon={AlertTriangle} variant="danger" delay={0.1} />
          <StatCard title="Crescimento" value={`+${institutionStats.growth}%`} subtitle="vs. semestre anterior" icon={Activity} variant="purple" delay={0.15} />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Análise por semestre</CardTitle>
              <CardDescription>Aprovação e matrículas</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartWrapper height={300}>
                <SemesterBarChart />
              </ChartWrapper>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Cursos com maior risco</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {coursesAtRisk.map((c) => (
                <div key={c.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium">{c.name}</span>
                    <span className="text-red-500 font-semibold">{c.risk}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--muted)] overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-red-500 to-amber-500" style={{ width: `${c.risk}%` }} />
                  </div>
                  <p className="text-xs text-[var(--muted-foreground)] mt-1">{c.students} matriculados</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Alunos críticos</CardTitle>
              <CardDescription>Intervenção prioritária</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {critical.map((s) => (
                <div key={s.id} className="flex items-center justify-between rounded-xl border p-4">
                  <div>
                    <p className="font-medium">{s.name}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">{s.course}</p>
                  </div>
                  <span className={cn("text-xs rounded-full border px-2.5 py-0.5", riskColor(s.risk))}>{riskLabel(s.risk)}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Gestão de usuários
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4 text-center">
                {[
                  { label: "Estudantes", count: 2640 },
                  { label: "Professores", count: 186 },
                  { label: "Admins", count: 21 },
                ].map((u) => (
                  <div key={u.label} className="rounded-xl bg-[var(--muted)] p-4">
                    <p className="text-2xl font-bold">{u.count}</p>
                    <p className="text-xs text-[var(--muted-foreground)]">{u.label}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl border border-dashed border-[var(--border)] p-4 text-center text-sm text-[var(--muted-foreground)]">
                Importar CSV · SSO · API LMS (protótipo)
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Logs do sistema</CardTitle>
            <CardDescription>Atividade recente</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 font-mono text-sm">
              {systemLogs.map((log, i) => (
                <div key={i} className="flex flex-wrap gap-2 rounded-lg bg-[var(--muted)]/50 px-4 py-2">
                  <span className="text-[var(--muted-foreground)]">{log.time}</span>
                  <span className="text-violet-600">{log.user}</span>
                  <span>{log.action}</span>
                  {log.type === "warning" && <Badge variant="warning">alerta</Badge>}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-3xl font-bold text-violet-600">{institutionStats.activeCourses}</p>
              <p className="text-sm text-[var(--muted-foreground)]">Cursos ativos</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-3xl font-bold text-emerald-600">{institutionStats.satisfaction}</p>
              <p className="text-sm text-[var(--muted-foreground)]">Satisfação (NPS)</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-3xl font-bold">94%</p>
              <p className="text-sm text-[var(--muted-foreground)]">Precisão preditiva IA</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
