"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { AdminLayout } from "@/components/templates/AdminLayout";
import { clearAdminSession, readAdminSession } from "@/features/auth/adminSession";
import type { AdminSession } from "@/shared/types/adminAuth";

type AdminAuthGuardProps = {
    children: ReactNode;
};

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export function AdminAuthGuard({ children }: AdminAuthGuardProps) {
    const router = useRouter();
    const [session, setSession] = useState<AdminSession | null>(null);
    const [status, setStatus] = useState<AuthStatus>("loading");

    useEffect(() => {
        const current = readAdminSession();
        if (!current) {
            setStatus("unauthenticated");
            router.replace("/admin/login");
            return;
        }
        setSession(current);
        setStatus("authenticated");
    }, [router]);

    const handleLogout = () => {
        clearAdminSession();
        setSession(null);
        setStatus("unauthenticated");
        router.replace("/admin/login");
    };

    if (status !== "authenticated" || !session) {
        // instant = false 페이지이므로 미인증/로딩 시 보호 화면을 노출하지 않는다.
        return <div className="min-h-dvh" aria-busy="true" />;
    }

    return (
        <AdminLayout
            adminName={session.loginId}
            adminRole={session.role}
            onLogout={handleLogout}
        >
            {children}
        </AdminLayout>
    );
}
