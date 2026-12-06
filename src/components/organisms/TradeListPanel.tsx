"use client";

import { Divider } from "@/components/atoms/Divider";
import { Surface } from "@/components/atoms/Surface";
import { Pagination } from "@/components/molecules/Pagination";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { TradeFilterBar } from "@/components/organisms/TradeFilterBar";
import { TradeTable } from "@/components/organisms/TradeTable";
import type { TradePreviewItem, TradeStatusFilter } from "@/shared/types/trade";
import { cn } from "@/shared/lib/cn";

type TradeListPanelProps = {
    items: TradePreviewItem[];
    emailQuery: string;
    statusFilter: TradeStatusFilter;
    page: number;
    pageCount: number;
    totalCount: number;
    pageSize: number;
    onEmailQueryChange: (value: string) => void;
    onStatusFilterChange: (value: TradeStatusFilter) => void;
    onPageChange: (page: number) => void;
    onDetailClick: (tradeId: string) => void;
    className?: string;
};

export function TradeListPanel({
    items,
    emailQuery,
    statusFilter,
    page,
    pageCount,
    totalCount,
    pageSize,
    onEmailQueryChange,
    onStatusFilterChange,
    onPageChange,
    onDetailClick,
    className,
}: TradeListPanelProps) {
    return (
        <Surface as="section" className={cn("space-y-5", className)}>
            <SectionHeader
                title="거래 내역"
                description="상세 버튼을 누르면 거래 상세 내역을 볼 수 있습니다."
            />
            <TradeFilterBar
                emailQuery={emailQuery}
                statusFilter={statusFilter}
                onEmailQueryChange={onEmailQueryChange}
                onStatusFilterChange={onStatusFilterChange}
            />
            <Divider />
            <TradeTable items={items} onDetailClick={onDetailClick} />
            <Pagination
                page={page}
                pageCount={pageCount}
                totalCount={totalCount}
                pageSize={pageSize}
                onPageChange={onPageChange}
            />
        </Surface>
    );
}
