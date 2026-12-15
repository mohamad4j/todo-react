import {apiFetch} from "@/utils/api";
import {ENDPOINTS} from "@/constants/endpoints";
import {CategoryCredentials, Category} from "@/types/category";
export const categoryServices = {
    async add(credentials: CategoryCredentials) {
        return apiFetch<{ data: any; message?: string }>(ENDPOINTS.CATEGORY.CREATE, {
            method: "POST",
            body: JSON.stringify(credentials),
        })
    },
    async getAll() {
        return apiFetch<Category[]>(ENDPOINTS.CATEGORY.CREATE, {
            method: "GET",
        })
    },
    async remove(id: number) {
        return apiFetch<{ success: string, message: string}>(ENDPOINTS.CATEGORY.DELETE(id), {
            method: "DELETE",
        })
    },
    async update(credentials: CategoryCredentials, id: number) {
        console.log(credentials)
        return apiFetch<{ data: any; message?: string }>(ENDPOINTS.CATEGORY.UPDATE(id), {
            method: "PUT",
            body: JSON.stringify(credentials),
        })
    },
}
