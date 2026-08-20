import type { ComponentPropsWithRef, ComponentPropsWithoutRef } from "react";
import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";
import { Slot, Slottable } from "@radix-ui/react-slot";

import { cn } from "@/styles/utils";
import type { ButtonProps } from "@/components/ui/shadcn/button";
import { buttonVariants } from "@/components/ui/shadcn/button";
import Link from "next/link";

type PaginationProps = ComponentPropsWithoutRef<"nav">;
const Pagination = ({ className, ...props }: PaginationProps) => (
    <nav
        role="navigation"
        aria-label="pagination"
        className={cn("mx-auto flex w-full justify-center", className)}
        {...props}
    />
);
Pagination.displayName = "Pagination";

type PaginationContentProps = ComponentPropsWithRef<"ul">;
const PaginationContent = ({
    className,
    ref,
    ...props
}: PaginationContentProps) => (
    <ul
        ref={ref}
        className={cn("flex flex-row items-center gap-1", className)}
        {...props}
    />
);
PaginationContent.displayName = "PaginationContent";

type PaginationItemProps = ComponentPropsWithRef<"li">;
const PaginationItem = ({ className, ref, ...props }: PaginationItemProps) => (
    <li ref={ref} className={cn("", className)} {...props} />
);
PaginationItem.displayName = "PaginationItem";

type PaginationLinkProps = ComponentPropsWithRef<typeof Link> & {
    isActive?: boolean;
    asChild?: boolean;
} & Pick<ButtonProps, "size">;
const PaginationLink = ({
    asChild,
    className,
    isActive,
    ref,
    size = "icon",
    ...props
}: PaginationLinkProps) => {
    const Comp = asChild ? Slot : Link;

    return (
        <Comp
            aria-current={isActive ? "page" : undefined}
            ref={ref}
            className={cn(
                buttonVariants({
                    variant: isActive ? "outline" : "ghost",
                    size,
                }),
                className,
            )}
            {...props}
        />
    );
};
PaginationLink.displayName = "PaginationLink";

const PaginationPrevious = ({ className, ...props }: PaginationLinkProps) => (
    <PaginationLink
        aria-label="Go to previous page"
        size="default"
        className={cn("gap-1 pl-2.5", className)}
        {...props}
    >
        <ChevronLeft className="h-4 w-4" />
        <Slottable>
            <span>Previous</span>
        </Slottable>
    </PaginationLink>
);
PaginationPrevious.displayName = "PaginationPrevious";

const PaginationNext = ({ className, ...props }: PaginationLinkProps) => (
    <PaginationLink
        aria-label="Go to next page"
        size="default"
        className={cn("gap-1 pr-2.5", className)}
        {...props}
    >
        <span>Next</span>
        <ChevronRight className="h-4 w-4" />
    </PaginationLink>
);
PaginationNext.displayName = "PaginationNext";

type PaginationEllipsisProps = ComponentPropsWithoutRef<"span">;
const PaginationEllipsis = ({
    className,
    ...props
}: PaginationEllipsisProps) => (
    <span
        aria-hidden
        className={cn("flex h-9 w-9 items-center justify-center", className)}
        {...props}
    >
        <MoreHorizontal className="h-4 w-4" />
        <span className="sr-only">More pages</span>
    </span>
);
PaginationEllipsis.displayName = "PaginationEllipsis";

export {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
};
