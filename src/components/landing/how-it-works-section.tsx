"use client";
import React from 'react';
import { Icon, useReveal } from './landing-ui';
import { MiniExcelImport, MiniWhatsApp, MiniLiveFeed } from './landing-mockups';

/* S6 — 3 steps how it works */
export function S6HowItWorks() {
  const ref = useReveal();
  return (
    <section id="como" className="py-[120px] max-md:py-[72px] relative" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px]">
        <div className="grid gap-[18px] mb-14">
          <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-wine inline-flex items-center gap-2.5 reveal">
            <span className="w-7 h-px bg-current inline-block" />Tres pasos
          </span>
          <h2 className="font-serif font-normal text-[clamp(34px,4.4vw,64px)] leading-[1.02] tracking-tight text-balance reveal d1">
            Organizar tus invitados es <span className="italic font-medium">más fácil</span> de lo que imaginas.
          </h2>
          <p className="text-[18px] text-ink-soft max-w-[60ch] text-pretty reveal d2">
            Desde que cargas tu lista hasta que escaneas el último QR en la entrada de tu evento.
          </p>
        </div>

        <div className="grid grid-cols-3 border-t border-rule mt-14 max-[820px]:grid-cols-1">
          {[
            { n: '1', t: 'Importa tu lista', d: 'Sube tu Excel o escribe los nombres directamente. Nosotros te ayudamos si lo prefieres.', M: MiniExcelImport },
            { n: '2', t: 'Envía tu invitación', d: 'Comparte el link por WhatsApp. Cada invitado recibe su código único automáticamente.', M: MiniWhatsApp },
            { n: '3', t: 'Ve las confirmaciones en vivo', d: 'Cada confirmación aparece al instante en tu Centro de Control. Listas, mesas, menús.', M: MiniLiveFeed },
          ].map((s, i) => {
            const Mini = s.M;
            return (
              <div key={i} className={`py-[38px] px-[30px] border-r border-b border-rule bg-cream-card relative last:border-r-0 max-[820px]:border-r-0 reveal d${i + 1}`}>
                <div className="font-serif italic text-[64px] leading-none text-wine mb-[18px]">{s.n}</div>
                <div className="font-serif text-[26px] mb-2.5">{s.t}</div>
                <div className="text-sm text-ink-soft leading-relaxed">{s.d}</div>
                <div className="mt-[22px] aspect-[16/10]"><Mini /></div>
              </div>
            );
          })}
        </div>

        <div className="mt-9 py-[22px] px-[26px] bg-cream-soft border-l-2 border-wine text-[15px] text-ink-soft max-w-[70ch] italic font-serif reveal">
          Tus invitados <b className="font-sans not-italic font-medium">no necesitan descargar ninguna aplicación.</b> Confirman desde su WhatsApp o desde un link — como si fuera un mensaje normal. Hasta los abuelos.
        </div>
      </div>
    </section>
  );
}

