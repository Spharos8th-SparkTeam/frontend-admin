import type { ReactNode } from "react";

import { AdminSidebar } from "@/components/organisms/AdminSidebar";
import { AdminTopBar } from "@/components/organisms/AdminTopBar";
import { cn } from "@/shared/lib/cn";

type AdminLayoutProps = {
    children: ReactNode;
    adminName?: string;
    adminRole?: string;
    onLogout?: () => void;
    className?: string;
};

export function AdminLayout({
    children,
    adminName = "admin",
    adminRole = "관리자",
    onLogout,
    className,
}: AdminLayoutProps) {
    return (
        <div
            className={cn(
                "relative min-h-dvh md:grid md:grid-cols-[248px_minmax(0,1fr)]",
                className,
            )}
        >
            <AdminSidebar />
            <div className="flex min-w-0 flex-col">
                <AdminTopBar name={adminName} role={adminRole} onLogout={onLogout} />
                <main className="flex-1 px-5 py-6 md:px-8 md:py-8">{children}</main>
            </div>
        </div>
    );
}
