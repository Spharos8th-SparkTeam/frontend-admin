import type { ReactNode } from "react";
import Link from "next/link";

import { Badge, type BadgeVariant } from "@/components/atoms/Badge";
import { Text } from "@/components/atoms/Text";
import { cn } from "@/shared/lib/cn";

type PreviewRowProps = {
    href?: string;
    primary: string;
    secondary?: string;
    meta?: string;
    badgeLabel?: string;
    badgeVariant?: BadgeVariant;
    trailing?: ReactNode;
    className?: string;
};

export function PreviewRow({
    href,
    primary,
    secondary,
    meta,
    badgeLabel,
    badgeVariant = "neutral",
    trailing,
    className,
}: PreviewRowProps) {
    const content = (
        <>
            <div className="min-w-0 flex-1 space-y-0.5">
                <Text as="p" variant="body" className="truncate font-semibold">
                    {primary}
                </Text>
                {secondary ? (
                    <Text as="p" variant="caption" className="truncate text-[12px]">
                        {secondary}
                    </Text>
                ) : null}
                {meta ? (
                    <Text as="p" variant="caption" className="truncate text-[12px] text-clay-muted/80">
                        {meta}
                    </Text>
                ) : null}
            </div>
            <div className="flex shrink-0 items-center gap-2">
                {badgeLabel ? <Badge variant={badgeVariant}>{badgeLabel}</Badge> : null}
                {trailing}
            </div>
        </>
    );

    const rowClassName = cn(
        "flex w-full items-center gap-3 rounded-[var(--radius-clay-sm)] px-2 py-3 text-left transition-colors",
        href && "hover:bg-clay-lavender/25",
        className,
    );

    if (href) {
        return (
            <Link href={href} className={rowClassName}>
                {content}
            </Link>
        );
    }

    return <div className={rowClassName}>{content}</div>;
}
