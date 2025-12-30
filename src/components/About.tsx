"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

export default function About() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section id="sobre-mi" className="py-20 px-4 sm:px-6 lg:px-8 bg-cream" ref={ref}>
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Text Column */}
                    <motion.div
                        initial={{ x: -50, opacity: 0 }}
                        animate={isInView ? { x: 0, opacity: 1 } : {}}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl sm:text-5xl font-bold text-charcoal mb-6">
                            Sobre Mí
                        </h2>
                        <div className="w-20 h-1 bg-gold mb-8" />
                        <p className="text-lg text-charcoal/80 leading-relaxed mb-6">
                            Hola, soy Juan. A través de la fotografía busco capturar emociones reales
                            y momentos espontáneos. Disfruto crear imágenes naturales que reflejen la
                            esencia de cada persona y situación.
                        </p>
                        <p className="text-lg text-charcoal/80 leading-relaxed mb-6">
                            No me gustan las fotos rígidas ni los momentos forzados. Mi enfoque es
                            cercano, divertido y natural. Cada sesión es única porque cada historia
                            lo es.
                        </p>
                        <p className="text-lg text-charcoal/80 leading-relaxed">
                            Si buscas un fotógrafo que capture la verdadera esencia de tus momentos
                            especiales, conversemos.
                        </p>
                    </motion.div>

                    {/* Image Column */}
                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        animate={isInView ? { x: 0, opacity: 1 } : {}}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl"
                    >
                        <Image
                            src="/Sobremi.png"
                            alt="Juan Anabalón - Fotógrafo"
                            fill
                            className="object-cover"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
