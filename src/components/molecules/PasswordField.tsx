"use client";

import { useState } from "react";

import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import { cn } from "@/shared/lib/cn";

type PasswordFieldProps = {
    id: string;
    name?: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    required?: boolean;
    className?: string;
};

export function PasswordField({
    id,
    name,
    value,
    onChange,
    placeholder = "비밀번호",
    required = false,
    className,
}: PasswordFieldProps) {
    const [visible, setVisible] = useState(false);

    return (
        <div className={cn("relative", className)}>
            <Input
                id={id}
                name={name}
                type={visible ? "text" : "password"}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
                className="pr-24"
            />
            <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute top-1/2 right-1.5 -translate-y-1/2 text-clay-muted"
                aria-label={visible ? "비밀번호 숨기기" : "비밀번호 보기"}
                onClick={() => setVisible((prev) => !prev)}
            >
                {visible ? "숨기기" : "보기"}
            </Button>
        </div>
    );
}
