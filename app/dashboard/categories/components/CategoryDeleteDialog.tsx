'use client'

import { useState } from 'react'
import { useFormStatus } from 'react-dom'
import { toast } from 'sonner'
import UiDialog from '@/components/ui/dialog/Dialog'
import UiButton from '@/components/ui/button/Button'
import type { Category } from '@/types/category'
import {categoryDelete} from "@/app/actions/category-actions";
import type { ReactElement } from 'react'

function ConfirmDeleteButton() {
    const { pending } = useFormStatus()

    return (
        <UiButton
            type="submit"
            disabled={pending}
            variant="danger"
        >
            {pending ? 'Deleting…' : 'Delete category'}
        </UiButton>
    )
}

export default function CategoryDeleteDialog({
                                                 categoryId,
                                                 categoryName,
                                                 trigger,
                                             }: {
    categoryId: Category['id']
    categoryName: string
    trigger: ReactElement
}) {
    const [open, setOpen] = useState(false)

    return (
        <UiDialog
            title="Delete category?"
            description={`Are you sure you want to delete “${categoryName}”?`}
            open={open}
            onOpenChange={setOpen}
            trigger={trigger}
        >
            <form
                className="flex justify-end gap-2"
                action={async () => {
                    const result = await categoryDelete(categoryId)

                    if (result.status === 'success') {
                        toast.success(result.message)
                        setOpen(false)
                    } else {
                        toast.error(result.message)
                    }
                }}
            >
                <UiButton
                    type="button"
                    onClick={() => setOpen(false)}
                    variant="ghost"
                >
                    Cancel
                </UiButton>

                <ConfirmDeleteButton />
            </form>
        </UiDialog>
    )
}
