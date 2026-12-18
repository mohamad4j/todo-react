'use client'
import UiCard from "@/components/ui/card/Card";
import UiButton from "@/components/ui/button/Button";
import FormInput from "@/components/ui/form/FormInput";
import { Plus } from 'lucide-react'
import {useState,useEffect,useActionState,useId} from "react";
import { toast } from 'sonner'
import {
    type CategoryCreateState,
} from '@/app/actions/category-actions'


import {Task, TASK_PRIORITY_OPTIONS, TASK_STATUS_OPTIONS} from '@/types/task'
import FormTextarea from "@/components/ui/form/FormTextarea";
import FormSelect from "@/components/ui/form/FormSelct";
import {Category} from "@/types/category";
import {colors} from "@/constants/category";
import {taskCreate, taskUpdate} from "@/app/actions/task-actions";
import FormDateTimeInput from "@/components/ui/form/FormDateTimeInput";

type TaskFormProps = {
    task?: Pick<Task, 'id' | 'title' | 'description' | 'category_id' | 'status' | 'priority' | 'due_date'>
    categories: readonly Pick<Category, 'id' | 'name' | 'color'>[]
    onSuccess?: () => void
}

export default function TaskForm({task, categories, onSuccess}: TaskFormProps) {
    const isEditing = task !== undefined
    const [title, setTitle] = useState(task?.title ?? '')
    const [description, setDescription] = useState(task?.description ?? '')
    const [categoryId, setCategoryId] = useState(
        task?.category_id == null ? '' : String(task.category_id),
    )
    const [state, formAction, isPending] =   useActionState<CategoryCreateState, FormData>(
        async (prevState, formData) => {
            const result = task
                ? await taskUpdate(task.id, prevState, formData)
                : await taskCreate(prevState, formData)

            if (result.status === 'success' && !task) {
                setTitle('')
                setDescription('')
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


    return (
        <form className="max-w-2xl mt-2" action={formAction}>
            <UiCard>
                <div className="my-3 space-y-4">
                    <FormInput
                        name="title"
                        title="Title"
                        placeholder="Enter title"
                        value={title}
                        onChange={(e) => setTitle(e.currentTarget.value)} />
                    <FormTextarea
                        name="description"
                        title="Description"
                        placeholder="Enter a description"
                        value={description}
                        rows={5}
                        onChange={(e) => setDescription(e.currentTarget.value)} />
                    <FormSelect
                        name="category_id"
                        title="Category"
                        placeholder="Select a category"
                        required
                        value={categoryId}
                        onValueChange={setCategoryId}
                        options={categories.map(({ id, name, color }) => ({
                            value: String(id),
                            label: name,
                            color,
                        }))}
                        renderOption={({ label, color }) => (
                            <span className="inline-flex items-center gap-2">
                                <span
                                    aria-hidden="true"
                                    className={`size-2.5 shrink-0 rounded-full ${
                                        colors.find((item) => item.color === color)?.bg ?? 'bg-gray-400'
                                    }`}
                                />
                                {label}
                            </span>
                        )}
                    />
                    <FormDateTimeInput
                        name="due_date"
                        label="Due date and time"
                    />
                    <div className="flex items-center gap-2 justify-between">
                        <div  className="w-full">
                            <FormSelect
                                name="status"
                                title="Status"
                                options={TASK_STATUS_OPTIONS}
                                defaultValue={task?.status ?? 'todo'}
                                required

                            />
                        </div>
                        <div className="w-full">
                            <FormSelect
                                name="priority"
                                title="priority"
                                options={TASK_PRIORITY_OPTIONS}
                                defaultValue={task?.priority ?? 'medium'}
                                required

                            />
                        </div>
                    </div>

                </div>
                <UiButton isLoading={isPending} leftIcon={<Plus className="size-4" aria-hidden="true" />}>
                    {isEditing ? 'Save changes' : 'Add task'}
                </UiButton>
            </UiCard>
        </form>
    )
}
