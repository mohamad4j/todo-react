import { Suspense, type ReactNode } from 'react'
import { UserProvider } from '@/providers/UserProvider'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { authService } from '@/services/authService'
import type {User} from "@/types/user";

async function HeaderWithUser() {
    const response = await authService.getCurrentUser()
    const currentUser = response?.data
    const user: User = currentUser ? { name: currentUser.name, email: currentUser.email } : null
    return (
        <UserProvider user={user}>
            <Header />
        </UserProvider>
    )
}

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <Suspense fallback={<div className="h-16" aria-hidden="true" />}>
                <HeaderWithUser />
            </Suspense>

            {children}
            <Footer />
        </>
    )
}
