import type { ComponentPropsWithRef } from "react";
import * as ProgressPrimitive from "@radix-ui/react-progress";

import { cn } from "@/styles/utils";

type ProgressProps = ComponentPropsWithRef<typeof ProgressPrimitive.Root>;
const Progress = ({ className, ref, value, ...props }: ProgressProps) => (
    <ProgressPrimitive.Root
        ref={ref}
        className={cn(
            "relative h-4 w-full overflow-hidden rounded-full bg-neutral-100 dark:bg-neutral-800",
            className,
        )}
        {...props}
    >
        <ProgressPrimitive.Indicator
            className="h-full w-full flex-1 bg-neutral-900 transition-all dark:bg-neutral-50"
            style={{ transform: `translateX(-${100 - (value ?? 0)}%)` }}
        />
    </ProgressPrimitive.Root>
);
Progress.displayName = ProgressPrimitive.Root.displayName;

export { Progress };
