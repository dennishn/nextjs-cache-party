import type { ComponentPropsWithRef, ComponentPropsWithoutRef } from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";

import { cn } from "@/styles/utils";
import { buttonVariants } from "@/components/ui/shadcn/button";

const AlertDialog = AlertDialogPrimitive.Root;

const AlertDialogTrigger = AlertDialogPrimitive.Trigger;

const AlertDialogPortal = AlertDialogPrimitive.Portal;

type AlertDialogOverlayProps = ComponentPropsWithRef<
    typeof AlertDialogPrimitive.Overlay
>;
const AlertDialogOverlay = ({
    className,
    ref,
    ...props
}: AlertDialogOverlayProps) => (
    <AlertDialogPrimitive.Overlay
        className={cn(
            "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
            className,
        )}
        {...props}
        ref={ref}
    />
);
AlertDialogOverlay.displayName = AlertDialogPrimitive.Overlay.displayName;

type AlertDialogContentProps = ComponentPropsWithRef<
    typeof AlertDialogPrimitive.Content
>;
const AlertDialogContent = ({
    className,
    ref,
    ...props
}: AlertDialogContentProps) => (
    <AlertDialogPortal>
        <AlertDialogOverlay />
        <AlertDialogPrimitive.Content
            ref={ref}
            className={cn(
                "fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border border-neutral-200 bg-white p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] dark:border-neutral-800 dark:bg-neutral-950 sm:rounded-lg",
                className,
            )}
            {...props}
        />
    </AlertDialogPortal>
);
AlertDialogContent.displayName = AlertDialogPrimitive.Content.displayName;

type AlertDialogHeaderProps = ComponentPropsWithoutRef<"div">;
const AlertDialogHeader = ({ className, ...props }: AlertDialogHeaderProps) => (
    <div
        className={cn(
            "flex flex-col space-y-2 text-center sm:text-left",
            className,
        )}
        {...props}
    />
);
AlertDialogHeader.displayName = "AlertDialogHeader";

type AlertDialogFooterProps = ComponentPropsWithoutRef<"div">;
const AlertDialogFooter = ({ className, ...props }: AlertDialogFooterProps) => (
    <div
        className={cn(
            "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2",
            className,
        )}
        {...props}
    />
);
AlertDialogFooter.displayName = "AlertDialogFooter";

type AlertDialogTitleProps = ComponentPropsWithRef<
    typeof AlertDialogPrimitive.Title
>;
const AlertDialogTitle = ({
    className,
    ref,
    ...props
}: AlertDialogTitleProps) => (
    <AlertDialogPrimitive.Title
        ref={ref}
        className={cn("text-lg font-semibold", className)}
        {...props}
    />
);
AlertDialogTitle.displayName = AlertDialogPrimitive.Title.displayName;

type AlertDialogDescriptionProps = ComponentPropsWithRef<
    typeof AlertDialogPrimitive.Description
>;
const AlertDialogDescription = ({
    className,
    ref,
    ...props
}: AlertDialogDescriptionProps) => (
    <AlertDialogPrimitive.Description
        ref={ref}
        className={cn(
            "text-sm text-neutral-500 dark:text-neutral-400",
            className,
        )}
        {...props}
    />
);
AlertDialogDescription.displayName =
    AlertDialogPrimitive.Description.displayName;

type AlertDialogActionProps = ComponentPropsWithRef<
    typeof AlertDialogPrimitive.Action
>;
const AlertDialogAction = ({ className, ...props }: AlertDialogActionProps) => (
    <AlertDialogPrimitive.Action
        className={cn(buttonVariants(), className)}
        {...props}
    />
);
AlertDialogAction.displayName = AlertDialogPrimitive.Action.displayName;

type AlertDialogCancelProps = ComponentPropsWithRef<
    typeof AlertDialogPrimitive.Cancel
>;
const AlertDialogCancel = ({
    className,
    ref,
    ...props
}: AlertDialogCancelProps) => (
    <AlertDialogPrimitive.Cancel
        ref={ref}
        className={cn(
            buttonVariants({ variant: "outline" }),
            "mt-2 sm:mt-0",
            className,
        )}
        {...props}
    />
);
AlertDialogCancel.displayName = AlertDialogPrimitive.Cancel.displayName;

export {
    AlertDialog,
    AlertDialogPortal,
    AlertDialogOverlay,
    AlertDialogTrigger,
    AlertDialogContent,
    AlertDialogHeader,
    AlertDialogFooter,
    AlertDialogTitle,
    AlertDialogDescription,
    AlertDialogAction,
    AlertDialogCancel,
};
