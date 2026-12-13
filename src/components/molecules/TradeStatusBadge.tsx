import { Badge } from "@/components/atoms/Badge";
import { TRADE_STATUS_BADGE, type TradeStatus } from "@/shared/types/trade";

type TradeStatusBadgeProps = {
    status: TradeStatus;
    className?: string;
};

export function TradeStatusBadge({ status, className }: TradeStatusBadgeProps) {
    return (
        <Badge variant={TRADE_STATUS_BADGE[status]} className={className}>
            {status}
        </Badge>
    );
}
