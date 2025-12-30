"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function WhatsAppButton() {
    const [isVisible, setIsVisible] = useState(false);
    const [showTooltip, setShowTooltip] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
            // Show tooltip after 3 seconds
            setTimeout(() => setShowTooltip(true), 3000);
            // Hide tooltip after 8 seconds
            setTimeout(() => setShowTooltip(false), 8000);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    const whatsappLink = "https://wa.me/56998212535?text=Hola,%20vi%20tu%20web%20y%20quiero%20cotizar%20una%20sesión%20fotográfica";

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="fixed bottom-6 right-6 z-50"
                >
                    {/* Tooltip */}
                    <AnimatePresence>
                        {showTooltip && (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="absolute bottom-full right-0 mb-4 bg-charcoal text-cream px-4 py-3 rounded-lg shadow-xl whitespace-nowrap"
                            >
                                <p className="text-sm font-medium">¿Necesitas ayuda? Chatea conmigo</p>
                                <button
                                    onClick={() => setShowTooltip(false)}
                                    className="absolute -top-2 -right-2 w-6 h-6 bg-cream text-charcoal rounded-full flex items-center justify-center hover:bg-gold transition-colors"
                                >
                                    <X size={14} />
                                </button>
                                <div className="absolute -bottom-2 right-4 w-4 h-4 bg-charcoal transform rotate-45" />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Button */}
                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative group"
                        aria-label="Contactar por WhatsApp"
                    >
                        {/* Pulse Animation */}
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.5, 0, 0.5],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute inset-0 bg-gold rounded-full"
                        />

                        {/* Main Button */}
                        <div className="relative w-16 h-16 bg-gold hover:bg-gold-400 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110">
                            <MessageCircle size={32} className="text-cream" />
                        </div>
                    </a>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
