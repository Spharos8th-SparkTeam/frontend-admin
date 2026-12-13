"use client";

import { Button } from "@/components/atoms/Button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeaderCell,
    TableRow,
} from "@/components/atoms/Table";
import { Text } from "@/components/atoms/Text";
import { TradeStatusBadge } from "@/components/molecules/TradeStatusBadge";
import type { TradePreviewItem } from "@/shared/types/trade";
import { cn } from "@/shared/lib/cn";

type TradeTableProps = {
    items: TradePreviewItem[];
    onDetailClick: (tradeId: string) => void;
    className?: string;
};

export function TradeTable({ items, onDetailClick, className }: TradeTableProps) {
    if (items.length === 0) {
        return (
            <Text as="p" variant="caption" className={cn("py-8 text-center", className)}>
                조건에 맞는 거래 내역이 없습니다.
            </Text>
        );
    }

    return (
        <Table className={className}>
            <TableHead>
                <TableRow className="hover:bg-transparent">
                    <TableHeaderCell>판매자 이메일</TableHeaderCell>
                    <TableHeaderCell>구매자 이메일</TableHeaderCell>
                    <TableHeaderCell>거래 상태</TableHeaderCell>
                    <TableHeaderCell>거래 금액</TableHeaderCell>
                    <TableHeaderCell>상품명</TableHeaderCell>
                </TableRow>
            </TableHead>
            <TableBody>
                {items.map((trade) => (
                    <TableRow
                        key={trade.id}
                        className="cursor-pointer"
                        onClick={() => onDetailClick(trade.id)}
                    >
                        <TableCell className="max-w-[180px] truncate">{trade.sellerEmail}</TableCell>
                        <TableCell className="max-w-[180px] truncate">{trade.buyerEmail}</TableCell>
                        <TableCell>
                            <TradeStatusBadge status={trade.status} />
                        </TableCell>
                        <TableCell className="tabular-nums">{trade.amountLabel}</TableCell>
                        <TableCell className="max-w-[220px] truncate">{trade.productName}</TableCell>
                        <TableCell className="text-right">
                            <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    onDetailClick(trade.id);
                                }}
                            >
                                상세
                            </Button>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}
