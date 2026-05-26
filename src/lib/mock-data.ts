export type UserRole = "student" | "teacher" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  course?: string;
  semester?: string;
}

export const currentStudent: User = {
  id: "s1",
  name: "Ana Clara Mendes",
  email: "ana.mendes@universidade.edu.br",
  role: "student",
  avatar: "AC",
  course: "Engenharia de Software",
  semester: "2026.1",
};

export const weeklyPerformance = [
  { week: "S1", nota: 7.2, frequencia: 92, participacao: 78 },
  { week: "S2", nota: 7.8, frequencia: 88, participacao: 82 },
  { week: "S3", nota: 8.1, frequencia: 95, participacao: 85 },
  { week: "S4", nota: 7.5, frequencia: 90, participacao: 80 },
  { week: "S5", nota: 8.4, frequencia: 93, participacao: 88 },
  { week: "S6", nota: 8.7, frequencia: 96, participacao: 91 },
  { week: "S7", nota: 8.9, frequencia: 94, participacao: 89 },
];

export const radarSkills = [
  { skill: "Lógica", value: 85 },
  { skill: "Código", value: 78 },
  { skill: "Matemática", value: 72 },
  { skill: "Comunicação", value: 88 },
  { skill: "Colaboração", value: 92 },
  { skill: "Foco", value: 76 },
];

export const heatmapData = [
  { day: "Seg", h1: 2, h2: 1, h3: 0, h4: 3 },
  { day: "Ter", h1: 3, h2: 2, h3: 1, h4: 2 },
  { day: "Qua", h1: 1, h2: 3, h3: 2, h4: 1 },
  { day: "Qui", h1: 2, h2: 2, h3: 3, h4: 2 },
  { day: "Sex", h1: 3, h2: 1, h3: 2, h4: 3 },
  { day: "Sáb", h1: 1, h2: 0, h3: 1, h4: 0 },
  { day: "Dom", h1: 0, h2: 1, h3: 0, h4: 1 },
];

export const upcomingTasks = [
  { id: 1, title: "Projeto de Algoritmos", subject: "Estruturas de Dados", due: "28 Mai", priority: "high" as const },
  { id: 2, title: "Lista de Cálculo III", subject: "Cálculo", due: "30 Mai", priority: "medium" as const },
  { id: 3, title: "Apresentação em Grupo", subject: "Comunicação", due: "02 Jun", priority: "low" as const },
  { id: 4, title: "Quiz de Banco de Dados", subject: "BD", due: "05 Jun", priority: "medium" as const },
];

export const aiRecommendations = [
  { id: 1, text: "Revise ponteiros por 45 min antes da prova de Estruturas de Dados.", type: "study" },
  { id: 2, text: "Sua participação em Cálculo caiu 12% — envie uma dúvida no fórum.", type: "engagement" },
  { id: 3, text: "Agende uma pausa de 15 min após 2h de estudo contínuo hoje.", type: "wellness" },
];

export const gradeHistory = [
  { subject: "Estruturas de Dados", n1: 8.5, n2: 7.8, media: 8.15 },
  { subject: "Cálculo III", n1: 7.0, n2: 7.5, media: 7.25 },
  { subject: "Banco de Dados", n1: 9.0, n2: 8.8, media: 8.9 },
  { subject: "Comunicação", n1: 9.2, n2: 9.0, media: 9.1 },
  { subject: "IA Aplicada", n1: 8.0, n2: 8.5, media: 8.25 },
];

export const timelineEvents = [
  { date: "20 Mai", title: "Meta semanal atingida", desc: "92% das tarefas concluídas", type: "success" },
  { date: "18 Mai", title: "Alerta de frequência", desc: "Falta registrada em Cálculo", type: "warning" },
  { date: "15 Mai", title: "Feedback da IA", desc: "Plano de revisão personalizado", type: "info" },
  { date: "10 Mai", title: "Prova de BD", desc: "Nota 9.0 — excelente desempenho", type: "success" },
];

export const students = [
  { id: "s1", name: "Ana Clara Mendes", course: "Eng. Software", risk: "low" as const, grade: 8.4, attendance: 94, participation: 89 },
  { id: "s2", name: "Bruno Santos", course: "Eng. Software", risk: "high" as const, grade: 5.8, attendance: 72, participation: 58 },
  { id: "s3", name: "Carla Oliveira", course: "Eng. Software", risk: "medium" as const, grade: 6.9, attendance: 85, participation: 71 },
  { id: "s4", name: "Diego Ferreira", course: "Eng. Software", risk: "low" as const, grade: 8.9, attendance: 98, participation: 95 },
  { id: "s5", name: "Elena Ribeiro", course: "Eng. Software", risk: "critical" as const, grade: 4.2, attendance: 61, participation: 42 },
  { id: "s6", name: "Felipe Costa", course: "Eng. Software", risk: "medium" as const, grade: 6.5, attendance: 80, participation: 65 },
];

