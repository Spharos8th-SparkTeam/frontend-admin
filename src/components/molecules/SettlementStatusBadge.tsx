import { Badge } from "@/components/atoms/Badge";
import { SETTLEMENT_STATUS_BADGE, type SettlementStatus } from "@/shared/types/settlement";

type SettlementStatusBadgeProps = {
    status: SettlementStatus;
    className?: string;
};

export function SettlementStatusBadge({ status, className }: SettlementStatusBadgeProps) {
    return (
        <Badge variant={SETTLEMENT_STATUS_BADGE[status]} className={className}>
            {status}
        </Badge>
    );
}
