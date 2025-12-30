"use client";

import { useState, useEffect } from "react";
import { MessageCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-black/80 backdrop-blur-sm shadow-md" : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo Simplificado */}
                    <button
                        onClick={() => scrollToSection("hero")}
                        className="text-white hover:text-white/80 transition-colors text-xl sm:text-2xl font-serif tracking-wide"
                    >
                        Juan Anabalón
                    </button>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        <button
                            onClick={() => scrollToSection("hero")}
                            className="text-white hover:text-white/70 transition-colors font-medium"
                        >
                            Inicio
                        </button>
                        <button
                            onClick={() => scrollToSection("servicios")}
                            className="text-charcoal hover:text-gold transition-colors font-medium"
                        >
                            Servicios
                        </button>
                        <button
                            onClick={() => scrollToSection("sobre-mi")}
                            className="text-white hover:text-white/70 transition-colors font-medium"
                        >
                            Sobre Mí
                        </button>

                        {/* CTA Button */}
                        <a
                            href="https://wa.me/56998212535?text=Hola,%20vi%20tu%20web%20y%20quiero%20cotizar%20una%20sesión"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-black px-6 py-3 rounded-full font-medium transition-all duration-300"
                        >
                            <MessageCircle size={20} />
                            <span>Hablemos en WhatsApp</span>
                        </a>
                    </div>

                    {/* Mobile CTA */}
                    <a
                        href="https://wa.me/56998212535?text=Hola,%20vi%20tu%20web%20y%20quiero%20cotizar%20una%20sesión"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="md:hidden flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-black px-4 py-2 rounded-full text-sm font-medium transition-all duration-300"
                    >
                        <MessageCircle size={18} />
                        <span>Contacto</span>
                    </a>
                </div>
            </div>
        </motion.nav>
    );
}
