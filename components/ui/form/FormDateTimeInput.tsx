"use client";

import { useId, type ComponentPropsWithoutRef } from "react";

type FormDateTimeInputProps = Omit<
    ComponentPropsWithoutRef<"input">,
    "type" | "name"
> & {
    name: string;
    label: string;
    error?: string;
};

export default function FormDateTimeInput({
                                              id,
                                              name,
                                              label,
                                              error,
                                              className,
                                              "aria-describedby": describedBy,
                                              ...props
                                          }: FormDateTimeInputProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;

    return (
        <div className="space-y-1.5">
            <label htmlFor={inputId} className="block text-sm font-medium text-text-main">
                {label}
            </label>

            <input
                {...props}
                id={inputId}
                name={name}
                type="datetime-local"
                aria-invalid={error ? true : undefined}
                aria-describedby={
                    [describedBy, error ? errorId : undefined].filter(Boolean).join(" ")
                    || undefined
                }
                className={`block w-full min-w-0 rounded-md border px-3 py-2 text-sm ${
                    error ? "border-red-500" : "border-gray-300"
                } ${className ?? ""}`}
            />

            {error && (
                <p id={errorId} className="text-sm text-red-600">
                    {error}
                </p>
            )}
        </div>
    );
}
