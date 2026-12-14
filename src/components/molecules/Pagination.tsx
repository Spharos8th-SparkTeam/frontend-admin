"use client";

import { Button } from "@/components/atoms/Button";
import { Text } from "@/components/atoms/Text";
import { cn } from "@/shared/lib/cn";

type PaginationProps = {
    page: number;
    pageCount: number;
    totalCount: number;
    pageSize: number;
    onPageChange: (page: number) => void;
    className?: string;
};

export function Pagination({
    page,
    pageCount,
    totalCount,
    onPageChange,
    className,
}: PaginationProps) {
    return (
        <nav
            aria-label="목록 페이지"
            className={cn("flex flex-wrap items-center justify-between gap-3", className)}
        >
            <Text as="p" variant="caption">
                {totalCount}건 · page {page} / {Math.max(pageCount, 1)}
            </Text>
            <div className="flex items-center gap-2">
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={page <= 1}
                    onClick={() => onPageChange(page - 1)}
                >
                    이전
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={page >= pageCount}
                    onClick={() => onPageChange(page + 1)}
                >
                    다음
                </Button>
            </div>
        </nav>
    );
}
