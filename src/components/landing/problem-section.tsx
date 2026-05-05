"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Icon, useReveal, WaxSeal } from './landing-ui';
import { Ph } from './landing-mockups';

interface AnimatedNumberProps {
  end: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  duration?: number;
}

function AnimatedNumber({ end, prefix = '', suffix = '', decimals = 0, duration = 2000 }: AnimatedNumberProps) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (nodeRef.current) observer.observe(nodeRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTimestamp: number | null = null;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);

      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(easeOut * end);

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    window.requestAnimationFrame(step);
  }, [end, duration, isVisible]);

  return (
    <span ref={nodeRef}>
      {prefix}{count.toFixed(decimals)}{suffix}
    </span>
  );
}

/* S2 — confidence bar */
export function S2Confidence() {
  const ref = useReveal();
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold: 0.5 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { end: 620, prefix: '+', suffix: '', decimals: 0, sub: 'eventos organizados' },
    { end: 80, prefix: '+', suffix: 'K', decimals: 0, sub: 'invitados confirmados' },
    { end: 48, prefix: '', suffix: 'h', decimals: 0, sub: 'entrega paquete Esencial' },
    { end: 4.9, prefix: '', suffix: '/5', decimals: 1, sub: 'valoración promedio' },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-24 relative overflow-hidden bg-white"
    >
      <div
        className={`absolute inset-0 pointer-events-none transition-all duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${inView ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}
        style={{
          background: 'linear-gradient(135deg, #ffa364 0%, #ce5a4e 100%)'
        }}
      />

      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-gradient-to-r from-transparent via-rule to-transparent transition-opacity duration-1000 ${inView ? 'opacity-0' : 'opacity-60'}`} />

      <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px] relative z-10" ref={ref}>
        <div className="grid grid-cols-4 gap-8 items-end max-[820px]:grid-cols-2 max-[820px]:gap-y-14">
          {stats.map((m, i) => (
            <div key={i} className={`reveal d${i} text-center flex flex-col items-center`}>
              <div className="font-serif text-[clamp(44px,5.5vw,72px)] leading-none tracking-tight font-normal">
                <em className={`italic drop-shadow-sm transition-colors duration-[1000ms] ease-in-out ${inView ? 'text-white' : 'text-[#ce5a4e]'}`}>
                  <AnimatedNumber end={m.end} prefix={m.prefix} suffix={m.suffix} decimals={m.decimals} duration={2500} />
                </em>
              </div>
              <div className={`mt-5 text-[11px] tracking-[0.22em] uppercase max-w-[20ch] font-medium transition-colors duration-[1000ms] ${inView ? 'text-white/90' : 'text-ink-soft'}`}>
                {m.sub}
              </div>
            </div>
          ))}
        </div>

        <div className={`mt-20 text-center font-serif italic text-[18px] transition-colors duration-[1000ms] ${inView ? 'text-white' : 'text-ink-soft'}`}>
          Bodas <span className={`mx-2 transition-colors duration-[1000ms] ${inView ? 'text-white/70' : 'text-[#ffa364]'}`}>·</span>
          XV años <span className={`mx-2 transition-colors duration-[1000ms] ${inView ? 'text-white/70' : 'text-[#ffa364]'}`}>·</span>
          Bautizos <span className={`mx-2 transition-colors duration-[1000ms] ${inView ? 'text-white/70' : 'text-[#ffa364]'}`}>·</span>
          Graduaciones <span className={`mx-3 transition-colors duration-[1000ms] ${inView ? 'text-white/40' : 'opacity-50'}`}>|</span>
          <span className={inView ? 'text-white/90' : ''}>en todo México</span>
        </div>
      </div>

      <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-gradient-to-r from-transparent via-rule to-transparent transition-opacity duration-1000 ${inView ? 'opacity-0' : 'opacity-60'}`} />
    </section>
  );
}

/* S3 — problem */
export function S3Problem() {
  const ref = useReveal();
  const consequences = [
    '¿Cuántos platillos debo pedir exactamente?',
    'Invitados no contemplados que llegan sin avisar.',
    'Ajustes de logística y mesas a última hora.',
    '¿Cuántos de los que dijeron "sí" realmente irán?',
  ];
  return (
    <section className="py-[140px] max-md:py-[80px] relative bg-white" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px]">
        <div className="grid grid-cols-[1.05fr_1fr] gap-[80px] items-center max-[960px]:grid-cols-1 max-[960px]:gap-14">
          <div>
            <div className="reveal">
              <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-[#ce5a4e] inline-flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#ce5a4e] inline-block rounded-full" />El dolor real
              </span>
            </div>
            <h2 className="font-serif font-normal text-[clamp(36px,4.5vw,68px)] leading-[1.05] tracking-tight text-balance mt-6 reveal d1">
              Invitar es fácil. <span className="italic font-medium text-[#ce5a4e]">Saber quién realmente vendrá…</span> no tanto.
            </h2>
            <p className="mt-6 text-[20px] text-ink-soft max-w-[50ch] leading-relaxed reveal d2">
              Cuando las confirmaciones llegan tarde — o no llegan — todo tu evento se vuelve incierto.
            </p>

            <div className="grid grid-cols-2 gap-y-8 gap-x-6 mt-12 reveal d3 max-[680px]:grid-cols-1">
              {consequences.map((c, i) => (
                <div key={i} className="group flex gap-4 items-start p-4 -ml-4 rounded-2xl hover:bg-slate-50 transition-colors duration-300">
                  <span className="font-serif italic text-[#ffa364] text-[26px] leading-none shrink-0 transition-transform duration-300 group-hover:-translate-y-1">0{i + 1}</span>
                  <span className="font-serif text-[20px] leading-[1.35] text-ink group-hover:text-black transition-colors duration-300">{c}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="reveal d2 self-stretch relative rounded-[2rem] overflow-hidden shadow-2xl transition-transform duration-[600ms] hover:-translate-y-2">
            <Ph label="foto · anfitriona revisando WhatsApp · 4:5" aspect="4/5" />
            <div className="absolute inset-0 border border-black/5 rounded-[2rem] pointer-events-none" />
          </div>
        </div>

        {/* --- NUEVA CAJA LUMINOSA Y ELEGANTE --- */}
        <div className="mt-[100px] bg-[#fffcf9] border border-[#ce5a4e]/15 py-[80px] px-16 rounded-[2.5rem] relative overflow-hidden reveal shadow-[0_20px_40px_-15px_rgba(206,90,78,0.06)] flex flex-col items-start max-[720px]:py-14 max-[720px]:px-8 max-[720px]:rounded-[2rem]">

          {/* Luces radiales estáticas para dar textura sutil sin animaciones molestas */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[radial-gradient(circle_at_top_right,rgba(255,163,100,0.12),transparent_70%)] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[radial-gradient(circle_at_bottom_left,rgba(206,90,78,0.08),transparent_70%)] pointer-events-none" />

          {/* Sello estático */}
          <div className="absolute top-14 right-16 max-[720px]:hidden">
            <WaxSeal size="md" letter="?" />
          </div>

          <div className="relative z-10 font-mono text-[11px] tracking-[0.15em] uppercase mb-8 text-[#ce5a4e] font-semibold">
            La pregunta que te quita el sueño
          </div>

          {/* Texto principal contrastante en color oscuro para mantener la legibilidad */}
          <div className="relative z-10 font-serif italic text-[clamp(34px,4.5vw,58px)] leading-[1.1] tracking-tight max-w-[22ch] font-normal text-ink">
            ¿Cuántas personas <span className="text-[#ce5a4e] italic">realmente</span> asistirán a tu evento?
          </div>

          <div className="relative z-10 mt-12">
            {/* Botón premium con interacciones limpias y directas */}
            <a className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-medium text-[16px] tracking-wide bg-[#ce5a4e] text-white hover:bg-[#ba4c41] shadow-[0_8px_20px_-6px_rgba(206,90,78,0.4)] hover:shadow-[0_12px_20px_-8px_rgba(206,90,78,0.5)] transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap" href="#cta-final">
              Organizar mis invitados <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5"><Icon.arrow size={15} /></span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}