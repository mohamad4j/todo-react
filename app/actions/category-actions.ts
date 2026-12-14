'use server'

import { categorySchema } from '@/utils/validations'
import { categoryServices } from '@/services/categoryServices'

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
        const response = await categoryServices.add(validated.data)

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
