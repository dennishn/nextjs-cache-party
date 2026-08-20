import type { ComponentPropsWithRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/styles/utils";

const alertVariants = cva(
    "relative w-full rounded-lg border border-neutral-200 p-4 [&>svg~*]:pl-7 [&>svg+div]:translate-y-[-3px] [&>svg]:absolute [&>svg]:left-4 [&>svg]:top-4 [&>svg]:text-neutral-950 dark:border-neutral-800 dark:[&>svg]:text-neutral-50",
    {
        variants: {
            variant: {
                default:
                    "bg-white text-neutral-950 dark:bg-neutral-950 dark:text-neutral-50",
                destructive:
                    "border-red-500/50 text-red-500 dark:border-red-500 [&>svg]:text-red-500 dark:border-red-900/50 dark:text-red-900 dark:dark:border-red-900 dark:[&>svg]:text-red-900",
            },
        },
        defaultVariants: {
            variant: "default",
        },
    },
);

type AlertProps = ComponentPropsWithRef<"div"> &
    VariantProps<typeof alertVariants>;
const Alert = ({ className, variant, ref, ...props }: AlertProps) => (
    <div
        ref={ref}
        role="alert"
        className={cn(alertVariants({ variant }), className)}
        {...props}
    />
);
Alert.displayName = "Alert";

type AlertTitleProps = ComponentPropsWithRef<"h5">;
const AlertTitle = ({
    className,
    ref,
    children,
    ...props
}: AlertTitleProps) => (
    <h5
        ref={ref}
        className={cn(
            "mb-1 font-medium leading-none tracking-tight",
            className,
        )}
        {...props}
    >
        {children}
    </h5>
);
AlertTitle.displayName = "AlertTitle";

type AlertDescriptionProps = ComponentPropsWithRef<"div">;
const AlertDescription = ({
    className,
    ref,
    ...props
}: AlertDescriptionProps) => (
    <div
        ref={ref}
        className={cn("text-sm [&_p]:leading-relaxed", className)}
        {...props}
    />
);
AlertDescription.displayName = "AlertDescription";

export { Alert, AlertTitle, AlertDescription };
