import type { ReactNode } from "react";

import { cn } from "@/shared/lib/cn";

type LabelProps = {
    htmlFor: string;
    children: ReactNode;
    visuallyHidden?: boolean;
    required?: boolean;
    className?: string;
};

export function Label({
    htmlFor,
    children,
    visuallyHidden = false,
    required = false,
    className,
}: LabelProps) {
    return (
        <label
            htmlFor={htmlFor}
            className={cn(
                visuallyHidden ? "sr-only" : "text-sm font-semibold text-clay-navy",
                className,
            )}
        >
            {children}
            {required ? (
                <span className="ml-0.5 text-clay-purple" aria-hidden>
                    *
                </span>
            ) : null}
        </label>
    );
}
