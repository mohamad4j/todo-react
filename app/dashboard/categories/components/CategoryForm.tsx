'use client'
import UiCard from "@/components/ui/card/Card";
import UiButton from "@/components/ui/button/Button";
import FormInput from "@/components/ui/form/FormInput";
import { Plus } from 'lucide-react'
import {useState,useEffect,useActionState,useId} from "react";
import { toast } from 'sonner'
import {
    categoryCreate,
    categoryUpdate,
    type CategoryCreateState,
} from '@/app/actions/category-actions'

import {colors} from "@/constants/category";

import type { Category } from '@/types/category'

type CategoryFormProps = {
    category?: Pick<Category, 'id' | 'name' | 'color'>
    onSuccess?: () => void
}


export default function CategoryForm({category, onSuccess}: CategoryFormProps) {
    const isEditing = category !== undefined
    const [name, setName] = useState(category?.name ?? '')
    const [selectedColor, setSelectedColor] = useState(category?.color ?? '')

    const [state, formAction, isPending] =   useActionState<CategoryCreateState, FormData>(
        async (prevState, formData) => {
            const result = category
            ? await categoryUpdate(category.id, prevState, formData)
            : await categoryCreate(prevState, formData)

            if (result.status === 'success' && !category) {
                setName('')
                setSelectedColor('')
            }

            return result
        },
        { status: 'idle', message: '' },
    )
    useEffect(() => {
        if (state.status === 'success') {
            toast.success(state.message)
            onSuccess?.()
        } else if (state.status === 'error' || state.status === 'validation') {
            toast.error(state.message)
        }
    }, [state, onSuccess])
    const formId = useId()

    const colorsMap = colors.map((color) => {
        const id = `${formId}-category-color-${color.color}`

        return (
            <li key={color.color}>
                <input
                    type="radio"
                    id={id}
                    name="color"
                    value={color.color}
                    className="peer sr-only"
                    checked={selectedColor === color.color}
                    onChange={() => setSelectedColor(color.color)}
                />

                <label
                    htmlFor={id}
                    className={`${color.bg} inline-flex size-8 cursor-pointer rounded-full
          hover:shadow-md
          peer-checked:ring-2 peer-checked:ring-primary peer-checked:ring-offset-2
          peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4`}
                >
                    <span className="sr-only">{color.color}</span>
                </label>
            </li>
        )
    })

    return (
        <form className="max-w-2xl mt-2" action={formAction}>
            <UiCard>
                <h2 className="text-lg font-bold">
                    {isEditing ? 'Edit category' : 'Add new category'}
                </h2>
                <div className="my-3">
                    <FormInput name="name" title="name" placeholder="Enter name"   value={name}
                               onChange={(e) => setName(e.currentTarget.value)} />
                    <div className="mt-4">
                        <p>color</p>
                        <ul className="flex gap-2">
                            {colorsMap}
                        </ul>
                    </div>
                </div>
                <UiButton isLoading={isPending} leftIcon={<Plus className="size-4" aria-hidden="true" />}>
                    {isEditing ? 'Save changes' : 'Add category'}
                </UiButton>
            </UiCard>
        </form>
    )
}
