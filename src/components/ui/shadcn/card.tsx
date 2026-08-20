import type { ComponentPropsWithRef } from "react";

import { cn } from "@/styles/utils";

type CardProps = ComponentPropsWithRef<"div">;
const Card = ({ className, ref, ...props }: CardProps) => (
    <div
        ref={ref}
        className={cn(
            "rounded-lg border border-neutral-200 bg-white text-neutral-950 shadow-sm dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-50",
            className,
        )}
        {...props}
    />
);
Card.displayName = "Card";

type CardHeaderProps = ComponentPropsWithRef<"div">;
const CardHeader = ({ className, ref, ...props }: CardHeaderProps) => (
    <div
        ref={ref}
        className={cn("flex flex-col space-y-1.5 p-6", className)}
        {...props}
    />
);
CardHeader.displayName = "CardHeader";

type CardTitleProps = ComponentPropsWithRef<"div">;
const CardTitle = ({ className, ref, ...props }: CardTitleProps) => (
    <div
        ref={ref}
        className={cn(
            "text-2xl font-semibold leading-none tracking-tight",
            className,
        )}
        {...props}
    />
);
CardTitle.displayName = "CardTitle";

type CardDescriptionProps = ComponentPropsWithRef<"div">;
const CardDescription = ({
    className,
    ref,
    ...props
}: CardDescriptionProps) => (
    <div
        ref={ref}
        className={cn(
            "text-sm text-neutral-500 dark:text-neutral-400",
            className,
        )}
        {...props}
    />
);
CardDescription.displayName = "CardDescription";

type CardContentProps = ComponentPropsWithRef<"div">;
const CardContent = ({ className, ref, ...props }: CardContentProps) => (
    <div ref={ref} className={cn("p-6 pt-0", className)} {...props} />
);
CardContent.displayName = "CardContent";

type CardFooterProps = ComponentPropsWithRef<"div">;
const CardFooter = ({ className, ref, ...props }: CardFooterProps) => (
    <div
        ref={ref}
        className={cn("flex items-center p-6 pt-0", className)}
        {...props}
    />
);
CardFooter.displayName = "CardFooter";

export {
    Card,
    CardHeader,
    CardFooter,
    CardTitle,
    CardDescription,
    CardContent,
};
