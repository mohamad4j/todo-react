'use client'

import { useId, type ReactNode } from 'react'
import * as Select from '@radix-ui/react-select'
import { Check, ChevronDown } from 'lucide-react'

type SelectOption = {
    value: string
    label: string
    disabled?: boolean
}

type FormRichSelectProps<T extends SelectOption> = {
    id?: string
    name: string
    title: string
    options: readonly T[]
    renderOption?: (option: T) => ReactNode
    placeholder?: string
    value?: string
    defaultValue?: string
    onValueChange?: (value: string) => void
    required?: boolean
    disabled?: boolean
    error?: string
    className?: string
}

export default function FormRichSelect<T extends SelectOption>({
                                           id,
                                           name,
                                           title,
                                           options,
                                           renderOption,
                                           placeholder = 'Select an option',
                                           value,
                                           defaultValue,
                                           onValueChange,
                                           required,
                                           disabled,
                                           error,
                                           className = '',
                                       }: FormRichSelectProps<T>) {
    const generatedId = useId()
    const selectId = id ?? generatedId
    const errorId = `${selectId}-error`

    return (
        <div>
            <label
                htmlFor={selectId}
                className="mb-1 block text-start text-sm font-medium text-text-main"
            >
                {title}
            </label>

            <Select.Root
                name={name}
                value={value}
                defaultValue={defaultValue}
                onValueChange={onValueChange}
                required={required}
                disabled={disabled}
            >
                <Select.Trigger
                    id={selectId}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error ? errorId : undefined}
                    className={`flex w-full items-center justify-between gap-2 rounded-lg border bg-surface px-3 py-2 text-start text-sm text-text-main
                        focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20
                        data-[placeholder]:text-text-subtle
                        disabled:cursor-not-allowed disabled:opacity-50
                        ${error ? 'border-status-danger' : 'border-border-main'} ${className}`}
                >
                    <Select.Value placeholder={placeholder} />

                    <Select.Icon asChild>
                        <ChevronDown className="size-4 shrink-0" aria-hidden="true" />
                    </Select.Icon>
                </Select.Trigger>

                <Select.Portal>
                    <Select.Content
                        position="popper"
                        sideOffset={4}
                        className="z-50 max-h-[var(--radix-select-content-available-height)] w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border border-border-main bg-surface text-text-main shadow-lg"
                    >
                        <Select.Viewport className="p-1">
                            {options.map((option) => (
                                <Select.Item
                                    key={option.value}
                                    value={option.value}
                                    disabled={option.disabled}
                                    textValue={option.label}
                                    className="relative flex cursor-pointer select-none items-center rounded-md py-2 ps-3 pe-9 text-sm outline-none
                                        data-[highlighted]:bg-surface-muted
                                        data-[state=checked]:font-semibold
                                        data-[disabled]:pointer-events-none data-[disabled]:opacity-50"
                                >
                                    <Select.ItemText>
                                            {renderOption ? renderOption(option) : option.label}
                                    </Select.ItemText>

                                    <Select.ItemIndicator className="absolute end-3 inline-flex items-center">
                                        <Check className="size-4" aria-hidden="true" />
                                    </Select.ItemIndicator>
                                </Select.Item>
                            ))}
                        </Select.Viewport>
                    </Select.Content>
                </Select.Portal>
            </Select.Root>

            {error && (
                <p id={errorId} className="mt-1 text-sm text-status-danger">
                    {error}
                </p>
            )}
        </div>
    )
}
