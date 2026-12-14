import {cookies} from "next/headers";
import { ApiResponse, LaravelValidationError } from "@/types/api";

const API_URL = process.env.API_URL?.replace(/\/+$/, "") || "http://localhost:8004/api/v1";

export class ApiError extends Error {
    status: number;
    errors?: LaravelValidationError;

    constructor(message: string, status: number, errors?: LaravelValidationError) {
        super(message);
        this.name = "ApiError";
        this.status = status;
        this.errors = errors;
    }
}
interface FetchOptions extends RequestInit {
    token?: string;
}

export async function apiFetch<T>(endpoint: string, options: FetchOptions = {}): Promise<ApiResponse<T>> {
    // پاکسازی اسلش‌های اضافی در شروع endpoint
    const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
    const url = `${API_URL}${cleanEndpoint}`;

    const headers = new Headers(options.headers || {});

    // تنظیمات پیش‌فرض هدرها
    if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
        headers.set("Content-Type", "application/json");
    }
    if (!headers.has("Accept")) {
        headers.set("Accept", "application/json");
    }

    const cookieStore = await cookies();
    const token = cookieStore.get("laravel_token")?.value;
    // اگر توکن فرستاده شده بود، اتچ کن
    if (token) {
        headers.set("Authorization", `Bearer ${token}`);
    }

    const response = await fetch(url, {
        ...options,
        headers,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        const errorMessage = data?.message || "Server Error";
        throw new ApiError(errorMessage, response.status, data?.errors);
    }

    return data;
}
