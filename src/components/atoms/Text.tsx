import type { ElementType, HTMLAttributes, ReactNode } from "react";

import { cn } from "@/shared/lib/cn";

const VARIANT_CLASS = {
    eyebrow: "text-[11px] font-semibold tracking-[0.2em] text-clay-purple uppercase",
    title: "font-[family-name:var(--font-nunito)] text-[1.7rem] font-bold tracking-[-0.03em] text-clay-navy sm:text-4xl sm:tracking-[-0.04em]",
    subtitle: "font-[family-name:var(--font-nunito)] text-[1.35rem] font-bold tracking-[-0.03em] text-clay-navy",
    body: "text-sm font-medium text-clay-navy",
    caption: "text-[14px] font-medium tracking-wide text-clay-muted",
    label: "text-sm font-semibold text-clay-navy",
    meta: "text-sm font-medium text-clay-muted",
    price: "text-base font-bold tabular-nums tracking-tight text-clay-navy",
} as const;

type TextVariant = keyof typeof VARIANT_CLASS;

type TextProps = {
    as?: ElementType;
    variant?: TextVariant;
    children: ReactNode;
    className?: string;
} & HTMLAttributes<HTMLElement>;

export function Text({
    as: Component = "p",
    variant = "body",
    children,
    className,
    ...props
}: TextProps) {
    return (
        <Component
            className={cn(VARIANT_CLASS[variant], className)}
            style={
                variant === "title" || variant === "subtitle"
                    ? { fontFamily: "var(--font-nunito), Nunito, 'Noto Sans KR', sans-serif" }
                    : undefined
            }
            {...props}
        >
            {children}
        </Component>
    );
}
