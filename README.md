# ALMA — Protótipo Frontend

**Assistente de Learning, Mentoria e Acompanhamento Acadêmico**

Plataforma educacional inteligente (protótipo UI/UX) com dados mockados, dashboards por perfil, previsão com IA, mentoria em chat e modo claro/escuro.

## Stack

- Next.js 16 (App Router)
- React 19
- Tailwind CSS 4
- Framer Motion
- Recharts
- Radix UI + componentes estilo shadcn
- Lucide Icons

## Como executar

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000)

## Navegação demo

| Rota | Descrição |
|------|-----------|
| `/` | Landing page |
| `/login` | Login (links rápidos: Estudante / Professor / Admin) |
| `/register` | Cadastro por tipo de usuário |
| `/forgot-password` | Recuperação de senha |
| `/dashboard/student` | Dashboard do estudante |
| `/dashboard/teacher` | Dashboard do professor |
| `/dashboard/admin` | Dashboard administrativo |
| `/dashboard/student/profile` | Perfil do aluno |
| `/dashboard/prediction` | Previsão inteligente |
| `/dashboard/mentorship` | Chat de mentoria IA |
| `/dashboard/reports` | Relatórios |
| `/dashboard/settings` | Configurações |

## Perfis

- **Estudante** — desempenho, heatmap, radar, metas, alertas, timeline
- **Professor** — turmas, alunos em risco, intervenções IA
- **Admin** — estatísticas institucionais, cursos em risco, logs

> Apenas frontend. Sem backend real. Dados fictícios em `src/lib/mock-data.ts`.
