"use client";
import React, { useState, useEffect } from 'react';
import { Icon } from './landing-ui';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${scrolled
          ? 'bg-white/85 backdrop-blur-xl backdrop-saturate-150 border-b border-[#ce5a4e]/10 shadow-[0_10px_30px_-15px_rgba(0,0,0,0.08)] py-3.5'
          : 'bg-transparent border-b border-transparent py-6'
        }`}
    >
      <div className="flex items-center justify-between px-10 max-w-[1400px] mx-auto gap-5 max-md:px-[22px]">

        {/* Logo Modernizado con Punto Naranja */}
        <a href="#top" className="font-sans font-semibold text-[22px] tracking-tight text-ink inline-flex items-baseline transition-transform hover:scale-105 origin-left" aria-label="Evento Clic">
          evento<span className="font-serif italic font-medium">clic</span><span className="text-[#ffa364] drop-shadow-sm">.</span>com
        </a>

        {/* Links con Efecto Hover Gradiente Naranja/Terracota */}
        <div className="hidden md:flex gap-9 text-[14.5px] font-medium text-ink-soft">
          {[
            { href: '#como', label: 'Cómo funciona' },
            { href: '#paquetes', label: 'Paquetes' },
            { href: '#invitaciones', label: 'Catálogo' },
            { href: '#faq', label: 'Preguntas' },
          ].map(l => (
            <a
              key={l.href}
              href={l.href}
              className="group relative py-1.5 hover:text-ink transition-colors duration-300"
            >
              {l.label}
              {/* Línea animada: Crece de izquierda a derecha */}
              <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-gradient-to-r from-[#ce5a4e] to-[#ffa364] scale-x-0 origin-right transition-transform duration-300 ease-out group-hover:scale-x-100 group-hover:origin-left rounded-full" />
            </a>
          ))}
        </div>

        {/* CTA - Botón Premium con Flecha que cambia a Naranja */}
        <div className="flex gap-2.5 items-center">
          <a
            className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full font-medium text-[14px] tracking-wide bg-[#ce5a4e] text-white shadow-[0_8px_20px_-6px_rgba(206,90,78,0.4)] hover:shadow-[0_12px_25px_-8px_rgba(206,90,78,0.5)] transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap overflow-hidden relative"
            href="#cta-final"
          >
            {/* Fondo de hover ligeramente más vibrante */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#ce5a4e] to-[#c74c3e] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <span className="relative z-10">Organizar mis invitados</span>

            <span className="relative z-10 inline-block transition-all duration-300 group-hover:translate-x-1 text-white group-hover:text-[#ffa364]">
              <Icon.arrow size={14} />
            </span>
          </a>
        </div>

      </div>
    </nav>
  );
}