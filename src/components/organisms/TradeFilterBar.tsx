"use client";

import { FilterSelect } from "@/components/molecules/FilterSelect";
import { SearchField } from "@/components/molecules/SearchField";
import { TRADE_STATUS_FILTER_OPTIONS, type TradeStatusFilter } from "@/shared/types/trade";
import { cn } from "@/shared/lib/cn";

type TradeFilterBarProps = {
    emailQuery: string;
    statusFilter: TradeStatusFilter;
    onEmailQueryChange: (value: string) => void;
    onStatusFilterChange: (value: TradeStatusFilter) => void;
    className?: string;
};

export function TradeFilterBar({
    emailQuery,
    statusFilter,
    onEmailQueryChange,
    onStatusFilterChange,
    className,
}: TradeFilterBarProps) {
    return (
        <div className={cn("flex flex-col gap-3 sm:flex-row sm:items-end", className)}>
            <SearchField
                id="trade-email-search"
                label="구매자·판매자 이메일"
                value={emailQuery}
                onChange={onEmailQueryChange}
                placeholder="구매자·판매자 이메일"
            />
            <FilterSelect
                id="trade-status-filter"
                label="거래 상태"
                value={statusFilter}
                options={TRADE_STATUS_FILTER_OPTIONS}
                onChange={(value) => onStatusFilterChange(value as TradeStatusFilter)}
            />
        </div>
    );
}
