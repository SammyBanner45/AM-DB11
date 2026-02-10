'use client';

import { useRef } from 'react';
import { useScroll, useTransform } from 'framer-motion';
import Navbar from '../components/Navbar';
import DB11ScrollCanvas from '../components/DB11ScrollCanvas';
import DB11Experience from '../components/DB11Experience';
import SpecsGrid from '../components/SpecsGrid';
import Features from '../components/Features';
import Footer from '../components/Footer';

export default function Home() {
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Since the scroll container is 500vh, we map the entire scroll progress to the canvas
  // We want the canvas to stay sticky for most of it.

  return (
    <main className="bg-aston-black min-h-screen">
      <Navbar />

      {/* 
        Scroll Container: 500vh height ensures long scroll interaction.
        The sticky container inside will hold the canvas and experience.
      */}
      <section ref={containerRef} className="h-[500vh] relative">
        <div className="sticky top-0 h-screen w-full overflow-hidden bg-aston-black">
          <DB11ScrollCanvas
            scrollYProgress={scrollYProgress}
            totalFrames={181}
            imageFolderPath="/images/am-db11-sequence"
          />
          <DB11Experience scrollYProgress={scrollYProgress} />
        </div>
      </section>

      {/* Content below the scroll sequence */}
      <div className="relative z-20 bg-aston-black">
        <div className="container mx-auto py-24 text-center">
          <h2 className="text-4xl font-orbitron text-white md:text-6xl uppercase tracking-widest mb-4">
            Beyond <span className="text-aston-gold">Motion</span>
          </h2>
          <p className="text-gray-400 font-rajdhani text-xl max-w-2xl mx-auto">
            The DB11 is the most powerful and efficient 'DB' production model in Aston Martin's history.
          </p>
        </div>

        <SpecsGrid />
        <Features />
        <Footer />
      </div>
    </main>
  );
}
