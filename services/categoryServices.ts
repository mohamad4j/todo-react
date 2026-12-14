import {apiFetch} from "@/utils/api";
import {ENDPOINTS} from "@/constants/endpoints";
import {Category} from "@/types/category";
export const categoryServices = {
    async add(credentials: Category) {
        return apiFetch<{ token: string; message?: string }>(ENDPOINTS.CATEGORY.CREATE, {
            method: "POST",
            body: JSON.stringify(credentials),
        })
    },
    async getAll() {
        return apiFetch<Category[]>(ENDPOINTS.CATEGORY.CREATE, {
            method: "GET",
        })
    },
}
