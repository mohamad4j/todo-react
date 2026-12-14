// types/api.ts

// ساختار خطاهای فیلدهای لاراول
export type LaravelValidationError = Record<string, string[]>;

// قالب کلی پاسخ‌های موفق یا ناموفق از لاراول
export interface ApiResponse<T = any> {
    success?: boolean;
    message?: string;
    data?: T;
    errors?: LaravelValidationError;
}

// ساختار پاسخ Server Actionها برای ارسال به فرم‌های کلاینتی
export interface ActionResponse<T = any> {
    success: boolean;
    message: string;
    data?: T | null;
    fieldErrors?: Record<string, string>; // تبدیل خطاهای آرایه‌ای لاراول به فیلد-تک‌پیام برای راحتی فرانت
}
