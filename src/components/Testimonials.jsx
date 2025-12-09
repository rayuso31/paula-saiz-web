import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const ReviewCard = ({ name, text, stars = 5, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.6 }}
        className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 relative flex flex-col gap-4 hover:shadow-md transition-shadow"
    >
        <Quote className="absolute top-6 right-6 text-accent/20" size={40} />

        <div className="flex gap-1 text-[#FFD700]">
            {[...Array(stars)].map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
            ))}
        </div>

        <p className="text-text-light italic leading-relaxed flex-1">
            "{text}"
        </p>

        <div className="flex items-center gap-3 mt-2">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-heading font-bold text-text">
                {name.charAt(0)}
            </div>
            <div>
                <p className="font-medium text-sm">{name}</p>
                <p className="text-xs text-[#999]">Cliente de Google</p>
            </div>
        </div>
    </motion.div>
);

const Testimonials = () => {
    const reviews = [
        {
            name: "María José",
            text: "Paula es una gran profesional, el trato es inmejorable y los tratamientos una maravilla. Sales nueva. 100% recomendable.",
            delay: 0
        },
        {
            name: "Laura García",
            text: "El mejor centro de estética de La Cañada. Me hice un tratamiento facial y el resultado fue espectacular. El sitio es precioso y muy relajante.",
            delay: 0.2
        },
        {
            name: "Carmen Ruiz",
            text: "Atención personalizada y productos de primera calidad. Se nota que sabe lo que hace. Mi piel ha mejorado muchísimo desde que voy.",
            delay: 0.4
        }
    ];

    return (
        <section id="opiniones" className="py-24 bg-[#fdfbfb] border-t border-b border-gray-100">
            <div className="container">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-4"
                    >
                        Lo que dicen nuestros clientes
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="flex items-center justify-center gap-2 text-text-light"
                    >
                        <span className="font-medium text-text">4.9</span>
                        <div className="flex gap-1 text-[#FFD700]">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={18} fill="currentColor" />
                            ))}
                        </div>
                        <span className="text-sm">(en Google Reviews)</span>
                    </motion.div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <ReviewCard key={index} {...review} />
                    ))}
                </div>

                <div className="text-center mt-12">
                    <a
                        href="https://www.google.com/search?q=PAULA+SAIZ+Beauty+Time"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline inline-flex items-center gap-2"
                    >
                        Ver todas las reseñas
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
