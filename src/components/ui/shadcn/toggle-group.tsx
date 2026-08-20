"use client";
import { createContext, useContext, useMemo } from "react";
import type { ComponentPropsWithRef } from "react";
import * as ToggleGroupPrimitive from "@radix-ui/react-toggle-group";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/styles/utils";
import { toggleVariants } from "@/components/ui/shadcn/toggle";

const ToggleGroupContext = createContext<VariantProps<typeof toggleVariants>>({
    size: "default",
    variant: "default",
});

type ToggleGroupProps = ComponentPropsWithRef<
    typeof ToggleGroupPrimitive.Root
> &
    VariantProps<typeof toggleVariants>;
const ToggleGroup = ({
    className,
    ref,
    variant,
    size,
    children,
    ...props
}: ToggleGroupProps) => {
    const value = useMemo(() => ({ variant, size }), [variant, size]);

    return (
        <ToggleGroupPrimitive.Root
            ref={ref}
            className={cn("flex gap-1", className)}
            {...props}
        >
            <ToggleGroupContext.Provider value={value}>
                {children}
            </ToggleGroupContext.Provider>
        </ToggleGroupPrimitive.Root>
    );
};

ToggleGroup.displayName = ToggleGroupPrimitive.Root.displayName;

type ToggleGroupItemProps = ComponentPropsWithRef<
    typeof ToggleGroupPrimitive.Item
> &
    VariantProps<typeof toggleVariants>;
const ToggleGroupItem = ({
    className,
    ref,
    children,
    variant,
    size,
    ...props
}: ToggleGroupItemProps) => {
    const context = useContext(ToggleGroupContext);

    return (
        <ToggleGroupPrimitive.Item
            ref={ref}
            className={cn(
                toggleVariants({
                    variant: context.variant ?? variant,
                    size: context.size ?? size,
                }),
                className,
            )}
            {...props}
        >
            {children}
        </ToggleGroupPrimitive.Item>
    );
};
ToggleGroupItem.displayName = ToggleGroupPrimitive.Item.displayName;

export { ToggleGroup, ToggleGroupItem };
