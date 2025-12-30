"use client";

import { Instagram, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-charcoal text-cream py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="grid md:grid-cols-3 gap-8 items-center">
                    {/* Brand */}
                    <div>
                        <h3 className="font-signature text-3xl mb-2">Juan Anabalón</h3>
                        <p className="text-cream/70 text-sm">Fotografía y Video</p>
                    </div>

                    {/* Social Links */}
                    <div className="flex justify-center gap-6">
                        <a
                            href="https://instagram.com/juananabalon"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-14 h-14 rounded-full bg-cream/10 hover:bg-gold flex items-center justify-center transition-all duration-300 hover:scale-110"
                            aria-label="Instagram"
                        >
                            <Instagram size={28} />
                        </a>
                        <a
                            href="https://wa.me/56998212535"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-14 h-14 rounded-full bg-cream/10 hover:bg-gold flex items-center justify-center transition-all duration-300 hover:scale-110"
                            aria-label="WhatsApp"
                        >
                            <Phone size={28} />
                        </a>
                    </div>

                    {/* Contact */}
                    <div className="text-center md:text-right">
                        <p className="text-cream/70 text-sm mb-2">Contacto</p>
                        <a
                            href="tel:+56998212535"
                            className="text-lg font-semibold hover:text-gold transition-colors"
                        >
                            +56 9 9821 2535
                        </a>
                    </div>
                </div>

                {/* Copyright */}
                <div className="border-t border-cream/10 mt-8 pt-8 text-center">
                    <p className="text-cream/60 text-sm">
                        © {new Date().getFullYear()} Juan Anabalón Fotografía y Video. Todos los derechos reservados.
                    </p>
                </div>
            </div>
        </footer>
    );
}
