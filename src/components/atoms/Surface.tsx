import type { ElementType, HTMLAttributes, ReactNode } from "react";

import { cn } from "@/shared/lib/cn";

type SurfaceProps = {
    as?: ElementType;
    children: ReactNode;
    className?: string;
    padded?: boolean;
} & HTMLAttributes<HTMLElement>;

export function Surface({
    as: Component = "div",
    children,
    className,
    padded = true,
    ...props
}: SurfaceProps) {
    return (
        <Component
            className={cn(
                "clay-panel rounded-[var(--radius-clay-sm)]",
                padded && "p-5 md:p-6",
                className,
            )}
            {...props}
        >
            {children}
        </Component>
    );
}
