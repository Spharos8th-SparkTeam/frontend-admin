import { Text } from "@/components/atoms/Text";
import { cn } from "@/shared/lib/cn";

type PageHeadingProps = {
    eyebrow: string;
    title: string;
    className?: string;
};

export function PageHeading({ eyebrow, title, className }: PageHeadingProps) {
    return (
        <header className={cn("space-y-2", className)}>
            <Text as="p" variant="eyebrow">
                {eyebrow}
            </Text>
            <Text as="h1" variant="title">
                {title}
            </Text>
        </header>
    );
}
