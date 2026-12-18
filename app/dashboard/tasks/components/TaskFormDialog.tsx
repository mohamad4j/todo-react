'use client'
import {type ReactElement, useState} from "react";
import UiDialog from "@/components/ui/dialog/Dialog";
import TaskForm from "@/app/dashboard/tasks/components/TaskForm";
import {Category} from "@/types/category";


export default function TaskFormDialog({ trigger, categories } : { trigger: ReactElement, categories: Category[] }) {
    const [open, setOpen] = useState<boolean>(false)
    return (
        <UiDialog
            title="Add new task"
            open={open}
            onOpenChange={setOpen}
            trigger={trigger}
        >
            <TaskForm categories={categories ?? []}     onSuccess={() => setOpen(false)}
            />
        </UiDialog>
    )
}
