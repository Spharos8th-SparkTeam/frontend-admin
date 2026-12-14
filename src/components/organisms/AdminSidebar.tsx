"use client";

import { usePathname } from "next/navigation";

import { Logo } from "@/components/atoms/Logo";
import { NavItem } from "@/components/molecules/NavItem";
import { ADMIN_NAV_ITEMS } from "@/shared/constants/adminNav";
import { cn } from "@/shared/lib/cn";

type AdminSidebarProps = {
    className?: string;
};

function isActivePath(pathname: string, href: string): boolean {
    if (href === "/admin") {
        return pathname === "/admin";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
}

export function AdminSidebar({ className }: AdminSidebarProps) {
    const pathname = usePathname();

    return (
        <aside
            className={cn(
                "border-b border-clay-line/80 bg-white/55 backdrop-blur-md md:min-h-dvh md:border-b-0 md:border-r",
                className,
            )}
        >
            <div className="px-5 py-5">
                <Logo />
            </div>
            <nav
                aria-label="관리자 메뉴"
                className="scroll-clean flex gap-2 overflow-x-auto px-4 pb-4 md:flex-col md:px-3 md:pb-6"
            >
                {ADMIN_NAV_ITEMS.map((item) => (
                    <NavItem
                        key={item.href}
                        href={item.href}
                        label={item.label}
                        active={isActivePath(pathname, item.href)}
                    />
                ))}
            </nav>
        </aside>
    );
}
