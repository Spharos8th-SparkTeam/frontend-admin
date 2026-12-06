import type { Metadata } from "next";

import { Text } from "@/components/atoms/Text";
import { PageHeading } from "@/components/molecules/PageHeading";

export const metadata: Metadata = {
    title: "정산 관리 · Spark Admin",
};

export default function AdminSettlementsPage() {
    return (
        <div className="space-y-2">
            <PageHeading eyebrow="SETTLEMENTS" title="정산 관리" />
            <Text as="p" variant="caption">
                정산 관리 상세 화면은 다음 단계에서 구현합니다.
            </Text>
        </div>
    );
}
