'use server'

import { taskSchema} from "@/utils/validations";
import {revalidatePath} from "next/cache";
import {taskService} from "@/services/taskService";
export type TaskCreateState = {
    status: 'idle' | 'success' | 'error' | 'validation'
    message: string
}
export async function taskCreate (
    _prevState: TaskCreateState,
        formData: FormData,
): Promise<TaskCreateState> {
        const validated = taskSchema.safeParse({
            title: String(formData.get('title') ?? ''),
            description: String(formData.get('description') ?? ''),
            category_id: formData.get('category_id'),
            status: String(formData.get('status') ?? 'todo'),
            priority: String(formData.get('priority') ?? 'medium'),
            due_date: formData.get('due_date'),
        })
        if (!validated.success) {
        return {
            status: 'validation',
            message: validated.error.issues[0]?.message ?? 'Invalid task data.',
        }
    }

    try {
        const response = await taskService.add(validated.data)
        revalidatePath('/dashboard/tasks')

        return {
            status: 'success',
            message: response.message || 'Task created successfully.',
        }
    } catch {
        return {
            status: 'error',
            message: 'Could not create the task. Please try again.',
        }
    }
}
export async function taskUpdate (
    id: number,
    _prevState: TaskCreateState,
    formData: FormData,
): Promise<TaskCreateState> {
    const validated = taskSchema.safeParse({
        title: String(formData.get('title') ?? ''),
        description: String(formData.get('description') ?? ''),
        category_id: Number(formData.get('category_id') ?? 1),
        status: String(formData.get('status') ?? 'doing'),
        priority: String(formData.get('priority') ?? 'medium'),
        due_time: String(formData.get('due_time') ?? ''),
    })

    if (!validated.success) {
        return {
            status: 'validation',
            message: validated.error.issues[0]?.message ?? 'Invalid task data.',
        }
    }

    try {
        const response = await taskService.update(validated.data, id)
        revalidatePath('/dashboard/tasks')

        return {
            status: 'success',
            message: response.message || 'Task updated successfully.',
        }
    } catch {
        return {
            status: 'error',
            message: 'Could not update the task. Please try again.',
        }
    }
}
