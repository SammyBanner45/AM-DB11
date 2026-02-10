'use client';

import { useState, useEffect } from 'react';
import { clsx } from 'clsx';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, 'change', (latest) => {
        setScrolled(latest > 50);
    });

    return (
        <motion.nav
            className={clsx(
                'fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300',
                scrolled ? 'glass-panel' : 'bg-transparent'
            )}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
        >
            <div className="flex items-center gap-4">
                <span className="font-orbitron text-2xl font-bold tracking-widest text-white">ASTON MARTIN</span>
            </div>

            <button className="group relative overflow-hidden border border-white/20 px-6 py-2 transition-all hover:border-aston-gold">
                <span className="relative z-10 font-rajdhani text-sm font-semibold tracking-[0.2em] text-white transition-colors group-hover:text-black">
                    INQUIRE
                </span>
                <div className="absolute inset-0 -translate-x-full bg-aston-gold transition-transform duration-300 group-hover:translate-x-0" />
            </button>
        </motion.nav>
    );
}
