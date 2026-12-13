"use client";

import { Button } from "@/components/atoms/Button";
import { Text } from "@/components/atoms/Text";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeaderCell,
    TableRow,
} from "@/components/atoms/Table";
import { SettlementStatusBadge } from "@/components/molecules/SettlementStatusBadge";
import type { SettlementItem } from "@/shared/types/settlement";
import { cn } from "@/shared/lib/cn";

type SettlementTableProps = {
    items: SettlementItem[];
    onApprove: (settlementId: string) => void;
    onCancelApprove: (settlementId: string) => void;
    className?: string;
};

export function SettlementTable({
    items,
    onApprove,
    onCancelApprove,
    className,
}: SettlementTableProps) {
    if (items.length === 0) {
        return (
            <Text as="p" variant="caption" className={cn("py-8 text-center", className)}>
                조건에 맞는 정산 내역이 없습니다.
            </Text>
        );
    }

    return (
        <Table className={className}>
            <TableHead>
                <TableRow className="hover:bg-transparent">
                    <TableHeaderCell>판매자</TableHeaderCell>
                    <TableHeaderCell>영문 예금주</TableHeaderCell>
                    <TableHeaderCell>계좌</TableHeaderCell>
                    <TableHeaderCell>은행</TableHeaderCell>
                    <TableHeaderCell>은행코드</TableHeaderCell>
                    <TableHeaderCell>정산액</TableHeaderCell>
                    <TableHeaderCell>연동 거래</TableHeaderCell>
                    <TableHeaderCell>요청일</TableHeaderCell>
                    <TableHeaderCell>완료일시</TableHeaderCell>
                    <TableHeaderCell>상태</TableHeaderCell>
                    <TableHeaderCell className="text-right">처리</TableHeaderCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {items.map((item) => (
                    <TableRow key={item.id}>
                        <TableCell>
                            <div className="space-y-0.5">
                                <p className="font-semibold text-clay-navy">{item.sellerNickname}</p>
                                <p className="text-xs text-clay-muted">
                                    {item.sellerEmail} · 거래 {item.tradeCount}건
                                </p>
                            </div>
                        </TableCell>
                        <TableCell>{item.accountHolder}</TableCell>
                        <TableCell className="tabular-nums">{item.accountNumber}</TableCell>
                        <TableCell>{item.bankName}</TableCell>
                        <TableCell>{item.bankCode}</TableCell>
                        <TableCell className="tabular-nums font-semibold">{item.amountLabel}</TableCell>
                        <TableCell className="max-w-[160px] truncate">
                            {item.linkedTradeIds.length > 0 ? item.linkedTradeIds.join(", ") : "—"}
                        </TableCell>
                        <TableCell>{item.requestedAt}</TableCell>
                        <TableCell>{item.completedAt ?? "—"}</TableCell>
                        <TableCell>
                            <SettlementStatusBadge status={item.status} />
                        </TableCell>
                        <TableCell className="text-right">
                            {item.status === "정산 승인 대기" ? (
                                <Button
                                    type="button"
                                    variant="solid"
                                    size="sm"
                                    onClick={() => onApprove(item.id)}
                                >
                                    정산 승인
                                </Button>
                            ) : null}
                            {item.status === "정산 취소 대기" ? (
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => onCancelApprove(item.id)}
                                >
                                    정산 취소 승인
                                </Button>
                            ) : null}
                            {item.status === "정산 완료" || item.status === "정산 취소 완료"
                                ? "—"
                                : null}
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
