"use client";
import type { ComponentPropsWithRef } from "react";
import { useId, useContext, createContext, useMemo } from "react";
import type * as LabelPrimitive from "@radix-ui/react-label";
import { Slot } from "@radix-ui/react-slot";
import type { ControllerProps, FieldPath, FieldValues } from "react-hook-form";
import { Controller, FormProvider, useFormContext } from "react-hook-form";

import { cn } from "@/styles/utils";
import { Label } from "@/components/ui/shadcn/label";

const Form = FormProvider;

type FormFieldContextValue<
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
    name: TName;
};

const FormFieldContext = createContext<FormFieldContextValue>(
    {} as FormFieldContextValue,
);

const FormField = <
    TFieldValues extends FieldValues = FieldValues,
    TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
    ...props
}: ControllerProps<TFieldValues, TName>) => {
    const value = useMemo(() => ({ name: props.name }), [props.name]);

    return (
        <FormFieldContext.Provider value={value}>
            <Controller {...props} />
        </FormFieldContext.Provider>
    );
};

const useFormField = () => {
    const fieldContext = useContext(FormFieldContext);
    const itemContext = useContext(FormItemContext);
    const { getFieldState, formState } = useFormContext();

    const fieldState = getFieldState(fieldContext.name, formState);

    if (!fieldContext) {
        throw new Error("useFormField should be used within <FormField>");
    }

    const { id } = itemContext;

    return {
        id,
        name: fieldContext.name,
        formItemId: `${id}-form-item`,
        formDescriptionId: `${id}-form-item-description`,
        formMessageId: `${id}-form-item-message`,
        ...fieldState,
    };
};

type FormItemContextValue = {
    id: string;
};

const FormItemContext = createContext<FormItemContextValue>(
    {} as FormItemContextValue,
);

type FormItemProps = ComponentPropsWithRef<"div">;
const FormItem = ({ className, ref, ...props }: FormItemProps) => {
    const id = useId();
    const value = useMemo(() => ({ id }), [id]);

    return (
        <FormItemContext.Provider value={value}>
            <div ref={ref} className={cn("space-y-2", className)} {...props} />
        </FormItemContext.Provider>
    );
};
FormItem.displayName = "FormItem";

type FormLabelProps = ComponentPropsWithRef<typeof LabelPrimitive.Root>;
const FormLabel = ({ className, ref, ...props }: FormLabelProps) => {
    const { error, formItemId } = useFormField();

    return (
        <Label
            ref={ref}
            className={cn(error && "text-red-500 dark:text-red-900", className)}
            htmlFor={formItemId}
            {...props}
        />
    );
};
FormLabel.displayName = "FormLabel";

type FormControlProps = ComponentPropsWithRef<typeof Slot>;
const FormControl = ({ ref, ...props }: FormControlProps) => {
    const { error, formItemId, formDescriptionId, formMessageId } =
        useFormField();

    return (
        <Slot
            ref={ref}
            id={formItemId}
            aria-describedby={
                !error
                    ? `${formDescriptionId}`
                    : `${formDescriptionId} ${formMessageId}`
            }
            aria-invalid={!!error}
            {...props}
        />
    );
};
FormControl.displayName = "FormControl";

type FormDescriptionProps = ComponentPropsWithRef<"p">;
const FormDescription = ({
    className,
    ref,
    ...props
}: FormDescriptionProps) => {
    const { formDescriptionId } = useFormField();

    return (
        <p
            ref={ref}
            id={formDescriptionId}
            className={cn(
                "text-sm text-neutral-500 dark:text-neutral-400",
                className,
            )}
            {...props}
        />
    );
};
FormDescription.displayName = "FormDescription";

type FormMessageProps = ComponentPropsWithRef<"p">;
const FormMessage = ({
    className,
    ref,
    children,
    ...props
}: FormMessageProps) => {
    const { error, formMessageId } = useFormField();
    const body = error ? String(error?.message) : children;

    if (!body) {
        return null;
    }

    return (
        <p
            ref={ref}
            id={formMessageId}
            className={cn(
                "text-sm font-medium text-red-500 dark:text-red-900",
                className,
            )}
            {...props}
        >
            {body}
        </p>
    );
};
FormMessage.displayName = "FormMessage";

export {
    useFormField,
    Form,
    FormItem,
    FormLabel,
    FormControl,
    FormDescription,
    FormMessage,
    FormField,
};
