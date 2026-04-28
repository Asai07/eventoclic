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

    // Definimos el tipo explícitamente aquí
    let startTimestamp: number | null = null;

    // Y le decimos que timestamp es un número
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

  // Hemos separado los valores para poder animarlos numéricamente
  const stats = [
    { end: 620, prefix: '+', suffix: '', decimals: 0, sub: 'eventos organizados' },
    { end: 80, prefix: '+', suffix: 'K', decimals: 0, sub: 'invitados confirmados' },
    { end: 48, prefix: '', suffix: 'h', decimals: 0, sub: 'entrega paquete Esencial' },
    { end: 4.9, prefix: '', suffix: '/5', decimals: 1, sub: 'valoración promedio' },
  ];

  return (
    <section className="py-14 border-t border-b border-rule bg-cream-soft" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px]">
        <div className="grid grid-cols-4 gap-6 items-end max-[820px]:grid-cols-2 max-[820px]:gap-y-9">
          {stats.map((m, i) => (
            <div key={i} className={`reveal d${i}`}>
              <div className="font-serif text-[clamp(38px,4.4vw,58px)] leading-none tracking-tight font-normal">
                <em className="italic text-wine">
                  {/* Reemplazamos el texto estático por el componente animado */}
                  <AnimatedNumber end={m.end} prefix={m.prefix} suffix={m.suffix} decimals={m.decimals} duration={2500} />
                </em>
              </div>
              <div className="mt-2.5 text-[12px] tracking-[0.18em] uppercase text-ink-soft max-w-[22ch]">{m.sub}</div>
            </div>
          ))}
        </div>
        <div className="mt-7 text-center font-serif italic text-[17px] text-ink-soft">
          Bodas · XV años · Bautizos · Graduaciones <span className="text-muted">·</span> en todo México
        </div>
      </div>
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
    <section className="py-[120px] max-md:py-[72px] relative" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px]">
        <div className="grid grid-cols-[1.05fr_1fr] gap-[72px] items-center max-[960px]:grid-cols-1 max-[960px]:gap-12">
          <div>
            <div className="reveal">
              <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-wine inline-flex items-center gap-2.5">
                <span className="w-7 h-px bg-current inline-block" />El dolor real
              </span>
            </div>
            <h2 className="font-serif font-normal text-[clamp(34px,4.4vw,64px)] leading-[1.02] tracking-tight text-balance mt-[22px] reveal d1">
              Invitar es fácil. <span className="italic font-medium font-serif">Saber quién realmente vendrá…</span> no tanto.
            </h2>
            <p className="mt-[22px] text-[19px] text-ink-soft max-w-[52ch] reveal d2">
              Cuando las confirmaciones llegan tarde — o no llegan — todo tu evento se vuelve incierto.
            </p>
            <div className="grid grid-cols-2 border-t border-rule mt-10 reveal d3 max-[680px]:grid-cols-1">
              {consequences.map((c, i) => (
                <div key={i} className={`py-[26px] pr-5 flex gap-3.5 items-baseline border-b border-rule
                  ${i % 2 === 1 ? 'pl-7 border-l border-rule max-[680px]:pl-0 max-[680px]:border-l-0' : ''}`}>
                  <span className="font-serif italic text-wine text-[22px] shrink-0 w-7">0{i + 1}</span>
                  <span className="font-serif text-[22px] leading-[1.25] text-ink">{c}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal d2 self-stretch">
            <Ph label="foto · anfitriona revisando WhatsApp · 4:5" aspect="4/5" />
          </div>
        </div>

        <div className="mt-[60px] bg-forest text-forest-ink py-[72px] px-14 relative overflow-hidden reveal max-[720px]:py-12 max-[720px]:px-7 flex flex-col items-start">
          <div className="absolute top-12 right-14 max-[720px]:hidden"><WaxSeal size="md" letter="?" /></div>
          <div className="font-mono text-[10px] tracking-[0.12em] uppercase mb-6" style={{ color: 'rgba(233,227,215,0.7)' }}>La pregunta que te quita el sueño</div>
          <div className="font-serif italic text-[clamp(32px,4vw,54px)] leading-[1.1] tracking-tight max-w-[22ch] font-normal">
            ¿Cuántas personas <span className="text-gold italic">realmente</span> asistirán a tu evento?
          </div>

          {/* NUEVO BOTÓN CTA AÑADIDO AQUÍ */}
          <div className="mt-10">
            <a className="inline-flex items-center gap-2.5 px-[22px] py-3.5 rounded-full font-medium text-sm tracking-wide bg-terracotta text-cream hover:bg-terracotta-light transition-all duration-150 hover:-translate-y-px shadow-sm whitespace-nowrap" href="#cta-final">
              Organizar mis invitados <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"><Icon.arrow size={14} /></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}