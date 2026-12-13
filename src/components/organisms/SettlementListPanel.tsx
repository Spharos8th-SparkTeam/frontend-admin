"use client";

import { Divider } from "@/components/atoms/Divider";
import { Surface } from "@/components/atoms/Surface";
import { Pagination } from "@/components/molecules/Pagination";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { SettlementFilterBar } from "@/components/organisms/SettlementFilterBar";
import { SettlementTable } from "@/components/organisms/SettlementTable";
import type { SettlementItem, SettlementStatusFilter } from "@/shared/types/settlement";
import { cn } from "@/shared/lib/cn";

type SettlementListPanelProps = {
    items: SettlementItem[];
    emailQuery: string;
    statusFilter: SettlementStatusFilter;
    statusOptions: { value: SettlementStatusFilter; label: string }[];
    page: number;
    pageCount: number;
    totalCount: number;
    pageSize: number;
    panelTitle: string;
    panelDescription: string;
    onEmailQueryChange: (value: string) => void;
    onStatusFilterChange: (value: SettlementStatusFilter) => void;
    onPageChange: (page: number) => void;
    onApprove: (settlementId: string) => void;
    onCancelApprove: (settlementId: string) => void;
    className?: string;
};

export function SettlementListPanel({
    items,
    emailQuery,
    statusFilter,
    statusOptions,
    page,
    pageCount,
    totalCount,
    pageSize,
    panelTitle,
    panelDescription,
    onEmailQueryChange,
    onStatusFilterChange,
    onPageChange,
    onApprove,
    onCancelApprove,
    className,
}: SettlementListPanelProps) {
    return (
        <Surface as="section" className={cn("space-y-5", className)}>
            <SectionHeader title={panelTitle} description={panelDescription} />
            <SettlementFilterBar
                emailQuery={emailQuery}
                statusFilter={statusFilter}
                statusOptions={statusOptions}
                onEmailQueryChange={onEmailQueryChange}
                onStatusFilterChange={onStatusFilterChange}
            />
            <Divider />
            <SettlementTable
                items={items}
                onApprove={onApprove}
                onCancelApprove={onCancelApprove}
            />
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
