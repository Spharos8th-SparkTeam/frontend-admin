"use client";

import { Input } from "@/components/atoms/Input";
import { Label } from "@/components/atoms/Label";
import { cn } from "@/shared/lib/cn";

type SearchFieldProps = {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
};

export function SearchField({
    id,
    label,
    value,
    onChange,
    placeholder,
    className,
}: SearchFieldProps) {
    return (
        <div className={cn("min-w-0 flex-1 space-y-1.5", className)}>
            <Label htmlFor={id} visuallyHidden>
                {label}
            </Label>
            <Input
                id={id}
                type="search"
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                aria-label={label}
                variant="field"
            />
        </div>
    );
}
