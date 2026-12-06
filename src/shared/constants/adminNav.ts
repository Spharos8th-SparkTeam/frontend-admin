export const ADMIN_NAV_ITEMS = [
    { href: "/admin", label: "대시보드 홈" },
    { href: "/admin/trades", label: "거래 관리" },
    { href: "/admin/settlements", label: "정산 관리" },
] as const;

export type AdminNavHref = (typeof ADMIN_NAV_ITEMS)[number]["href"];
