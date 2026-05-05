"use client";
import React, { useState } from 'react';
import { Icon, useReveal } from './landing-ui';

// DATOS ORIGINALES INTACTOS
const GALLERY = [
  { id: 'siena', name: 'Siena', type: 'boda', style: 'Clásica floral', plan: 'Premium · Esencial', palette: ['#F5E6D8', '#8B2E26', '#2A4942'], accent: '#8B2E26' },
  { id: 'olivo', name: 'Olivo', type: 'boda', style: 'Botánica minimal', plan: 'Esencial · Premium', palette: ['#EFEAE0', '#1F3A34', '#C9A35C'], accent: '#1F3A34' },
  { id: 'aurora', name: 'Aurora', type: 'xv', style: 'Editorial serif', plan: 'Elite', palette: ['#F3E3D8', '#C94E42', '#1A1614'], accent: '#C94E42' },
  { id: 'luz', name: 'Luz', type: 'xv', style: 'Romántica dorada', plan: 'Premium · Elite', palette: ['#FBE9E3', '#C9A35C', '#6B4A30'], accent: '#C9A35C' },
  { id: 'marble', name: 'Mármol', type: 'boda', style: 'Moderna mármol', plan: 'Elite', palette: ['#EDE8E2', '#2A2622', '#8B7E72'], accent: '#2A2622' },
  { id: 'sello', name: 'Sello', type: 'boda', style: 'Lacre & serif', plan: 'Premium', palette: ['#F5F1EC', '#8B2E26', '#3A2822'], accent: '#8B2E26' },
  { id: 'brisa', name: 'Brisa', type: 'bautizo', style: 'Suave acuarela', plan: 'Esencial', palette: ['#F6F0E8', '#A9B9A6', '#6B7A66'], accent: '#6B7A66' },
  { id: 'noche', name: 'Noche', type: 'xv', style: 'Dramática oscura', plan: 'Elite', palette: ['#14171F', '#C9A35C', '#E8C7A5'], accent: '#C9A35C' },
];

const FILTERS = [
  { id: 'todos', label: 'Todos' },
  { id: 'boda', label: 'Bodas' },
  { id: 'xv', label: 'XV años' },
  { id: 'bautizo', label: 'Bautizos' },
];

// COMPONENTE VISUAL DE LA INVITACIÓN
function InvitationPreview({ model }: { model: typeof GALLERY[0] }) {
  const [bg, primary, secondary] = model.palette;
  const dark = ['noche', 'aurora'].includes(model.id);
  const ink = dark ? '#F5F1EC' : '#1A1614';
  const soft = dark ? 'rgba(245,241,236,0.7)' : 'rgba(26,22,20,0.55)';
  return (
    <div className="absolute inset-0 flex flex-col overflow-hidden p-8 pb-7" style={{ background: bg, color: ink }}>
      <div className="font-sans text-[9px] tracking-[0.3em] uppercase text-center" style={{ color: soft }}>
        {model.type === 'boda' ? 'Nuestra Boda' : model.type === 'xv' ? 'Mis XV años' : 'Bautizo'}
      </div>
      <div className="mx-auto mt-3.5 mb-3 w-7 h-px" style={{ background: primary, opacity: 0.8 }} />
      <div className="text-center mt-2">
        <div className="font-serif text-[26px] leading-none tracking-tight">{model.type === 'boda' ? 'Luisa' : 'Valentina'}</div>
        <div className="font-script text-[30px] leading-none my-0.5" style={{ color: primary }}>{model.type === 'boda' ? '&' : '·'}</div>
        <div className="font-serif text-[26px] leading-none tracking-tight">{model.type === 'boda' ? 'Edgar' : 'Quinceañera'}</div>
      </div>
      <div className="mt-[18px] flex-1 flex items-center justify-center relative"
        style={{ background: `repeating-linear-gradient(135deg,transparent 0 6px,${dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} 6px 7px),${secondary}22`, border: `1px solid ${dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)'}` }}>
        <span className="font-mono text-[9px] tracking-[0.14em] uppercase" style={{ color: soft }}>foto · pareja</span>
        <span className="absolute -bottom-2.5 -right-2.5 w-7 h-7 rounded-full flex items-center justify-center font-script text-sm"
          style={{ background: primary, color: '#F5E6D8', boxShadow: 'inset -3px -3px 6px rgba(0,0,0,0.25)' }}>e</span>
      </div>
      <div className="mt-3.5 text-center">
        <div className="font-mono text-[9px] tracking-[0.22em]" style={{ color: soft }}>27 · SEPTIEMBRE · 2026</div>
        <div className="font-script text-[16px] leading-none mt-2" style={{ color: primary }}>{model.style}</div>
      </div>
    </div>
  );
}

