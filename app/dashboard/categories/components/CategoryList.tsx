import {categoryServices} from "@/services/categoryServices";
import UiCard from "@/components/ui/card/Card";
import {Category} from "@/types/category";
import {Suspense, useId} from "react";
import {colors} from "@/constants/category";
import { Edit, Trash } from "lucide-react";
import CategoryDeleteDialog from './CategoryDeleteDialog'
import CategoryEditDialog from './CategoryEditDialog'

function getBgColor(color: string) {
    return colors.find((item) => item.color === color)?.bg ?? 'bg-gray-400'
}
async function List () {
    const response = await categoryServices.getAll()
    const categories : Category[] = response?.data || []

    if (categories.length === 0) {
        return <p className="mt-2">You haven’t created any categories yet.</p>
    }

    return (
        <ul className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categories.map((category) => (
                <li key={category.id}>
                    <UiCard>
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex min-w-0 items-center gap-3">
                <span
                    aria-hidden="true"
                    className={`size-8 shrink-0 rounded-full ${getBgColor(category.color)}`}
                />
                                <span className="break-words min-w-0">{category.name}</span>
                            </div>

                            <div className="flex gap-2 items-center">
                                <CategoryEditDialog
                                    category={category}
                                    trigger={
                                        <button
                                            type="button"
                                            aria-label={`Edit ${category.name}`}
                                        >
                                            <Edit className="size-6 cursor-pointer hover:text-status-info" aria-hidden="true" />
                                        </button>
                                    }
                                />
                                <CategoryDeleteDialog
                                    categoryId={category.id}
                                    categoryName={category.name}
                                    trigger={
                                        <button
                                            type="button"
                                            aria-label={`Delete ${category.name}`}
                                        >
                                            <Trash className="size-6 cursor-pointer hover:text-accent" aria-hidden="true" />
                                        </button>
                                    }
                                />
                            </div>
                        </div>
                    </UiCard>
                </li>
            ))}
        </ul>
    )
}
export default async  function CategoryList() {
    return (
        <div className="mt-8">
            <h2 className="text-lg font-bold">Categories List</h2>
            <Suspense fallback={<p className="mt-2">Loading categories…</p>}>
               <List />
            </Suspense>
        </div>
    )
}
