import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/shared/lib/cn";

const VARIANT_CLASS = {
    count: "min-w-5 bg-clay-purple px-1.5 text-[10px] font-semibold leading-4 text-white shadow-clay-sm",
    neutral: "bg-status-sold-bg px-2.5 py-0.5 text-xs font-semibold text-status-sold-text shadow-clay-sm",
    info: "bg-[#E8EEF8] px-2.5 py-0.5 text-xs font-semibold text-[#3A5A8A] shadow-clay-sm",
    warning: "bg-status-reserved-bg px-2.5 py-0.5 text-xs font-semibold text-status-reserved-text shadow-clay-sm",
    danger: "bg-[#FCE8EC] px-2.5 py-0.5 text-xs font-semibold text-[#9B3B4F] shadow-clay-sm",
    success: "bg-status-sale-bg px-2.5 py-0.5 text-xs font-semibold text-status-sale-text shadow-clay-sm",
} as const;

export type BadgeVariant = keyof typeof VARIANT_CLASS;

type BadgeProps = {
    variant?: BadgeVariant;
    children: ReactNode;
    className?: string;
} & HTMLAttributes<HTMLSpanElement>;

export function Badge({ variant = "neutral", children, className, ...props }: BadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex max-w-full min-w-0 items-center justify-center gap-1 rounded-full leading-none",
                VARIANT_CLASS[variant],
                className,
            )}
            {...props}
        >
            {children}
        </span>
    );
}
