import type { ReactNode } from "react";
import Link from "next/link";

import { Text } from "@/components/atoms/Text";
import { cn } from "@/shared/lib/cn";

type SectionHeaderProps = {
    title: string;
    description?: string;
    href?: string;
    actionLabel?: string;
    action?: ReactNode;
    className?: string;
};

export function SectionHeader({
    title,
    description,
    href,
    actionLabel = "전체 보기",
    action,
    className,
}: SectionHeaderProps) {
    let trailing: ReactNode = null;

    if (action) {
        trailing = action;
    } else if (href) {
        trailing = (
            <Link
                href={href}
                className="shrink-0 text-sm font-semibold text-clay-muted transition-colors hover:text-clay-navy"
            >
                {actionLabel}
            </Link>
        );
    }

    return (
        <div className={cn("flex items-start justify-between gap-4", className)}>
            <div className="space-y-1">
                <Text as="h2" variant="subtitle">
                    {title}
                </Text>
                {description ? (
                    <Text as="p" variant="caption">
                        {description}
                    </Text>
                ) : null}
            </div>
            {trailing}
        </div>
    );
}
