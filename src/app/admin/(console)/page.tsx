import type { Metadata } from "next";

import { DashboardHome } from "@/features/dashboard/DashboardHome";

// 클라이언트 세션 가드가 있어 instant navigation 검증에서 제외한다.
export const instant = false;

export const metadata: Metadata = {
    title: "대시보드 홈 · ReSpark Admin",
};

export default function AdminDashboardPage() {
    return <DashboardHome />;
}
