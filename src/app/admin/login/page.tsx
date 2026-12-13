import type { Metadata } from "next";

import { AdminLoginPage } from "@/features/auth/AdminLoginPage";

export const instant = false;

export const metadata: Metadata = {
    title: "관리자 로그인 · ReSpark Admin",
};

export default function AdminLoginRoutePage() {
    return <AdminLoginPage />;
}
