'use client'

import { useState } from 'react'
import { useFormStatus } from 'react-dom'
import { toast } from 'sonner'
import UiDialog from '@/components/ui/dialog/Dialog'
import UiButton from '@/components/ui/button/Button'
import type { Task } from '@/types/task'
import {taskDelete} from "@/app/actions/task-actions";
import type { ReactElement } from 'react'

function ConfirmDeleteButton() {
    const { pending } = useFormStatus()

    return (
        <UiButton
            type="submit"
            disabled={pending}
            variant="danger"
        >
            {pending ? 'Deleting…' : 'Delete task'}
        </UiButton>
    )
}

export default function TaskDeleteDialog({
                                                 taskId,
                                                 taskName,
                                                 trigger,
                                             }: {
    taskId: Task['id']
    taskName: string
    trigger: ReactElement
}) {
    const [open, setOpen] = useState(false)

    return (
        <UiDialog
            title="Delete task?"
            description={`Are you sure you want to delete “${taskName}”?`}
            open={open}
            onOpenChange={setOpen}
            trigger={trigger}
        >
            <form
                className="flex justify-end gap-2"
                action={async () => {
                    const result = await taskDelete(taskId)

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
