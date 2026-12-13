import type { ReactNode } from "react";

import { Label } from "@/components/atoms/Label";
import { Text } from "@/components/atoms/Text";

type FormFieldProps = {
    id: string;
    label: string;
    required?: boolean;
    hint?: string;
    children: ReactNode;
};

export function FormField({ id, label, required = false, hint, children }: FormFieldProps) {
    return (
        <div className="space-y-2">
            <Label htmlFor={id} required={required}>
                {label}
            </Label>
            {children}
            {hint ? <Text variant="caption">{hint}</Text> : null}
        </div>
    );
}
