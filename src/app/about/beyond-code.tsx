"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { personalInterests } from "@/constants/about";
import { PersonalInterest } from "@/types/about.type";
import { allPhotos, countries } from "@/constants/gallery";
import { useAnalytics } from "@/hooks/use-analytics";

const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: (delay: number) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, delay, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
    }),
};

/* ─── Photography card ──────────────────────────────────────────────────── */
const PhotographyCard = ({ interest }: { interest: PersonalInterest }) => {
    const { trackExternalLink } = useAnalytics();
    const gridPhotos = (interest.preview ?? []).slice(0, 6);

    return (
        <motion.a
            href={interest.link ?? "/gallery"}
            onClick={() => trackExternalLink("interest_card", interest.title)}
            variants={fadeUp}
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="card group block cursor-pointer"
            aria-label={`${interest.title} - view gallery`}
        >
            {gridPhotos.length > 0 && (
                <div className="grid grid-cols-3 gap-1.5 rounded-xl overflow-hidden mb-5">
                    {gridPhotos.map((src, i) => (
                        <div key={i} className="relative aspect-[4/3] overflow-hidden rounded-lg">
                            <Image
                                src={`/${src}`}
                                alt={`Photography sample ${i + 1}`}
                                fill
                                sizes="(max-width: 768px) 33vw, 20vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>
                    ))}
                </div>
            )}

            <div className="flex items-start justify-between gap-4">
                <div>
                    <h3 className="text-base font-display font-bold text-dark-navy dark:text-white mb-1">
                        {interest.title}
                    </h3>
                    <p className="text-sm text-text-gray dark:text-gray-400 leading-relaxed mb-1">
                        {interest.description}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                        {allPhotos.length} photos across {countries.length} countries
                    </p>
                </div>
                <ArrowUpRight
                    className="w-4 h-4 flex-shrink-0 mt-1 text-text-gray opacity-0
                               group-hover:opacity-100 transition-opacity duration-200"
                    aria-hidden="true"
                />
            </div>
        </motion.a>
    );
};

/* ─── Standard interest card ────────────────────────────────────────────── */
const InterestCard = ({
    interest,
    delay,
}: {
    interest: PersonalInterest;
    delay: number;
}) => {
    const { trackExternalLink } = useAnalytics();

    const getSpotifyEmbedSrc = (url: string) => {
        const match = url.match(/open\.spotify\.com\/playlist\/([a-zA-Z0-9]+)/);
        if (match) {
            return `https://open.spotify.com/embed/playlist/${match[1]}?utm_source=generator&theme=0&view=coverart`;
        }
        return url;
    };

    const inner = (
        <>
            {interest.embed && (
                <div className="rounded-xl overflow-hidden mb-4" style={{ height: 160 }}>
                    <iframe
                        src={getSpotifyEmbedSrc(interest.embed)}
                        width="100%"
                        height="160"
                        frameBorder="0"
                        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                        loading="lazy"
                        className="rounded-xl"
                        title={`${interest.title} Spotify embed`}
                    />
                </div>
            )}

            <div className="flex items-start justify-between gap-4">
                <div>
                    <h3 className="text-base font-display font-bold text-dark-navy dark:text-white mb-1">
                        {interest.title}
                    </h3>
                    <p className="text-sm text-text-gray dark:text-gray-400 leading-relaxed">
                        {interest.description}
                    </p>
                    {interest.details && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed mt-2">
                            {interest.details}
                        </p>
                    )}
                </div>
                {interest.link && (
                    <ArrowUpRight
                        className="w-4 h-4 flex-shrink-0 mt-1 text-text-gray opacity-0
                                   group-hover:opacity-100 transition-opacity duration-200"
                        aria-hidden="true"
                    />
                )}
            </div>
        </>
    );

    if (interest.link) {
        return (
            <motion.a
                href={interest.link}
                target={interest.link.startsWith("http") ? "_blank" : undefined}
                rel={interest.link.startsWith("http") ? "noopener noreferrer" : undefined}
                onClick={() => trackExternalLink("interest_card", interest.title)}
                variants={fadeUp}
                custom={delay}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="card group block cursor-pointer"
                aria-label={`${interest.title} - open link`}
            >
                {inner}
            </motion.a>
        );
    }

    return (
        <motion.div
            variants={fadeUp}
            custom={delay}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="card group block"
            aria-label={interest.title}
        >
            {inner}
        </motion.div>
    );
};

/* ─── Section ───────────────────────────────────────────────────────────── */
const BeyondCodeSection = () => {
    const [photography, ...rest] = personalInterests;

    return (
        <section className="mb-20">
            {/* Section header — matching projects page pattern */}
            <div className="flex items-baseline gap-4 mb-4">
                <h2 className="text-2xl md:text-3xl font-display font-bold text-dark-navy dark:text-white">
                    Beyond Code
                </h2>
                <div className="flex-1 h-px bg-gradient-to-r from-primary-pink/30 to-transparent hidden sm:block" aria-hidden />
            </div>
            <p className="text-sm text-text-gray dark:text-gray-400 mb-8">
                This is what I&apos;m into when I&apos;m not working.
            </p>

            {/* 2-column grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <PhotographyCard interest={photography} />
                {rest.map((interest, i) => (
                    <InterestCard key={interest.title} interest={interest} delay={0.1 + i * 0.08} />
                ))}
            </div>
        </section>
    );
};

export default BeyondCodeSection;
