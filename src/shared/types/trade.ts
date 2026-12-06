import type { BadgeVariant } from "@/components/atoms/Badge";

export type TradeStatus = "진행 중" | "구매 확정" | "취소";

export type TradePreviewItem = {
    id: string;
    sellerEmail: string;
    buyerEmail: string;
    status: TradeStatus;
    amountLabel: string;
    productName: string;
};

export const TRADE_STATUS_BADGE: Record<TradeStatus, BadgeVariant> = {
    "진행 중": "info",
    "구매 확정": "success",
    취소: "neutral",
};
