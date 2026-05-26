"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { AuthLayout } from "@/components/auth/auth-layout";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/lib/mock-data";

const roles: { id: UserRole; label: string; desc: string }[] = [
  { id: "student", label: "Estudante", desc: "Acompanhe seu desempenho e mentoria IA" },
  { id: "teacher", label: "Professor", desc: "Gerencie turmas e alunos em risco" },
  { id: "admin", label: "Coordenador", desc: "Painel institucional completo" },
];

export default function RegisterPage() {
  const router = useRouter();
  const [role, setRole] = useState<UserRole>("student");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const routes = { student: "/dashboard/student", teacher: "/dashboard/teacher", admin: "/dashboard/admin" };
    router.push(routes[role]);
  };

  return (
    <AuthLayout title="Criar conta" subtitle="Escolha seu perfil e comece a usar a ALMA">
      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-2">
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setRole(r.id)}
              className={cn(
                "rounded-xl border p-4 text-left transition-all",
                role === r.id ? "border-violet-500 bg-violet-500/10" : "border-[var(--border)] hover:border-violet-500/50"
              )}
            >
              <p className="font-medium">{r.label}</p>
              <p className="text-xs text-[var(--muted-foreground)]">{r.desc}</p>
            </button>
          ))}
        </div>
        <div className="space-y-2">
          <Label htmlFor="name">Nome completo</Label>
          <Input id="name" placeholder="Seu nome" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">E-mail institucional</Label>
          <Input id="email" type="email" placeholder="seu@universidade.edu.br" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Senha</Label>
          <Input id="password" type="password" placeholder="Mínimo 8 caracteres" />
        </div>
        <Button type="submit" className="w-full">
          Criar conta
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-[var(--muted-foreground)]">
        Já tem conta?{" "}
        <Link href="/login" className="text-violet-600 font-medium hover:underline">
          Entrar
        </Link>
      </p>
    </AuthLayout>
  );
}
