"use client";

import { useState } from "react";
import { Moon, Bell, Shield, Plug, Globe } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { useTheme } from "@/components/providers/theme-provider";
import { currentStudent } from "@/lib/mock-data";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState({ email: true, push: true, risk: true });
  const [privacy, setPrivacy] = useState({ profile: true, analytics: false });

  return (
    <DashboardShell role="student" userName={currentStudent.name} userAvatar={currentStudent.avatar} subtitle="Configurações">
      <div className="max-w-2xl space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Moon className="h-5 w-5" />Aparência</CardTitle>
            <CardDescription>Tema claro ou escuro</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-xl border p-4">
              <div>
                <p className="font-medium">Modo escuro</p>
                <p className="text-sm text-[var(--muted-foreground)]">Atual: {theme === "dark" ? "Escuro" : "Claro"}</p>
              </div>
              <Switch checked={theme === "dark"} onCheckedChange={(c) => setTheme(c ? "dark" : "light")} />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setTheme("light")}
                className={`flex-1 rounded-xl border p-4 text-center transition-all ${theme === "light" ? "border-violet-500 bg-violet-500/10" : ""}`}
              >
                ☀️ Claro
              </button>
              <button
                onClick={() => setTheme("dark")}
                className={`flex-1 rounded-xl border p-4 text-center transition-all ${theme === "dark" ? "border-violet-500 bg-violet-500/10" : ""}`}
              >
                🌙 Escuro
              </button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Bell className="h-5 w-5" />Notificações</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { key: "email" as const, label: "E-mail", desc: "Resumos semanais e alertas" },
              { key: "push" as const, label: "Push", desc: "Notificações em tempo real" },
              { key: "risk" as const, label: "Alertas de risco", desc: "Quando a IA detectar perigo" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between rounded-xl border p-4">
                <div>
                  <p className="font-medium">{item.label}</p>
                  <p className="text-sm text-[var(--muted-foreground)]">{item.desc}</p>
                </div>
                <Switch
                  checked={notifications[item.key]}
                  onCheckedChange={(c) => setNotifications((n) => ({ ...n, [item.key]: c }))}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Shield className="h-5 w-5" />Privacidade</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { key: "profile" as const, label: "Perfil visível para professores" },
              { key: "analytics" as const, label: "Compartilhar dados anônimos para pesquisa" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between rounded-xl border p-4">
                <p className="font-medium text-sm">{item.label}</p>
                <Switch
                  checked={privacy[item.key]}
                  onCheckedChange={(c) => setPrivacy((p) => ({ ...p, [item.key]: c }))}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Plug className="h-5 w-5" />Integrações</CardTitle>
            <CardDescription>LMS, calendário e ferramentas (protótipo)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {["Google Classroom", "Moodle", "Microsoft Teams", "Canvas"].map((name) => (
              <div key={name} className="flex items-center justify-between rounded-xl border p-4">
                <span className="font-medium text-sm">{name}</span>
                <span className="text-xs text-[var(--muted-foreground)]">Conectar →</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Globe className="h-5 w-5" />Idioma</CardTitle>
          </CardHeader>
          <CardContent>
            <select className="w-full h-11 rounded-xl border border-[var(--border)] bg-[var(--card)] px-4 text-sm">
              <option>Português (Brasil)</option>
              <option>English</option>
              <option>Español</option>
            </select>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
