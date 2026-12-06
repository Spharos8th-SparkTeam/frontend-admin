import type { BadgeVariant } from "@/components/atoms/Badge";

export type TradeStatus = "진행 중" | "구매 확정" | "취소";

export type TradeStatusFilter = "전체" | TradeStatus;

export type TradePreviewItem = {
    id: string;
    sellerEmail: string;
    buyerEmail: string;
    status: TradeStatus;
    amountLabel: string;
    productName: string;
};

export type TradeDetail = TradePreviewItem & {
    sellerNickname: string;
    buyerNickname: string;
    statusDetail: string;
    paymentMethod: string;
    sellerAddress: string;
    buyerAddress: string;
    settlementSummary: string;
    productImageUrl: string;
    canCancel: boolean;
};

export const TRADE_STATUS_BADGE: Record<TradeStatus, BadgeVariant> = {
    "진행 중": "info",
    "구매 확정": "success",
    취소: "neutral",
};

export const TRADE_STATUS_FILTER_OPTIONS: { value: TradeStatusFilter; label: string }[] = [
    { value: "전체", label: "전체 상태" },
    { value: "진행 중", label: "진행 중" },
    { value: "구매 확정", label: "구매 확정" },
    { value: "취소", label: "취소" },
];

export const TRADE_PAGE_SIZE = 20;
