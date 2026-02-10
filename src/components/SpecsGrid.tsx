'use client';

import { CAR_SPECS } from '../data/carData';

export default function SpecsGrid() {
    return (
        <section className="bg-aston-black py-24">
            <div className="container mx-auto px-6">
                <h2 className="mb-12 text-center font-orbitron text-3xl font-bold uppercase tracking-widest text-white text-glow">
                    Specifications
                </h2>

                <div className="grid grid-cols-2 gap-8 md:grid-cols-5">
                    {CAR_SPECS.map((spec) => (
                        <div key={spec.label} className="group flex flex-col items-center border border-white/10 bg-white/5 py-8 transition-colors hover:border-aston-gold hover:bg-white/10">
                            <span className="mb-2 font-rajdhani text-sm font-semibold uppercase tracking-widest text-gray-400 group-hover:text-aston-gold">
                                {spec.label}
                            </span>
                            <span className="font-orbitron text-2xl font-bold text-white">
                                {spec.value}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
