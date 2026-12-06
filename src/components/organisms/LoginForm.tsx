"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import { Text } from "@/components/atoms/Text";
import { FormField } from "@/components/molecules/FormField";
import { PasswordField } from "@/components/molecules/PasswordField";
import { authenticateAdmin } from "@/features/auth/adminAuthMock";
import type { AdminSession } from "@/shared/types/adminAuth";

type LoginFormProps = {
    onSuccess: (session: AdminSession) => void;
};

export function LoginForm({ onSuccess }: LoginFormProps) {
    const [loginId, setLoginId] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [pending, setPending] = useState(false);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (pending) {
            return;
        }

        setPending(true);
        setError("");

        const result = authenticateAdmin(loginId, password);

        if (!result.ok) {
            setError(result.message);
            setPending(false);
            return;
        }

        onSuccess(result.session);
        setPending(false);
    };

    return (
        <form className="space-y-5" onSubmit={handleSubmit} noValidate>
            <FormField id="admin-login-id" label="아이디" required>
                <Input
                    id="admin-login-id"
                    name="loginId"
                    value={loginId}
                    onChange={setLoginId}
                    placeholder="아이디"
                    required
                    aria-label="아이디"
                />
            </FormField>

            <FormField id="admin-login-password" label="비밀번호" required>
                <PasswordField
                    id="admin-login-password"
                    name="password"
                    value={password}
                    onChange={setPassword}
                    required
                />
            </FormField>

            {error ? (
                <Text as="p" variant="caption" className="text-clay-purple" role="alert">
                    {error}
                </Text>
            ) : null}

            <Button type="submit" size="lg" className="w-full" disabled={pending}>
                {pending ? "로그인 중" : "관리자 로그인"}
            </Button>
        </form>
    );
}
