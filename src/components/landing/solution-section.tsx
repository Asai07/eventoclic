"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Icon, useReveal } from './landing-ui';
import { QRGraphic } from './landing-mockups';

/* S4 — solution / 4 cards (Diseño Awwwards Libre con Efecto 3D en PNGs) */
export function S4Solution() {
  const ref = useReveal();
  const cards = [
    {
      n: '01',
      t: 'Código único por invitado',
      d: 'Cada familia o persona recibe un código irrepetible. Se acabaron los "¿quién era este número?".',
      imgSrc: '/1.png'
    },
    {
      n: '02',
      t: 'Pases estrictamente limitados',
      d: 'Si invitaste a 3, confirman hasta 3. Sin sorpresas ni acompañantes imprevistos.',
      imgSrc: '/2.png'
    },
    {
      n: '03',
      t: 'Centro de Control en vivo',
      d: 'Confirmados, pendientes, menús, mesas. Todo actualizado al segundo.',
      imgSrc: '/3.png'
    },
    {
      n: '04',
      t: 'Acceso con QR el día del evento',
      d: 'Cada invitado presenta su ticket, tú validas en segundos. Solo entran quienes invitaste.',
      imgSrc: '/4.png'
    },
  ];

  return (
    <section id="solucion" className="py-[140px] max-md:py-[80px] relative bg-[#fffcf9]" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px]">
        <div className="grid gap-[18px] mb-24 text-center flex flex-col items-center">
          <div className="reveal flex justify-center">
            <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-[#ce5a4e] inline-flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#ce5a4e] inline-block rounded-full" />El sistema
              <span className="w-8 h-[2px] bg-[#ce5a4e] inline-block rounded-full" />
            </span>
          </div>
          <h2 className="font-serif font-normal text-[clamp(38px,5vw,72px)] leading-[1.05] tracking-tight text-balance reveal d1 max-w-[20ch] mx-auto mt-4">
            El <span className="italic font-medium text-[#ce5a4e]">Centro de Control</span> que te dice exactamente qué está pasando.
          </h2>
          <p className="text-[20px] text-ink-soft max-w-[54ch] text-pretty reveal d2 mx-auto mt-6">
            Códigos únicos, confirmaciones automáticas y acceso con QR. Todo actualizado en tiempo real — desde tu celular o tu laptop.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-20 gap-y-28 max-[960px]:grid-cols-1">
          {cards.map((c, i) => (
            <div key={i} className={`group flex flex-col items-start reveal d${i}`}>

              <div className="flex items-center gap-6 mb-5">
                <span className="font-serif italic text-[46px] text-[#ffa364] leading-none drop-shadow-sm transition-transform duration-500 group-hover:-translate-y-1">{c.n}</span>
                <div className="h-px w-16 bg-gradient-to-r from-[#ce5a4e]/40 to-transparent" />
              </div>

              <h3 className="font-serif text-[34px] leading-[1.15] mb-4 text-ink">{c.t}</h3>

              <p className="text-[19px] text-ink-soft mb-6 leading-relaxed max-w-[48ch]">{c.d}</p>

              <div className="relative w-full mt-2 perspective-[1000px]">
                <img
                  src={c.imgSrc}
                  alt={c.t}
                  className="w-full max-w-[540px] h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.08)] transition-all duration-[700ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-[1.03] group-hover:-translate-y-3 group-hover:drop-shadow-[0_25px_45px_rgba(206,90,78,0.18)] origin-bottom"
                />
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

/* S5 — QR day reception (ACTUALIZADO: Interacción Bidireccional de Fondo) */
export function S5QRDay() {
  const revealRef = useReveal();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  // Observador que detecta el scroll en AMBAS direcciones
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Esto hace que se active al bajar y se desactive al subir
        setInView(entry.isIntersecting);
      },
      { threshold: 0.35 } // Se activa cuando el 35% de la sección es visible
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="text-white py-[140px] max-md:py-[80px] overflow-hidden relative rounded-[2.5rem] mx-4 my-10 max-md:mx-2 shadow-2xl group transition-all duration-[1000ms]">

      <style>{`
        @keyframes smoothGradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animated-orange-bg {
          background: linear-gradient(-45deg, #ffa364, #ea580c, #ce5a4e, #ff8c42);
          background-size: 300% 300%;
          animation: smoothGradient 10s ease infinite;
        }
      `}</style>

      {/* 1. Fondo Base (El "otro color" al que vuelve cuando subes) */}
      <div className="absolute inset-0 bg-[#161616] transition-colors duration-[1500ms]"></div>

      {/* 2. Fondo Gradiente Naranja (Se "pinta" al bajar, se oculta al subir) */}
      <div className={`absolute inset-0 animated-orange-bg transition-opacity duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${inView ? 'opacity-100' : 'opacity-0'}`}></div>

      {/* 3. Texturas y luces superpuestas */}
      <div className="absolute inset-0 bg-black/10 mix-blend-overlay pointer-events-none"></div>
      <div className={`absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.25),transparent_60%)] pointer-events-none transition-opacity duration-[1500ms] ${inView ? 'opacity-100' : 'opacity-20'}`} />
      <div className={`absolute bottom-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.15),transparent_60%)] pointer-events-none transition-opacity duration-[1500ms] ${inView ? 'opacity-100' : 'opacity-20'}`} />

      {/* Contenido (Animaciones de texto) */}
      <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px] relative z-10" ref={revealRef}>
        <div className="grid grid-cols-[1.1fr_1fr] gap-20 items-center max-[960px]:grid-cols-1 max-[960px]:gap-16">

          <div className="reveal">
            <div className="mb-[20px]">
              <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-white/90 inline-flex items-center gap-3 drop-shadow-sm">
                <span className="w-8 h-[2px] bg-white/90 inline-block rounded-full" />Recepción con QR
              </span>
            </div>

            <h2 className="font-serif font-normal text-[clamp(36px,5vw,68px)] leading-[1.05] tracking-tight reveal d1 text-white drop-shadow-sm">
              Un gran evento también comienza con <em className="italic text-white font-medium">una gran bienvenida.</em>
            </h2>

            <p className="mt-8 text-[20px] max-w-[54ch] leading-relaxed reveal d2 text-white/90">
              El día de tu evento, cada invitado presenta su ticket con QR. Tú validas el acceso en segundos. <span className="text-white italic font-serif font-medium">Solo entran quienes tú invitaste.</span>
            </p>

            <div className="grid grid-cols-3 gap-8 mt-16 max-[720px]:grid-cols-1">
              {[
                { n: '1', t: 'El invitado recibe su ticket digital con QR al confirmar.' },
                { n: '2', t: 'En la entrada, tu equipo escanea con el modo recepción.' },
                { n: '3', t: 'Check-in validado: nombre, mesa y pases al instante.' },
              ].map((s, i) => (
                <div key={i} className={`pt-[20px] reveal d${i + 3} border-t border-white/30`}>
                  <div className="font-serif italic text-[42px] text-white mb-3 leading-none drop-shadow-sm">{s.n}</div>
                  <div className="text-[15px] leading-[1.5] text-white/90">{s.t}</div>
                </div>
              ))}
            </div>

            <div className="reveal d6 mt-16">
              <a className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-medium text-[15px] tracking-wide bg-white text-[#ce5a4e] hover:bg-cream-soft shadow-[0_10px_30px_-10px_rgba(0,0,0,0.3)] transition-all duration-300 hover:-translate-y-1 whitespace-nowrap" href="#cta-final">
                Organizar mis invitados <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5"><Icon.arrow size={15} /></span>
              </a>
            </div>
          </div>

          <div className="reveal d2 perspective-1000">
            <div className="relative aspect-[9/16] max-w-[380px] mx-auto rounded-[2rem] border border-white/20 overflow-hidden p-6 transition-transform duration-[1000ms] group-hover:rotate-y-3 group-hover:-rotate-x-2"
              style={{ background: 'linear-gradient(145deg, rgba(31,31,31,0.95), rgba(18,18,18,0.95))', backdropFilter: 'blur(10px)', boxShadow: '0 50px 100px -20px rgba(0,0,0,0.5)' }}>

              <div className="flex justify-between text-white/40 font-mono text-[11px] px-2 py-1 mb-8">
                <span>19:00</span><span>● ● ●</span>
              </div>

              <div className="bg-[#fffcf9] text-ink rounded-[1.5rem] p-[30px_24px] font-serif relative text-center shadow-2xl">
                <div className="absolute top-1/2 -left-3 w-6 h-6 rounded-full bg-[#1a1a1a] -translate-y-1/2 shadow-inner" />
                <div className="absolute top-1/2 -right-3 w-6 h-6 rounded-full bg-[#1a1a1a] -translate-y-1/2 shadow-inner" />

                <div className="font-mono text-[9px] tracking-[0.25em] text-[#ce5a4e] mb-2 font-semibold">EVENTOCLIC · TICKET DIGITAL</div>
                <div className="text-[28px] tracking-tight leading-none mb-1">Jesús Manuel</div>
                <div className="font-sans text-[11px] tracking-[0.18em] uppercase text-ink-soft my-3 font-medium">Familia Álvarez · 1 pase</div>
                <div className="font-serif italic text-[24px] text-[#ce5a4e] mt-4 mb-1">Luisa & Edgar</div>
                <div className="text-[11px] text-ink-soft mt-1 tracking-widest uppercase">27 · Septiembre · 2026</div>

                <div className="border-t-[2px] border-dashed border-[#ce5a4e]/20 my-6 -mx-6 relative"></div>

                <div className="mx-auto my-2 bg-white p-3 rounded-xl shadow-sm inline-block border border-rule/50">
                  <QRGraphic size={150} />
                </div>
                <div className="font-mono text-[11px] tracking-[0.25em] text-ink-soft mt-4 font-semibold">
                  AM-204 <span className="text-[#ce5a4e] mx-1">·</span> MESA 07
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}