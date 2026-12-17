'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Routes } from '@/constants/routes'

const navigation = [
    { label: 'Overview', href: Routes.Dashboard },
    { label: 'Categories', href: Routes.Categories },
    { label: 'Tasks', href: Routes.Tasks },
] as const

export default function DashboardNavMenu() {
    const pathname = usePathname()

    return (
        <nav aria-label="Dashboard navigation" className="space-y-1">
            {navigation.map(({ label, href }) => {
                const isActive = pathname === href

                return (
                    <Link
                        key={href}
                        href={href}
                        aria-current={isActive ? 'page' : undefined}
                        className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                            isActive
                                ? 'bg-slate-200 text-slate-950 dark:bg-slate-700 dark:text-white'
                                : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                    >
                        {label}
                    </Link>
                )
            })}
        </nav>
    )
}
