import type { Metadata } from "next";

import { TradeManagementPage } from "@/features/trades/TradeManagementPage";

export const instant = false;

export const metadata: Metadata = {
    title: "거래 관리 · ReSpark Admin",
};

export default function AdminTradesPage() {
    return <TradeManagementPage />;
}
