"use server"
import {authService} from "@/services/authService";
import {cookies} from "next/headers";
import {redirect} from "next/navigation";
import {loginSchema} from "@/utils/validations";
import {Routes} from "@/constants/routes";
export async function loginAction (prevState: any, formData: FormData)  {
    const rawData = {
        email: String(formData.get('email') || ''),
        password: String(formData.get('password') || ''),
    };
    const validatedFields = loginSchema.safeParse(rawData);
    if (!validatedFields.success) {
       const firstError = validatedFields.error.issues[0]?.message || 'Data are invalid';
       return { message: firstError}
    }
    try {
        const data: any = await authService.login(rawData);

        if (!data.success) {
            return { message: data.message || 'Incorrect email or password' };
        }
        const token = data.data.token;
        const cookieStore = await cookies()
        cookieStore.set({
            name: "laravel_token",
            value: token,
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24 * 7, // یک هفته
        })
    } catch (error: any) {
        return { message: error.message || 'Server Error' };
    }
    redirect(Routes.Home)
}
export async function logoutAction() {
    const cookieStore = await cookies();

    try {
        const token = cookieStore.get("laravel_token")?.value;
        if (token) {
            await authService.logout();
        }
    } catch (e) {
        // خطا در ارتباط با لاراول نباید مانع پاک شدن کوکی روی کلاینت/نکست شود
    }

    cookieStore.delete("laravel_token");
    redirect(Routes.Login);
}
