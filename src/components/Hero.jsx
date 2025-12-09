import React from 'react';
import { motion } from 'framer-motion';
import heroImage from '../assets/hero.png';

const Hero = () => {
    return (
        <section className="h-screen flex items-center justify-center text-center relative overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroImage}
                    alt="Tratamiento facial relajante"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px]"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-white/30 via-transparent to-white/90"></div>
            </div>

            <div className="container relative z-10">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                    className="text-sm md:text-base uppercase tracking-[0.2em] mb-6 text-white drop-shadow-md font-medium"
                >
                    Bienestar en La Cañada
                </motion.h2>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="mb-6 text-white drop-shadow-lg"
                >
                    Belleza Consciente y <br />
                    <span className="italic font-light">Alta Cosmética</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="text-lg md:text-xl max-w-2xl mx-auto mb-12 text-white/90 drop-shadow-md font-medium"
                >
                    Centro exclusivo Natura Bissé. Diagnóstico personalizado y rituales de autor para cuidar tu piel y tu bienestar.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="flex flex-col md:flex-row gap-4 justify-center"
                >
                    <button className="btn-primary bg-white text-text hover:bg-white/90 border-none">Descubre nuestros Rituales</button>
                    <button className="btn-outline border-white text-white hover:bg-white hover:text-text">Conocer la Clínica</button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
