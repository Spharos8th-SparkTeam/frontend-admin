"use client";

import { useMemo, useState } from "react";

import { PageHeading } from "@/components/molecules/PageHeading";
import { TradeDetailModal } from "@/components/organisms/TradeDetailModal";
import { TradeListPanel } from "@/components/organisms/TradeListPanel";
import { TRADE_MOCK_ITEMS } from "@/features/trades/tradeMockData";
import {
    TRADE_PAGE_SIZE,
    type TradeDetail,
    type TradeStatusFilter,
} from "@/shared/types/trade";

function filterTrades(
    items: TradeDetail[],
    emailQuery: string,
    statusFilter: TradeStatusFilter,
): TradeDetail[] {
    const keyword = emailQuery.trim().toLowerCase();

    return items.filter((item) => {
        const matchesStatus = statusFilter === "전체" || item.status === statusFilter;
        const matchesEmail =
            keyword.length === 0 ||
            item.sellerEmail.toLowerCase().includes(keyword) ||
            item.buyerEmail.toLowerCase().includes(keyword);

        return matchesStatus && matchesEmail;
    });
}

export function TradeManagementPage() {
    const [emailQuery, setEmailQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<TradeStatusFilter>("전체");
    const [page, setPage] = useState(1);
    const [selectedTradeId, setSelectedTradeId] = useState<string | null>(null);
    const [trades, setTrades] = useState<TradeDetail[]>(TRADE_MOCK_ITEMS);

    const filteredTrades = useMemo(
        () => filterTrades(trades, emailQuery, statusFilter),
        [trades, emailQuery, statusFilter],
    );

    const pageCount = Math.max(1, Math.ceil(filteredTrades.length / TRADE_PAGE_SIZE));
    const currentPage = Math.min(page, pageCount);
    const pageItems = filteredTrades.slice(
        (currentPage - 1) * TRADE_PAGE_SIZE,
        currentPage * TRADE_PAGE_SIZE,
    );

    const selectedTrade = trades.find((trade) => trade.id === selectedTradeId) ?? null;

    const handleEmailQueryChange = (value: string) => {
        setEmailQuery(value);
        setPage(1);
    };

    const handleStatusFilterChange = (value: TradeStatusFilter) => {
        setStatusFilter(value);
        setPage(1);
    };

    const handleCancelTrade = (tradeId: string) => {
        setTrades((prev) =>
            prev.map((trade) =>
                trade.id === tradeId
                    ? {
                          ...trade,
                          status: "취소",
                          statusDetail: "취소",
                          canCancel: false,
                          settlementSummary: trade.settlementSummary.replace("정산 전", "정산 취소"),
                      }
                    : trade,
            ),
        );
        setSelectedTradeId(null);
    };

    return (
        <div className="space-y-6">
            <PageHeading eyebrow="TRADES" title="거래 관리" />
            <TradeListPanel
                items={pageItems}
                emailQuery={emailQuery}
                statusFilter={statusFilter}
                page={currentPage}
                pageCount={pageCount}
                totalCount={filteredTrades.length}
                pageSize={TRADE_PAGE_SIZE}
                onEmailQueryChange={handleEmailQueryChange}
                onStatusFilterChange={handleStatusFilterChange}
                onPageChange={setPage}
                onDetailClick={setSelectedTradeId}
            />
            <TradeDetailModal
                trade={selectedTrade}
                open={selectedTradeId !== null}
                onClose={() => setSelectedTradeId(null)}
                onCancelTrade={handleCancelTrade}
            />
        </div>
    );
}
