import links from "@/constants/link"
import React from "react"
import { ctaButtonConfig } from "@/constants/cta"

type CtaVariant = keyof typeof ctaButtonConfig

interface CtaProps {
    variant?: CtaVariant
}

/* CTA is redesigned as a page endpoint - dark background, large display type,
   one bold primary (email), one ghost secondary. Feels like a destination, not
   just another card. */
export function Cta({ variant = 'default' }: CtaProps = {}) {
    const secondButton = ctaButtonConfig[variant]

    return (
        <section className="section-padding pb-0">
            <div className="container-custom">
                <div
                    className="fade-in-up relative overflow-hidden bg-navy-900 dark:bg-navy-900
                               rounded-2xl p-10 md:p-14 text-center"
                >
                    {/* Decorative blobs - brand colours at low opacity */}
                    <div aria-hidden className="absolute -top-16 -left-16 w-64 h-64 rounded-full bg-primary-pink/10 blur-3xl pointer-events-none" />
                    <div aria-hidden className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-secondary-teal/10 blur-3xl pointer-events-none" />

                    <div className="relative z-10">
                        <p className="text-xs font-semibold tracking-widest uppercase text-primary-pink mb-4">
                            Get in touch
                        </p>

                        <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 leading-tight">
                            Interested?{" "}
                            <span className="text-primary-pink">Let&apos;s connect.</span>
                        </h3>

                        <p className="text-base text-gray-400 leading-relaxed mb-8 max-w-xl mx-auto">
                            Open to PM roles. Best way to reach me is LinkedIn.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href={links.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary"
                            >
                                Connect on LinkedIn
                            </a>

                            <a
                                href={secondButton.href}
                                className="border border-white/20 text-white font-semibold py-3 px-6 rounded-full
                                           hover:bg-white/10 hover:border-white/40
                                           active:scale-95 transition-all duration-200
                                           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2"
                            >
                                {secondButton.text}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
