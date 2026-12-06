import type { HTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from "react";

import { cn } from "@/shared/lib/cn";

type TableProps = HTMLAttributes<HTMLTableElement>;

export function Table({ className, ...props }: TableProps) {
    return (
        <div className="w-full overflow-x-auto">
            <table className={cn("w-full min-w-[720px] border-collapse text-left", className)} {...props} />
        </div>
    );
}

export function TableHead({ className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
    return <thead className={cn("border-b border-clay-line", className)} {...props} />;
}

export function TableBody({ className, ...props }: HTMLAttributes<HTMLTableSectionElement>) {
    return <tbody className={cn("divide-y divide-clay-line", className)} {...props} />;
}

export function TableRow({ className, ...props }: HTMLAttributes<HTMLTableRowElement>) {
    return (
        <tr
            className={cn("transition-colors hover:bg-clay-lavender/20", className)}
            {...props}
        />
    );
}

export function TableHeaderCell({ className, ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
    return (
        <th
            className={cn(
                "px-3 py-3 text-xs font-semibold tracking-wide text-clay-muted",
                className,
            )}
            {...props}
        />
    );
}

export function TableCell({ className, ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
    return (
        <td className={cn("px-3 py-3 text-sm font-medium text-clay-navy", className)} {...props} />
    );
}
