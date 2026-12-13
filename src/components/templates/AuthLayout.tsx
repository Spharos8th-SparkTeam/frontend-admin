import type { ReactNode } from "react";

import { Logo } from "@/components/atoms/Logo";
import { Text } from "@/components/atoms/Text";
import { cn } from "@/shared/lib/cn";

type AuthLayoutProps = {
    title: string;
    description: string;
    children: ReactNode;
    className?: string;
};

export function AuthLayout({ title, description, children, className }: AuthLayoutProps) {
    return (
        <div className={cn("flex min-h-dvh items-center justify-center px-5 py-10", className)}>
            <div className="w-full max-w-md space-y-8">
                <div className="space-y-4 text-center">
                    <Logo href="/admin/login" size="lg" className="justify-center" />
                    <div className="space-y-2">
                        <Text as="h1" variant="title">
                            {title}
                        </Text>
                        <Text variant="caption" className="text-base">
                            {description}
                        </Text>
                    </div>
                </div>
                <div className="clay-panel rounded-[var(--radius-clay)] p-6 sm:p-8">{children}</div>
            </div>
        </div>
    );
}
