"use client";

import Link from "next/link";
import { AuthLayout } from "@/components/auth/auth-layout";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";

export default function ForgotPasswordPage() {
  return (
    <AuthLayout title="Recuperar senha" subtitle="Enviaremos um link de redefinição para seu e-mail">
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input id="email" type="email" placeholder="seu@email.edu.br" />
        </div>
        <Button type="submit" className="w-full">
          Enviar link de recuperação
        </Button>
      </form>
      <p className="mt-4 text-center text-sm">
        <Link href="/login" className="text-violet-600 hover:underline">
          ← Voltar ao login
        </Link>
      </p>
    </AuthLayout>
  );
}
