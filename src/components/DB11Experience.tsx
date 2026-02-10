'use client';

import { MotionValue, motion, useTransform } from 'framer-motion';

interface DB11ExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function DB11Experience({ scrollYProgress }: DB11ExperienceProps) {
    // Phase 1: HERO (0 - 0.33)
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -50]);

    // Phase 2: DESIGN (0.33 - 0.66)
    const designOpacity = useTransform(scrollYProgress, [0.3, 0.4, 0.6, 0.7], [0, 1, 1, 0]);
    const designY = useTransform(scrollYProgress, [0.3, 0.4], [50, 0]);

    // Phase 3: ENGINE (0.66 - 1.0)
    const engineOpacity = useTransform(scrollYProgress, [0.65, 0.75, 1], [0, 1, 1]);
    const engineX = useTransform(scrollYProgress, [0.65, 0.75], [50, 0]);

    return (
        <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-center px-8 md:px-20">

            {/* HERO SECTION */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY }}
                className="absolute left-8 top-1/3 md:left-20"
            >
                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="font-orbitron text-5xl font-bold uppercase tracking-widest text-white md:text-8xl text-glow"
                >
                    Aston Martin <br />
                    <span className="text-aston-gold">DB11</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="mt-4 font-rajdhani text-xl tracking-[0.3em] text-gray-300"
                >
                    Grand Touring Redefined
                </motion.p>
            </motion.div>

            {/* DESIGN SECTION */}
            <motion.div
                style={{ opacity: designOpacity, y: designY }}
                className="absolute left-8 bottom-1/4 max-w-xl md:left-20"
            >
                <div className="mb-4 h-1 w-20 bg-aston-gold" />
                <h2 className="mb-4 font-orbitron text-4xl font-bold uppercase tracking-wider text-white">Design</h2>
                <p className="font-rajdhani text-lg leading-relaxed text-gray-300">
                    Sculpted aerodynamics, signature Aston Martin proportions, and racing green elegance combine to create a timeless grand tourer designed for motion even at rest.
                </p>
            </motion.div>

            {/* ENGINE SECTION */}
            <motion.div
                style={{ opacity: engineOpacity, x: engineX }}
                className="absolute right-8 top-1/3 text-right md:right-20"
            >
                <h2 className="mb-6 font-orbitron text-4xl font-bold uppercase tracking-wider text-white">Engine</h2>
                <div className="space-y-4 font-rajdhani">
                    <div className="flex flex-col items-end border-r-2 border-aston-gold pr-4">
                        <span className="text-sm uppercase tracking-widest text-gray-400">Engine</span>
                        <span className="text-2xl font-bold text-white">4.0L Twin-Turbo V8</span>
                    </div>
                    <div className="flex flex-col items-end border-r-2 border-aston-gold pr-4">
                        <span className="text-sm uppercase tracking-widest text-gray-400">Power</span>
                        <span className="text-2xl font-bold text-white">528 HP</span>
                    </div>
                    <div className="flex flex-col items-end border-r-2 border-aston-gold pr-4">
                        <span className="text-sm uppercase tracking-widest text-gray-400">Top Speed</span>
                        <span className="text-2xl font-bold text-white">192 MPH</span>
                    </div>
                </div>
            </motion.div>

        </div>
    );
}
