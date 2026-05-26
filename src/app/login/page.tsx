"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { AuthLayout } from "@/components/auth/auth-layout";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (role: "student" | "teacher" | "admin") => {
    const routes = {
      student: "/dashboard/student",
      teacher: "/dashboard/teacher",
      admin: "/dashboard/admin",
    };
    router.push(routes[role]);
  };

  return (
    <AuthLayout title="Bem-vindo de volta" subtitle="Entre na sua conta ALMA">
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleLogin("student"); }}>
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input id="email" type="email" placeholder="seu@email.edu.br" defaultValue="ana.mendes@universidade.edu.br" />
        </div>
        <div className="space-y-2">
          <div className="flex justify-between">
            <Label htmlFor="password">Senha</Label>
            <Link href="/forgot-password" className="text-xs text-violet-600 hover:underline">
              Esqueceu a senha?
            </Link>
          </div>
          <Input id="password" type="password" placeholder="••••••••" defaultValue="demo1234" />
        </div>
        <Button type="submit" className="w-full">
          Entrar
        </Button>
      </form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[var(--border)]" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-[var(--background)] px-2 text-[var(--muted-foreground)]">ou continue com</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" type="button" onClick={() => handleLogin("student")}>
          <svg className="h-4 w-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>
          Google
        </Button>
        <Button variant="outline" type="button" onClick={() => handleLogin("teacher")}>
          <svg className="h-4 w-4" viewBox="0 0 24 24"><path fill="#f25022" d="M1 1h10v10H1z"/><path fill="#00a4ef" d="M13 1h10v10H13z"/><path fill="#7fba00" d="M1 13h10v10H1z"/><path fill="#ffb900" d="M13 13h10v10H13z"/></svg>
          Microsoft
        </Button>
      </div>

      <p className="mt-6 text-center text-sm text-[var(--muted-foreground)]">
        Acesso rápido demo:{" "}
        <button type="button" onClick={() => handleLogin("student")} className="text-violet-600 hover:underline">Estudante</button>
        {" · "}
        <button type="button" onClick={() => handleLogin("teacher")} className="text-violet-600 hover:underline">Professor</button>
        {" · "}
        <button type="button" onClick={() => handleLogin("admin")} className="text-violet-600 hover:underline">Admin</button>
      </p>

      <p className="mt-4 text-center text-sm text-[var(--muted-foreground)]">
        Não tem conta?{" "}
        <Link href="/register" className="text-violet-600 font-medium hover:underline">
          Cadastre-se
        </Link>
      </p>
    </AuthLayout>
  );
}
