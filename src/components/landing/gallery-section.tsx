"use client";
import React, { useState } from 'react';
import { Icon, useReveal } from './landing-ui';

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
  { id: 'todos', label: 'Todos' }, { id: 'boda', label: 'Bodas' },
  { id: 'xv', label: 'XV años' }, { id: 'bautizo', label: 'Bautizos' },
];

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

export function SGallery() {
  const ref = useReveal();
  const [filter, setFilter] = useState('todos');
  const [hovered, setHovered] = useState<string | null>(null);
  const visible = GALLERY.filter(m => filter === 'todos' || m.type === filter);

  const colorTerracotta = 'var(--color-terracotta, #8a3c2e)';

  return (
    <section id="invitaciones" className="py-[120px] max-md:py-[72px] bg-cream" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-10 max-md:px-[22px]">
        <div className="grid gap-[18px] mb-14">
          <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-wine inline-flex items-center gap-2.5 reveal">
            <span className="w-7 h-px bg-current inline-block" />Invitaciones
          </span>
          <h2 className="font-serif font-normal text-[clamp(34px,4.4vw,64px)] leading-[1.02] tracking-tight text-balance reveal d1">
            Modelos pensados para <span className="italic font-medium">bodas y XV años.</span>
          </h2>
          <p className="text-[18px] text-ink-soft max-w-[60ch] text-pretty reveal d2">
            Cada diseño se personaliza con tus colores, textos y fotografías. Explora algunos de los modelos disponibles.
          </p>
        </div>

        {/* Filters */}
        <div className="reveal">
          <div className="flex flex-wrap gap-2 mb-10 pb-[22px] border-b border-rule items-center justify-between">
            <div className="flex gap-3 flex-wrap">
              {FILTERS.map(f => {
                const isActive = filter === f.id;
                return (
                  <button key={f.id} onClick={() => setFilter(f.id)}
                    /* Quitamos clases de padding de tailwind y forzamos el diseño en style */
                    className={`inline-flex items-center justify-center gap-2.5 rounded-full text-[11px] font-medium tracking-[0.18em] uppercase border cursor-pointer transition-all duration-300
                      ${isActive ? 'shadow-md scale-105' : 'bg-transparent text-ink-soft border-rule hover:-translate-y-0.5 hover:shadow-sm'}`}
                    style={{
                      padding: '12px 28px', /* <-- Padding forzado y asegurado */
                      ...(isActive ? { backgroundColor: colorTerracotta, borderColor: colorTerracotta, color: '#fff' } : {})
                    }}
                  >
                    {/* Centrado óptico: compensamos el tracking-[0.18em] añadiendo padding a la izquierda */}
                    <span style={{ paddingLeft: '0.18em' }}>{f.label}</span>
                    <span className={isActive ? "opacity-80 font-normal" : "opacity-60 font-normal"}>
                      {f.id === 'todos' ? GALLERY.length : GALLERY.filter(m => m.type === f.id).length}
                    </span>
                  </button>
                )
              })}
            </div>
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">
              {visible.length} modelo{visible.length === 1 ? '' : 's'} · se personalizan a tu gusto
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="reveal min-h-[400px]">
          <div className="grid grid-cols-4 gap-7 max-[1100px]:grid-cols-3 max-[820px]:grid-cols-2 max-[520px]:grid-cols-1">
            {visible.map((m, i) => (
              <div
                key={`${filter}-${m.id}`}
                className="cursor-pointer"
                onMouseEnter={() => setHovered(m.id)} onMouseLeave={() => setHovered(null)}
                style={{ animation: 'cardGlide 700ms cubic-bezier(0.16, 1, 0.3, 1) both', animationDelay: `${i * 80}ms` }}>
                <div className="relative aspect-[9/14] rounded-lg border border-rule overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    background: m.palette[0],
                    transform: hovered === m.id ? 'translateY(-8px) scale(1.02)' : 'none',
                    boxShadow: hovered === m.id ? '0 24px 48px -12px rgba(26,22,20,0.25)' : '0 2px 8px rgba(26,22,20,0.04)'
                  }}>
                  <InvitationPreview model={m} />

                  {/* Overlay de hover */}
                  <div className="absolute inset-0 flex items-center justify-center transition-all duration-400 backdrop-blur-[2px]"
                    style={{ background: 'rgba(26,22,20,0.3)', opacity: hovered === m.id ? 1 : 0 }}>
                    <span className="inline-flex items-center gap-2.5 px-[22px] py-3.5 rounded-full font-medium text-sm transition-all duration-300"
                      style={{ border: '1px solid rgba(255,255,255,0.7)', color: '#fff', transform: hovered === m.id ? 'translateY(0)' : 'translateY(15px)' }}>
                      Ver demo <Icon.arrow size={14} />
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex justify-between items-baseline gap-2.5 px-1">
                  <div>
                    <div className="font-serif text-[22px] tracking-tight leading-[1.1]">{m.name}</div>
                    <div className="mt-1 font-mono text-[10px] tracking-[0.12em] uppercase text-muted">{m.style}</div>
                  </div>
                  <div className="flex gap-1">
                    {m.palette.map((c, j) => (
                      <span key={j} className="w-3.5 h-3.5 rounded-full shadow-sm" style={{ background: c, border: '1px solid rgba(255,255,255,0.3)' }} />
                    ))}
                  </div>
                </div>
                <div className="mt-2.5 px-1 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors"
                  style={{ color: colorTerracotta }}>
                  ✷ {m.plan}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA strip */}
        <div className="reveal mt-[72px] p-9 px-10 rounded-2xl border border-rule bg-cream-card flex justify-between items-center gap-7 flex-wrap shadow-sm">
          <div>
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase mb-2" style={{ color: colorTerracotta }}>¿NO ENCUENTRAS LO QUE BUSCAS?</div>
            <div className="font-serif text-[26px] tracking-tight max-w-[42ch] leading-[1.2]">
              Con el paquete <span className="italic font-medium">Elite</span> diseñamos una invitación exclusiva para tu evento — desde cero.
            </div>
          </div>
          <a className="inline-flex items-center gap-2.5 px-[24px] py-4 rounded-full font-medium text-sm tracking-wide transition-all duration-150 hover:-translate-y-px shadow-sm hover:shadow-md whitespace-nowrap shrink-0"
            href="#paquetes"
            style={{ backgroundColor: colorTerracotta, color: '#fff' }}>
            Ver paquete Elite <span className="inline-block transition-transform duration-200"><Icon.arrow size={14} /></span>
          </a>
        </div>
      </div>

      <style>{`
        @keyframes cardGlide { 
          from { opacity: 0; transform: translateY(35px); } 
          to { opacity: 1; transform: translateY(0); } 
        }
      `}</style>
    </section>
  );
}