/* S7 — bifurcation */
export function S7Bifurcation({ choice, setChoice }: { choice: string | null; setChoice: (v: string | null) => void }) {
  const ref = useReveal();

  // Colores definidos
  const colorTerracotta = 'var(--color-terracotta, #8a3c2e)';
  const colorTerracottaLight = 'rgba(138, 60, 46, 0.06)'; // Naranja tenue para estados inactivos/default
  const colorWhite = '#ffffff';

  return (
    <section id="paquetes" className="py-[120px] pb-10 max-md:py-[72px] max-md:pb-10 relative" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px]">
        <div className="grid gap-[18px] mb-10 text-center justify-items-center">
          <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-wine reveal">Antes que nada</span>
          <h2 className="font-serif font-normal text-[clamp(34px,4.4vw,64px)] leading-[1.02] tracking-tight text-center max-w-[20ch] mx-auto reveal d1">
            Elige según <span className="italic font-medium">lo que necesitas.</span>
          </h2>
          <p className="text-[18px] text-ink-soft text-center mx-auto reveal d2">
            Dos caminos. Te mostramos solo los paquetes que aplican a tu caso.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-6 mt-14 max-[820px]:grid-cols-1">
          {/* TARJETA A */}
          <div className="reveal d1 h-full">
            {/* Usamos <div> en lugar de <button> para arreglar el problema del padding */}
            <div
              role="button"
              tabIndex={0}
              onClick={() => setChoice('A')}
              className={`w-full h-full p-8 md:p-10 text-left cursor-pointer transition-all duration-[300ms] relative flex flex-col min-h-[260px] rounded-2xl outline-none
                ${choice === 'A'
                  ? 'shadow-[0_8px_30px_rgba(138,60,46,0.25)] scale-[1.02] z-10'
                  : choice === 'B'
                    ? 'opacity-60 hover:opacity-100 scale-[0.98]'
                    : 'hover:-translate-y-1 hover:shadow-md'}`}
              style={{
                backgroundColor: choice === 'A' ? colorTerracotta : colorTerracottaLight,
                border: `2px solid ${choice === 'A' ? colorTerracotta : 'rgba(138,60,46,0.1)'}`,
                color: choice === 'A' ? colorWhite : 'var(--color-ink)',
              }}
            >
              <div
                className="font-serif italic text-[22px] mb-[18px] transition-colors"
                style={{ color: choice === 'A' ? 'rgba(255,255,255,0.8)' : colorTerracotta }}
              >
                A —
              </div>
              <div className="font-serif text-[clamp(24px,2.2vw,32px)] leading-[1.15] font-normal mb-[18px]">
                Ya tengo invitación.<br />
                <span
                  className="transition-colors"
                  style={{ color: choice === 'A' ? 'rgba(255,255,255,0.9)' : 'var(--color-ink-soft)' }}
                >
                  Solo necesito organizar mis invitados.
                </span>
              </div>

              <div
                className="mt-auto pt-[22px] text-[12px] tracking-[0.14em] uppercase transition-colors"
                style={{
                  borderTop: `1px solid ${choice === 'A' ? 'rgba(255,255,255,0.3)' : 'rgba(138,60,46,0.2)'}`,
                  color: choice === 'A' ? colorWhite : colorTerracotta
                }}
              >
                MUESTRA · ESENCIAL · CONTROL QR
              </div>

              {choice === 'A' && (
                <div
                  className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-md font-sans font-bold text-lg animate-in zoom-in duration-200"
                  style={{ backgroundColor: colorWhite, color: colorTerracotta }}
                >
                  ✓
                </div>
              )}
            </div>
          </div>

          {/* TARJETA B */}
          <div className="reveal d2 h-full">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setChoice('B')}
              className={`w-full h-full p-8 md:p-10 text-left cursor-pointer transition-all duration-[300ms] relative flex flex-col min-h-[260px] rounded-2xl outline-none
                ${choice === 'B'
                  ? 'shadow-[0_8px_30px_rgba(138,60,46,0.25)] scale-[1.02] z-10'
                  : choice === 'A'
                    ? 'opacity-60 hover:opacity-100 scale-[0.98]'
                    : 'hover:-translate-y-1 hover:shadow-md'}`}
              style={{
                backgroundColor: choice === 'B' ? colorTerracotta : colorTerracottaLight,
                border: `2px solid ${choice === 'B' ? colorTerracotta : 'rgba(138,60,46,0.1)'}`,
                color: choice === 'B' ? colorWhite : 'var(--color-ink)',
              }}
            >
              <div
                className="font-serif italic text-[22px] mb-[18px] transition-colors"
                style={{ color: choice === 'B' ? 'rgba(255,255,255,0.8)' : colorTerracotta }}
              >
                B —
              </div>
              <div className="font-serif text-[clamp(24px,2.2vw,32px)] leading-[1.15] font-normal mb-[18px]">
                Quiero invitación digital<br />
                <span
                  className="transition-colors"
                  style={{ color: choice === 'B' ? 'rgba(255,255,255,0.9)' : 'var(--color-ink-soft)' }}
                >
                  + organización de invitados.
                </span>
              </div>

              <div
                className="mt-auto pt-[22px] text-[12px] tracking-[0.14em] uppercase transition-colors"
                style={{
                  borderTop: `1px solid ${choice === 'B' ? 'rgba(255,255,255,0.3)' : 'rgba(138,60,46,0.2)'}`,
                  color: choice === 'B' ? colorWhite : colorTerracotta
                }}
              >
                MUESTRA · ESENCIAL · PREMIUM · ELITE
              </div>

              {choice === 'B' && (
                <div
                  className="absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center shadow-md font-sans font-bold text-lg animate-in zoom-in duration-200"
                  style={{ backgroundColor: colorWhite, color: colorTerracotta }}
                >
                  ✓
                </div>
              )}
            </div>
          </div>
        </div>

        {choice && (
          <div
            className="text-center mt-9 font-serif italic text-[17px] transition-opacity duration-500 animate-in fade-in"
            style={{ color: colorTerracotta }}
          >
            ✷ Mostrando los paquetes para tu caso ·{' '}
            <button className="inline-flex items-center text-sm not-italic font-sans border-b border-current pb-1 transition-colors hover:text-ink" onClick={() => setChoice(null)}>
              ver todos
            </button>
          </div>
        )}
      </div>
    </section>
  );
}