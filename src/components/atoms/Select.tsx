"use client";

import { cn } from "@/shared/lib/cn";

export type SelectOption = {
    value: string;
    label: string;
};

type SelectProps = {
    id: string;
    value: string;
    options: SelectOption[];
    onChange: (value: string) => void;
    ariaLabel: string;
    required?: boolean;
    variant?: "inline" | "field";
    className?: string;
};

export function Select({
    id,
    value,
    options,
    onChange,
    ariaLabel,
    required = false,
    variant = "field",
    className,
}: SelectProps) {
    const select = (
        <select
            id={id}
            value={value}
            aria-label={ariaLabel}
            required={required}
            onChange={(event) => onChange(event.target.value)}
            className={cn(
                "appearance-none text-sm text-clay-navy outline-none",
                variant === "field"
                    ? "w-full rounded-2xl border border-clay-line bg-white px-4 py-3 pr-10 shadow-clay-sm focus:border-clay-lavender"
                    : "rounded-full bg-transparent px-2 py-1.5",
                className,
            )}
        >
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    );

    if (variant === "inline") {
        return select;
    }

    return (
        <div className="relative">
            {select}
            <span
                aria-hidden
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-clay-muted"
            >
                ▾
            </span>
        </div>
    );
}
