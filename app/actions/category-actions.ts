'use server'

import { categorySchema } from '@/utils/validations'
import { categoryService } from '@/services/categoryService'
import type { Category } from '@/types/category'
import { revalidatePath} from "next/cache";
import {Routes} from "@/constants/routes";

export type CategoryCreateState = {
    status: 'idle' | 'success' | 'error' | 'validation'
    message: string
}

export async function categoryCreate(
    _prevState: CategoryCreateState,
    formData: FormData,
): Promise<CategoryCreateState> {
    const validated = categorySchema.safeParse({
        name: String(formData.get('name') ?? ''),
        color: String(formData.get('color') ?? ''),
    })

    if (!validated.success) {
        return {
            status: 'validation',
            message: validated.error.issues[0]?.message ?? 'Invalid category data.',
        }
    }

    try {
        const response = await categoryService.add(validated.data)
        revalidatePath(Routes.Categories)

        return {
            status: 'success',
            message: response.message || 'Category created successfully.',
        }
    } catch {
        return {
            status: 'error',
            message: 'Could not create the category. Please try again.',
        }
    }
}
export async function categoryUpdate(
    id: number,
    _prevState: CategoryCreateState,
    formData: FormData,
): Promise<CategoryCreateState> {
    const validated = categorySchema.safeParse({
        name: String(formData.get('name') ?? ''),
        color: String(formData.get('color') ?? ''),
    })

    if (!validated.success) {
        return {
            status: 'validation',
            message: validated.error.issues[0]?.message ?? 'Invalid category data.',
        }
    }

    try {
        const response = await categoryService.update(validated.data, id)

        revalidatePath(Routes.Categories)

        return {
            status: 'success',
            message: response.message || 'Category updated successfully.',
        }
    } catch {
        return {
            status: 'error',
            message: 'Could not update the category. Please try again.',
        }
    }

}
export async function categoryDelete(categoryId: Category['id']) {
    try {
        // اگر متد سرویس‌ات اسم دیگری دارد، همین خط را تغییر بده.
        await categoryService.remove(categoryId)
    } catch {
        return {
            status: 'error' as const,
            message: 'Could not delete the category.',
        }
    }

    revalidatePath(Routes.Categories) // مسیر واقعی صفحهٔ لیست
    return {
        status: 'success' as const,
        message: 'Category deleted.',
    }
}
