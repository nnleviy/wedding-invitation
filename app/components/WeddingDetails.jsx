'use client'

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MapPin, Calendar, Music, Utensils, Camera, Heart, Users, Sparkles, Palette, Gift, CalendarPlus, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import settings from '../config/settings';
import Lightbox from './shared/Lightbox';

export default function WeddingDetails() {
  const { wedding, venue, events, social, venueGallery } = settings;
  const [activeTab, setActiveTab] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [calendarUrl, setCalendarUrl] = useState('#');
  const [mounted, setMounted] = useState(false);
  
  // Generate Google Calendar URL
  React.useEffect(() => {
    setMounted(true);
    // Время окончания ставим +2 часа от начала, так как банкета нет
    const startDate = new Date(`${wedding.date}T${wedding.ceremony.time}:00`);
    const endDate = new Date(startDate.getTime() + 2 * 60 * 60 * 1000);
    
    const formatDate = (date) => {
      return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    };
    
    const eventDetails = {
      text: `Свадьба ${settings.couple.bride.name} и ${settings.couple.groom.name}`,
      dates: `${formatDate(startDate)}/${formatDate(endDate)}`,
      details: `Приглашаем вас на нашу свадьбу!\n\nЦеремония: ${wedding.ceremony.displayTime}\n\nСайт: ${window.location.origin}`,
      location: `${venue.ceremonyLocation}, ${venue.address.city}`,
      ctz: 'Europe/Moscow'
    };
    
    const baseUrl = 'https://calendar.google.com/calendar/render?action=TEMPLATE';
    const params = new URLSearchParams({
      text: eventDetails.text,
      dates: eventDetails.dates,
      details: eventDetails.details,
      location: eventDetails.location,
      ctz: eventDetails.ctz
    });
    
    setCalendarUrl(`${baseUrl}&${params.toString()}`);
  }, []);
  
  const openLightbox = (index) => {
    setCurrentIndex(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  const navigateToImage = (index) => {
    setCurrentIndex(index);
  };
  
  // Timeline - ТОЛЬКО ЦЕРЕМОНИЯ
  const timeline = [
    {
      time: wedding.ceremony.displayTime,
      title: "Торжественная регистрация",
      description: venue.ceremonyLocation,
      icon: Heart
    }
  ];

  // Tabs - ТОЛЬКО ЦЕРЕМОНИЯ И ДЕТАЛИ
  const detailTabs = [
    {
      title: "Регистрация",
      icon: Heart,
      content: {
        title: "Церемония бракосочетания",
        time: wedding.ceremony.displayTime,
        location: venue.ceremonyLocation,
        duration: "Торжественная часть",
        notes: [
          "Просим прибыть за 15 минут до начала",
          "Пожалуйста, не опаздывайте"
        ]
      }
    },
    {
      title: "Детали",
      icon: Gift,
      content: {
        title: "Важная информация",
        time: "Дата",
        location: wedding.displayDate,
        duration: "Локация",
        notes: [
          `ЗАГС: ${venue.ceremonyLocation}`,
          "Дресс-кода нет, приходите в том, в чем вам комфортно",
          "Пожалуйста, не дарите цветы"
        ]
      }
    }
  ];

  return (
    <>
      <section id="wedding-details" className="min-h-screen py-20 bg-[#0a0a0a] relative overflow-hidden">
        {/* ... (Фон оставляем без изменений) ... */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#1a1a1a] to-[#0f0f0f]"/>
          <div className="absolute inset-0 bg-gradient-to-tr from-[#d4af3715] via-transparent to-[#ff6b6b10]"/>
          <div className="absolute inset-0 bg-gradient-to-bl from-[#87a87810] via-transparent to-transparent"/>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(212,175,55,0.08)_0%,_transparent_40%)]"/>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(135,168,120,0.06)_0%,_transparent_40%)]"/>
        </div>

        <div className="max-w-7xl w-full mx-auto px-6 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div 
              className="h-[0.5px] bg-gradient-to-r from-transparent via-[#d4af37]/30 to-transparent mb-12"
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              viewport={{ once: true }}
            />
            
            <h2 className="font-playfair text-[clamp(3.5rem,9vw,6rem)] font-thin tracking-[0.02em] mb-6">
              <span className="bg-gradient-to-r from-[#faf8f3] via-[#d4af37] to-[#faf8f3] bg-clip-text text-transparent">
                ДЕТАЛИ ЦЕРЕМОНИИ
              </span>
            </h2>
            <p className="text-lg font-light tracking-[0.2em] uppercase text-[#faf8f3]/40">
              Всё, что нужно знать
            </p>
          </motion.div>

          {/* Main Venue Card */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="relative h-[500px] rounded-3xl overflow-hidden mb-8">
              <Image
                src={venueGallery.heroImage}
                alt={venue.name}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/50 to-[#0a0a0a]/80"></div>
              
              <motion.div 
                className="absolute inset-0 flex items-center justify-center text-center z-10"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
              >
                <div>
                  <motion.h3 
                    className="drop-shadow-[2px_2px_4px_black] font-playfair text-[clamp(3rem,7vw,5rem)] font-thin tracking-[0.02em] leading-tight"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    viewport={{ once: true }}
                  >
                    <span className="bg-gradient-to-r from-[#faf8f3] via-[#d4af19] to-[#faf8f3] bg-clip-text text-transparent">
                      {venue.name.toUpperCase()}
                    </span>
                  </motion.h3>
                  <motion.p 
                    className="text-white/80 text-xl mt-4 max-w-2xl mx-auto px-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.7 }}
                    viewport={{ once: true }}
                  >
                    Место проведения торжества
                  </motion.p>
                </div>
              </motion.div>
            </div>

            <div className="relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-3xl overflow-hidden border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/5 to-transparent opacity-50" />
              
              <div className="relative p-12 lg:p-16">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <motion.div 
                      className="inline-flex items-center gap-3 mb-6"
                      initial={{ x: -20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      viewport={{ once: true }}
                    >
                      <span className="text-sm font-medium tracking-wider text-[#d4af37]/80 uppercase">
                        Полный адрес
                      </span>
                    </motion.div>
                    
                    <div className="space-y-3 text-[#faf8f3]/70">
                      <p className="text-lg leading-relaxed">{venue.address.full}</p>
                    </div>

                    <div className="flex flex-wrap gap-4 mt-8">
                      <motion.a
                        href={venue.googleMapsUrl || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 border border-[#d4af37]/50 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-all duration-300 rounded-full"
                        whileHover={performance.animationLevel === 'full' ? { scale: 1.05 } : {}}
                        whileTap={performance.animationLevel === 'full' ? { scale: 0.95 } : {}}
                      >
                        Посмотреть на карте
                      </motion.a>
                      
                      {mounted && (
                        <motion.a
                          href={calendarUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-6 py-3 border border-[#d4af37]/50 text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0a0a0a] transition-all duration-300 rounded-full"
                          whileHover={performance.animationLevel === 'full' ? { scale: 1.05 } : {}}
                          whileTap={performance.animationLevel === 'full' ? { scale: 0.95 } : {}}
                        >
                          Добавить в календарь
                        </motion.a>
                      )}
                    </div>
                  </div>

                  <div className="relative">
                    <motion.div
                      className="relative h-[400px] rounded-2xl overflow-hidden"
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/60 to-transparent z-10" />
                      <img 
                        src={venueGallery.images[0]?.url || "/botanical-house-bkk/1.jpg"}
                        alt={venue.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute bottom-6 left-6 z-20">
                        <p className="text-[#faf8f3]/80 text-sm tracking-wider uppercase">
                          {wedding.displayDate}
                        </p>
                        <p className="text-[#d4af37] text-lg">
                          Начало в {wedding.ceremony.displayTime}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Detail Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="mb-20"
          >
            <div className="flex flex-wrap justify-center gap-4 mb-12">
              {detailTabs.map((tab, index) => {
                const Icon = tab.icon;
                return (
                  <motion.button
                    key={index}
                    onClick={() => setActiveTab(index)}
                    className={`flex items-center gap-3 px-6 py-3 rounded-full border transition-all duration-300 ${
                      activeTab === index 
                        ? 'border-[#d4af37] bg-[#d4af37]/10 text-[#d4af37]' 
                        : 'border-white/10 text-[#faf8f3]/50 hover:border-[#d4af37]/50 hover:text-[#d4af37]/70'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-sm font-medium tracking-wider uppercase">
                      {tab.title}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="max-w-4xl mx-auto"
              >
                <div className="bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-3xl p-8 lg:p-12 border border-white/10">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <h3 className="font-playfair text-3xl font-thin text-[#faf8f3] mb-6">
                        {detailTabs[activeTab].content.title}
                      </h3>
                      <div className="space-y-4">
                        <div className="flex items-start gap-3">
                          <span className="text-[#d4af37]/60">•</span>
                          <span className="text-[#faf8f3]/70">{detailTabs[activeTab].content.time}</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-[#d4af37]/60">•</span>
                          <span className="text-[#faf8f3]/70">{detailTabs[activeTab].content.location}</span>
                        </div>
                        <div className="flex items-start gap-3">
                          <span className="text-[#d4af37]/60">•</span>
                          <span className="text-[#faf8f3]/70">{detailTabs[activeTab].content.duration}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium tracking-wider text-[#d4af37]/80 uppercase mb-4">
                        Важные заметки
                      </h4>
                      <ul className="space-y-3">
                        {detailTabs[activeTab].content.notes.map((note, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <span className="text-[#d4af37] mt-1">•</span>
                            <span className="text-[#faf8f3]/60 text-sm">{note}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            <h3 className="font-playfair text-4xl font-thin text-center text-[#faf8f3] mb-12">
              План дня
            </h3>
            
            <div className="relative flex justify-center">
              {/* Timeline Line - hidden on mobile */}
              <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-[0.5px] h-full bg-gradient-to-b from-transparent via-[#d4af37]/30 to-transparent" />
              
              {/* Timeline Items */}
              <div className="space-y-12 w-full max-w-2xl">
                {timeline.map((item, index) => {
                  const Icon = item.icon;
                  
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-8 justify-center"
                    >
                      <div className="flex-1 text-right">
                        <p className="text-[#d4af37] text-sm tracking-wider uppercase mb-2">
                          {item.time}
                        </p>
                        <h4 className="font-playfair text-2xl text-[#faf8f3] mb-2">
                          {item.title}
                        </h4>
                        <p className="text-[#faf8f3]/50 text-sm">
                          {item.description}
                        </p>
                      </div>
                      
                      <motion.div 
                        className="relative z-10 shrink-0"
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="w-12 h-12 bg-[#0a0a0a] rounded-full flex items-center justify-center border-2 border-[#d4af37]/30">
                          <span className="text-[#d4af37] text-xs font-bold">{index + 1}</span>
                        </div>
                      </motion.div>
                      
                      <div className="flex-1 hidden lg:block" />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Social Media & Hashtag */}
          {social.instagram.hashtag && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              viewport={{ once: true }}
              className="mt-24 text-center"
            >
              <div className="inline-block bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm rounded-2xl p-8 border border-white/10">
                <p className="text-sm tracking-wider text-[#faf8f3]/60 uppercase mb-2">
                  Делитесь моментами
                </p>
                <p className="font-playfair text-2xl text-[#d4af37]">
                  {social.instagram.hashtag}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <Lightbox
        images={venueGallery.images}
        currentIndex={currentIndex}
        isOpen={isLightboxOpen}
        onClose={closeLightbox}
        onNavigate={navigateToImage}
      />
    </>
  );
}