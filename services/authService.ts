import {apiFetch} from "@/utils/api";
import {ENDPOINTS} from "@/constants/endpoints";
import type { User } from '@/types/user'
export interface LoginCredentials {
    email: string;
    password: string;
}
export const authService = {
    async login(credentials: LoginCredentials) {
        return apiFetch<{ token: string; message?: string }>(ENDPOINTS.AUTH.LOGIN, {
            method: "POST",
            body: JSON.stringify(credentials),
        })
    },
    async logout() {
        return apiFetch<{ token: string; message?: string }>(ENDPOINTS.AUTH.LOGOUT, {
            method: "POST",
        });
    },
    async getCurrentUser() {
        try {
            return await apiFetch<User>(ENDPOINTS.USER.ME, {
                method: "GET",
                cache: "no-store",
            })
        } catch (error) {
            return null
        }
    }
}
