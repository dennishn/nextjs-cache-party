import type {
    ComponentPropsWithoutRef,
    ComponentPropsWithRef,
    ReactNode,
} from "react";
import { Slot } from "@radix-ui/react-slot";
import { ChevronRight, MoreHorizontal } from "lucide-react";

import { cn } from "@/styles/utils";

type BreadcrumbProps = ComponentPropsWithRef<"nav"> & {
    separator?: ReactNode;
};
const Breadcrumb = ({ ref, ...props }: BreadcrumbProps) => (
    <nav ref={ref} aria-label="breadcrumb" {...props} />
);
Breadcrumb.displayName = "Breadcrumb";

type BreadcrumbListProps = ComponentPropsWithRef<"ol">;
const BreadcrumbList = ({ className, ref, ...props }: BreadcrumbListProps) => (
    <ol
        ref={ref}
        className={cn(
            "flex flex-wrap items-center gap-1.5 break-words text-sm text-neutral-500 dark:text-neutral-400 sm:gap-2.5",
            className,
        )}
        {...props}
    />
);
BreadcrumbList.displayName = "BreadcrumbList";

type BreadcrumbItemProps = ComponentPropsWithRef<"li">;
const BreadcrumbItem = ({ className, ref, ...props }: BreadcrumbItemProps) => (
    <li
        ref={ref}
        className={cn("inline-flex items-center gap-1.5", className)}
        {...props}
    />
);
BreadcrumbItem.displayName = "BreadcrumbItem";

type BreadcrumbLinkProps = ComponentPropsWithRef<"a"> & {
    asChild?: boolean;
};
const BreadcrumbLink = ({
    asChild,
    className,
    ref,
    ...props
}: BreadcrumbLinkProps) => {
    const Comp = asChild ? Slot : "a";

    return (
        <Comp
            ref={ref}
            className={cn(
                "transition-colors hover:text-neutral-950 dark:hover:text-neutral-50",
                className,
            )}
            {...props}
        />
    );
};
BreadcrumbLink.displayName = "BreadcrumbLink";

type BreadcrumbPageProps = ComponentPropsWithRef<"span">;
const BreadcrumbPage = ({ className, ref, ...props }: BreadcrumbPageProps) => (
    // we are setting an empty href string, eslint reports this as invalid - but w3c examples shows that it is okay: https://www.w3.org/WAI/ARIA/apg/patterns/breadcrumb/examples/breadcrumb/#sc1_label

    <span
        ref={ref}
        aria-disabled="true"
        aria-current="page"
        className={cn(
            "font-normal text-neutral-950 dark:text-neutral-50",
            className,
        )}
        {...props}
    />
);
BreadcrumbPage.displayName = "BreadcrumbPage";

type BreadcrumbSeparatorProps = ComponentPropsWithoutRef<"li">;
const BreadcrumbSeparator = ({
    children,
    className,
    ...props
}: BreadcrumbSeparatorProps) => (
    <li
        aria-hidden="true"
        className={cn("[&>svg]:h-3.5 [&>svg]:w-3.5", className)}
        {...props}
    >
        {children ?? <ChevronRight />}
    </li>
);
BreadcrumbSeparator.displayName = "BreadcrumbSeparator";

type BreadcrumbEllipsisProps = ComponentPropsWithoutRef<"span">;
const BreadcrumbEllipsis = ({
    className,
    ...props
}: BreadcrumbEllipsisProps) => (
    <span
        aria-hidden="true"
        className={cn("flex h-9 w-9 items-center justify-center", className)}
        {...props}
    >
        <MoreHorizontal className="h-4 w-4" />
        <span className="sr-only">More</span>
    </span>
);
BreadcrumbEllipsis.displayName = "BreadcrumbElipssis";

export {
    Breadcrumb,
    BreadcrumbList,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbPage,
    BreadcrumbSeparator,
    BreadcrumbEllipsis,
};
