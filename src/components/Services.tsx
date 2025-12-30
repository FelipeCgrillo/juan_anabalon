"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Baby, Camera } from "lucide-react";

const services = [
    {
        icon: Heart,
        title: "Novios & Matrimonios",
        description: "Historias de amor sin guiones forzados.",
        color: "bg-gold/10 hover:bg-gold/20",
    },
    {
        icon: Baby,
        title: "Bautizos",
        description: "Recuerdos familiares que perduran.",
        color: "bg-bronze/10 hover:bg-bronze/20",
    },
    {
        icon: Camera,
        title: "Sesiones de Retrato",
        description: "Saca tu mejor versión en un ambiente relajado.",
        color: "bg-gold/10 hover:bg-gold/20",
    },
];

export default function Services() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section
            id="servicios"
            className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-cream to-white"
            ref={ref}
        >
            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={isInView ? { y: 0, opacity: 1 } : {}}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl sm:text-5xl font-bold text-charcoal mb-4">
                        Servicios
                    </h2>
                    <div className="w-20 h-1 bg-gold mx-auto mb-6" />
                    <p className="text-lg text-charcoal/70 max-w-2xl mx-auto">
                        Cada servicio está diseñado para capturar momentos únicos y emociones auténticas
                    </p>
                </motion.div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ y: 50, opacity: 0 }}
                            animate={isInView ? { y: 0, opacity: 1 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className={`${service.color} rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 border border-charcoal/5`}
                        >
                            <div className="mb-6">
                                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center">
                                    <service.icon size={32} className="text-cream" />
                                </div>
                            </div>
                            <h3 className="text-2xl font-bold text-charcoal mb-4">
                                {service.title}
                            </h3>
                            <p className="text-charcoal/70 leading-relaxed">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={isInView ? { y: 0, opacity: 1 } : {}}
                    transition={{ duration: 0.6, delay: 0.8 }}
                    className="text-center mt-12"
                >
                    <a
                        href="https://wa.me/56998212535?text=Hola,%20quiero%20más%20información%20sobre%20tus%20servicios"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block bg-charcoal hover:bg-charcoal-100 text-cream px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
                    >
                        Consultar Disponibilidad
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
