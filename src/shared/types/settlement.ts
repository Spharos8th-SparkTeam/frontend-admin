import type { BadgeVariant } from "@/components/atoms/Badge";

export type SettlementStatus =
    | "정산 승인 대기"
    | "정산 취소 대기"
    | "정산 완료"
    | "정산 취소 완료";

export type SettlementPreviewItem = {
    id: string;
    sellerEmail: string;
    amountLabel: string;
    status: SettlementStatus;
    requestedAt: string;
};

export const SETTLEMENT_STATUS_BADGE: Record<SettlementStatus, BadgeVariant> = {
    "정산 승인 대기": "warning",
    "정산 취소 대기": "danger",
    "정산 완료": "success",
    "정산 취소 완료": "neutral",
};
