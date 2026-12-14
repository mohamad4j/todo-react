'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useTheme } from 'next-themes'
import { siteConfig } from "@/constants/sites";
import {Routes} from "@/constants/routes";
import { useUser } from '@/providers/UserProvider';

interface NavItem {
    id: string
    label: string
    href: string
}

const NAV_ITEMS: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', href: Routes.Dashboard },
    { id: 'tasks', label: 'Why us', href: '#' },
    { id: 'about', label: 'About us', href: '#' },
]

export default function Header() {
    const [activeTab, setActiveTab] = useState('dashboard')
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)
    const user = useUser();

    // جلوگیری از خطای Hydration در رندر آیکون تم
    useEffect(() => {
        setMounted(true)
    }, [])

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark')
    }

    return (
        <header className="w-full pt-6 px-4">
            <nav className="max-w-6xl mx-auto bg-surface border border-border-main/70 shadow-sm hover:shadow-md transition-shadow duration-300 rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between">

                {/* سمت راست: لوگو و نام سایت */}
                <Link href="/" className="flex items-center gap-2.5 group select-none">
                    {/* آیکون چک‌باکس برند */}
                    <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center text-white shadow-sm shadow-primary/30 group-hover:bg-primary-hover transition-colors">
                        <svg
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2.6}
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <span className="font-extrabold text-lg sm:text-xl text-text-main tracking-tight">
            {siteConfig.appName}
          </span>
                </Link>

                {/* وسط: لینک‌های ناوبری */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_ITEMS.map((item) => {
                        const isActive = activeTab === item.id
                        return (
                            <a
                                href={item.href}
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`relative py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                                    isActive
                                        ? 'text-primary font-semibold'
                                        : 'text-text-muted hover:text-text-main'
                                }`}
                            >
                                {item.label}

                                {/* خط بنفش زیر لینک فعال دقیقا مثل تصویر */}
                                {isActive && (
                                    <span className="absolute bottom-0 right-0 left-0 h-0.5 bg-primary rounded-full" />
                                )}
                            </a>
                        )
                    })}
                </div>

                {/* سمت چپ: دکمه تم و دکمه ورود */}
                <div className="flex items-center gap-3">
                    {/* دکمه ورود کپسولی */}
                    <Link
                        href={user ? "/profile" : Routes.Login}
                        className="px-6 py-2 bg-primary hover:bg-primary-hover text-white text-sm font-semibold rounded-full shadow-sm shadow-primary/25 transition-all hover:shadow active:scale-95"
                    >
                        {user ? user.name : "Account"}
                    </Link>


                    {/* دکمه تغییر تم */}
                    <button
                        onClick={toggleTheme}
                        aria-label="تغییر تم"
                        className="w-10 h-10 rounded-full bg-surface-muted border border-border-main flex items-center justify-center text-text-muted hover:text-text-main transition-colors cursor-pointer"
                    >
                        {mounted ? (
                            theme === 'dark' ? (
                                // آیکون خورشید برای تم تاریک
                                <svg className="w-5 h-5 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            ) : (
                                // آیکون ماه مطابق عکس
                                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                                </svg>
                            )
                        ) : (
                            <span className="w-5 h-5" />
                        )}
                    </button>
                </div>

            </nav>
        </header>
    )
}
