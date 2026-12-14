import type { SettlementPreviewItem } from "@/shared/types/settlement";
import type { TradePreviewItem } from "@/shared/types/trade";

export const DASHBOARD_TRADE_PREVIEWS: TradePreviewItem[] = [
    {
        id: "SPK-240318",
        sellerEmail: "slab.drawer@spark.market",
        buyerEmail: "seoyeon@spark.market",
        status: "진행 중",
        amountLabel: "$1,280",
        productName: "포켓몬 리자몽 ex SAR PSA10",
    },
    {
        id: "SPK-240317",
        sellerEmail: "chii.pocket@spark.market",
        buyerEmail: "minji@spark.market",
        status: "진행 중",
        amountLabel: "$98",
        productName: "먼작귀 치이카와 인형 시크릿",
    },
    {
        id: "SPK-240316",
        sellerEmail: "momo.ribbon@spark.market",
        buyerEmail: "seoyeon@spark.market",
        status: "진행 중",
        amountLabel: "$36",
        productName: "산리오 헬로키티 빈티지 파우치",
    },
    {
        id: "SPK-240315",
        sellerEmail: "slab.drawer@spark.market",
        buyerEmail: "seoyeon@spark.market",
        status: "진행 중",
        amountLabel: "$74",
        productName: "하이큐!! 카라스노 유니폼 카드 BGS 9.5",
    },
    {
        id: "SPK-240310",
        sellerEmail: "chii.pocket@spark.market",
        buyerEmail: "seoyeon@spark.market",
        status: "구매 확정",
        amountLabel: "$32",
        productName: "먼작귀 우사기 미니 피규어",
    },
];

export const DASHBOARD_SETTLEMENT_PREVIEWS: SettlementPreviewItem[] = [
    {
        id: "STL-240318",
        sellerEmail: "slab.drawer@spark.market",
        amountLabel: "$1,152",
        status: "정산 승인 대기",
        requestedAt: "2026.10.27",
    },
    {
        id: "STL-240317",
        sellerEmail: "chii.pocket@spark.market",
        amountLabel: "$88",
        status: "정산 승인 대기",
        requestedAt: "2026.10.26",
    },
    {
        id: "STL-240315",
        sellerEmail: "momo.ribbon@spark.market",
        amountLabel: "$64",
        status: "정산 취소 대기",
        requestedAt: "2026.10.25",
    },
    {
        id: "STL-240312",
        sellerEmail: "me@spark.market",
        amountLabel: "$25",
        status: "정산 취소 대기",
        requestedAt: "2026.10.20",
    },
    {
        id: "STL-240301",
        sellerEmail: "chii.pocket@spark.market",
        amountLabel: "$28",
        status: "정산 완료",
        requestedAt: "2026.10.12",
    },
];
