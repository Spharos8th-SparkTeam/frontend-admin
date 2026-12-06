"use client";

import { Button } from "@/components/atoms/Button";
import { AdminMeta } from "@/components/molecules/AdminMeta";
import { cn } from "@/shared/lib/cn";

type AdminTopBarProps = {
    name: string;
    role: string;
    onLogout?: () => void;
    className?: string;
};

export function AdminTopBar({ name, role, onLogout, className }: AdminTopBarProps) {
    return (
        <div
            className={cn(
                "flex flex-wrap items-center justify-end gap-3 border-b border-clay-line/80 bg-white/45 px-5 py-3 backdrop-blur-md",
                className,
            )}
        >
            <AdminMeta name={name} role={role} />
            <Button type="button" variant="outline" size="sm" onClick={onLogout}>
                로그아웃
            </Button>
        </div>
    );
}
