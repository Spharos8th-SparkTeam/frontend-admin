import type { HTMLAttributes } from "react";

import { cn } from "@/shared/lib/cn";

type DividerProps = {
    className?: string;
} & HTMLAttributes<HTMLHRElement>;

export function Divider({ className, ...props }: DividerProps) {
    return <hr className={cn("border-0 border-t border-clay-line", className)} {...props} />;
}
