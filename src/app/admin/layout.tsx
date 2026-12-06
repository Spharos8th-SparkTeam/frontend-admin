import type { ReactNode } from "react";

import { AdminLayout } from "@/components/templates/AdminLayout";

type AdminRootLayoutProps = {
    children: ReactNode;
};

export default function AdminRootLayout({ children }: AdminRootLayoutProps) {
    return (
        <AdminLayout adminName="sparkadmin" adminRole="슈퍼 관리자">
            {children}
        </AdminLayout>
    );
}
