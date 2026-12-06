"use client";

import Link from "next/link";

import { Badge } from "@/components/atoms/Badge";
import { cn } from "@/shared/lib/cn";

type NavItemProps = {
    href: string;
    label: string;
    active?: boolean;
    count?: number;
    className?: string;
};

export function NavItem({ href, label, active = false, count, className }: NavItemProps) {
    return (
        <Link
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
                "flex shrink-0 items-center justify-between gap-3 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors",
                active
                    ? "bg-clay-purple text-white shadow-clay-sm"
                    : "text-clay-muted hover:bg-white/80 hover:text-clay-navy",
                className,
            )}
        >
            <span>{label}</span>
            {typeof count === "number" && count > 0 ? (
                <Badge variant="count">{count}</Badge>
            ) : null}
        </Link>
    );
}
