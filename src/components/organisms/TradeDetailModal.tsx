"use client";

import { useEffect } from "react";

import { Button } from "@/components/atoms/Button";
import { Divider } from "@/components/atoms/Divider";
import { Surface } from "@/components/atoms/Surface";
import { Text } from "@/components/atoms/Text";
import { Thumbnail } from "@/components/atoms/Thumbnail";
import { DetailField } from "@/components/molecules/DetailField";
import { TradeStatusBadge } from "@/components/molecules/TradeStatusBadge";
import type { TradeDetail } from "@/shared/types/trade";
import { cn } from "@/shared/lib/cn";

type TradeDetailModalProps = {
    trade: TradeDetail | null;
    open: boolean;
    onClose: () => void;
    onCancelTrade?: (tradeId: string) => void;
    className?: string;
};

export function TradeDetailModal({
    trade,
    open,
    onClose,
    onCancelTrade,
    className,
}: TradeDetailModalProps) {
    useEffect(() => {
        if (!open) {
            return;
        }

        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [open, onClose]);

    if (!open || !trade) {
        return null;
    }

    return (
        <div
            className={cn(
                "fixed inset-0 z-50 flex items-end justify-center bg-clay-navy/35 p-4 sm:items-center",
                className,
            )}
            role="presentation"
            onClick={onClose}
        >
            <Surface
                as="div"
                role="dialog"
                aria-modal="true"
                aria-labelledby="trade-detail-title"
                className="max-h-[90vh] w-full max-w-xl space-y-5 overflow-y-auto shadow-float"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                        <Text as="h2" id="trade-detail-title" variant="subtitle">
                            거래 상세
                        </Text>
                        <Text as="p" variant="caption">
                            {trade.id}
                        </Text>
                    </div>
                    <Button type="button" variant="ghost" size="sm" onClick={onClose}>
                        닫기
                    </Button>
                </div>

                <div className="flex items-center gap-4">
                    <Thumbnail src={trade.productImageUrl} alt={trade.productName} size="lg" />
                    <div className="min-w-0 space-y-1">
                        <Text as="p" variant="body" className="font-semibold">
                            {trade.productName}
                        </Text>
                        <TradeStatusBadge status={trade.status} />
                    </div>
                </div>

                <Divider />

                <div className="grid gap-4 sm:grid-cols-2">
                    <DetailField label="판매자">
                        {trade.sellerNickname} · {trade.sellerEmail}
                    </DetailField>
                    <DetailField label="구매자">
                        {trade.buyerNickname} · {trade.buyerEmail}
                    </DetailField>
                    <DetailField label="상품명">{trade.productName}</DetailField>
                    <DetailField label="거래 상태">{trade.statusDetail}</DetailField>
                    <DetailField label="거래 금액">{trade.amountLabel}</DetailField>
                    <DetailField label="결제 방식">{trade.paymentMethod}</DetailField>
                    <DetailField label="판매자 주소" className="sm:col-span-2">
                        {trade.sellerAddress}
                    </DetailField>
                    <DetailField label="구매자 주소" className="sm:col-span-2">
                        {trade.buyerAddress}
                    </DetailField>
                    <DetailField label="정산 정보" className="sm:col-span-2">
                        {trade.settlementSummary}
                    </DetailField>
                </div>

                {trade.canCancel ? (
                    <>
                        <Divider />
                        <div className="flex justify-end">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => onCancelTrade?.(trade.id)}
                            >
                                거래 취소
                            </Button>
                        </div>
                    </>
                ) : null}
            </Surface>
        </div>
    );
}
