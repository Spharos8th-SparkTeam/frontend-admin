import type { BadgeVariant } from "@/components/atoms/Badge";

export type SettlementStatus =
    | "정산 승인 대기"
    | "정산 취소 대기"
    | "정산 완료"
    | "정산 취소 완료";

export type SettlementStatusFilter = "전체 정산 기록" | SettlementStatus;

export type SettlementPreviewItem = {
    id: string;
    sellerEmail: string;
    amountLabel: string;
    status: SettlementStatus;
    requestedAt: string;
};

export type SettlementItem = SettlementPreviewItem & {
    sellerNickname: string;
    accountHolder: string;
    accountNumber: string;
    bankName: string;
    bankCode: string;
    linkedTradeIds: string[];
    tradeCount: number;
    completedAt: string | null;
    buyerEmail?: string;
};

export const SETTLEMENT_STATUS_BADGE: Record<SettlementStatus, BadgeVariant> = {
    "정산 승인 대기": "warning",
    "정산 취소 대기": "danger",
    "정산 완료": "success",
    "정산 취소 완료": "neutral",
};

export const SETTLEMENT_PAGE_SIZE = 20;

export function buildSettlementStatusFilterOptions(
    counts: Record<SettlementStatusFilter, number>,
): { value: SettlementStatusFilter; label: string }[] {
    return [
        { value: "전체 정산 기록", label: `전체 정산 기록 (${counts["전체 정산 기록"]})` },
        { value: "정산 승인 대기", label: `정산 승인 대기 (${counts["정산 승인 대기"]})` },
        { value: "정산 취소 대기", label: `정산 취소 대기 (${counts["정산 취소 대기"]})` },
        { value: "정산 완료", label: `정산 완료 (${counts["정산 완료"]})` },
        { value: "정산 취소 완료", label: `정산 취소 완료 (${counts["정산 취소 완료"]})` },
    ];
}
