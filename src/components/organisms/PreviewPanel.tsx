import type { ReactNode } from "react";

import { Button } from "@/components/atoms/Button";
import { Divider } from "@/components/atoms/Divider";
import { Surface } from "@/components/atoms/Surface";
import { Text } from "@/components/atoms/Text";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { cn } from "@/shared/lib/cn";

type PreviewPanelProps = {
    title: string;
    description?: string;
    href: string;
    actionLabel?: string;
    children: ReactNode;
    emptyMessage?: string;
    className?: string;
};

export function PreviewPanel({
    title,
    description,
    href,
    actionLabel = "전체 보기",
    children,
    emptyMessage = "표시할 항목이 없습니다.",
    className,
}: PreviewPanelProps) {
    const items = Array.isArray(children) ? children : [children];
    const hasItems = items.some(Boolean);

    return (
        <Surface as="section" className={cn("space-y-4", className)}>
            <SectionHeader
                title={title}
                description={description}
                href={href}
                actionLabel={actionLabel}
            />
            <Divider />
            {hasItems ? (
                <div className="divide-y divide-clay-line">{children}</div>
            ) : (
                <Text as="p" variant="caption">
                    {emptyMessage}
                </Text>
            )}
            <Button href={href} variant="soft" className="w-full">
                {title}로 이동
            </Button>
        </Surface>
    );
}
