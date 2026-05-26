"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Brain,
  MessageSquare,
  FileText,
  Settings,
  ChevronLeft,
  Sparkles,
  TrendingUp,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { UserRole } from "@/lib/mock-data";

interface NavItem {
  href: string;
  label: string;
  icon: React.ElementType;
  roles: UserRole[];
}

const navItems: NavItem[] = [
  { href: "/dashboard/student", label: "Meu painel", icon: LayoutDashboard, roles: ["student"] },
  { href: "/dashboard/student/profile", label: "Meu perfil", icon: User, roles: ["student"] },
  { href: "/dashboard/teacher", label: "Turmas", icon: GraduationCap, roles: ["teacher"] },
  { href: "/dashboard/admin", label: "Instituição", icon: Users, roles: ["admin"] },
  { href: "/dashboard/prediction", label: "Previsão IA", icon: TrendingUp, roles: ["student", "teacher", "admin"] },
  { href: "/dashboard/mentorship", label: "Mentoria IA", icon: MessageSquare, roles: ["student"] },
  { href: "/dashboard/reports", label: "Relatórios", icon: FileText, roles: ["student", "teacher", "admin"] },
  { href: "/dashboard/settings", label: "Configurações", icon: Settings, roles: ["student", "teacher", "admin"] },
];

interface SidebarProps {
  role: UserRole;
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ role, collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const filtered = navItems.filter((item) => item.roles.includes(role));

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 260 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
      className="fixed left-0 top-0 z-40 flex h-screen flex-col border-r border-white/10 bg-[var(--sidebar)] text-[var(--sidebar-foreground)]"
    >
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
        <Link href="/" className="flex items-center gap-2 overflow-hidden">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-lg font-bold tracking-tight"
              >
                ALMA
              </motion.span>
            )}
          </AnimatePresence>
        </Link>
        <button
          onClick={onToggle}
          className="rounded-lg p-1.5 hover:bg-white/10 transition-colors"
          aria-label="Alternar sidebar"
        >
          <ChevronLeft className={cn("h-5 w-5 transition-transform", collapsed && "rotate-180")} />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3 scrollbar-thin">
        {filtered.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all",
                active ? "bg-white/15 text-white shadow-sm" : "text-slate-400 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-white/10 p-4">
        {!collapsed && (
          <div className="rounded-xl bg-gradient-to-br from-violet-600/30 to-blue-600/20 p-3">
            <div className="flex items-center gap-2 text-xs font-medium text-violet-200">
              <Sparkles className="h-4 w-4" />
              IA ativa
            </div>
            <p className="mt-1 text-xs text-slate-400">Análise preditiva em tempo real</p>
          </div>
        )}
      </div>
    </motion.aside>
  );
}
