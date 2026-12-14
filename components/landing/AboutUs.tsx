import {siteConfig} from "@/constants/sites";

export default function AboutUs() {
    return (
        <section className="py-20 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="border border-border-main rounded-3xl bg-surface p-8 sm:p-12 space-y-8">
                    <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              The Philosophy Behind {siteConfig.appName}
            </span>
                        <h2 className="text-2xl sm:text-4xl font-extrabold text-text-main tracking-tight leading-snug">
                            We got tired of spending 45 minutes organizing our day instead of doing the actual work.
                        </h2>
                    </div>

                    <div className="space-y-4 text-text-muted leading-relaxed text-sm sm:text-base border-t border-border-main pt-6">
                        <p>
                            {siteConfig.appName} started as an internal tool. We watched enterprise productivity suites transform into social networks with comment threads, avatars, and endless notification pings. People were working for their task lists rather than the other way around.
                        </p>
                        <p>
                            We stripped away everything that doesn't push code, close deals, or finish writing. No vanity metrics, no complex Gantt charts for solo work—just clean, instant visual clarity.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 border-t border-border-main">
                        <div>
                            <p className="text-2xl font-black text-text-main">0%</p>
                            <p className="text-xs text-text-muted mt-1">Tracking ads & data selling</p>
                        </div>
                        <div>
                            <p className="text-2xl font-black text-text-main">&lt; 30ms</p>
                            <p className="text-xs text-text-muted mt-1">Average interaction latency</p>
                        </div>
                        <div>
                            <p className="text-2xl font-black text-text-main">100%</p>
                            <p className="text-xs text-text-muted mt-1">Exportable markdown & JSON</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
