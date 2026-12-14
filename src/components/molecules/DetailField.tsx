import type { ReactNode } from "react";

import { Text } from "@/components/atoms/Text";
import { cn } from "@/shared/lib/cn";

type DetailFieldProps = {
    label: string;
    children: ReactNode;
    className?: string;
};

export function DetailField({ label, children, className }: DetailFieldProps) {
    return (
        <div className={cn("space-y-1", className)}>
            <Text as="p" variant="caption" className="text-[12px]">
                {label}
            </Text>
            <div className="text-sm font-medium text-clay-navy">{children}</div>
        </div>
    );
}
