import type { ComponentPropsWithRef } from "react";
import * as SeparatorPrimitive from "@radix-ui/react-separator";

import { cn } from "@/styles/utils";

type SeparatorProps = ComponentPropsWithRef<typeof SeparatorPrimitive.Root>;
const Separator = ({
    className,
    ref,
    orientation = "horizontal",
    decorative = true,
    ...props
}: SeparatorProps) => (
    <SeparatorPrimitive.Root
        ref={ref}
        decorative={decorative}
        orientation={orientation}
        className={cn(
            "shrink-0 bg-neutral-200 dark:bg-neutral-800",
            orientation === "horizontal" ? "h-[1px] w-full" : "h-full w-[1px]",
            className,
        )}
        {...props}
    />
);
Separator.displayName = SeparatorPrimitive.Root.displayName;

export { Separator };
