import type { HTMLAttributes } from "react";
import Link from "next/link";

import { cn } from "@/shared/lib/cn";

type LogoProps = {
    href?: string;
    size?: "sm" | "lg";
    className?: string;
} & Omit<HTMLAttributes<HTMLAnchorElement>, "href">;

export function Logo({ href = "/admin", size = "sm", className, ...props }: LogoProps) {
    const textClass =
        size === "lg"
            ? "text-5xl font-extrabold tracking-tight sm:text-6xl"
            : "text-xl font-extrabold tracking-wide";

    return (
        <Link
            href={href}
            aria-label="ReSpark Admin 홈"
            className={cn("flex items-end gap-2", className)}
            {...props}
        >
            <span
                className={cn("leading-none text-clay-purple", textClass)}
                style={{ fontFamily: "var(--font-nunito), Nunito, 'Noto Sans KR', sans-serif" }}
            >
                ReSpark
            </span>
            <span className="mb-0.5 text-[11px] font-semibold tracking-[0.16em] text-clay-muted">
                ADMIN
            </span>
        </Link>
    );
}
