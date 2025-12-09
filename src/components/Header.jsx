import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-8'
                }`}
        >
            <div className="container flex justify-between items-center">
                {/* Logo */}
                <div className="font-heading text-2xl font-semibold tracking-wider">
                    PAULA SAIZ <span className="text-sm font-normal text-text-light ml-1">Beauty Time</span>
                </div>

                {/* Desktop Menu */}
                <nav className="hidden md:flex gap-8 items-center">
                    {['Tratamientos', 'La Clínica', 'Opiniones', 'Contacto'].map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase().replace(' ', '-').replace('é', 'e').replace('ó', 'o')}`}
                            className="hover:opacity-70 transition-opacity"
                        >
                            {item}
                        </a>
                    ))}
                    <button className="btn-primary">Reservar Cita</button>
                </nav>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-text"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 w-full bg-white shadow-xl p-8 flex flex-col gap-6 text-center md:hidden"
                    >
                        {['Tratamientos', 'La Clínica', 'Opiniones', 'Contacto'].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase().replace(' ', '-').replace('é', 'e').replace('ó', 'o')}`}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-lg hover:text-text-light transition-colors"
                            >
                                {item}
                            </a>
                        ))}
                        <button className="btn-primary w-full" onClick={() => setIsMobileMenuOpen(false)}>
                            Reservar Cita
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
