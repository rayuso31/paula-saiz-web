import React from 'react';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';

const Footer = () => {
    return (
        <footer id="contacto" className="bg-[#1a1a1a] text-white pt-20 pb-8">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-16">
                    {/* Brand Column */}
                    <div>
                        <h3 className="font-heading text-2xl mb-6">PAULA SAIZ</h3>
                        <p className="text-[#999] mb-6 leading-relaxed">
                            Tu momento de belleza y bienestar en La Cañada.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-white hover:text-gray-300 transition-colors"><Instagram size={20} /></a>
                        </div>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h4 className="text-lg mb-6 tracking-wider">CONTACTO</h4>
                        <ul className="space-y-4 text-[#ccc]">
                            <li className="flex gap-4 items-start">
                                <MapPin size={18} className="mt-1 shrink-0" />
                                <span>Plaza Puerta del Sol, 25, Bajo<br />46182 La Cañada (Paterna), Valencia</span>
                            </li>
                            <li className="flex gap-4 items-center">
                                <Phone size={18} />
                                <div>
                                    <a href="tel:961320606" className="hover:text-white transition-colors">961 32 06 06</a> / <a href="tel:630467579" className="hover:text-white transition-colors">630 467 579</a>
                                </div>
                            </li>
                            <li className="flex gap-4 items-center">
                                <Mail size={18} />
                                <a href="mailto:Paula-saiz@hotmail.com" className="hover:text-white transition-colors">Paula-saiz@hotmail.com</a>
                            </li>
                        </ul>
                    </div>

                    {/* Hours Column */}
                    <div>
                        <h4 className="text-lg mb-6 tracking-wider">HORARIO</h4>
                        <ul className="space-y-2 text-[#ccc]">
                            <li>Lunes a Viernes</li>
                            <li>09:30 - 13:30</li>
                            <li>16:00 - 20:00</li>
                            <li className="mt-4 text-[#666]">Sábados y Domingos cerrado</li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-[#333] pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[#666] text-sm">
                    <div>© {new Date().getFullYear()} Paula Saiz Beauty Time.</div>
                    <div className="flex gap-8">
                        <a href="#" className="hover:text-white transition-colors">Aviso Legal</a>
                        <a href="#" className="hover:text-white transition-colors">Política de Privacidad</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
