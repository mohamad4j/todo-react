// app/dashboard/layout.tsx
import Link from 'next/link'
import {ReactNode, Suspense} from 'react'
import {authService} from "@/services/authService";
import type {User} from "@/types/user";
import {UserProvider} from "@/providers/UserProvider";
import UiButton from '@/components/ui/button/Button'
import {logoutAction} from "@/app/actions/auth-actions";
import {Routes} from "@/constants/routes";

const navigation = [
    { label: 'Overview', href: Routes.Dashboard },
    { label: 'Categories', href: Routes.Categories },
    { label: 'Tasks', href: Routes.Tasks },
] as const
async function UserBox() {
    const response = await authService.getCurrentUser()
    const currentUser = response?.data
    const user: User = currentUser ? { name: currentUser.name, email: currentUser.email } : null
    return (
        <UserProvider user={user}>
            <span className={'flex gap-2 items-center'}>
                <span className={'w-10 h-10 rounded-full bg-primary text-surface inline-flex justify-center items-center'}>{user?.name.substring(0,1).toUpperCase()}</span>
                <span>{user?.name}</span>
            </span>
        </UserProvider>
    )
}
function DashboardNav() {
    return (
        <>
            <nav aria-label="Dashboard navigation" className="space-y-1">
                {navigation.map(({label, href}) => (
                    <Link
                        key={href}
                        href={href}
                        className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                    >
                        {label}
                    </Link>
                ))}
            </nav>
            <div className="absolute bottom-4">
                <Suspense fallback={<div>Loading...</div>}>
                    <UserBox />
                </Suspense>
                <div className="flex items-center gap-4 mt-3">

                    <form action={logoutAction}>
                        <UiButton
                            type="submit"
                            variant={'ghost'}

                        >
                           Log out account
                        </UiButton>
                    </form>
                </div>
            </div>
            </>
    )
}

export default function DashboardLayout({
                                            children,
                                        }: {
    children: ReactNode
}) {
    return (
        <div className="min-h-dvh bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
            <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 dark:border-slate-800 dark:bg-slate-900 md:px-6">
                <div className="flex items-center gap-4">
                    <details className="relative md:hidden">
                        <summary className="cursor-pointer rounded-lg border border-slate-200 px-3 py-2 text-sm dark:border-slate-700">
                            Menu
                        </summary>
                        <div className="absolute left-0 top-full mt-2 w-56 rounded-xl border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-800 dark:bg-slate-900">
                            <DashboardNav />
                        </div>
                    </details>

                    <Link href="/dashboard" className="text-lg font-semibold">
                        Dashboard
                    </Link>
                </div>

                <Link href="/" className="text-sm font-medium hover:underline">
                    Back to site
                </Link>
            </header>

            <div className="md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
                <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] overflow-y-auto border-r border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 md:block">
                    <DashboardNav />
                </aside>

                <main className="min-w-0 p-4 md:p-8">{children}</main>
            </div>
        </div>
    )
}