export const classes = [
  { id: "c1", name: "Estruturas de Dados", students: 42, avgGrade: 7.2, atRisk: 5 },
  { id: "c2", name: "Cálculo III", students: 38, avgGrade: 6.8, atRisk: 8 },
  { id: "c3", name: "Banco de Dados", students: 40, avgGrade: 7.8, atRisk: 3 },
];

export const institutionStats = {
  totalStudents: 2847,
  approvalRate: 87.3,
  atRiskStudents: 312,
  activeCourses: 48,
  growth: 12.4,
  satisfaction: 4.6,
};

export const coursesAtRisk = [
  { name: "Cálculo III", risk: 34, students: 380 },
  { name: "Física II", risk: 28, students: 290 },
  { name: "Química Orgânica", risk: 22, students: 210 },
  { name: "Estatística", risk: 18, students: 340 },
];

export const semesterAnalysis = [
  { semester: "2024.2", approval: 82, enrollment: 2400 },
  { semester: "2025.1", approval: 85, enrollment: 2580 },
  { semester: "2025.2", approval: 86, enrollment: 2720 },
  { semester: "2026.1", approval: 87, enrollment: 2847 },
];

export const testimonials = [
  { name: "Prof. Dr. Ricardo Lima", role: "Coordenador de TI", text: "A ALMA transformou nossa capacidade de intervir antes da reprovação. Reduzimos evasão em 23%.", avatar: "RL" },
  { name: "Mariana Souza", role: "Estudante de Medicina", text: "Pela primeira vez sinto que tenho um mentor que entende minha rotina e me guia com empatia.", avatar: "MS" },
  { name: "Dr. Helena Vargas", role: "Reitora", text: "Dados preditivos com interface humana — exatamente o que instituições modernas precisam.", avatar: "HV" },
];

export const landingStats = [
  { label: "Instituições parceiras", value: 120, suffix: "+" },
  { label: "Estudantes acompanhados", value: 85000, suffix: "+" },
  { label: "Precisão preditiva", value: 94, suffix: "%" },
  { label: "Redução de evasão", value: 23, suffix: "%" },
];

export const chatMessages = [
  { role: "assistant" as const, content: "Olá, Ana! Sou a ALMA, sua mentora acadêmica. Como posso ajudar hoje?" },
  { role: "user" as const, content: "Estou com dificuldade em ponteiros. O que você sugere?" },
  { role: "assistant" as const, content: "Ótima pergunta! Sugiro revisar alocação dinâmica por 30 min hoje às 19h, depois resolver 3 exercícios do módulo 4. Quer que eu monte um cronograma?" },
];

export const predictionScenarios = [
  { label: "Cenário atual", approval: 89, finalGrade: 8.4 },
  { label: "Se faltar +3 aulas", approval: 72, finalGrade: 7.1 },
  { label: "Se melhorar participação +20%", approval: 95, finalGrade: 9.0 },
];

export const emotionalState = { mood: "Motivada", score: 78, trend: "up" as const };

export const studyHabits = [
  { habit: "Horário fixo", score: 85 },
  { habit: "Revisão espaçada", score: 72 },
  { habit: "Pausas ativas", score: 68 },
  { habit: "Grupos de estudo", score: 90 },
];

export const systemLogs = [
  { time: "14:32", user: "admin@alma.edu", action: "Exportou relatório institucional", type: "info" },
  { time: "14:15", user: "prof.lima@uni.edu", action: "Visualizou turma Estruturas de Dados", type: "info" },
  { time: "13:58", user: "sistema", action: "Alerta crítico: Elena Ribeiro", type: "warning" },
  { time: "13:40", user: "ana.mendes@uni.edu", action: "Iniciou sessão de mentoria IA", type: "info" },
];

export const notifications = [
  { id: 1, title: "Meta semanal quase completa", desc: "Faltam 2 tarefas para 100%", time: "5 min", unread: true },
  { id: 2, title: "Nova recomendação da IA", desc: "Plano de revisão para BD", time: "1h", unread: true },
  { id: 3, title: "Prova próxima", desc: "Estruturas de Dados em 3 dias", time: "2h", unread: false },
];
