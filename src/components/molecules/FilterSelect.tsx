"use client";

import { Label } from "@/components/atoms/Label";
import { Select, type SelectOption } from "@/components/atoms/Select";
import { cn } from "@/shared/lib/cn";

type FilterSelectProps = {
    id: string;
    label: string;
    value: string;
    options: SelectOption[];
    onChange: (value: string) => void;
    className?: string;
};

export function FilterSelect({
    id,
    label,
    value,
    options,
    onChange,
    className,
}: FilterSelectProps) {
    return (
        <div className={cn("w-full space-y-1.5 sm:w-48", className)}>
            <Label htmlFor={id} visuallyHidden>
                {label}
            </Label>
            <Select
                id={id}
                value={value}
                options={options}
                onChange={onChange}
                ariaLabel={label}
                variant="field"
            />
        </div>
    );
}
