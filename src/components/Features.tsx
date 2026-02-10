'use client';

import { CAR_FEATURES } from '../data/carData';

export default function Features() {
    return (
        <section className="bg-carbon-gray py-24 text-white">
            <div className="container mx-auto px-6">
                <div className="grid gap-12 md:grid-cols-3">
                    {CAR_FEATURES.map((feature, index) => (
                        <div key={index} className="border-l-2 border-aston-gold pl-6">
                            <h3 className="mb-4 font-orbitron text-xl font-bold uppercase tracking-wider text-white">
                                {feature.title}
                            </h3>
                            <p className="font-rajdhani text-lg leading-relaxed text-gray-300">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
