"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Calendar, Target } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ChartWrapper } from "@/components/charts/chart-wrapper";
import { WeeklyLineChart, SkillsRadarChart } from "@/components/charts/performance-charts";
import { currentStudent, gradeHistory, studyHabits, aiRecommendations } from "@/lib/mock-data";

export default function StudentProfilePage() {
  return (
    <DashboardShell role="student" userName={currentStudent.name} userAvatar={currentStudent.avatar} subtitle="Perfil acadêmico">
      <div className="space-y-6">
        <Card>
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <Avatar className="h-24 w-24">
                <AvatarFallback className="text-2xl">{currentStudent.avatar}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-2xl font-bold">{currentStudent.name}</h2>
                <p className="text-[var(--muted-foreground)]">{currentStudent.course} · {currentStudent.semester}</p>
                <div className="mt-4 flex flex-wrap gap-4 text-sm text-[var(--muted-foreground)]">
                  <span className="flex items-center gap-1"><Mail className="h-4 w-4" />{currentStudent.email}</span>
                  <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />Campus Centro</span>
                  <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />Matrícula: 2024</span>
                </div>
                <div className="mt-4 flex gap-2">
                  <Badge variant="purple">Eng. Software</Badge>
                  <Badge variant="success">Risco baixo</Badge>
                  <Badge variant="outline">Média 8.4</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Evolução acadêmica</CardTitle></CardHeader>
            <CardContent>
              <ChartWrapper height={240}><WeeklyLineChart /></ChartWrapper>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Competências</CardTitle></CardHeader>
            <CardContent>
              <ChartWrapper height={240}><SkillsRadarChart /></ChartWrapper>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>Disciplinas</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {gradeHistory.map((g) => (
                <div key={g.subject} className="flex justify-between rounded-xl border p-3">
                  <span className="font-medium text-sm">{g.subject}</span>
                  <span className="font-bold text-violet-600">{g.media}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><Target className="h-5 w-5" />Metas</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {[
                { goal: "Manter média acima de 8.0", progress: 92 },
                { goal: "Frequência mínima 90%", progress: 94 },
                { goal: "Concluir projeto de ED", progress: 65 },
              ].map((m) => (
                <div key={m.goal}>
                  <div className="flex justify-between text-sm mb-1">
                    <span>{m.goal}</span>
                    <span className="font-medium">{m.progress}%</span>
                  </div>
                  <Progress value={m.progress} />
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader><CardTitle>Hábitos de estudo</CardTitle></CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2">
              {studyHabits.map((h) => (
                <motion.div key={h.habit} whileHover={{ scale: 1.02 }} className="rounded-xl border p-4">
                  <p className="font-medium text-sm">{h.habit}</p>
                  <Progress value={h.score} className="mt-2" />
                  <p className="text-xs text-[var(--muted-foreground)] mt-1">{h.score}/100</p>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Feedbacks da IA</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {aiRecommendations.map((r) => (
              <div key={r.id} className="rounded-xl bg-violet-500/5 border border-violet-500/20 p-4 text-sm">
                {r.text}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
