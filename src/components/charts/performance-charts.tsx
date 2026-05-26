"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { weeklyPerformance, radarSkills, semesterAnalysis } from "@/lib/mock-data";

const COLORS = ["#7c3aed", "#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

export function WeeklyLineChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={weeklyPerformance}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="week" stroke="var(--muted-foreground)" fontSize={12} />
        <YAxis stroke="var(--muted-foreground)" fontSize={12} domain={[0, 10]} />
        <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12 }} />
        <Legend />
        <Line type="monotone" dataKey="nota" name="Nota" stroke="#7c3aed" strokeWidth={2} dot={{ r: 4 }} />
        <Line type="monotone" dataKey="frequencia" name="Frequência %" stroke="#10b981" strokeWidth={2} />
      </LineChart>
    </ResponsiveContainer>
  );
}

export function SkillsRadarChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <RadarChart data={radarSkills}>
        <PolarGrid stroke="var(--border)" />
        <PolarAngleAxis dataKey="skill" tick={{ fill: "var(--muted-foreground)", fontSize: 11 }} />
        <Radar name="Competências" dataKey="value" stroke="#7c3aed" fill="#7c3aed" fillOpacity={0.35} />
        <Tooltip contentStyle={{ background: "var(--card)", borderRadius: 12 }} />
      </RadarChart>
    </ResponsiveContainer>
  );
}

export function SemesterBarChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={semesterAnalysis}>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="semester" stroke="var(--muted-foreground)" fontSize={11} />
        <YAxis stroke="var(--muted-foreground)" fontSize={12} />
        <Tooltip contentStyle={{ background: "var(--card)", borderRadius: 12 }} />
        <Bar dataKey="approval" name="Aprovação %" fill="#7c3aed" radius={[8, 8, 0, 0]} />
        <Bar dataKey="enrollment" name="Matrículas" fill="#3b82f6" radius={[8, 8, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function PredictionAreaChart({ data }: { data: { label: string; approval: number; finalGrade: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="approvalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.4} />
            <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis dataKey="label" stroke="var(--muted-foreground)" fontSize={10} />
        <YAxis stroke="var(--muted-foreground)" />
        <Tooltip contentStyle={{ background: "var(--card)", borderRadius: 12 }} />
        <Area type="monotone" dataKey="approval" name="Aprovação %" stroke="#7c3aed" fill="url(#approvalGrad)" />
        <Area type="monotone" dataKey="finalGrade" name="Nota final" stroke="#10b981" fill="transparent" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function ClassPieChart({ data }: { data: { name: string; value: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
          {data.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip contentStyle={{ background: "var(--card)", borderRadius: 12 }} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function ParticipationBarChart({ data }: { data: { name: string; value: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
        <XAxis type="number" domain={[0, 100]} stroke="var(--muted-foreground)" />
        <YAxis type="category" dataKey="name" width={100} stroke="var(--muted-foreground)" fontSize={11} />
        <Tooltip contentStyle={{ background: "var(--card)", borderRadius: 12 }} />
        <Bar dataKey="value" fill="#3b82f6" radius={[0, 8, 8, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
