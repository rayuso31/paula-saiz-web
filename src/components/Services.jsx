import React from 'react';
import { Sparkles, Heart, Search } from 'lucide-react';
import { motion } from 'framer-motion';
import facialImg from '../assets/facial.png';
import bodyImg from '../assets/body.png';
import diagnosisImg from '../assets/diagnosis.png';

const ServiceCard = ({ icon: Icon, title, description, price, index, image }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1, duration: 0.6 }}
        whileHover={{ y: -10, boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}
        className="bg-white overflow-hidden border border-secondary cursor-pointer transition-all duration-300 hover:border-accent group"
    >
        {/* Image Section */}
        <div className="h-64 overflow-hidden relative">
            <img
                src={image}
                alt={title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300"></div>
        </div>

        {/* Content Section */}
        <div className="p-8 text-center relative">
            <div className="inline-flex p-3 rounded-full bg-white shadow-md mb-4 text-text absolute -top-8 left-1/2 -translate-x-1/2">
                <Icon size={20} strokeWidth={1.5} />
            </div>

            <h3 className="mb-3 font-heading text-xl mt-4">{title}</h3>
            <p className="text-text-light mb-6 text-sm leading-relaxed">
                {description}
            </p>
            <div className="text-xs font-medium tracking-widest text-[#999]">
                DESDE {price}
            </div>
        </div>
    </motion.div>
);

const Services = () => {
    const services = [
        {
            icon: Sparkles,
            title: "Rituales Faciales",
            description: "Higiene de lujo y tratamientos anti-edad con la garantía de Natura Bissé.",
            price: "45€",
            image: facialImg
        },
        {
            icon: Heart,
            title: "Tratamientos Corporales",
            description: "Remodelación y bienestar para equilibrar cuerpo y mente.",
            price: "50€",
            image: bodyImg
        },
        {
            icon: Search,
            title: "Diagnóstico Personalizado",
            description: "Analizamos tu piel para ofrecerte exactamente lo que necesitas.",
            price: "GRATUITO",
            image: diagnosisImg
        }
    ];

    return (
        <section id="tratamientos" className="section-padding bg-secondary">
            <div className="container">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-4"
                    >
                        Nuestros Tratamientos
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="max-w-xl mx-auto text-text-light"
                    >
                        Protocolos exclusivos diseñados para realzar tu belleza natural.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard key={index} index={index} {...service} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
