"use client"

import { motion } from "framer-motion"
import { Cta } from "../components"
import BeyondCodeSection from "./beyond-code"
import Hero from "./hero"
import {
    storyBeats,
    drivingPrinciples,
} from "@/constants/about"

export default function About() {
    return (
        <main className="min-h-screen bg-gradient-light dark:bg-gradient-dark overflow-hidden">
            <div className="decorative-blob" aria-hidden="true" />

            <div className="container-custom section-padding relative">

                <Hero />

                {/* ── HOW I WORK (moved up — this is the differentiator) ── */}
                <section id="capabilities" className="mb-20">
                    <div className="flex items-baseline gap-4 mb-8">
                        <h2 className="text-2xl md:text-3xl font-display font-bold text-dark-navy dark:text-white">
                            How I Work
                        </h2>
                        <div className="flex-1 h-px bg-gradient-to-r from-secondary-teal/30 to-transparent hidden sm:block" aria-hidden />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {drivingPrinciples.map((principle, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.08, duration: 0.6 }}
                                viewport={{ once: true, margin: "-60px" }}
                                className="card"
                            >
                                <h3 className="text-sm font-display font-bold text-dark-navy dark:text-white mb-1.5">
                                    {principle.title}
                                </h3>
                                <p className="text-sm text-text-gray dark:text-gray-400 leading-relaxed">
                                    {principle.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* ── BACKGROUND ────────────────────────────────────────── */}
                <section id="story" className="mb-20">
                    <div className="flex items-baseline gap-4 mb-8">
                        <h2 className="text-2xl md:text-3xl font-display font-bold text-dark-navy dark:text-white">
                            Background
                        </h2>
                        <div className="flex-1 h-px bg-gradient-to-r from-primary-pink/30 to-transparent hidden sm:block" aria-hidden />
                    </div>

                    <div className="space-y-6">
                        {storyBeats.map((beat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.06, duration: 0.5 }}
                                viewport={{ once: true, margin: "-40px" }}
                                className="flex gap-4"
                            >
                                <span className="text-xs font-mono tracking-wider text-primary-pink-accessible dark:text-primary-pink pt-0.5 w-20 flex-shrink-0">
                                    {beat.year}
                                </span>
                                <p className="text-sm text-text-gray dark:text-gray-300 leading-relaxed">
                                    {beat.text}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* ── BEYOND CODE ───────────────────────────────────────── */}
                <div id="beyond">
                    <BeyondCodeSection />
                </div>

                <Cta />

            </div>
        </main>
    );
}
