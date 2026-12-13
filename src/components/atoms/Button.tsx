import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

import { cn } from "@/shared/lib/cn";

const VARIANT_CLASS = {
    solid: [
        "bg-clay-purple text-white shadow-clay-sm",
        "hover:bg-[#7040D4]",
        "active:shadow-clay-pressed active:translate-y-px",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-purple",
        "focus-visible:ring-offset-2 focus-visible:ring-offset-clay-cream",
        "transition-[box-shadow,transform,background-color] duration-150",
        "motion-reduce:transition-none motion-reduce:active:translate-y-0",
        "motion-reduce:active:shadow-clay-sm clay-motion",
    ].join(" "),
    outline: [
        "border border-clay-line bg-white/90 text-clay-navy shadow-clay-sm",
        "hover:bg-clay-pink/60",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-lavender",
        "focus-visible:ring-offset-2 focus-visible:ring-offset-clay-cream",
    ].join(" "),
    ghost: "text-clay-navy hover:bg-white/80",
    soft: "border border-clay-navy/20 bg-white text-clay-navy shadow-clay-sm hover:bg-clay-lavender/40",
} as const;

const SIZE_CLASS = {
    sm: "min-w-0 px-4 py-2 text-xs",
    md: "min-w-0 px-5 py-2.5 text-sm",
    lg: "min-w-0 px-6 py-3 text-sm",
} as const;

type ButtonVariant = keyof typeof VARIANT_CLASS;
type ButtonSize = keyof typeof SIZE_CLASS;

type ButtonProps = {
    variant?: ButtonVariant;
    size?: ButtonSize;
    href?: string;
    children: ReactNode;
    className?: string;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
    variant = "solid",
    size = "md",
    href,
    children,
    className,
    type = "button",
    ...props
}: ButtonProps) {
    const classNames = cn(
        "inline-flex max-w-full items-center justify-center gap-1 rounded-full font-semibold whitespace-normal",
        "disabled:cursor-not-allowed disabled:opacity-50",
        VARIANT_CLASS[variant],
        SIZE_CLASS[size],
        className,
    );

    if (href) {
        return (
            <Link href={href} className={classNames}>
                {children}
            </Link>
        );
    }

    return (
        <button type={type} className={classNames} {...props}>
            {children}
        </button>
    );
}
