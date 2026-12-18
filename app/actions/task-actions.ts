'use server'

import {taskSchema, taskStatusSchema} from "@/utils/validations";
import {revalidatePath} from "next/cache";
import {taskService} from "@/services/taskService";
import type {Category} from "@/types/category";
import {categoryService} from "@/services/categoryService";
import {Task} from "@/types/task";
import {Routes} from "@/constants/routes";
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
            category_id: formData.get('category_id') ?? null,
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
        revalidatePath(Routes.Tasks)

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
        category_id: formData.get('category_id') ?? null,
        status: String(formData.get('status') ?? 'todo'),
        priority: String(formData.get('priority') ?? 'medium'),
        due_date: formData.get('due_date'),
    })
    console.log('update', formData)
    if (!validated.success) {
        return {
            status: 'validation',
            message: validated.error.issues[0]?.message ?? 'Invalid task data.',
        }
    }

    try {
        const response = await taskService.update(validated.data, id)
        revalidatePath(Routes.Tasks)

        return {
            status: 'success',
            message: response.message || 'Task updated successfully.',
        }
    } catch (error: any){
        return {
            status: 'error',
            message: error?.message || 'Could not update the task. Please try again.',
        }
    }
}
export async function taskDelete(taskId: Task['id']) {
    try {
        // اگر متد سرویس‌ات اسم دیگری دارد، همین خط را تغییر بده.
        await taskService.remove(taskId)
    } catch (error: any) {
        return {
            status: 'error' as const,
            message: error?.message || 'Could not delete the task.',
        }
    }

    revalidatePath(Routes.Tasks) // مسیر واقعی صفحهٔ لیست
    return {
        status: 'success' as const,
        message: 'Task deleted.',
    }
}
export async function taskUpdateStatus(id: number, status: unknown) {
    const parsed = taskStatusSchema.safeParse(status);

    if (!Number.isSafeInteger(id) || id < 1 || !parsed.success) {
        return { ok: false, message: "Invalid task or status." } as const;
    }

    try {
        await taskService.updateStatus(id, parsed.data);
        revalidatePath(Routes.Tasks);
        return { ok: true } as const;
    } catch {
        return { ok: false, message: "Could not move the task. Try again." } as const;
    }
}
