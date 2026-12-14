'use client'
import UiCard from "@/components/ui/card/Card";
import UiButton from "@/components/ui/button/Button";
import FormInput from "@/components/ui/form/Input";
import { Plus } from 'lucide-react'
import {useState,useEffect,useActionState} from "react";
import { toast } from 'sonner'
import {
    categoryCreate,
    type CategoryCreateState,
} from '@/app/actions/category-actions'

const colors = [
    { bg: 'bg-blue-600', color: 'blue' },
    { bg: 'bg-purple-600', color: 'purple' },
    { bg: 'bg-red-600', color: 'red' },
    { bg: 'bg-green-600', color: 'green' },

];




export default function NewFormCategory() {
    const [name, setName] = useState('')
    const [selectedColor, setSelectedColor] = useState('')
    const [state, formAction, isPending] =   useActionState<CategoryCreateState, FormData>(
        async (prevState, formData) => {
            const result = await categoryCreate(prevState, formData)

            if (result.status === 'success') {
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
        } else if (state.status === 'error' || state.status === 'validation') {
            toast.error(state.message)
        }
    }, [state])

    const colorsMap = colors.map((color) => {
        const id = `category-color-${color.color}`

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
                <h2 className="text-lg font-bold">Add new category</h2>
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
                <UiButton isLoading={isPending} leftIcon={<Plus className="size-4" aria-hidden="true" />}>Add</UiButton>
            </UiCard>
        </form>
    )
}
