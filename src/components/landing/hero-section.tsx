"use client";
import React from 'react';
import { Icon, Starburst, useReveal, WaxSeal } from './landing-ui';
import { DashboardMock } from './landing-mockups';

export function S1Hero() {
  const ref = useReveal();
  return (
    <section id="top" className="pt-[72px] pb-[120px] max-md:pb-[72px] relative overflow-hidden bg-white" ref={ref}>

      {/* Background Modern Blobs */}
      <div className="absolute top-[-10%] left-[-5%] w-[45%] h-[60%] bg-[#ce5a4e] rounded-full mix-blend-multiply filter blur-[140px] opacity-30 pointer-events-none" />
      <div className="absolute top-[10%] right-[-10%] w-[40%] h-[50%] bg-[#ffa364] rounded-full mix-blend-multiply filter blur-[140px] opacity-30 pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px] relative z-10">
        <div className="grid grid-cols-[1.05fr_1fr] gap-[72px] items-center max-[960px]:grid-cols-1 max-[960px]:gap-12">
          <div>
            <div className="reveal">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-rule text-ink-soft font-sans text-[11px] font-medium tracking-[0.18em] uppercase mb-7 bg-white/50 backdrop-blur-sm">
                <span className="w-[5px] h-[5px] rounded-full bg-[#ce5a4e] inline-block" />
                Ideal para bodas · XV años · eventos especiales
              </span>
            </div>
            <h1 className="font-serif font-normal text-[clamp(44px,6.2vw,92px)] leading-[0.98] tracking-[-0.02em] text-balance reveal d1">
              El sistema que organiza a tus invitados y controla <em className="italic font-medium text-[#ce5a4e] whitespace-nowrap">quién entra</em> a tu evento.
            </h1>
            <p className="mt-7 text-[19px] text-ink-soft max-w-[52ch] leading-relaxed reveal d2">
              Confirmaciones, códigos únicos y acceso con QR. Todo en un solo panel — sin revisar WhatsApp a media noche.
            </p>
            <div className="mt-9 flex gap-4 flex-wrap items-center reveal d3">

              {/* CTA PRINCIPAL: Mismo color que el texto destacado, texto blanco, sombra de color y animación suave */}
              <a className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-medium text-[15px] tracking-wide bg-[#ce5a4e] text-white hover:bg-[#ba4c41] shadow-[0_8px_20px_-6px_rgba(206,90,78,0.5)] hover:shadow-[0_12px_20px_-8px_rgba(206,90,78,0.6)] transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap" href="#cta-final">
                Organizar mis invitados <span className="inline-block transition-transform duration-300 group-hover:translate-x-1"><Icon.arrow size={15} /></span>
              </a>

              {/* CTA SECUNDARIO: Neutro para no competir con el principal */}
              <a className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full text-[15px] font-medium border border-rule/80 text-ink-soft hover:text-ink hover:border-rule hover:bg-cream-soft transition-all duration-300 hover:-translate-y-px bg-white/50 backdrop-blur-sm" href="#solucion">
                Ver cómo funciona
              </a>

            </div>
            <div className="mt-11 flex gap-7 flex-wrap pt-6 border-t border-rule reveal d4">
              {[
                { icon: <Icon.qr size={14} />, label: 'QR · Recepción' },
                { icon: <Icon.whatsapp size={14} />, label: 'WhatsApp' },
                { icon: <Icon.excel size={14} />, label: 'Excel · Lista' },
              ].map((b, i) => (
                <div key={i} className="flex items-center gap-2.5 text-[12px] tracking-[0.14em] uppercase text-ink-soft font-medium">
                  <span className="w-[28px] h-[28px] rounded-full bg-white border border-rule shadow-sm text-ink flex items-center justify-center text-[12px]">{b.icon}</span>
                  {b.label}
                </div>
              ))}
            </div>
          </div>

          {/* Right visual */}
          <div className="relative aspect-[5/6] max-h-[680px] reveal d2">
            <div className="absolute bg-cream-card p-5 pb-[60px] border border-rule-soft shadow-xl transition-transform duration-[600ms] ease-[cubic-bezier(.2,.8,.2,1)] hover:rotate-[-1deg] hover:-translate-y-1"
              style={{ top: '2%', left: '2%', width: '48%', zIndex: 2, transform: 'rotate(-2.5deg)' }}>
              <div className="aspect-[3/4] bg-cream-soft border border-rule flex items-center justify-center relative overflow-hidden"
                style={{ background: 'repeating-linear-gradient(135deg,transparent 0 9px,rgba(26,22,20,0.04) 9px 10px), var(--color-cream-soft)' }}>
                <span className="font-mono text-[11px] tracking-[0.15em] text-muted uppercase text-center px-3.5 py-2.5 bg-cream-card border border-rule max-w-[80%]">foto de boda · pareja · B/W</span>
              </div>
              <div className="absolute bottom-3.5 left-0 right-0 text-center font-script text-[22px] text-[#ce5a4e]">Luisa & Edgar</div>
            </div>
            <div className="absolute bg-white rounded-[14px] border border-rule shadow-2xl overflow-hidden"
              style={{ left: '32%', width: '68%', height: '88%', top: '8%', transform: 'rotate(1deg)' }}>
              <DashboardMock />
            </div>
            <div className="absolute z-[3]" style={{ top: '4%', right: '2%' }}>
              <WaxSeal size="md" letter="e" />
            </div>
            <div className="absolute z-[3]" style={{ bottom: '12%', left: '6%' }}>
              <Starburst size={22} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}