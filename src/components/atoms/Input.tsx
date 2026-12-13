"use client";

import { cn } from "@/shared/lib/cn";

const VARIANT_CLASS = {
    pill: "rounded-full border border-transparent bg-clay-peach/50 py-2.5 px-4 text-clay-navy placeholder:text-clay-muted shadow-clay-sm",
    field: "rounded-2xl border border-clay-line bg-white px-4 py-3 text-clay-navy placeholder:text-clay-muted shadow-clay-sm focus:border-clay-lavender",
} as const;

type InputProps = {
    id: string;
    name?: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    type?: "text" | "search" | "email" | "password";
    variant?: keyof typeof VARIANT_CLASS;
    required?: boolean;
    readOnly?: boolean;
    className?: string;
    "aria-label"?: string;
};

export function Input({
    id,
    name,
    value,
    onChange,
    placeholder,
    type = "text",
    variant = "field",
    required = false,
    readOnly = false,
    className,
    "aria-label": ariaLabel,
}: InputProps) {
    return (
        <input
            id={id}
            name={name}
            type={type}
            value={value}
            placeholder={placeholder}
            required={required}
            readOnly={readOnly}
            aria-label={ariaLabel}
            onChange={(event) => onChange(event.target.value)}
            className={cn(
                "w-full text-sm outline-none",
                "[&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden",
                VARIANT_CLASS[variant],
                readOnly && "bg-clay-pink/40 text-clay-muted",
                className,
            )}
        />
    );
}
