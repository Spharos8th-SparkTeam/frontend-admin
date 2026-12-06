"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { LoginForm } from "@/components/organisms/LoginForm";
import { AuthLayout } from "@/components/templates/AuthLayout";
import { readAdminSession, writeAdminSession } from "@/features/auth/adminSession";
import type { AdminSession } from "@/shared/types/adminAuth";

export function AdminLoginPage() {
    const router = useRouter();

    useEffect(() => {
        if (readAdminSession()) {
            router.replace("/admin");
        }
    }, [router]);

    const handleSuccess = (session: AdminSession) => {
        writeAdminSession(session);
        router.replace("/admin");
    };

    return (
        <AuthLayout
            title="관리자 로그인"
            description="거래와 정산을 다루는 관리자 콘솔이에요."
        >
            <LoginForm onSuccess={handleSuccess} />
        </AuthLayout>
    );
}
