'use client'

import type { ReactElement, ReactNode } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { X } from 'lucide-react'

type UiDialogProps = {
    title: string
    description?: string
    trigger: ReactElement
    children: ReactNode
    open?: boolean
    onOpenChange?: (open: boolean) => void
}

export default function UiDialog({
                                     title,
                                     description,
                                     trigger,
                                     children,
                                     open,
                                     onOpenChange,
                                 }: UiDialogProps) {
    return (
        <Dialog.Root open={open} onOpenChange={onOpenChange}>
            <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>

            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />

                <Dialog.Content
                    {...(description ? {} : { 'aria-describedby': undefined })}
                    className="fixed left-1/2 top-1/2 z-50 max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-xl bg-white p-6 text-slate-900 shadow-xl dark:bg-slate-900 dark:text-slate-100"
                >
                    <div className="flex items-start justify-between gap-4">
                        <Dialog.Title className="text-lg font-semibold">
                            {title}
                        </Dialog.Title>

                        <Dialog.Close
                            aria-label="Close dialog"
                            className="inline-flex size-8 shrink-0 items-center justify-center rounded-md hover:bg-black/5 focus-visible:outline-2 dark:hover:bg-white/10"
                        >
                            <X className="size-4 cursor-pointer hover:text-accent" aria-hidden="true" />
                        </Dialog.Close>
                    </div>

                    {description && (
                        <Dialog.Description className="mt-1 text-sm opacity-75">
                            {description}
                        </Dialog.Description>
                    )}

                    <div className="mt-4">{children}</div>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
