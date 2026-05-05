"use client";
import React, { useState } from 'react';
import { Icon, useReveal } from './landing-ui';

const PLANS = [
  {
    id: 'esencial',
    name: 'Esencial Express',
    tagline: 'Ideal si necesitas invitar rápido y sin complicaciones.',
    price: 999,
    launch: 699,
    group: 'B',
    cta: 'Elegir Esencial',
    incl: [
      'Invitación digital de catálogo personalizada',
      'Entrega en 48 horas hábiles',
      'Hasta 3 fotografías',
      'Confirmación de asistencia por WhatsApp (hasta 5 códigos por grupos)',
      'Contador regresivo',
      '3 secciones a elegir (regalos, código de vestimenta, padres, padrinos, música o avisos)',
      'Visible 3 meses antes del evento'
    ],
    excl: [
      'Centro de Control',
      'Tickets QR',
      'Control de acceso el día del evento'
    ],
  },
  {
    id: 'control',
    name: 'Control QR',
    tagline: 'Ideal si ya tienes invitación y quieres cero colados.',
    price: 899,
    launch: null,
    group: 'A',
    cta: 'Elegir Control QR',
    incl: [
      'Formulario digital para confirmar asistencia',
      'Códigos únicos ilimitados por familia o invitado',
      'Pases estrictamente limitados por código',
      'Boletos digitales con QR automáticos al confirmar',
      'Centro de Control Más Completo (Estadísticas, avisos, gestión)',
      'Envío de invitaciones desde el Centro de Control',
      'Recordatorios a quienes no han confirmado',
      'Comunicación directa con asistentes confirmados',
      'Escaneo QR el día del evento para controlar acceso',
      'Exportación avanzada: invitados, mesas, menús',
      'Entrega en 48 horas hábiles',
      'Visible 3 meses antes del evento'
    ],
    excl: [
      'Invitación digital (se vende por separado)'
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Ideal si quieres invitación bonita + confirmaciones sin caos.',
    price: 1499,
    launch: null,
    group: 'B',
    featured: true,
    flag: 'Más Elegido',
    cta: 'Elegir Premium',
    incl: [
      'Invitación digital de catálogo personalizada (Colores y fotos)',
      'Hasta 9 fotografías',
      'Contador regresivo',
      '6 secciones a elegir',
      'Entrega en 72 horas hábiles',
      'Confirmación de asistencia desde la invitación',
      'Hasta 10 códigos generales (Según asignación de pases)',
      'Centro de Control para ver quién confirmó y quién no',
      'Lista de invitados exportable a Excel',
      'Modo recepción básico el día del evento (Check manual)',
      'Visible 6 meses antes del evento'
    ],
    excl: [
      'Tickets QR',
      'Recordatorios automáticos',
      'Códigos personalizados por invitado'
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    tagline: 'Ideal si quieres control total + invitación diseñada solo para ti.',
    price: 2999,
    launch: null,
    group: 'B',
    flag: 'Experiencia Completa',
    cta: 'Elegir Elite',
    incl: [
      'Invitación digital diseñada exclusivamente para tu evento',
      'Hasta 12 fotografías',
      'Contador regresivo',
      'Secciones a elegir completas (Hospedaje, transporte, etc.)',
      'Entrega en 8 días hábiles',
      'Códigos únicos ilimitados por familia o invitado',
      'Pases estrictamente limitados por código',
      'Boletos digitales con QR automáticos al confirmar',
      'Centro de Control completo',
      'Envío de invitaciones desde el Centro de Control',
      'Recordatorios automáticos a invitados sin confirmar',
      'Escaneo QR el día del evento + control de acceso en puerta',
      'Estadísticas del evento en tiempo real',
      'Exportación avanzada: invitados, mesas y menús',
      'Visible 8 meses antes del evento'
    ],
    excl: [],
  },
];

/* Subcomponente para manejar el estado y diseño independiente de cada tarjeta */
function PlanCard({ p, index }: { p: any, index: number }) {
  const [expanded, setExpanded] = useState(false);
  const isFeatured = p.featured;

  // Unimos todo en un solo arreglo para facilitar el renderizado
  const rawFeatures = [
    ...p.incl.map((f: string) => ({ text: f, included: true })),
    ...p.excl.map((f: string) => ({ text: f, included: false }))
  ];

  // LÓGICA PARA LOS TOOLTIPS: Separar el texto principal de lo que está entre paréntesis ( )
  const allFeatures = rawFeatures.map(feat => {
    const match = feat.text.match(/^(.*?)\s*\((.*?)\)$/);
    if (match) {
      return { ...feat, mainText: match[1], tooltipText: match[2] };
    }
    return { ...feat, mainText: feat.text, tooltipText: null };
  });

  const INITIAL_ITEMS = 5;
  const hasMore = allFeatures.length > INITIAL_ITEMS;

  // Si está expandido mostramos todo, si no, cortamos a INITIAL_ITEMS
  const visibleFeatures = expanded ? allFeatures : allFeatures.slice(0, INITIAL_ITEMS);

  return (
    <div
      className={`group relative h-full flex flex-col p-10 max-md:p-8 rounded-[2.5rem] transition-all duration-[400ms] ease-out hover:-translate-y-2 reveal d${index}
        ${isFeatured
          ? 'bg-[#1a3b32] text-white shadow-[0_30px_60px_-15px_rgba(26,59,50,0.5)] border border-white/10'
          : 'bg-[#fffcf9] text-ink border border-[#ce5a4e]/15 shadow-[0_20px_40px_-15px_rgba(206,90,78,0.08)] hover:shadow-[0_30px_50px_-15px_rgba(206,90,78,0.15)]'}`}
      style={{ animation: 'planEnter 600ms cubic-bezier(0.2,0.8,0.2,1) both', animationDelay: `${index * 100}ms` }}>

      {/* Resplandor interior cálido para contrastar con el Verde Bosque */}
      {isFeatured && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#ce5a4e]/15 to-[#ffa364]/10 rounded-[2.5rem] pointer-events-none mix-blend-overlay" />
      )}

      {p.flag && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
          <div className={`px-4 py-1.5 rounded-full font-sans text-[11px] font-bold tracking-[0.18em] uppercase shadow-md whitespace-nowrap
            ${isFeatured ? 'bg-gradient-to-r from-[#ce5a4e] to-[#ffa364] text-white' : 'bg-[#fffcf9] border border-[#ce5a4e]/20 text-[#ce5a4e]'}`}>
            ★ {p.flag}
          </div>
        </div>
      )}

      {/* Cabecera de la tarjeta */}
      <div className="relative z-10 flex-none">
        <h3 className="font-serif text-[34px] mb-3 tracking-tight">{p.name}</h3>
        <p className={`text-[15px] leading-[1.5] mb-8 min-h-[45px] ${isFeatured ? 'text-white/70' : 'text-ink-soft'}`}>
          {p.tagline}
        </p>

        <div className="flex items-end gap-3 mb-2">
          <span className="font-serif text-[48px] tracking-tight font-medium leading-none">
            ${(p.launch || p.price).toLocaleString('es-MX')}
          </span>
          <div className="flex flex-col pb-1">
            <span className={`text-[13px] font-medium ${isFeatured ? 'text-white/50' : 'text-muted'}`}>MXN</span>
            {p.launch && (
              <span className={`line-through text-[12px] ${isFeatured ? 'text-[#ffa364]/80' : 'text-[#ce5a4e]/70'}`}>
                Reg: ${p.price.toLocaleString('es-MX')}
              </span>
            )}
          </div>
        </div>

        <div className={`font-sans text-[11px] font-semibold tracking-[0.15em] uppercase mb-8 
          ${isFeatured ? 'text-[#ffa364]' : 'text-[#ce5a4e]'}`}>
          {p.launch ? 'Precio promocional' : 'Pago único'}
        </div>

        <div className={`h-px w-full mb-8 ${isFeatured ? 'bg-white/10' : 'bg-[#ce5a4e]/10'}`} />

        <div className={`font-sans text-[11px] font-bold tracking-[0.18em] uppercase mb-5 
          ${isFeatured ? 'text-white' : 'text-ink'}`}>
          ¿Qué incluye?
        </div>
      </div>

      {/* Lista de características expansible (Flex-1 para que la tarjeta ocupe el espacio completo) */}
      <ul className="relative z-10 list-none p-0 m-0 flex-1 flex flex-col gap-4">
        {visibleFeatures.map((feat, j) => (
          <li key={j} className={`text-[14px] leading-[1.4] flex gap-3 items-start transition-all duration-300 ${!feat.included ? (isFeatured ? 'text-white/40' : 'text-ink-soft/60') : ''}`}>

            {/* Icono de Check o Cruz */}
            {feat.included ? (
              <span className={`shrink-0 mt-0.5 ${isFeatured ? 'text-[#ffa364]' : 'text-[#ce5a4e]'}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
              </span>
            ) : (
              <span className="shrink-0 mt-0.5 opacity-50">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </span>
            )}

            {/* Texto de la característica + Tooltip si existe */}
            <span className={`flex-1 ${!feat.included ? 'line-through decoration-1 opacity-80' : (isFeatured ? 'text-white/90' : 'text-ink')}`}>
              {feat.mainText}
              {feat.tooltipText && (
                <span className="relative group/tip inline-flex items-center ml-1.5 align-middle cursor-help">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`transition-colors ${isFeatured ? 'text-[#ffa364]/70 hover:text-[#ffa364]' : 'text-[#ce5a4e]/60 hover:text-[#ce5a4e]'}`}>
                    <circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line>
                  </svg>
                  {/* Burbuja del Tooltip */}
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2.5 bg-[#161616] text-white text-[12px] font-sans font-medium leading-tight rounded-xl opacity-0 invisible group-hover/tip:opacity-100 group-hover/tip:visible active:opacity-100 active:visible transition-all duration-200 z-[100] text-center shadow-xl before:content-[''] before:absolute before:top-full before:left-1/2 before:-translate-x-1/2 before:border-4 before:border-transparent before:border-t-[#161616]">
                    {feat.tooltipText}
                  </span>
                </span>
              )}
            </span>

          </li>
        ))}

        {/* Botón de expandir/colapsar (Se pega al fondo del bloque de la lista) */}
        {hasMore && (
          <div className="pt-6 pb-2 text-center mt-auto">
            <button
              onClick={() => setExpanded(!expanded)}
              className={`inline-flex items-center justify-center gap-1.5 text-[13px] font-medium transition-all outline-none py-1
                ${isFeatured ? 'text-white/60 hover:text-white' : 'text-ink-soft hover:text-ink'}`}
            >
              {expanded ? (
                <>Ver menos características <span className="inline-block transition-transform duration-300 rotate-[-90deg]"><Icon.arrow size={12} /></span></>
              ) : (
                <>Ver todas las características (+{allFeatures.length - INITIAL_ITEMS}) <span className="inline-block transition-transform duration-300 rotate-90"><Icon.arrow size={12} /></span></>
              )}
            </button>
          </div>
        )}
      </ul>

      {/* Botón de Acción (mt-auto empuja el botón hasta el fondo asegurando la misma altura de tarjeta) */}
      <div className="relative z-10 flex-none mt-auto pt-8">
        <a
          href="#cta-final"
          className={`group/btn relative w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full font-medium text-[15px] tracking-wide transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1 overflow-hidden whitespace-nowrap
            ${isFeatured
              ? 'bg-gradient-to-r from-[#ce5a4e] to-[#ffa364] text-white border-none'
              : 'bg-white border border-[#ce5a4e] text-[#ce5a4e] hover:bg-[#ce5a4e] hover:text-white'}`}
        >
          <span className="relative z-10">{p.cta}</span>
          <span className="relative z-10 inline-block transition-transform duration-300 group-hover/btn:translate-x-1.5">
            <Icon.arrow size={15} />
          </span>

          {isFeatured && (
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700 ease-in-out" />
          )}
        </a>
      </div>
    </div>
  );
}

export function S8Plans({ choice }: { choice: string | null }) {
  const ref = useReveal();

  const visiblePlans = PLANS.filter((p) => {
    if (!choice) return true;
    if (choice === 'A') return p.id === 'control';
    if (choice === 'B') return p.group === 'B';
    return true;
  });

  const cols = visiblePlans.length;

  const gridClass = cols === 1
    ? 'grid-cols-1 max-w-[480px] mx-auto'
    : cols === 2
      ? 'grid-cols-2 max-w-[960px] mx-auto'
      : cols === 3
        ? 'grid-cols-3 max-w-[1280px] mx-auto'
        : 'grid-cols-4';

  return (
    <section className="pt-20 pb-[140px] max-md:pb-[80px] bg-white relative overflow-hidden" ref={ref}>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-gradient-to-r from-transparent via-[#ce5a4e]/20 to-transparent" />
      <div className="absolute top-[-20%] left-[-10%] w-[40%] h-[50%] bg-[#ffa364] rounded-full mix-blend-multiply filter blur-[150px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-10 max-md:px-[22px] relative z-10">

        {!choice && (
          <div className="text-center mb-16 reveal">
            <h2 className="font-serif text-[clamp(36px,4vw,54px)] text-ink mb-4">Planes y Precios</h2>
            <p className="text-ink-soft text-[18px]">Encuentra el paquete perfecto para tu evento.</p>
          </div>
        )}

        <div className="mt-8">
          {/* El secreto de la misma altura: items-stretch (por defecto en grid) obliga a que las tarjetas midan igual en la fila */}
          <div className={`grid ${gridClass} gap-8 max-[1100px]:grid-cols-2 max-[768px]:grid-cols-1 transition-all duration-500`}>
            {visiblePlans.map((p, i) => (
              <PlanCard key={p.id} p={p} index={i} />
            ))}
          </div>
        </div>

        <div className="reveal text-center mt-12 text-ink-soft italic font-serif text-[16px] flex items-center justify-center gap-2">
          <span className="text-[#ce5a4e]">✷</span>
          Todos los paquetes incluyen soporte por WhatsApp · Cambios sin costo hasta 3 días antes del evento.
        </div>
      </div>

      <style>{`
        @keyframes planEnter { 
          from { opacity: 0; transform: translateY(40px) scale(0.98); } 
          to { opacity: 1; transform: translateY(0) scale(1); } 
        }
      `}</style>
    </section>
  );
}