// SECCIÓN PRINCIPAL
export function SGallery() {
  const ref = useReveal();
  const [filter, setFilter] = useState('todos');
  const [hovered, setHovered] = useState<string | null>(null);

  const visible = GALLERY.filter(m => filter === 'todos' || m.type === filter);

  return (
    <section id="invitaciones" className="py-[140px] max-md:py-[80px] bg-[#fffcf9] relative overflow-hidden" ref={ref}>

      {/* Neblinas decorativas de fondo */}
      <div className="absolute top-0 right-[-10%] w-[40%] h-[40%] bg-[#ffa364] rounded-full mix-blend-multiply filter blur-[150px] opacity-[0.04] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-10 max-md:px-[22px] relative z-10">

        {/* ENCABEZADO EDITORIAL */}
        <div className="text-center mb-16 reveal">
          <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-[#ce5a4e] inline-flex items-center gap-3">
            <span className="w-8 h-[2px] bg-[#ce5a4e]/30 inline-block rounded-full" />
            Catálogo
            <span className="w-8 h-[2px] bg-[#ce5a4e]/30 inline-block rounded-full" />
          </span>
          <h2 className="font-serif font-normal text-[clamp(36px,4.4vw,64px)] leading-[1.05] tracking-tight text-ink mt-4 text-balance">
            Modelos pensados para <span className="italic font-medium text-[#ce5a4e]">bodas y XV años.</span>
          </h2>
          <p className="text-[19px] text-ink-soft max-w-[60ch] mx-auto mt-4 text-pretty">
            Cada diseño se personaliza con tus colores, textos y fotografías. Explora algunos de los modelos disponibles.
          </p>
        </div>

        {/* FILTROS (Limpios y Modernos sin CSS inline hackeado) */}
        <div className="reveal flex flex-col items-center mb-16">
          <div className="flex flex-wrap justify-center gap-3">
            {FILTERS.map(f => {
              const isActive = filter === f.id;
              const count = f.id === 'todos' ? GALLERY.length : GALLERY.filter(m => m.type === f.id).length;

              return (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id)}
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-[12px] font-sans font-semibold tracking-[0.15em] uppercase transition-all duration-300 outline-none
                    ${isActive
                      ? 'bg-[#ce5a4e] text-white shadow-[0_8px_20px_-6px_rgba(206,90,78,0.5)] scale-105'
                      : 'bg-white text-ink-soft border border-[#ce5a4e]/20 hover:border-[#ce5a4e]/50 hover:text-ink hover:-translate-y-0.5 shadow-sm'}`}
                >
                  <span>{f.label}</span>
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] leading-none ${isActive ? 'bg-white/20' : 'bg-rule-soft'}`}>
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* CUADRÍCULA DE TARJETAS (Efecto Awwwards Hover) */}
        <div className="reveal min-h-[400px]">
          <div className="grid grid-cols-4 gap-10 max-[1100px]:grid-cols-3 max-[820px]:grid-cols-2 max-[520px]:grid-cols-1">
            {visible.map((m, i) => (
              <div
                key={`${filter}-${m.id}`}
                className="group cursor-pointer flex flex-col"
                onMouseEnter={() => setHovered(m.id)}
                onMouseLeave={() => setHovered(null)}
                style={{ animation: 'cardGlide 700ms cubic-bezier(0.22, 1, 0.36, 1) both', animationDelay: `${i * 80}ms` }}
              >

                {/* Contenedor de Imagen de Invitación */}
                <div className={`relative aspect-[9/14] rounded-[2rem] overflow-hidden shadow-[0_15px_30px_-10px_rgba(0,0,0,0.06)] transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]
                  ${hovered === m.id ? 'shadow-[0_30px_60px_-15px_rgba(206,90,78,0.25)] -translate-y-2' : ''}`}
                >
                  <InvitationPreview model={m} />

                  {/* Glassmorphism Overlay de hover */}
                  <div className={`absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center transition-all duration-500
                    ${hovered === m.id ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>

                    <span className={`bg-white text-[#ce5a4e] px-6 py-3.5 rounded-full font-medium text-[14px] flex items-center gap-2.5 shadow-xl transition-transform duration-500
                      ${hovered === m.id ? 'translate-y-0 scale-100' : 'translate-y-8 scale-95'}`}>
                      Ver demo <Icon.arrow size={14} />
                    </span>

                  </div>
                </div>

                {/* Metadatos de la Invitación */}
                <div className="mt-6 px-2">
                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h3 className="font-serif text-[24px] tracking-tight leading-[1.1] text-ink group-hover:text-[#ce5a4e] transition-colors duration-300">
                        {m.name}
                      </h3>
                      <div className="mt-2 font-mono text-[10px] tracking-[0.15em] uppercase text-ink-soft">
                        {m.style}
                      </div>
                    </div>

                    {/* Burbujas de Paleta de Color */}
                    <div className="flex gap-1.5 mt-1">
                      {m.palette.map((c, j) => (
                        <span key={j} className="w-4 h-4 rounded-full shadow-sm" style={{ background: c, border: '2px solid white' }} />
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-[#ce5a4e]/10 font-sans font-bold text-[11px] tracking-[0.18em] uppercase text-[#ce5a4e]">
                    ✷ Disponible en {m.plan}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* CTA INFERIOR (Banner Premium Dark) */}
        <div className="reveal mt-[120px]">
          <div className="relative overflow-hidden p-12 max-md:p-8 rounded-[2.5rem] bg-[#161616] text-white flex justify-between items-center max-md:flex-col max-md:text-center gap-10 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.4)] group">

            <div className="absolute inset-0 bg-gradient-to-br from-[#ce5a4e]/20 to-[#ffa364]/10 pointer-events-none opacity-50 mix-blend-overlay" />

            <div className="relative z-10 flex-1">
              <div className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-[#ffa364] mb-4">
                ¿No encuentras lo que buscas?
              </div>
              <h3 className="font-serif text-[clamp(28px,3vw,36px)] tracking-tight max-w-[46ch] leading-[1.2]">
                Con el paquete <span className="italic font-medium text-[#ffa364]">Elite</span> diseñamos una invitación exclusiva para tu evento — totalmente desde cero.
              </h3>
            </div>

            <a
              href="#paquetes"
              className="relative z-10 shrink-0 inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-medium text-[15px] tracking-wide bg-gradient-to-r from-[#ce5a4e] to-[#ffa364] text-white transition-all duration-300 shadow-[0_10px_25px_-5px_rgba(206,90,78,0.5)] hover:shadow-[0_15px_30px_-5px_rgba(206,90,78,0.6)] hover:-translate-y-1 whitespace-nowrap"
            >
              Ver paquete Elite
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                <Icon.arrow size={15} />
              </span>
            </a>

          </div>
        </div>

      </div>

      <style>{`
        @keyframes cardGlide { 
          from { opacity: 0; transform: translateY(40px) scale(0.98); } 
          to { opacity: 1; transform: translateY(0) scale(1); } 
        }
      `}</style>
    </section>
  );
}