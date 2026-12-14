'use client'

import { useState } from 'react'
import {siteConfig} from "@/constants/sites";

interface QuickTask {
    id: number
    title: string
    tag: string
    done: boolean
}

export default function Hero() {
    const [tasks, setTasks] = useState<QuickTask[]>([
        { id: 1, title: 'Draft system architecture specs', tag: 'High', done: true },
        { id: 2, title: 'Sync with product design sprint', tag: 'Core', done: false },
        { id: 3, title: 'Ship release notes v2.4.0', tag: 'Ready', done: false },
    ])

    const toggle = (id: number) => {
        setTasks(prev =>
            prev.map(t => (t.id === id ? { ...t, done: !t.done } : t))
        )
    }

    return (
        <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 px-4 overflow-hidden">
            <div className="max-w-5xl mx-auto text-center space-y-6">
                {/* Status Pill */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-border-main bg-surface text-xs font-medium text-text-muted">
                    <span className="w-2 h-2 rounded-full bg-status-success animate-pulse" />
                    <span>{siteConfig.appName} 2.0 is live for focused teams</span>
                </div>

                {/* Headline */}
                <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-text-main text-balance">
                    Stop organizing noise. <br className="hidden sm:inline" />
                    <span className="text-primary">Finish what matters.</span>
                </h1>

                <p className="max-w-2xl mx-auto text-base sm:text-lg text-text-muted leading-relaxed">
                    A high-velocity daily planner engineered to kill micro-management. Minimal cognitive load, zero bloat, instant keyboard workflows.
                </p>

                {/* CTA Group */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <button className="w-full sm:w-auto px-7 py-3 rounded-full bg-primary hover:bg-primary-hover text-white font-semibold text-sm transition-all shadow-sm hover:shadow-primary/20 active:scale-95 cursor-pointer">
                        Start Free — No Card Needed
                    </button>
                    <button className="w-full sm:w-auto px-7 py-3 rounded-full bg-surface border border-border-main hover:border-border-strong text-text-main font-semibold text-sm transition cursor-pointer">
                        Read Manifesto
                    </button>
                </div>

                {/* Interactive Micro-Board (Editorial vibe) */}
                <div className="pt-10 max-w-2xl mx-auto text-left">
                    <div className="bg-surface border border-border-main rounded-2xl p-4 sm:p-6 shadow-sm">
                        <div className="flex items-center justify-between pb-4 border-b border-border-main mb-4">
              <span className="text-xs font-mono font-medium text-text-subtle uppercase tracking-wider">
                Today’s Focus Queue
              </span>
                            <span className="text-xs font-semibold text-text-muted">
                {tasks.filter(t => t.done).length} / {tasks.length} Done
              </span>
                        </div>

                        <div className="space-y-2.5">
                            {tasks.map(task => (
                                <div
                                    key={task.id}
                                    onClick={() => toggle(task.id)}
                                    className={`group flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                                        task.done
                                            ? 'bg-surface-muted/60 border-transparent'
                                            : 'bg-surface border-border-main hover:border-primary/50'
                                    }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div
                                            className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${
                                                task.done
                                                    ? 'bg-primary border-primary text-white'
                                                    : 'border-border-strong group-hover:border-primary'
                                            }`}
                                        >
                                            {task.done && (
                                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                            )}
                                        </div>
                                        <span
                                            className={`text-sm font-medium transition ${
                                                task.done ? 'line-through text-text-subtle' : 'text-text-main'
                                            }`}
                                        >
                      {task.title}
                    </span>
                                    </div>
                                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface-muted border border-border-main text-text-muted">
                    {task.tag}
                  </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
