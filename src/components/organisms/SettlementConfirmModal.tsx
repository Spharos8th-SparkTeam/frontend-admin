"use client";

import { useEffect } from "react";

import { Button } from "@/components/atoms/Button";
import { Divider } from "@/components/atoms/Divider";
import { Surface } from "@/components/atoms/Surface";
import { Text } from "@/components/atoms/Text";
import { DetailField } from "@/components/molecules/DetailField";
import type { SettlementItem } from "@/shared/types/settlement";
import { cn } from "@/shared/lib/cn";

type SettlementConfirmMode = "approve" | "cancel";

type SettlementConfirmModalProps = {
    settlement: SettlementItem | null;
    mode: SettlementConfirmMode | null;
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    className?: string;
};

export function SettlementConfirmModal({
    settlement,
    mode,
    open,
    onClose,
    onConfirm,
    className,
}: SettlementConfirmModalProps) {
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

    if (!open || !settlement || !mode) {
        return null;
    }

    const isApprove = mode === "approve";
    const title = isApprove ? "정산 승인" : "정산 취소 승인";
    const question = isApprove ? "정산을 승인할까요?" : "정산 취소를 승인할까요?";
    const confirmLabel = isApprove ? "승인" : "취소 승인";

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
                aria-labelledby="settlement-confirm-title"
                className="w-full max-w-md space-y-5 shadow-float"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                        <Text as="h2" id="settlement-confirm-title" variant="subtitle">
                            {title}
                        </Text>
                        <Text as="p" variant="caption">
                            {question}
                        </Text>
                    </div>
                    <Button type="button" variant="ghost" size="sm" onClick={onClose}>
                        닫기
                    </Button>
                </div>

                <Divider />

                <div className="grid gap-3">
                    <DetailField label="판매자 이메일">{settlement.sellerEmail}</DetailField>
                    <DetailField label="정산 금액(수수료 차감)">{settlement.amountLabel}</DetailField>
                    <DetailField label="예금주(영문)">{settlement.accountHolder}</DetailField>
                    <DetailField label="계좌번호">{settlement.accountNumber}</DetailField>
                    <DetailField label="은행(영문)">{settlement.bankName}</DetailField>
                    <DetailField label="은행코드">{settlement.bankCode}</DetailField>
                    {!isApprove && settlement.buyerEmail ? (
                        <DetailField label="구매자 이메일">{settlement.buyerEmail}</DetailField>
                    ) : null}
                    {!isApprove ? (
                        <Text as="p" variant="caption">
                            정산 취소 시 거래 취소 승인 및 PG사에 거래 취소 요청이 전송됩니다.
                        </Text>
                    ) : (
                        <Text as="p" variant="caption">
                            구매 확정 후 1시간 이내 지급을 목표로 PG/에스크로에 연동합니다.
                        </Text>
                    )}
                </div>

                <div className="flex justify-end gap-2">
                    <Button type="button" variant="outline" size="sm" onClick={onClose}>
                        닫기
                    </Button>
                    <Button type="button" variant="solid" size="sm" onClick={onConfirm}>
                        {confirmLabel}
                    </Button>
                </div>
            </Surface>
        </div>
    );
}
