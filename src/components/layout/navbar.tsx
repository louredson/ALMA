"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, Moon, Sun, Search, Menu } from "lucide-react";
import { useTheme } from "@/components/providers/theme-provider";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { notifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

interface NavbarProps {
  userName: string;
  userAvatar: string;
  subtitle?: string;
  onMenuClick?: () => void;
}

export function Navbar({ userName, userAvatar, subtitle, onMenuClick }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [showNotif, setShowNotif] = useState(false);
  const unread = notifications.filter((n) => n.unread).length;

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--card)]/80 px-4 backdrop-blur-md lg:px-6">
      <div className="flex items-center gap-3">
        <button className="rounded-lg p-2 hover:bg-[var(--muted)] lg:hidden" onClick={onMenuClick}>
          <Menu className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-lg font-semibold">Olá, {userName.split(" ")[0]} 👋</h1>
          {subtitle && <p className="text-xs text-[var(--muted-foreground)]">{subtitle}</p>}
        </div>
      </div>

      <div className="flex flex-1 items-center justify-end gap-2 md:gap-4">
        <div className="relative hidden max-w-xs flex-1 md:block">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted-foreground)]" />
          <input
            placeholder="Buscar..."
            className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--muted)] pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--ring)]"
          />
        </div>

        <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Alternar tema">
          {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </Button>

        <div className="relative">
          <Button variant="ghost" size="icon" onClick={() => setShowNotif(!showNotif)} className="relative">
            <Bell className="h-5 w-5" />
            {unread > 0 && (
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--danger)] text-[10px] font-bold text-white">
                {unread}
              </span>
            )}
          </Button>
          {showNotif && (
            <div className="absolute right-0 top-12 w-80 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-2 shadow-xl">
              <p className="px-3 py-2 text-sm font-semibold">Notificações</p>
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className={cn(
                    "rounded-xl px-3 py-2 text-sm transition-colors hover:bg-[var(--muted)]",
                    n.unread && "bg-violet-500/5"
                  )}
                >
                  <p className="font-medium">{n.title}</p>
                  <p className="text-xs text-[var(--muted-foreground)]">{n.desc}</p>
                  <p className="mt-1 text-[10px] text-[var(--muted-foreground)]">{n.time}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        <Link href="/dashboard/student/profile" className="flex items-center gap-2 rounded-xl p-1 hover:bg-[var(--muted)]">
          <Avatar>
            <AvatarFallback>{userAvatar}</AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  );
}
