export type AdminRole = "슈퍼 관리자" | "관리자";

export type AdminSession = {
    loginId: string;
    role: AdminRole;
};

export type AdminLoginResult =
    | { ok: true; session: AdminSession }
    | { ok: false; message: string };
