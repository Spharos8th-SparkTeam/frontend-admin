import { PageHeading } from "@/components/molecules/PageHeading";
import { PreviewRow } from "@/components/molecules/PreviewRow";
import { PreviewPanel } from "@/components/organisms/PreviewPanel";
import {
    DASHBOARD_SETTLEMENT_PREVIEWS,
    DASHBOARD_TRADE_PREVIEWS,
} from "@/features/dashboard/dashboardPreviewData";
import { SETTLEMENT_STATUS_BADGE } from "@/shared/types/settlement";
import { TRADE_STATUS_BADGE } from "@/shared/types/trade";

export function DashboardHome() {
    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <PageHeading eyebrow="OVERVIEW" title="대시보드 홈" />
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
                <PreviewPanel
                    title="거래 관리"
                    description="최근 거래 내역입니다."
                    href="/admin/trades"
                >
                    {DASHBOARD_TRADE_PREVIEWS.map((trade) => (
                        <PreviewRow
                            key={trade.id}
                            href="/admin/trades"
                            primary={trade.productName}
                            meta={`${trade.amountLabel} · ${trade.id}`}
                            badgeLabel={trade.status}
                            badgeVariant={TRADE_STATUS_BADGE[trade.status]}
                        />
                    ))}
                </PreviewPanel>

                <PreviewPanel
                    title="정산 관리"
                    description="최근 정산 요청입니다."
                    href="/admin/settlements"
                >
                    {DASHBOARD_SETTLEMENT_PREVIEWS.map((settlement) => (
                        <PreviewRow
                            key={settlement.id}
                            href="/admin/settlements"
                            primary={settlement.sellerEmail}
                            meta={`${settlement.amountLabel} · ${settlement.id}`}
                            badgeLabel={settlement.status}
                            badgeVariant={SETTLEMENT_STATUS_BADGE[settlement.status]}
                        />
                    ))}
                </PreviewPanel>
            </div>
        </div>
    );
}
