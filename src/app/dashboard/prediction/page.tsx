"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, TrendingUp, AlertCircle } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { ChartWrapper } from "@/components/charts/chart-wrapper";
import { PredictionAreaChart } from "@/components/charts/performance-charts";
import { predictionScenarios, currentStudent } from "@/lib/mock-data";

export default function PredictionPage() {
  const [scenario, setScenario] = useState(0);
  const active = predictionScenarios[scenario];

  return (
    <DashboardShell role="student" userName={currentStudent.name} userAvatar={currentStudent.avatar} subtitle="Previsão inteligente com IA">
      <div className="space-y-6">
        <div className="rounded-2xl border border-violet-500/30 bg-gradient-to-r from-violet-500/10 to-blue-500/10 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-violet-500 p-3">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Modelo preditivo ALMA</h2>
              <p className="text-sm text-[var(--muted-foreground)]">Análise baseada em 12 variáveis acadêmicas e comportamentais</p>
            </div>
          </div>
          <Badge variant="purple">Precisão: 94%</Badge>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-sm text-[var(--muted-foreground)]">Probabilidade de aprovação</p>
              <motion.p key={active.approval} initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="text-4xl font-bold text-emerald-600 mt-2">
                {active.approval}%
              </motion.p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-sm text-[var(--muted-foreground)]">Previsão nota final</p>
              <motion.p key={active.finalGrade} initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="text-4xl font-bold text-violet-600 mt-2">
                {active.finalGrade}
              </motion.p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <p className="text-sm text-[var(--muted-foreground)]">Tendência</p>
              <p className="text-4xl font-bold mt-2 flex items-center justify-center gap-1 text-emerald-600">
                <TrendingUp className="h-8 w-8" /> Alta
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Simulações — E se?</CardTitle>
            <CardDescription>Explore cenários hipotéticos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-6">
              {predictionScenarios.map((s, i) => (
                <Button
                  key={s.label}
                  variant={scenario === i ? "default" : "outline"}
                  size="sm"
                  onClick={() => setScenario(i)}
                >
                  {s.label}
                </Button>
              ))}
            </div>
            <ChartWrapper height={320}>
              <PredictionAreaChart data={predictionScenarios} />
            </ChartWrapper>
          </CardContent>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="border-amber-500/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">E se o aluno faltar mais?</p>
                  <p className="text-sm text-[var(--muted-foreground)] mt-1">
                    +3 faltas em Cálculo reduziriam aprovação de 89% para 72%.
                  </p>
                  <Progress value={72} className="mt-4" indicatorClassName="bg-amber-500" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-emerald-500/30">
            <CardContent className="p-6">
              <div className="flex items-start gap-3">
                <TrendingUp className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold">E se melhorar participação +20%?</p>
                  <p className="text-sm text-[var(--muted-foreground)] mt-1">
                    Aprovação subiria para 95% com nota final prevista de 9.0.
                  </p>
                  <Progress value={95} className="mt-4" indicatorClassName="bg-emerald-500" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
