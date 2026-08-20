import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/styles/utils";

type SkeletonProps = ComponentPropsWithoutRef<"div">;
const Skeleton = ({ className, ...props }: SkeletonProps) => (
    <div
        className={cn(
            "animate-pulse rounded-md bg-neutral-100 dark:bg-neutral-800",
            className,
        )}
        {...props}
    />
);

export { Skeleton };
