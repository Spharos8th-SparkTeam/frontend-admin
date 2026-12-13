import { Text } from "@/components/atoms/Text";
import { cn } from "@/shared/lib/cn";

type AdminMetaProps = {
    name: string;
    role: string;
    className?: string;
};

export function AdminMeta({ name, role, className }: AdminMetaProps) {
    return (
        <Text as="p" variant="meta" className={cn(className)}>
            {name}
            <span className="mx-1.5 text-clay-line">·</span>
            {role}
        </Text>
    );
}
