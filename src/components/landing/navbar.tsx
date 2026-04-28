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

  // He movido las clases de Tailwind aquí para que sea más fácil de leer y modificar
  const buttonBaseClasses = "inline-flex items-center gap-2.5 px-[22px] py-3.5 rounded-full font-medium text-sm tracking-wide transition-all duration-150 hover:-translate-y-px whitespace-nowrap";

  // Aquí están los nuevos colores de terracota. Usamos clases que definiremos en el CSS.
  const buttonColorClasses = "bg-terracotta text-cream hover:bg-terracotta-light";

  return (
    <nav className={`sticky top-0 z-40 backdrop-blur-md backdrop-saturate-[180%] transition-[border-color] duration-200 ${scrolled ? 'border-b border-rule' : 'border-b border-transparent'}`}
      style={{ background: 'color-mix(in srgb, var(--color-cream) 92%, transparent)' }}>
      <div className="flex items-center justify-between px-10 py-[18px] max-w-[1400px] mx-auto gap-5 max-md:px-[22px] max-md:py-3.5">
        {/* Logo */}
        <a href="#top" className="font-sans font-semibold text-xl tracking-tight text-ink inline-flex items-baseline" aria-label="Evento Clic">
          evento<span className="font-serif italic font-medium">clic</span><span className="text-wine">.</span>com
        </a>
        {/* Links */}
        <div className="hidden md:flex gap-[34px] text-sm text-ink">
          {[
            { href: '#como', label: 'Cómo funciona' },
            { href: '#paquetes', label: 'Paquetes' },
            { href: '#invitaciones', label: 'Invitaciones' },
            { href: '#faq', label: 'Preguntas' },
          ].map(l => (
            <a key={l.href} href={l.href}
              className="relative py-1.5 after:absolute after:left-0 after:right-0 after:bottom-0 after:h-px after:bg-ink after:scale-x-0 after:origin-left after:transition-transform after:duration-[240ms] hover:after:scale-x-100">
              {l.label}
            </a>
          ))}
        </div>
        {/* CTA - MODIFICADO AQUÍ */}
        <div className="flex gap-2.5 items-center">
          <a className={`${buttonBaseClasses} ${buttonColorClasses}`}
            href="#cta-final">
            Organizar mis invitados <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"><Icon.arrow size={14} /></span>
          </a>
        </div>
      </div>
    </nav>
  );
}