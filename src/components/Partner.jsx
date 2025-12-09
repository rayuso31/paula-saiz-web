import React from 'react';
import { motion } from 'framer-motion';
import partnerImg from '../assets/partner.png';

const Partner = () => {
    return (
        <section id="natura-bisse" className="py-24 border-t border-b border-gray-100 bg-[#fdfbfb]">
            <div className="container flex flex-col md:flex-row items-center justify-center gap-16">

                {/* Image Side */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="w-full md:w-1/2 max-w-md"
                >
                    <div className="relative aspect-square overflow-hidden rounded-2xl shadow-xl">
                        <img
                            src={partnerImg}
                            alt="Textura Natura Bissé"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent"></div>
                    </div>
                </motion.div>

                {/* Text Side */}
                <div className="w-full md:w-1/2 text-center md:text-left flex flex-col items-center md:items-start gap-8">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="uppercase tracking-[0.15em] text-sm text-text-light"
                    >
                        Centro Oficial en Valencia
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-6xl font-serif text-text tracking-wider relative"
                    >
                        Natura Bissé
                        <span className="block text-[0.4em] text-right mt-[-5px] text-[#999]">Barcelona</span>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="max-w-lg text-text-light italic text-lg leading-relaxed"
                    >
                        "Trabajamos con la excelencia. La combinación perfecta entre tecnología de vanguardia y el poder del tacto."
                    </motion.p>

                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="btn-outline mt-4"
                    >
                        Descubrir Productos
                    </motion.button>
                </div>
            </div>
        </section>
    );
};

export default Partner;
