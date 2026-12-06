"use client";

import { FilterSelect } from "@/components/molecules/FilterSelect";
import { SearchField } from "@/components/molecules/SearchField";
import type { SettlementStatusFilter } from "@/shared/types/settlement";
import { cn } from "@/shared/lib/cn";

type SettlementFilterBarProps = {
    emailQuery: string;
    statusFilter: SettlementStatusFilter;
    statusOptions: { value: SettlementStatusFilter; label: string }[];
    onEmailQueryChange: (value: string) => void;
    onStatusFilterChange: (value: SettlementStatusFilter) => void;
    className?: string;
};

export function SettlementFilterBar({
    emailQuery,
    statusFilter,
    statusOptions,
    onEmailQueryChange,
    onStatusFilterChange,
    className,
}: SettlementFilterBarProps) {
    return (
        <div className={cn("flex flex-col gap-3 sm:flex-row sm:items-end", className)}>
            <SearchField
                id="settlement-email-search"
                label="판매자 이메일"
                value={emailQuery}
                onChange={onEmailQueryChange}
                placeholder="판매자 이메일"
            />
            <FilterSelect
                id="settlement-status-filter"
                label="정산 상태"
                value={statusFilter}
                options={statusOptions}
                onChange={(value) => onStatusFilterChange(value as SettlementStatusFilter)}
                className="sm:w-64"
            />
        </div>
    );
}
