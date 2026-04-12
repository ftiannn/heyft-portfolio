"use client"

import { motion } from "framer-motion";

const Hero = () => (
    <section id="hero">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
        >
            <p className="section-label mb-4">About</p>
            <h1 className="text-4xl lg:text-6xl font-display font-bold text-dark-navy dark:text-white mb-4">
                Hi, I&apos;m FT.
            </h1>
            <p className="text-lg text-text-gray dark:text-gray-300 max-w-xl leading-relaxed">
                I&apos;m a product manager who came from engineering. I&apos;ve worked on
                national platforms, built an AI product from scratch, and tend to
                care a lot about whether things actually work. Based in Singapore,
                usually in a caf&eacute; somewhere.
            </p>
        </motion.div>
    </section>
);

export default Hero;
