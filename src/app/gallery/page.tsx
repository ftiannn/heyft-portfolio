"use client"

import { allPhotos, countryStats, countries, countryCounts } from "@/constants/gallery"
import { Photo } from "@/types/gallery.type"
import { motion, AnimatePresence } from "framer-motion"
import { Camera } from "lucide-react"
import { useState, useMemo, useEffect } from "react"
import { Cta } from "../components"
import dynamic from "next/dynamic"
import Grid from "./grid"
import { useAnalytics } from '@/hooks/use-analytics'

const Modal = dynamic(() => import("./modal").then(mod => mod.Modal), { ssr: false })

export default function Gallery() {
    const [selectedCountry, setSelectedCountry] = useState<string | null>(null)
    const [activePhoto, setActivePhoto] = useState<Photo | null>(null)
    const { trackModalOpen, trackModalClose, trackButtonClick } = useAnalytics()

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && activePhoto) {
                setActivePhoto(null)
            }
        }

        if (activePhoto) {
            document.addEventListener('keydown', handleEscape)
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'unset'
        }

        return () => {
            document.removeEventListener('keydown', handleEscape)
            document.body.style.overflow = 'unset'
        }
    }, [activePhoto])

    const filteredPhotos = selectedCountry
        ? allPhotos.filter(photo => photo.country === selectedCountry)
        : allPhotos

    const photoLayout = useMemo(() => {
        const patterns = [
            { width: 300, minHeight: 200 },
            { width: 400, minHeight: 250 },
            { width: 280, minHeight: 350 },
            { width: 320, minHeight: 180 },
            { width: 350, minHeight: 280 },
            { width: 290, minHeight: 400 },
        ]
        return filteredPhotos.map((photo, index) => ({
            ...photo,
            layout: patterns[index % patterns.length]
        }))
    }, [filteredPhotos])

    return (
        /* Gallery uses a darker, moodier palette to differentiate from other pages */
        <main className="min-h-screen bg-gray-950 dark:bg-gray-950 text-white">

            {/* ── Header - intentionally dark/moody to set the gallery tone ── */}
            <div className="relative overflow-hidden bg-gradient-to-b from-gray-900 to-gray-950 border-b border-white/5">
                {/* Subtle warm blob for personality */}
                <div aria-hidden className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary-pink/[0.04] blur-3xl pointer-events-none" />
                <div aria-hidden className="absolute top-0 right-1/4 w-64 h-64 rounded-full bg-secondary-teal/[0.04] blur-3xl pointer-events-none" />

                <div className="container-custom py-20 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center"
                    >
                        <p className="section-label mb-5">Photography</p>
                        <h1 className="text-4xl lg:text-6xl font-display font-bold text-white mb-6">
                            Gallery
                        </h1>
                        {/* Personal copy - more authentic than "Capturing authentic moments" */}
                        <p className="text-lg text-gray-400 max-w-xl mx-auto leading-relaxed mb-8">
                            I bring a camera everywhere. These are the frames I couldn&apos;t delete.
                        </p>

                        {/* Camera gear pill */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs text-gray-400 font-medium backdrop-blur-sm">
                            <Camera className="w-3.5 h-3.5 text-primary-pink" />
                            Canon R10 · Sigma 17–50mm · iPhone 14 Pro
                        </div>
                    </motion.div>

                    {/* Stats */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.7 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto mt-12"
                    >
                        {countryStats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.1 * index, duration: 0.5 }}
                                className="bg-white/5 border border-white/10 rounded-xl p-4 text-center backdrop-blur-sm"
                            >
                                <div className={`text-2xl font-display font-bold ${stat.color} mb-1`}>
                                    {stat.value}
                                </div>
                                <div className="text-xs text-gray-500 font-medium">
                                    {stat.label}
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* ── Country filter - always-visible pills, no toggle ─────────── */}
            <div className="container-custom py-8">
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="flex flex-wrap justify-center gap-2"
                    role="group"
                    aria-label="Filter photos by country"
                >
                    {/* "All" pill */}
                    <button
                        onClick={() => {
                            trackButtonClick('filter', 'all_photos')
                            setSelectedCountry(null)
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200
                            ${!selectedCountry
                                ? "bg-primary-pink text-white border-primary-pink shadow-pink"
                                : "bg-transparent text-gray-400 border-white/10 hover:border-primary-pink/50 hover:text-white"
                            }`}
                    >
                        All ({allPhotos.length})
                    </button>

                    {countries.map((country) => (
                        <button
                            key={country}
                            onClick={() => {
                                trackButtonClick('filter', `country_${country}`)
                                setSelectedCountry(country)
                            }}
                            className={`px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200
                                ${selectedCountry === country
                                    ? "bg-secondary-teal text-white border-secondary-teal shadow-teal"
                                    : "bg-transparent text-gray-400 border-white/10 hover:border-secondary-teal/50 hover:text-white"
                                }`}
                        >
                            {country} ({countryCounts[country]})
                        </button>
                    ))}
                </motion.div>

                {/* Animated count indicator when filtered */}
                <AnimatePresence>
                    {selectedCountry && (
                        <motion.p
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className="text-center text-sm text-gray-500 mt-4"
                        >
                            Showing {filteredPhotos.length} photos from {selectedCountry}
                        </motion.p>
                    )}
                </AnimatePresence>
            </div>

            {/* ── Photo grid ─────────────────────────────────────────────────── */}
            <div className="container-custom pb-0">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="masonry-container"
                >
                    <Grid
                        photoLayout={photoLayout}
                        setActivePhoto={(photo) => {
                            if (photo) {
                                trackModalOpen('photo', photo.title)
                            }
                            setActivePhoto(photo)
                        }}
                    />
                </motion.div>

                <Cta variant="gallery" />
            </div>

            <Modal
                activePhoto={activePhoto}
                onClose={() => {
                    if (activePhoto) {
                        trackModalClose('photo', activePhoto.title)
                    }
                    setActivePhoto(null)
                }}
            />

        </main>
    )
}
