"use client";

import type { ComponentPropsWithoutRef, ComponentPropsWithRef } from "react";
import { Drawer as DrawerPrimitive } from "vaul";

import { cn } from "@/styles/utils";

type DrawerProps = ComponentPropsWithoutRef<typeof DrawerPrimitive.Root>;
const Drawer = ({ shouldScaleBackground = true, ...props }: DrawerProps) => (
    <DrawerPrimitive.Root
        shouldScaleBackground={shouldScaleBackground}
        {...props}
    />
);
Drawer.displayName = "Drawer";

const DrawerTrigger = DrawerPrimitive.Trigger;

const DrawerPortal = DrawerPrimitive.Portal;

const DrawerClose = DrawerPrimitive.Close;

type DrawerOverlayProps = ComponentPropsWithRef<typeof DrawerPrimitive.Overlay>;
const DrawerOverlay = ({ className, ref, ...props }: DrawerOverlayProps) => (
    <DrawerPrimitive.Overlay
        ref={ref}
        className={cn(
            "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm",
            className,
        )}
        {...props}
    />
);
DrawerOverlay.displayName = "DrawerOverlay";

type DrawerContentProps = ComponentPropsWithRef<typeof DrawerPrimitive.Content>;
const DrawerContent = ({
    className,
    ref,
    children,
    ...props
}: DrawerContentProps) => (
    <DrawerPortal>
        <DrawerOverlay />
        <DrawerPrimitive.Content
            ref={ref}
            className={cn(
                "fixed inset-x-0 bottom-0 z-50 mt-24 flex h-auto flex-col rounded-t-[10px] border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950",
                className,
            )}
            {...props}
        >
            <div className="mx-auto mt-4 h-2 w-[100px] rounded-full bg-neutral-100 dark:bg-neutral-800" />
            {children}
        </DrawerPrimitive.Content>
    </DrawerPortal>
);
DrawerContent.displayName = "DrawerContent";

type DrawerHeaderProps = ComponentPropsWithoutRef<"div">;
const DrawerHeader = ({ className, ...props }: DrawerHeaderProps) => (
    <div
        className={cn("grid gap-1.5 p-4 text-center sm:text-left", className)}
        {...props}
    />
);
DrawerHeader.displayName = "DrawerHeader";

type DrawerFooterProps = ComponentPropsWithoutRef<"div">;
const DrawerFooter = ({ className, ...props }: DrawerFooterProps) => (
    <div
        className={cn("mt-auto flex flex-col gap-2 p-4", className)}
        {...props}
    />
);
DrawerFooter.displayName = "DrawerFooter";

type DrawerTitleProps = ComponentPropsWithRef<typeof DrawerPrimitive.Title>;
const DrawerTitle = ({ className, ref, ...props }: DrawerTitleProps) => (
    <DrawerPrimitive.Title
        ref={ref}
        className={cn(
            "text-lg font-semibold leading-none tracking-tight",
            className,
        )}
        {...props}
    />
);
DrawerTitle.displayName = "DrawerTitle";

type DrawerDescriptionProps = ComponentPropsWithRef<
    typeof DrawerPrimitive.Description
>;
const DrawerDescription = ({
    className,
    ref,
    ...props
}: DrawerDescriptionProps) => (
    <DrawerPrimitive.Description
        ref={ref}
        className={cn(
            "text-sm text-neutral-500 dark:text-neutral-400",
            className,
        )}
        {...props}
    />
);
DrawerDescription.displayName = "DrawerDescription";

export {
    Drawer,
    DrawerPortal,
    DrawerOverlay,
    DrawerTrigger,
    DrawerClose,
    DrawerContent,
    DrawerHeader,
    DrawerFooter,
    DrawerTitle,
    DrawerDescription,
};
