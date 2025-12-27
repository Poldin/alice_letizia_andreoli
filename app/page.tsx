"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Phone, Mail, ArrowRight } from 'lucide-react';

export default function DoctorLanding() {
  const [scrollY, setScrollY] = useState(0);
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({});
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const carouselRef = React.useRef<HTMLDivElement>(null);
  const isScrollingProgrammatically = React.useRef(false);

  const carouselImages = [
    '/justdemo.jpg',
    '/chirurgia_donna.jpg',
    '/chirurgia_donna2.jpg',
    '/chirurgia_donna3.jpg'
  ];

  const scrollToImage = (index: number) => {
    setCurrentImageIndex(index);
    // Scroll su mobile
    if (carouselRef.current) {
      const isMobile = window.innerWidth < 768;
      if (isMobile) {
        isScrollingProgrammatically.current = true;
        const container = carouselRef.current;
        const itemWidth = container.offsetWidth;
        container.scrollTo({
          left: itemWidth * index,
          behavior: 'smooth'
        });
        setTimeout(() => {
          isScrollingProgrammatically.current = false;
        }, 600);
      }
    }
  };

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[data-animate]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Autoplay solo su desktop
    const isDesktop = window.innerWidth >= 768;
    if (!isDesktop) return;

    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length);
    }, 5000); // Cambia immagine ogni 5 secondi

    return () => clearInterval(interval);
  }, [carouselImages.length]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section - Vercel Style */}
      <section className="relative min-h-screen flex items-center justify-center px-0 md:px-6 pt-0 md:pt-8 pb-20 bg-blue-500 text-white overflow-hidden">
        {/* Subtle Grid Background */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)`,
          backgroundSize: '100px 100px'
        }} />

        {/* Gradient Orbs */}
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-700/20 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-7xl w-full">
          <div className="text-left md:text-center mb-2">
            <div className="mb-8 relative group">
              {/* Mobile: Horizontal Scroll */}
              <div 
                ref={carouselRef}
                className="md:hidden overflow-x-scroll snap-x snap-mandatory scrollbar-hide flex gap-0"
                onScroll={(e) => {
                  if (isScrollingProgrammatically.current) return;
                  
                  const scrollLeft = e.currentTarget.scrollLeft;
                  const width = e.currentTarget.offsetWidth;
                  const newIndex = Math.round(scrollLeft / width);
                  if (newIndex >= 0 && newIndex < carouselImages.length && newIndex !== currentImageIndex) {
                    setCurrentImageIndex(newIndex);
                  }
                }}
              >
                {carouselImages.map((image, index) => (
                  <div key={index} className="snap-center shrink-0 w-full">
                    <Image
                      src={image}
                      alt={`Dottoressa Alice Letizia Andreoli - Immagine ${index + 1}`}
                      width={1200}
                      height={600}
                      className="w-full h-64 object-cover"
                      priority={index === 0}
                    />
                  </div>
                ))}
              </div>

              {/* Desktop: Carousel with Buttons */}
              <div className="hidden md:block relative overflow-hidden">
                {carouselImages.map((image, index) => (
                  <Image
                    key={index}
                    src={image}
                    alt="Dottoressa Alice Letizia Andreoli"
                    width={1200}
                    height={600}
                    className={`w-full max-w-5xl mx-auto rounded-lg h-96 lg:h-[500px] object-cover transition-opacity duration-700 ${
                      index === currentImageIndex ? 'opacity-100' : 'opacity-0 absolute inset-0'
                    }`}
                    priority={index === 0}
                  />
                ))}
                
                {/* Navigation Buttons - Desktop only */}
                <button
                  onClick={() => setCurrentImageIndex((prev) => (prev - 1 + carouselImages.length) % carouselImages.length)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-blue-600 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
                  aria-label="Immagine precedente"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={() => setCurrentImageIndex((prev) => (prev + 1) % carouselImages.length)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-blue-600 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300"
                  aria-label="Immagine successiva"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
              
              {/* Indicators */}
              <div className="flex justify-center gap-2 mt-4">
                {carouselImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      // Mobile: scroll manuale
                      if (window.innerWidth < 768 && carouselRef.current) {
                        isScrollingProgrammatically.current = true;
                        const itemWidth = carouselRef.current.offsetWidth;
                        carouselRef.current.scrollTo({
                          left: itemWidth * index,
                          behavior: 'smooth'
                        });
                        setTimeout(() => {
                          isScrollingProgrammatically.current = false;
                          setCurrentImageIndex(index);
                        }, 100);
                      } else {
                        // Desktop: cambia indice direttamente
                        setCurrentImageIndex(index);
                      }
                    }}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === currentImageIndex 
                        ? 'bg-white w-8' 
                        : 'bg-white/50 hover:bg-white/70'
                    }`}
                    aria-label={`Vai all'immagine ${index + 1}`}
                  />
                ))}
              </div>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight leading-none text-white px-6">
              Alice Letizia Andreoli
            </h1>
          </div>

          <p className="text-xl md:text-2xl text-blue-50 mb-12 font-light text-left md:text-center px-6">
            Chirurgo in Plastica Ricostruttiva ed Estetica
          </p>

          <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed text-center px-6">
            Esperienza e ascolto per trovare insieme la soluzione più adatta a te.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center px-6">
            <button 
              onClick={() => scrollToSection('contatti')}
              className="group w-full sm:w-auto px-8 py-4 bg-white text-blue-600 rounded-lg font-medium text-base hover:bg-blue-50 transition-all duration-200 flex items-center justify-center gap-2"
            >
              Prenota Consulto
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section id="filosofia" className="py-20 md:py-32 px-6 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto">
          <blockquote className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-8">
            "Non esiste un'età giusta per prendersi cura di sé: il momento giusto è quando senti il bisogno tu."
          </blockquote>
          <p className="text-lg text-gray-600">
            Un approccio che mette al centro la persona, non il protocollo. Ogni percorso è unico e personalizzato.
          </p>
        </div>
      </section>

      {/* Values Section - Clean Grid */}
      <section className="py-20 md:py-32 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-12 md:mb-20">Come lavoro</h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: 'Visione Olistica',
                description: 'Un approccio che considera la persona nella sua totalità, rispettando l\'equilibrio naturale del corpo e valorizzando l\'unicità di ogni individuo.'
              },
              {
                title: 'Percorso Condiviso',
                description: 'Costruisco insieme a te un percorso personalizzato, dove la tua esperienza e i tuoi obiettivi guidano ogni decisione verso la soluzione più adatta.'
              },
              {
                title: 'Eccellenza Tecnica',
                description: 'Competenze raffinate attraverso anni di formazione internazionale e aggiornamento continuo per offrire risultati naturali, armoniosi e duraturi.'
              }
            ].map((value, idx) => (
              <div
                key={idx}
                id={`value-${idx}`}
                data-animate
                className={`transition-all duration-700 ${
                  isVisible[`value-${idx}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section - Stats Style */}
      <section className="py-20 md:py-32 px-6 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-12 md:mb-20">La mia esperienza internazionale</h2>
          
          <div className="grid md:grid-cols-3 gap-16">
            <div className="pl-0">
              <div className="text-6xl font-bold text-gray-900 mb-3">5+</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Paesi di Formazione</h3>
              <p className="text-gray-600">Ho studiato e lavorato a fianco di chirurghi plastici di rilievo in Corea, Spagna, Turchia, Taiwan e Italia, assorbendo tecniche e approcci diversi.</p>
            </div>
            
            <div className="pl-0">
              <div className="text-6xl font-bold text-gray-900 mb-3">_</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Università di Firenze</h3>
              <p className="text-gray-600">Specializzazione in Chirurgia Plastica, Ricostruttiva ed Estetica presso un centro d'eccellenza riconosciuto per la qualità della formazione.</p>
            </div>
            
            <div className="pl-0">
              <div className="text-6xl font-bold text-gray-900 mb-3">2</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Anime della Chirurgia</h3>
              <p className="text-gray-600">Chirurgia ricostruttiva ed estetica condividono la stessa matrice: restituire integrità, equilibrio e armonia, rispettando sempre la funzione.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Minimal Dark */}
      <section id="contatti" className="py-20 md:py-32 px-6 bg-blue-500 text-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-center">Inizia il tuo percorso</h2>
          <p className="text-xl text-blue-100 mb-12 text-center">
            Dalla consulenza alla soluzione, ogni passo è pensato per te
          </p>
          
          {/* Contact Info */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <a 
              href="tel:+393334455667"
              className="flex items-center gap-3 text-white hover:text-blue-100 transition-colors"
            >
              <Phone size={20} />
              <span>+39 333 445 5667</span>
            </a>
            <a 
              href="mailto:info@aliceandreoli.com"
              className="flex items-center gap-3 text-white hover:text-blue-100 transition-colors"
            >
              <Mail size={20} />
              <span>info@aliceandreoli.com</span>
            </a>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-2xl font-semibold mb-6 text-left md:text-center">Scrivimi</h3>
            <form className="space-y-4 max-w-2xl mx-auto">
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  La tua email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="tua@email.com"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                  required
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Il tuo messaggio
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Scrivi qui il tuo messaggio..."
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-blue-100 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all resize-none"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full px-8 py-4 bg-white text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-all duration-200 flex items-center justify-center gap-2"
              >
                Invia Messaggio
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-20 md:py-32 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">Approfondimenti</h2>
          <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Scopri articoli, aggiornamenti e riflessioni sulla chirurgia plastica e il benessere
          </p>
          
          <a 
            href="/blog"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-all duration-200"
          >
            Vai al mio blog
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Footer - Clean Minimal */}
      <footer className="py-12 px-6 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-gray-600 order-2 md:order-1 text-center md:text-left">
              <p className="font-semibold text-gray-900 mb-1">Dottoressa Alice Letizia Andreoli</p>
              <p className="text-sm">P.IVA 07149650488</p>
            </div>
            
            <div className="text-center order-1 md:order-2">
              <p className="text-sm text-gray-600 mb-3">Segui la mia attività su:</p>
              <div className="flex items-center gap-3">
                <a href="https://www.instagram.com/blu_alis/" target="_blank" rel="noopener noreferrer" className="text-gray-900 hover:text-purple-600 transition-colors font-medium text-sm">
                  FACEBOOK
                </a>
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                <a href="https://www.instagram.com/blu_alis/" target="_blank" rel="noopener noreferrer" className="text-gray-900 hover:text-purple-600 transition-colors font-medium text-sm">
                  INSTAGRAM
                </a>
              </div>
            </div>
            
            <div className="order-3">
              <a href="#" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                Privacy & Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
