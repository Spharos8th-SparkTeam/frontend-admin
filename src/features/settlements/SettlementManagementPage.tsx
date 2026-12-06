"use client";

import { useMemo, useState } from "react";

import { PageHeading } from "@/components/molecules/PageHeading";
import { SettlementConfirmModal } from "@/components/organisms/SettlementConfirmModal";
import { SettlementListPanel } from "@/components/organisms/SettlementListPanel";
import { SETTLEMENT_MOCK_ITEMS } from "@/features/settlements/settlementMockData";
import {
    SETTLEMENT_PAGE_SIZE,
    buildSettlementStatusFilterOptions,
    type SettlementItem,
    type SettlementStatus,
    type SettlementStatusFilter,
} from "@/shared/types/settlement";

type ConfirmMode = "approve" | "cancel";

function countByStatus(items: SettlementItem[]): Record<SettlementStatusFilter, number> {
    return {
        "전체 정산 기록": items.length,
        "정산 승인 대기": items.filter((item) => item.status === "정산 승인 대기").length,
        "정산 취소 대기": items.filter((item) => item.status === "정산 취소 대기").length,
        "정산 완료": items.filter((item) => item.status === "정산 완료").length,
        "정산 취소 완료": items.filter((item) => item.status === "정산 취소 완료").length,
    };
}

function filterSettlements(
    items: SettlementItem[],
    emailQuery: string,
    statusFilter: SettlementStatusFilter,
): SettlementItem[] {
    const keyword = emailQuery.trim().toLowerCase();

    return items
        .filter((item) => {
            const matchesStatus =
                statusFilter === "전체 정산 기록" || item.status === statusFilter;
            const matchesEmail =
                keyword.length === 0 || item.sellerEmail.toLowerCase().includes(keyword);
            return matchesStatus && matchesEmail;
        })
        .sort((a, b) => b.requestedAt.localeCompare(a.requestedAt));
}

function formatNowLabel(): string {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    const hh = String(now.getHours()).padStart(2, "0");
    const mi = String(now.getMinutes()).padStart(2, "0");
    return `${yyyy}.${mm}.${dd} ${hh}:${mi}`;
}

const PANEL_COPY: Record<SettlementStatusFilter, { title: string; description: string }> = {
    "전체 정산 기록": {
        title: "전체 정산 기록",
        description: "승인·취소 대기와 완료된 모든 정산 이력을 조회합니다.",
    },
    "정산 승인 대기": {
        title: "정산 승인 대기",
        description: "판매자 정산 승인 대기 건을 처리합니다.",
    },
    "정산 취소 대기": {
        title: "정산 취소 대기",
        description: "정산 취소 승인 대기 건을 처리합니다.",
    },
    "정산 완료": {
        title: "정산 완료",
        description: "지급이 완료된 정산 이력입니다.",
    },
    "정산 취소 완료": {
        title: "정산 취소 완료",
        description: "정산 취소가 완료된 이력입니다.",
    },
};

export function SettlementManagementPage() {
    const [emailQuery, setEmailQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<SettlementStatusFilter>("전체 정산 기록");
    const [page, setPage] = useState(1);
    const [settlements, setSettlements] = useState<SettlementItem[]>(SETTLEMENT_MOCK_ITEMS);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [confirmMode, setConfirmMode] = useState<ConfirmMode | null>(null);

    const statusCounts = useMemo(() => countByStatus(settlements), [settlements]);
    const statusOptions = useMemo(
        () => buildSettlementStatusFilterOptions(statusCounts),
        [statusCounts],
    );

    const filteredSettlements = useMemo(
        () => filterSettlements(settlements, emailQuery, statusFilter),
        [settlements, emailQuery, statusFilter],
    );

    const pageCount = Math.max(1, Math.ceil(filteredSettlements.length / SETTLEMENT_PAGE_SIZE));
    const currentPage = Math.min(page, pageCount);
    const pageItems = filteredSettlements.slice(
        (currentPage - 1) * SETTLEMENT_PAGE_SIZE,
        currentPage * SETTLEMENT_PAGE_SIZE,
    );

    const selectedSettlement = settlements.find((item) => item.id === selectedId) ?? null;
    const panelCopy = PANEL_COPY[statusFilter];

    const handleEmailQueryChange = (value: string) => {
        setEmailQuery(value);
        setPage(1);
    };

    const handleStatusFilterChange = (value: SettlementStatusFilter) => {
        setStatusFilter(value);
        setPage(1);
    };

    const openConfirm = (id: string, mode: ConfirmMode) => {
        setSelectedId(id);
        setConfirmMode(mode);
    };

    const closeConfirm = () => {
        setSelectedId(null);
        setConfirmMode(null);
    };

    const handleConfirm = () => {
        if (!selectedId || !confirmMode) {
            return;
        }

        const nextStatus: SettlementStatus =
            confirmMode === "approve" ? "정산 완료" : "정산 취소 완료";

        setSettlements((prev) =>
            prev.map((item) =>
                item.id === selectedId
                    ? {
                          ...item,
                          status: nextStatus,
                          completedAt: formatNowLabel(),
                      }
                    : item,
            ),
        );
        closeConfirm();
    };

    return (
        <div className="space-y-6">
            <PageHeading eyebrow="SETTLEMENTS" title="정산 관리" />
            <SettlementListPanel
                items={pageItems}
                emailQuery={emailQuery}
                statusFilter={statusFilter}
                statusOptions={statusOptions}
                page={currentPage}
                pageCount={pageCount}
                totalCount={filteredSettlements.length}
                pageSize={SETTLEMENT_PAGE_SIZE}
                panelTitle={panelCopy.title}
                panelDescription={panelCopy.description}
                onEmailQueryChange={handleEmailQueryChange}
                onStatusFilterChange={handleStatusFilterChange}
                onPageChange={setPage}
                onApprove={(id) => openConfirm(id, "approve")}
                onCancelApprove={(id) => openConfirm(id, "cancel")}
            />
            <SettlementConfirmModal
                settlement={selectedSettlement}
                mode={confirmMode}
                open={selectedId !== null && confirmMode !== null}
                onClose={closeConfirm}
                onConfirm={handleConfirm}
            />
        </div>
    );
}
