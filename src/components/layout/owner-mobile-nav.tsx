"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { Bot, LayoutDashboard, MessageSquare, Settings, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const shortcuts = [
  { href: "/dashboard", label: "dashboard", Icon: LayoutDashboard },
  { href: "/inbox", label: "inbox", Icon: MessageSquare },
  { href: "/agents", label: "aiAgents", Icon: Bot },
  { href: "/automations", label: "automations", Icon: Zap },
  { href: "/settings", label: "settings", Icon: Settings },
] as const;

// This is a navigation convenience; API authorization remains server-side.
export function OwnerMobileNav() {
  const pathname = usePathname();
  const t = useTranslations("Sidebar");
  return (
    <nav
      aria-label={t("primaryNav")}
      className="genizora-owner-nav grid shrink-0 grid-cols-5 border-t border-border bg-card lg:hidden"
    >
      {shortcuts.map(({ href, label, Icon }) => {
        const active = pathname === href || pathname.startsWith(href + "/");
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            title={t(label)}
            className={cn(
              "flex min-w-0 flex-col items-center justify-center gap-1 px-1 text-[10px] font-medium focus-visible:outline-2 focus-visible:outline-primary",
              active ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted",
            )}
          >
            <Icon className="size-5 shrink-0" aria-hidden />
            <span className="w-full truncate text-center">{t(label)}</span>
          </Link>
        );
      })}
    </nav>
  );
}
