'use client'

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, ExternalLink } from 'lucide-react';
import settings from '../config/settings';

export default function Contact() {
    const { couple, venue, wedding } = settings;
    const [mounted, setMounted] = useState(false);
    
    useEffect(() => {
        setMounted(true);
    }, []);
    
    // Формируем данные для верхних карточек
    const contactInfo = [
        {
            icon: Mail,
            title: "Почта",
            details: [
                `${couple.groom.name}: ${couple.groom.email || '—'}`,
                `${couple.bride.name}: ${couple.bride.email || '—'}`
            ],
            color: "from-[#ff6b6b] to-[#ffc4c4]"
        },
        {
            icon: Phone,
            title: "Телефон",
            details: [
                `${couple.groom.name}: ${couple.groom.phone || '—'}`,
                `${couple.bride.name}: ${couple.bride.phone || '—'}`
            ],
            color: "from-[#d4af37] to-[#e6c757]"
        },
        {
            icon: MapPin,
            title: "Место",
            // Оставляем только названия мест
            details: [
                venue.ceremonyLocation, // "Дворец бракосочетания №1"
                venue.receptionLocation // "Ava Bistro"
            ],
            color: "from-[#87a878] to-[#a8c89a]"
        },
        {
            icon: Clock,
            title: "Тайминг",
            details: [
                `Регистрация: ${wedding.ceremony.displayTime}`,
                `Банкет: ${wedding.reception.displayTime}`
            ],
            color: "from-[#ff6b6b] to-[#d4af37]"
        }
    ];

    return (
        <section id="contact" className="min-h-screen flex items-center justify-center py-20 bg-[#1a1a1a] relative overflow-hidden">
            {/* Elegant Gradient Mesh Background */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0f0f0f]"/>
                <div className="absolute inset-0 bg-gradient-to-tr from-[#d4af3715] via-transparent to-[#ff6b6b10]"/>
                <div className="absolute inset-0 bg-gradient-to-bl from-[#87a87810] via-transparent to-transparent"/>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(212,175,55,0.08)_0%,_transparent_40%)]"/>
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(135,168,120,0.06)_0%,_transparent_40%)]"/>
            </div>

            {/* Floating Particles */}
            {mounted && performance.particleCount > 0 && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(Math.min(performance.particleCount, 20))].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-[#d4af37]/20 rounded-full will-change-transform"
                            style={{
                                left: `${(i * 13) % 100}%`,
                                top: `${(i * 17) % 100}%`
                            }}
                            animate={{ y: [-20, -120], opacity: [0, 1, 0] }}
                            transition={{ duration: 10 + (i % 3) * 5, repeat: Infinity, delay: i * 0.5, ease: "linear" }}
                        />
                    ))}
                </div>
            )}

            <div className="max-w-6xl w-full mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: performance.animationLevel === 'none' ? 0 : 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: performance.animationLevel === 'none' ? 0 : 0.8 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="font-playfair text-[clamp(3rem,8vw,5rem)] font-thin tracking-[0.02em] mb-5">
                        <span className="bg-gradient-to-r from-[#faf8f3] via-[#d4af37] to-[#faf8f3] bg-clip-text text-transparent">
                            СВЯЗАТЬСЯ С НАМИ
                        </span>
                    </h2>
                    <p className="text-lg font-light tracking-[2px] uppercase opacity-60 text-[#faf8f3]">
                        Будем рады ответить на ваши вопросы
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {contactInfo.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: performance.animationLevel === 'none' ? 0 : 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: performance.animationLevel === 'none' ? 0 : 0.6, delay: performance.animationLevel === 'none' ? 0 : index * 0.1 }}
                                viewport={{ once: true }}
                                className="glass p-8 text-center group hover:shadow-2xl transition-all duration-300 rounded-2xl flex flex-col items-center justify-start"
                                whileHover={performance.animationLevel === 'full' ? { y: -10 } : {}}
                            >
                                <motion.div 
                                    className={`w-20 h-20 bg-gradient-to-br ${item.color} rounded-full mb-6 flex items-center justify-center`}
                                    whileHover={performance.animationLevel === 'full' ? { scale: 1.1, rotate: 360 } : {}}
                                    transition={performance.animationLevel === 'full' ? { duration: 0.5 } : {}}
                                >
                                    <Icon className="w-10 h-10 text-white" />
                                </motion.div>
                                
                                <h3 className="text-xl font-semibold mb-4 text-[#d4af37]">
                                    {item.title}
                                </h3>
                                
                                <div className="space-y-2">
                                    {item.details.map((detail, idx) => (
                                        <p key={idx} className="text-[#faf8f3] opacity-70 hover:opacity-100 transition-opacity text-sm leading-relaxed">
                                            {detail}
                                        </p>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Блок с адресами: Церемония и Банкет */}
                <motion.div
                    initial={{ opacity: 0, y: performance.animationLevel === 'none' ? 0 : 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: performance.animationLevel === 'none' ? 0 : 0.8, delay: performance.animationLevel === 'none' ? 0 : 0.4 }}
                    viewport={{ once: true }}
                    className="mt-16 grid lg:grid-cols-2 gap-8"
                >
                    {/* 1. Наша Церемония (ЗАГС) */}
                    <div className="glass p-8 rounded-2xl flex flex-col justify-between">
                        <div>
                            <h3 className="font-playfair text-3xl font-bold mb-6 text-[#d4af37]">
                                Наша церемония
                            </h3>
                            
                            <div className="space-y-4 mb-8">
                                <p className="text-[#faf8f3] opacity-80 leading-relaxed">
                                    {venue.ceremonyLocation}<br/>
                                    Малый Харитоньевский пер., 10, стр. 1<br/>
                                    Москва
                                </p>
                            </div>
                        </div>

                        <motion.a
                            href={venue.googleMapsUrl || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-fit items-center gap-2 px-6 py-3 border border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#1a1a1a] transition-all duration-300"
                            whileHover={performance.animationLevel === 'full' ? { scale: 1.05 } : {}}
                            whileTap={performance.animationLevel === 'full' ? { scale: 0.95 } : {}}
                        >
                            <MapPin className="w-5 h-5" />
                            Как добраться
                            <ExternalLink className="w-4 h-4" />
                        </motion.a>
                    </div>

                    {/* 2. Банкет (Ресторан) */}
                    <div className="glass p-8 rounded-2xl flex flex-col justify-between">
                        <div>
                            <h3 className="font-playfair text-3xl font-bold mb-6 text-[#d4af37]">
                                Банкет
                            </h3>
                            
                            <div className="space-y-4 mb-8">
                                <p className="text-[#faf8f3] opacity-80 leading-relaxed">
                                    {venue.receptionLocation}<br/>
                                    Цветной бул., 2<br/>
                                    Москва
                                </p>
                            </div>
                        </div>

                        <motion.a
                            href={venue.receptionMapUrl || "#"}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex w-fit items-center gap-2 px-6 py-3 border border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-[#1a1a1a] transition-all duration-300"
                            whileHover={performance.animationLevel === 'full' ? { scale: 1.05 } : {}}
                            whileTap={performance.animationLevel === 'full' ? { scale: 0.95 } : {}}
                        >
                            <MapPin className="w-5 h-5" />
                            Как добраться
                            <ExternalLink className="w-4 h-4" />
                        </motion.a>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}