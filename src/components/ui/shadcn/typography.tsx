import type { ComponentPropsWithRef } from "react";
import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";

import { cn } from "@/styles/utils";

const headingVariants = cva("scroll-m-20 tracking-tight", {
    variants: {
        variant: {
            h1: "text-4xl font-extrabold lg:text-5xl",
            h2: "text-3xl font-semibold first:mt-0 border-b pb-2",
            h3: "text-2xl font-semibold",
            h4: "text-xl font-semibold",
            h5: "text-lg font-semibold",
            h6: "text-base font-medium",
        },
    },
    defaultVariants: {
        variant: "h2",
    },
});

export type HeadingProps = ComponentPropsWithRef<"h1"> &
    VariantProps<typeof headingVariants> & {
        as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
    };
const Heading = ({
    className,
    variant,
    ref,
    as: Component = "h2",
    ...props
}: HeadingProps) => (
    <Component
        className={cn(headingVariants({ variant, className }))}
        ref={ref}
        {...props}
    />
);

const paragraphVariants = cva("leading-7 [&:not(:first-child)]:mt-6", {
    variants: {
        variant: {
            default: "text-base",
            lead: "text-xl text-muted-foreground",
            large: "text-lg font-semibold",
            small: "text-sm font-medium leading-none",
        },
    },
    defaultVariants: {
        variant: "default",
    },
});

export type ParagraphProps = ComponentPropsWithRef<"p"> &
    VariantProps<typeof paragraphVariants> & {
        as?: "p" | "span" | "small";
    };
const Paragraph = ({
    className,
    variant,
    ref,
    as: Component = "p",
    ...props
}: ParagraphProps) => (
    <Component
        className={cn(paragraphVariants({ variant, className }))}
        {...props}
    />
);

type BlockquoteProps = ComponentPropsWithRef<"blockquote">;
const Blockquote = ({ className, ref, ...props }: BlockquoteProps) => (
    <blockquote
        className={cn("mt-6 border-l-2 pl-6 italic", className)}
        {...props}
    />
);

const listVariants = cva("my-6 ml-6 [&>li]:mt-2", {
    variants: {
        variant: {
            disc: "list-disc",
            decimal: "list-decimal",
            none: "list-none",
        },
    },
    defaultVariants: {
        variant: "disc",
    },
});

type ListProps = ComponentPropsWithRef<"ul" | "ol"> &
    VariantProps<typeof listVariants> & {
        as?: "ul" | "ol";
    };
const List = ({
    className,
    variant,
    ref,
    as: Component = "ul",
    ...props
}: ListProps) => (
    <Component
        className={cn(listVariants({ variant, className }))}
        {...props}
    />
);

const Code = ({ className, ref, ...props }: ComponentPropsWithRef<"code">) => (
    <code
        className={cn(
            "bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold",
            className,
        )}
        {...props}
    />
);

export { Heading, Paragraph, Blockquote, List, Code };
