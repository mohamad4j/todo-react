import {apiFetch} from "@/utils/api";
import {ENDPOINTS} from "@/constants/endpoints";
export interface CategoryCredentials {
    name: string;
    color: string;
}
export const categoryServices = {
    async add(credentials: CategoryCredentials) {
        return apiFetch<{ token: string; message?: string }>(ENDPOINTS.CATEGORY.CREATE, {
            method: "POST",
            body: JSON.stringify(credentials),
        })
    },
}
