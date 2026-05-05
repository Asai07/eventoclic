"use client";
import React from 'react';
import { Icon, useReveal } from './landing-ui';

/* S6 — 3 steps how it works (Diseño Editorial Zig-Zag - Nivel Awwwards) */
export function S6HowItWorks() {
  const ref = useReveal();

  const steps = [
    {
      n: '01',
      t: 'Importa tu lista',
      d: 'Sube tu Excel o escribe los nombres directamente. Nosotros te ayudamos si lo prefieres.',
      img: '/5.png'
    },
    {
      n: '02',
      t: 'Envía tu invitación',
      d: 'Comparte el link por WhatsApp. Cada invitado recibe su código único automáticamente.',
      img: '/6.png'
    },
    {
      n: '03',
      t: 'Ve las confirmaciones en vivo',
      d: 'Cada confirmación aparece al instante en tu Centro de Control. Listas, mesas, menús.',
      img: '/7.png'
    },
  ];

  return (
    <section id="como" className="py-[140px] max-md:py-[80px] relative bg-white overflow-hidden" ref={ref}>

      {/* Neblina de color de fondo premium (Efecto Awwwards) */}
      <div className="absolute top-[10%] left-[-15%] w-[50%] h-[50%] bg-[#ffa364] rounded-full mix-blend-multiply filter blur-[150px] opacity-[0.08] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-15%] w-[50%] h-[50%] bg-[#ce5a4e] rounded-full mix-blend-multiply filter blur-[150px] opacity-[0.08] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px] relative z-10">

        {/* Encabezado Editorial */}
        <div className="grid gap-[18px] mb-[120px] max-w-[800px]">
          <div className="reveal">
            <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-[#ce5a4e] inline-flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#ce5a4e] inline-block rounded-full" />Tres simples pasos
            </span>
          </div>
          <h2 className="font-serif font-normal text-[clamp(38px,5vw,72px)] leading-[1.02] tracking-tight text-balance reveal d1 text-ink">
            Organizar a tus invitados es <span className="italic font-medium text-[#ce5a4e]">más fácil</span> de lo que imaginas.
          </h2>
          <p className="text-[20px] text-ink-soft max-w-[54ch] text-pretty reveal d2 mt-2">
            Desde que cargas tu lista hasta que escaneas el último QR en la entrada de tu evento. Todo fluye sin esfuerzo.
          </p>
        </div>

        {/* Pasos en Zig-Zag Alternado */}
        <div className="flex flex-col gap-[160px] max-md:gap-[100px]">
          {steps.map((s, i) => {
            const isEven = i % 2 !== 0;
            return (
              <div key={i} className="grid grid-cols-[1fr_1.1fr] gap-20 max-[960px]:grid-cols-1 items-center group">

                {/* Contenido de Texto - Se alterna el orden */}
                <div className={`reveal d${i + 1} flex flex-col items-start ${isEven ? 'order-2 max-[960px]:order-2' : 'order-1 max-[960px]:order-2'}`}>
                  <div className="font-serif italic text-[100px] max-md:text-[72px] leading-none text-[#ffa364] mb-8 drop-shadow-sm transition-transform duration-700 group-hover:-translate-y-3">
                    {s.n}
                  </div>
                  <h3 className="font-serif text-[42px] max-md:text-[34px] leading-[1.1] text-ink mb-6">
                    {s.t}
                  </h3>
                  <p className="text-[21px] text-ink-soft leading-relaxed max-w-[42ch]">
                    {s.d}
                  </p>
                </div>

                {/* Imagen con Profundidad 3D - Se alterna el orden */}
                <div className={`reveal d${i + 1} perspective-1000 ${isEven ? 'order-1 max-[960px]:order-1' : 'order-2 max-[960px]:order-1'}`}>
                  <div className="relative rounded-[2.5rem] overflow-hidden shadow-[0_30px_70px_-15px_rgba(0,0,0,0.12)] transition-all duration-[900ms] group-hover:shadow-[0_45px_90px_-20px_rgba(206,90,78,0.25)] group-hover:-translate-y-3">
                    <img
                      src={s.img}
                      alt={s.t}
                      className="w-full h-auto object-cover transform transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 border border-black/5 rounded-[2.5rem] pointer-events-none" />
                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Banner Editorial de Cierre */}
        <div className="mt-[160px] max-md:mt-[100px] reveal d3">
          <div className="py-[60px] px-[80px] max-md:px-[30px] bg-[#fffcf9] rounded-[3rem] border border-[#ce5a4e]/10 shadow-[0_25px_50px_-20px_rgba(206,90,78,0.08)] relative overflow-hidden group text-center">

            <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-[#ce5a4e] transition-all duration-700 group-hover:w-4" />

            <div className="text-[24px] max-md:text-[20px] text-ink-soft max-w-[68ch] mx-auto italic font-serif leading-relaxed">
              Tus invitados <b className="font-sans not-italic font-semibold text-[#ce5a4e]">no necesitan descargar ninguna aplicación.</b> Confirman desde su WhatsApp o desde un link — como si fuera un mensaje normal. Hasta los abuelos pueden hacerlo.
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

/* S7 — bifurcation (Actualizado 100% a la paleta Terracotta #ce5a4e) */
export function S7Bifurcation({ choice, setChoice }: { choice: string | null; setChoice: (v: string | null) => void }) {
  const ref = useReveal();

  const colorTerracotta = '#ce5a4e';
  const colorTerracottaLight = 'rgba(206, 90, 78, 0.05)';
  const colorWhite = '#ffffff';

  return (
    <section id="paquetes" className="py-[140px] pb-24 max-md:py-[80px] relative bg-white" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px]">

        <div className="grid gap-[18px] mb-20 text-center justify-items-center">
          <div className="reveal">
            <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-[#ce5a4e] inline-flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#ce5a4e] inline-block rounded-full" />Antes de continuar
            </span>
          </div>
          <h2 className="font-serif font-normal text-[clamp(38px,5vw,68px)] leading-[1.02] tracking-tight text-center max-w-[20ch] mx-auto reveal d1 text-ink">
            Elige el camino que <span className="italic font-medium text-[#ce5a4e]">mejor se adapte a ti.</span>
          </h2>
          <p className="text-[21px] text-ink-soft text-center mx-auto reveal d2 mt-2">
            Te mostraremos únicamente los paquetes que resuelven tu necesidad.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-10 mt-16 max-[820px]:grid-cols-1">
          {/* OPCIÓN A */}
          <div className="reveal d1 h-full">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setChoice('A')}
              className={`w-full h-full p-12 text-left cursor-pointer transition-all duration-[500ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] relative flex flex-col min-h-[340px] rounded-[2.5rem] outline-none
                ${choice === 'A'
                  ? 'shadow-[0_30px_60px_-12px_rgba(206,90,78,0.35)] scale-[1.03] z-10'
                  : choice === 'B'
                    ? 'opacity-40 hover:opacity-80 scale-[0.97]'
                    : 'hover:-translate-y-3 hover:shadow-[0_25px_50px_-15px_rgba(206,90,78,0.18)]'}`}
              style={{
                backgroundColor: choice === 'A' ? colorTerracotta : colorTerracottaLight,
                border: `2px solid ${choice === 'A' ? colorTerracotta : 'rgba(206,90,78,0.12)'}`,
                color: choice === 'A' ? colorWhite : 'var(--color-ink)',
              }}
            >
              <div
                className="font-serif italic text-[30px] mb-6 transition-colors"
                style={{ color: choice === 'A' ? 'rgba(255,255,255,0.9)' : colorTerracotta }}
              >
                A —
              </div>
              <div className="font-serif text-[clamp(28px,2.5vw,38px)] leading-[1.15] font-normal mb-6">
                Ya cuento con invitación.<br />
                <span
                  className="transition-colors mt-2 block opacity-80"
                  style={{ color: choice === 'A' ? colorWhite : 'var(--color-ink-soft)' }}
                >
                  Busco automatizar y organizar a mis invitados.
                </span>
              </div>

              <div
                className="mt-auto pt-8 text-[13px] tracking-[0.18em] uppercase transition-colors font-semibold"
                style={{
                  borderTop: `1px solid ${choice === 'A' ? 'rgba(255,255,255,0.3)' : 'rgba(206,90,78,0.2)'}`,
                  color: choice === 'A' ? colorWhite : colorTerracotta
                }}
              >
                MUESTRA · ESENCIAL · CONTROL QR
              </div>

              {choice === 'A' && (
                <div
                  className="absolute -top-5 -right-5 w-12 h-12 rounded-full flex items-center justify-center shadow-xl font-sans font-bold text-2xl animate-in zoom-in duration-300"
                  style={{ backgroundColor: colorWhite, color: colorTerracotta }}
                >
                  ✓
                </div>
              )}
            </div>
          </div>

          {/* OPCIÓN B */}
          <div className="reveal d2 h-full">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setChoice('B')}
              className={`w-full h-full p-12 text-left cursor-pointer transition-all duration-[500ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] relative flex flex-col min-h-[340px] rounded-[2.5rem] outline-none
                ${choice === 'B'
                  ? 'shadow-[0_30px_60px_-12px_rgba(206,90,78,0.35)] scale-[1.03] z-10'
                  : choice === 'A'
                    ? 'opacity-40 hover:opacity-80 scale-[0.97]'
                    : 'hover:-translate-y-3 hover:shadow-[0_25px_50px_-15px_rgba(206,90,78,0.18)]'}`}
              style={{
                backgroundColor: choice === 'B' ? colorTerracotta : colorTerracottaLight,
                border: `2px solid ${choice === 'B' ? colorTerracotta : 'rgba(206,90,78,0.12)'}`,
                color: choice === 'B' ? colorWhite : 'var(--color-ink)',
              }}
            >
              <div
                className="font-serif italic text-[30px] mb-6 transition-colors"
                style={{ color: choice === 'B' ? 'rgba(255,255,255,0.9)' : colorTerracotta }}
              >
                B —
              </div>
              <div className="font-serif text-[clamp(28px,2.5vw,38px)] leading-[1.15] font-normal mb-6">
                Deseo invitación digital<br />
                <span
                  className="transition-colors mt-2 block opacity-80"
                  style={{ color: choice === 'B' ? colorWhite : 'var(--color-ink-soft)' }}
                >
                  + sistema de organización de invitados.
                </span>
              </div>

              <div
                className="mt-auto pt-8 text-[13px] tracking-[0.18em] uppercase transition-colors font-semibold"
                style={{
                  borderTop: `1px solid ${choice === 'B' ? 'rgba(255,255,255,0.3)' : 'rgba(206,90,78,0.2)'}`,
                  color: choice === 'B' ? colorWhite : colorTerracotta
                }}
              >
                MUESTRA · ESENCIAL · PREMIUM · ELITE
              </div>

              {choice === 'B' && (
                <div
                  className="absolute -top-5 -right-5 w-12 h-12 rounded-full flex items-center justify-center shadow-xl font-sans font-bold text-2xl animate-in zoom-in duration-300"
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
            className="text-center mt-16 font-serif italic text-[20px] transition-opacity duration-700 animate-in fade-in flex flex-col items-center gap-4"
            style={{ color: colorTerracotta }}
          >
            <span>✷ Personalizando paquetes para tu caso</span>
            <button className="inline-flex items-center text-[16px] not-italic font-sans font-medium px-6 py-2.5 rounded-full border border-[#ce5a4e]/30 bg-[#ce5a4e]/5 hover:bg-[#ce5a4e]/10 transition-colors" onClick={() => setChoice(null)}>
              Ver todos los servicios
            </button>
          </div>
        )}
      </div>
    </section>
  );
}