'use client'
import Link from 'next/link'
import { siteConfig } from "@/constants/sites";

const t = new Date().getFullYear()
export default function Footer() {
    return (
        <footer className="border-t border-border-main bg-surface py-12 px-4 text-sm text-text-muted">
            <div className="max-w-5xl mx-auto space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="md:col-span-2 space-y-3">
                        <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center text-white">
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <span className="font-bold text-base text-text-main">{siteConfig.appName}</span>
                        </div>
                        <p className="text-xs text-text-muted max-w-sm leading-relaxed">
                            The high-velocity task manager designed to strip noise from your workday.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="space-y-2.5">
                        <p className="text-xs font-mono font-semibold uppercase text-text-main">Product</p>
                        <ul className="space-y-1.5 text-xs">
                            <li><Link href="#" className="hover:text-primary transition">Changelog</Link></li>
                            <li><Link href="#" className="hover:text-primary transition">Desktop App</Link></li>
                            <li><Link href="#" className="hover:text-primary transition">CLI Tool</Link></li>
                            <li><Link href="#" className="hover:text-primary transition">Keyboard Map</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-2.5">
                        <p className="text-xs font-mono font-semibold uppercase text-text-main">Resources</p>
                        <ul className="space-y-1.5 text-xs">
                            <li><Link href="#" className="hover:text-primary transition">Focus Manifesto</Link></li>
                            <li><Link href="#" className="hover:text-primary transition">Privacy Policy</Link></li>
                            <li><Link href="#" className="hover:text-primary transition">Status</Link></li>
                            <li><Link href="#" className="hover:text-primary transition">Contact</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border-main pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                    <p>© {t} Todo Arena Inc. All rights reserved.</p>
                    <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-status-success" />
              All Systems Operational
            </span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
