import type { AdminLoginResult, AdminSession } from "@/shared/types/adminAuth";

/**
 * API 연동 전 프론트 전용 mock 인증이다.
 * 클라이언트 번들에 포함되며 localStorage 세션은 위조 가능하다.
 * 실제 보안 인증으로 사용하지 않는다.
 */
const MOCK_ADMINS: AdminSession[] = [
    { loginId: "sparkadmin", role: "슈퍼 관리자" },
    { loginId: "hanaops", role: "관리자" },
    { loginId: "rincs", role: "관리자" },
];

const MOCK_PASSWORD = "sparkadmin";

const GENERIC_ERROR = "아이디 또는 비밀번호가 올바르지 않습니다.";

export function authenticateAdmin(loginId: string, password: string): AdminLoginResult {
    const normalizedId = loginId.trim();

    if (!normalizedId || !password) {
        return { ok: false, message: "아이디와 비밀번호를 입력해 주세요." };
    }

    const matched = MOCK_ADMINS.find((admin) => admin.loginId === normalizedId);

    // 요구사항: 어떤 정보가 잘못되었는지 명시하지 않음
    if (!matched || password !== MOCK_PASSWORD) {
        return { ok: false, message: GENERIC_ERROR };
    }

    return { ok: true, session: matched };
}
