import {siteConfig} from "@/constants/sites";

export default function WhyUs() {
    return (
        <section className="py-20 px-4 border-t border-border-main/60 bg-surface/40">
            <div className="max-w-5xl mx-auto space-y-12">
                <div className="max-w-xl">
                    <p className="text-xs font-mono font-semibold uppercase tracking-widest text-primary mb-2">
                        The {siteConfig.appName} Edge
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-text-main tracking-tight">
                        Built against the bloat of modern project tools.
                    </h2>
                </div>

                {/* Asymmetrical Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
                    {/* Box 1: Large feature */}
                    <div className="md:col-span-7 bg-surface border border-border-main rounded-3xl p-7 flex flex-col justify-between space-y-6">
                        <div className="space-y-2">
                            <span className="text-xs font-mono text-text-subtle">01 / FRICTIONLESS INPUT</span>
                            <h3 className="text-xl font-bold text-text-main">
                                Lightning Capture with zero form paralysis
                            </h3>
                            <p className="text-sm text-text-muted leading-relaxed">
                                Most tools make you choose folders, assignees, sprints, and priorities before saving a thought. With {siteConfig.appName}, dump your thought in one keystroke, structure it when you're ready.
                            </p>
                        </div>
                        <div className="bg-surface-muted border border-border-main rounded-2xl p-4 font-mono text-xs text-text-muted space-y-2">
                            <div className="text-text-subtle">// Quick syntax parsing</div>
                            <div className="text-text-main font-semibold">
                                &gt; "Refactor auth middleware tomorrow at 3pm #backend"
                            </div>
                            <div className="text-status-success font-medium">✓ Parsed date, time, and project automatically.</div>
                        </div>
                    </div>

                    {/* Box 2: Philosophy */}
                    <div className="md:col-span-5 bg-surface border border-border-main rounded-3xl p-7 flex flex-col justify-between space-y-6">
                        <div className="space-y-2">
                            <span className="text-xs font-mono text-text-subtle">02 / FOCUS ENFORCEMENT</span>
                            <h3 className="text-xl font-bold text-text-main">
                                The Hard Cap on daily tasks
                            </h3>
                            <p className="text-sm text-text-muted leading-relaxed">
                                To-do lists fail because they grow infinitely. {siteConfig.appName} encourages you to cap your prime day at 5 core priorities.
                            </p>
                        </div>
                        <div className="p-4 rounded-2xl bg-primary-soft border border-primary/20 text-center">
                            <span className="text-2xl font-black text-primary">5 Tasks / Day</span>
                            <p className="text-xs text-text-muted mt-1">Cognitive load stays within limits.</p>
                        </div>
                    </div>

                    {/* Box 3: Local-first */}
                    <div className="md:col-span-4 bg-surface border border-border-main rounded-3xl p-6 space-y-3">
                        <span className="text-xs font-mono text-text-subtle">03 / SPEED</span>
                        <h4 className="text-lg font-bold text-text-main">Zero Lag, Offline-First</h4>
                        <p className="text-sm text-text-muted">
                            Everything writes to local storage first, then synchronizes seamlessly. No loading spinners ever.
                        </p>
                    </div>

                    {/* Box 4: Keyboard ergonomics */}
                    <div className="md:col-span-8 bg-surface border border-border-main rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="space-y-1">
                            <span className="text-xs font-mono text-text-subtle">04 / SHORTCUTS</span>
                            <h4 className="text-lg font-bold text-text-main">Keyboard-Driven Workflow</h4>
                            <p className="text-sm text-text-muted">Keep your hands on home row. Navigate, complete, and filter in milliseconds.</p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                            <kbd className="px-3 py-1.5 bg-surface-muted border border-border-strong rounded-lg text-xs font-mono font-semibold text-text-main">Cmd + K</kbd>
                            <kbd className="px-3 py-1.5 bg-surface-muted border border-border-strong rounded-lg text-xs font-mono font-semibold text-text-main">Space</kbd>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
