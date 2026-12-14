'use client'

import { useState } from 'react'
import { siteConfig } from "@/constants/sites";

interface FaqItem {
    q: string
    a: string
}

const FAQS: FaqItem[] = [
    {
        q: `How is ${siteConfig.appName} different from Notion or Todoist?`,
        a: 'Notion is a documentation engine; Todoist is an enterprise organizer. {siteConfig.appName} is built exclusively around single-day velocity. It is intentionally constrained so you spend less than 2 minutes planning and the rest of your day executing.',
    },
    {
        q: 'Does it work when my internet cuts out?',
        a: `Yes. ${siteConfig.appName} is offline-first. Your tasks are persisted directly in local memory and reconcile with the cloud automatically whenever connection is re-established.`,
    },
    {
        q: 'Can I export my task archive anytime?',
        a: 'Always. Your data is yours. One-click export to plain Markdown, JSON, or CSV is available in your workspace settings.',
    },
    {
        q: 'Is there a mobile version available?',
        a: `${siteConfig.appName} is a Progressive Web App (PWA) with complete touch ergonomics. You can add it to your Home Screen on iOS and Android without an app store download.`,
    },
]

export default function Faq() {
    const [openIndex, setOpenIndex] = useState<number | null>(0)

    return (
        <section className="py-20 px-4 border-t border-border-main/60 bg-surface/30">
            <div className="max-w-3xl mx-auto space-y-8">
                <div className="text-center space-y-2">
                    <p className="text-xs font-mono font-semibold uppercase tracking-widest text-primary">
                        Clear Answers
                    </p>
                    <h2 className="text-3xl font-extrabold text-text-main">
                        Frequently Asked Questions
                    </h2>
                </div>

                <div className="space-y-3">
                    {FAQS.map((faq, index) => {
                        const isOpen = openIndex === index
                        return (
                            <div
                                key={index}
                                className="border border-border-main bg-surface rounded-2xl overflow-hidden transition-colors"
                            >
                                <button
                                    onClick={() => setOpenIndex(isOpen ? null : index)}
                                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-semibold text-text-main hover:text-primary transition-colors cursor-pointer"
                                >
                                    <span className="text-sm sm:text-base">{faq.q}</span>
                                    <span
                                        className={`shrink-0 w-6 h-6 rounded-full border border-border-main flex items-center justify-center text-xs transition-transform duration-200 ${
                                            isOpen ? 'rotate-45 text-primary border-primary' : 'text-text-muted'
                                        }`}
                                    >
                    +
                  </span>
                                </button>
                                {isOpen && (
                                    <div className="px-5 pb-5 text-sm text-text-muted leading-relaxed border-t border-border-main/40 pt-3">
                                        {faq.a}
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
