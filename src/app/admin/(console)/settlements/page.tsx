import type { Metadata } from "next";

import { SettlementManagementPage } from "@/features/settlements/SettlementManagementPage";

export const instant = false;

export const metadata: Metadata = {
    title: "정산 관리 · ReSpark Admin",
};

export default function AdminSettlementsPage() {
    return <SettlementManagementPage />;
}
