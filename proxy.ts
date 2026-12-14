import { NextResponse, type NextRequest } from 'next/server'
import {Routes} from "@/constants/routes";

export function proxy(request: NextRequest) {
    const token = request.cookies.get('laravel_token')?.value

    if (!token) {
        return NextResponse.redirect(new URL(Routes.Login, request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: '/dashboard/:path*',
}
