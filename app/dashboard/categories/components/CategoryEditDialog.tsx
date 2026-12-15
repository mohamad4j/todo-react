'use client'

import { useState } from 'react'
import UiDialog from '@/components/ui/dialog/Dialog'
import type { Category } from '@/types/category'
import type { ReactElement } from 'react'
import CategoryForm from "@/app/dashboard/categories/components/CategoryForm";


export default function CategoryEditDialog({ category, trigger}: {
    category: Category
    trigger: ReactElement
}) {
    const [open, setOpen] = useState(false)

    return (
        <UiDialog
            title="Edit category?"
            open={open}
            onOpenChange={setOpen}
            trigger={trigger}
        >
            <CategoryForm
                key={category.id}
                category={category}
                onSuccess={() => setOpen(false)}
            />
        </UiDialog>
    )
}
