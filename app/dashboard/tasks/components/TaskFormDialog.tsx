'use client'
import {type ReactElement, useState} from "react";
import UiDialog from "@/components/ui/dialog/Dialog";
import TaskForm from "@/app/dashboard/tasks/components/TaskForm";
import {Category} from "@/types/category";
import {Task} from "@/types/task";


export default function TaskFormDialog({ trigger, categories, task } : { trigger: ReactElement, categories: Category[], task: Task | null }) {
    const [open, setOpen] = useState<boolean>(false)
    return (
        <UiDialog
            title="Add new task"
            open={open}
            onOpenChange={setOpen}
            trigger={trigger}
        >
            <TaskForm task={task ?? undefined } categories={categories ?? []}     onSuccess={() => setOpen(false)}
            />
        </UiDialog>
    )
}
