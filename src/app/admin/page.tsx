import type { Metadata } from "next";

import { DashboardHome } from "@/features/dashboard/DashboardHome";

export const metadata: Metadata = {
    title: "대시보드 홈 · Spark Admin",
};

export default function AdminDashboardPage() {
    return <DashboardHome />;
}
