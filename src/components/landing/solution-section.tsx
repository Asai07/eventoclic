"use client";
import React from 'react';
import { Icon, useReveal } from './landing-ui';
import { MiniCodesPanel, MiniGuestForm, MiniLiveFeed, MiniScanner, QRGraphic } from './landing-mockups';

/* S4 — solution / 4 cards */
export function S4Solution() {
  const ref = useReveal();
  const cards = [
    { n: '01', t: 'Código único por invitado', d: 'Cada familia o persona recibe un código irrepetible. Se acabaron los "¿quién era este número?".', M: MiniCodesPanel },
    { n: '02', t: 'Pases estrictamente limitados', d: 'Si invitaste a 3, confirman hasta 3. Sin sorpresas ni acompañantes imprevistos.', M: MiniGuestForm },
    { n: '03', t: 'Centro de Control en vivo', d: 'Confirmados, pendientes, menús, mesas. Todo actualizado al segundo.', M: MiniLiveFeed },
    { n: '04', t: 'Acceso con QR el día del evento', d: 'Cada invitado presenta su ticket, tú validas en segundos. Solo entran quienes invitaste.', M: MiniScanner },
  ];
  return (
    <section id="solucion" className="py-[120px] max-md:py-[72px] relative" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px]">
        <div className="grid gap-[18px] mb-14">
          <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-wine inline-flex items-center gap-2.5 reveal">
            <span className="w-7 h-px bg-current inline-block" />El sistema
          </span>
          <h2 className="font-serif font-normal text-[clamp(34px,4.4vw,64px)] leading-[1.02] tracking-tight text-balance reveal d1">
            El <span className="italic font-medium">Centro de Control</span> que te dice exactamente qué está pasando con tus invitados.
          </h2>
          <p className="text-[18px] text-ink-soft max-w-[60ch] text-pretty reveal d2">
            Códigos únicos, confirmaciones automáticas y acceso con QR. Todo actualizado en tiempo real — desde tu celular o tu laptop.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-[18px] mt-12 max-[1100px]:grid-cols-2 max-[620px]:grid-cols-1">
          {cards.map((c, i) => {
            const MiniComp = c.M;
            return (
              <div key={i} className={`bg-cream-card border border-rule p-[22px] flex flex-col overflow-hidden transition-all duration-[260ms] hover:-translate-y-1 hover:shadow-card reveal d${i}`}>
                <div className="font-mono text-[11px] tracking-[0.22em] text-wine mb-3">{c.n}</div>
                <div className="font-serif text-[26px] leading-[1.15] mb-2.5">{c.t}</div>
                <div className="text-sm text-ink-soft mb-5">{c.d}</div>
                <div className="mt-auto overflow-hidden rounded"><MiniComp/></div>
              </div>
            );
          })}
        </div>

        <div className="reveal mt-11 flex gap-3.5 items-center justify-center flex-wrap">
          <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-ink-soft">→ Capturas reales del sistema · no es un render</span>
        </div>
      </div>
    </section>
  );
}

/* S5 — QR day reception */
export function S5QRDay() {
  const ref = useReveal();
  return (
    <section className="bg-forest text-forest-ink py-[140px] max-md:py-[72px] overflow-hidden relative" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px]">
        <div className="grid grid-cols-[1.1fr_1fr] gap-20 items-center max-[960px]:grid-cols-1 max-[960px]:gap-12">
          <div>
            <div className="reveal mb-[18px]">
              <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-gold inline-flex items-center gap-2.5">
                <span className="w-7 h-px bg-current inline-block" />Recepción con QR
              </span>
            </div>
            <h2 className="font-serif font-normal text-[clamp(34px,4.4vw,64px)] leading-[1.02] tracking-tight text-forest-ink reveal d1">
              Un gran evento también comienza con <em className="italic text-gold">una gran bienvenida.</em>
            </h2>
            <p className="mt-6 text-[19px] max-w-[54ch] leading-relaxed reveal d2" style={{color:'rgba(233,227,215,0.8)'}}>
              El día de tu evento, cada invitado presenta su ticket con QR. Tú validas el acceso en segundos. <span className="text-gold italic font-serif">Solo entran quienes tú invitaste.</span>
            </p>

            <div className="grid grid-cols-3 gap-7 mt-14 max-[720px]:grid-cols-1">
              {[
                { n: 'I', t: 'El invitado recibe su ticket digital con QR al confirmar.' },
                { n: 'II', t: 'En la entrada, tu equipo escanea con el modo recepción.' },
                { n: 'III', t: 'Check-in validado: nombre, mesa y pases confirmados al instante.' },
              ].map((s, i) => (
                <div key={i} className={`pt-[18px] reveal d${i + 1}`} style={{borderTop:'1px solid rgba(233,227,215,0.25)'}}>
                  <div className="font-serif italic text-[34px] text-gold mb-2">{s.n}</div>
                  <div className="text-[15px] leading-[1.45]" style={{color:'rgba(233,227,215,0.85)'}}>{s.t}</div>
                </div>
              ))}
            </div>

            <div className="reveal mt-12">
              <a className="inline-flex items-center gap-2.5 px-[22px] py-3.5 rounded-full font-medium text-sm tracking-wide border border-forest-ink text-forest-ink hover:bg-forest-ink hover:text-forest transition-all duration-150 hover:-translate-y-px" href="#cta-final">
                Organizar mis invitados <span className="inline-block transition-transform duration-200"><Icon.arrow size={14}/></span>
              </a>
            </div>
          </div>

          <div className="reveal d2">
            <div className="relative aspect-[9/16] max-w-[360px] mx-auto rounded-[40px] border-[10px] border-[#0C1816] overflow-hidden p-5"
                 style={{background:'linear-gradient(180deg, #2A4942, #1F3A34)', boxShadow:'0 40px 80px -20px rgba(0,0,0,0.5)'}}>
              <div className="flex justify-between text-gold font-mono text-[11px] px-2 py-1 opacity-70">
                <span>19:00</span><span>● ● ●</span>
              </div>
              <div className="bg-cream text-ink rounded-[10px] p-[22px_20px] mt-[38px] font-serif relative text-center">
                <div className="absolute top-1/2 -left-2.5 w-5 h-5 rounded-full bg-[#2A4942] -translate-y-1/2" />
                <div className="absolute top-1/2 -right-2.5 w-5 h-5 rounded-full bg-[#2A4942] -translate-y-1/2" />
                <div className="font-mono text-[9px] tracking-[0.2em] text-wine mb-1.5">EVENTOCLIC · TICKET DIGITAL</div>
                <div className="text-2xl tracking-tight">Jesús Manuel</div>
                <div className="font-sans text-[11px] tracking-[0.18em] uppercase text-muted my-2">Familia Álvarez · 1 pase</div>
                <div className="font-serif italic text-[22px] text-wine">Luisa & Edgar</div>
                <div className="text-[11px] text-muted mt-1">27 · SEPTIEMBRE · 2026</div>
                <div className="border-t border-dashed border-rule my-3.5 -mx-5" />
                <div className="mx-auto my-1"><QRGraphic size={140}/></div>
                <div className="font-mono text-[10px] tracking-[0.2em] text-ink-soft mt-2.5">AM-204 · MESA 07</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
