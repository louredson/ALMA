"use client";

import { useState } from "react";
import { FileDown, FileText, BarChart3 } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChartWrapper } from "@/components/charts/chart-wrapper";
import { WeeklyLineChart, SemesterBarChart } from "@/components/charts/performance-charts";
import { students, gradeHistory, currentStudent } from "@/lib/mock-data";

export default function ReportsPage() {
  const [exported, setExported] = useState(false);
  const [filter, setFilter] = useState<"student" | "class" | "institution">("student");

  const handleExport = () => {
    setExported(true);
    setTimeout(() => setExported(false), 3000);
  };

  return (
    <DashboardShell role="student" userName={currentStudent.name} userAvatar={currentStudent.avatar} subtitle="Relatórios e exportações">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-2">
            {(["student", "class", "institution"] as const).map((f) => (
              <Button key={f} variant={filter === f ? "default" : "outline"} size="sm" onClick={() => setFilter(f)}>
                {f === "student" ? "Por aluno" : f === "class" ? "Por turma" : "Institucional"}
              </Button>
            ))}
          </div>
          <Button onClick={handleExport} className="gap-2">
            <FileDown className="h-4 w-4" />
            {exported ? "PDF gerado! ✓" : "Exportar PDF (demo)"}
          </Button>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { icon: FileText, title: "Relatório de desempenho", desc: "Notas, frequência e participação" },
            { icon: BarChart3, title: "Análise preditiva", desc: "Risco e projeções futuras" },
            { icon: FileDown, title: "Relatório institucional", desc: "Visão consolidada" },
          ].map((r) => (
            <Card key={r.title} className="cursor-pointer hover:border-violet-500/40 transition-colors">
              <CardContent className="p-6">
                <r.icon className="h-8 w-8 text-violet-500 mb-3" />
                <h3 className="font-semibold">{r.title}</h3>
                <p className="text-sm text-[var(--muted-foreground)] mt-1">{r.desc}</p>
                <Badge variant="outline" className="mt-3">PDF · CSV</Badge>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Gráfico de evolução</CardTitle>
              <CardDescription>Exportável em relatórios</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartWrapper height={280}><WeeklyLineChart /></ChartWrapper>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Análise semestral</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartWrapper height={280}><SemesterBarChart /></ChartWrapper>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Tabela — {filter === "student" ? "Notas do aluno" : filter === "class" ? "Turma" : "Instituição"}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] text-left text-[var(--muted-foreground)]">
                    {filter === "student" ? (
                      <>
                        <th className="pb-3">Disciplina</th>
                        <th className="pb-3">N1</th>
                        <th className="pb-3">N2</th>
                        <th className="pb-3">Média</th>
                      </>
                    ) : (
                      <>
                        <th className="pb-3">Nome</th>
                        <th className="pb-3">Média</th>
                        <th className="pb-3">Freq.</th>
                        <th className="pb-3">Risco</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {filter === "student"
                    ? gradeHistory.map((g) => (
                        <tr key={g.subject} className="border-b border-[var(--border)]/50">
                          <td className="py-3">{g.subject}</td>
                          <td className="py-3">{g.n1}</td>
                          <td className="py-3">{g.n2}</td>
                          <td className="py-3 font-semibold">{g.media}</td>
                        </tr>
                      ))
                    : students.map((s) => (
                        <tr key={s.id} className="border-b border-[var(--border)]/50">
                          <td className="py-3">{s.name}</td>
                          <td className="py-3">{s.grade}</td>
                          <td className="py-3">{s.attendance}%</td>
                          <td className="py-3"><Badge variant={s.risk === "low" ? "success" : s.risk === "critical" ? "danger" : "warning"}>{s.risk}</Badge></td>
                        </tr>
                      ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
