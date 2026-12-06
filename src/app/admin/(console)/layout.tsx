import type { ReactNode } from "react";

import { AdminAuthGuard } from "@/components/organisms/AdminAuthGuard";

type AdminConsoleLayoutProps = {
    children: ReactNode;
};

export default function AdminConsoleLayout({ children }: AdminConsoleLayoutProps) {
    return <AdminAuthGuard>{children}</AdminAuthGuard>;
}
