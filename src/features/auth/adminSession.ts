import type { AdminSession } from "@/shared/types/adminAuth";

const ADMIN_SESSION_KEY = "respark-admin-session";

export function readAdminSession(): AdminSession | null {
    if (typeof window === "undefined") {
        return null;
    }

    try {
        const raw = window.localStorage.getItem(ADMIN_SESSION_KEY);
        if (!raw) {
            return null;
        }

        const parsed = JSON.parse(raw) as AdminSession;
        if (!parsed?.loginId || !parsed?.role) {
            return null;
        }

        return parsed;
    } catch {
        return null;
    }
}

export function writeAdminSession(session: AdminSession): void {
    if (typeof window === "undefined") {
        return;
    }

    try {
        window.localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
    } catch {
        // private mode / quota 초과 시 로그인 흐름이 깨지지 않게 무시
    }
}

export function clearAdminSession(): void {
    if (typeof window === "undefined") {
        return;
    }

    try {
        window.localStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {
        // private mode 등에서 삭제 실패해도 로그아웃 이동은 진행
    }
}
