import { cn } from "@/shared/lib/cn";

type ThumbnailProps = {
    src: string;
    alt: string;
    size?: "sm" | "md" | "lg";
    className?: string;
};

const SIZE_CLASS = {
    sm: "h-12 w-12",
    md: "h-16 w-16",
    lg: "h-24 w-24",
} as const;

export function Thumbnail({ src, alt, size = "md", className }: ThumbnailProps) {
    return (
        <div
            className={cn(
                "relative overflow-hidden rounded-2xl border border-clay-line bg-white shadow-clay-sm",
                SIZE_CLASS[size],
                className,
            )}
        >
            {/* 목 이미지·외부 URL도 바로 쓸 수 있게 next/image 대신 img 사용 */}
            <img src={src} alt={alt} className="h-full w-full object-cover" />
        </div>
    );
}
