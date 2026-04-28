"use client";
import React from 'react';
import { Icon, useReveal } from './landing-ui';

const PLANS = [
  {
    id: 'esencial', name: 'Esencial',
    tagline: 'Invitación digital + confirmaciones. Lista en 48 horas.',
    price: 899, launch: 699, group: 'BOTH', cta: 'Quiero mi Esencial',
    incl: ['Invitación digital de catálogo personalizada', 'Hasta 6 fotografías', '4 secciones a elegir', 'Contador regresivo', 'Códigos de confirmación sin límite de uso', 'Entrega en 48 horas hábiles'],
    excl: ['Centro de Control con dashboard', 'Recordatorios automáticos', 'Tickets QR digitales', 'Modo recepción con QR'],
  },
  {
    id: 'control', name: 'Control QR',
    tagline: 'Ya tienes invitación. Ahora controla quién entra a tu evento.',
    price: 1099, launch: 899, group: 'A', cta: 'Quiero Control QR',
    incl: ['Formulario de confirmación personalizado', 'Códigos únicos ilimitados por familia', 'Pases estrictamente limitados', 'Boletos digitales con QR automáticos', 'Centro de Control completo', 'Recordatorios automáticos por WhatsApp', 'Modo recepción con escaneo QR', 'Exportación a Excel'],
    excl: ['Invitación digital de diseño'],
  },
  {
    id: 'premium', name: 'Premium',
    tagline: 'Invitación elegante + confirmaciones organizadas. Todo en un solo lugar.',
    price: 1599, launch: 1299, group: 'B', featured: true, flag: 'El más vendido', cta: 'Quiero mi Premium',
    incl: ['Invitación digital de catálogo personalizada', 'Hasta 10 fotografías + galería', 'Todas las secciones disponibles', 'Confirmación integrada (hasta 15 códigos)', 'Centro de Control con exportación Excel', 'Modo recepción básico (check-in manual)', 'Entrega en 3 días hábiles'],
    excl: ['Tickets QR automáticos', 'Recordatorios automáticos', 'Escaneo QR en recepción'],
  },
  {
    id: 'elite', name: 'Elite',
    tagline: 'Diseño exclusivo para tu evento + control total de principio a fin.',
    price: 2799, launch: null, group: 'B', flag: 'Diseño exclusivo', cta: 'Agendar llamada',
    incl: ['Invitación diseñada exclusivamente (no catálogo)', 'Códigos únicos ilimitados', 'Boletos digitales con QR automáticos', 'Centro de Control + estadísticas en tiempo real', 'Recordatorios y comunicación directa', 'Modo recepción con escaneo QR', 'Exportación avanzada (mesas, menús, invitados)', 'Soporte VIP durante todo el proceso', 'Disponibilidad el día del evento', 'Dominio personalizado opcional', 'Entrega en 7–8 días hábiles'],
    excl: [],
  },
];

export function S8Plans({ choice }: { choice: string | null }) {
  const ref = useReveal();
  const visiblePlans = PLANS.filter((p) => {
    if (!choice) return true;
    if (choice === 'A') return p.id === 'control';
    if (choice === 'B') return p.group === 'B' || p.id === 'esencial';
    return true;
  });

  const cols = visiblePlans.length;

  // Aquí controlamos el ancho para que no se expanda feo cuando es 1 o 2 opciones
  const gridClass = cols === 1
    ? 'grid-cols-1 max-w-[420px] mx-auto'
    : cols === 2
      ? 'grid-cols-2 max-w-[860px] mx-auto'
      : cols === 3
        ? 'grid-cols-3 max-w-[1200px] mx-auto'
        : 'grid-cols-4';

  return (
    <section className="pt-10 pb-[120px] max-md:pb-[72px]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-10 max-md:px-[22px]">
        <div className="mt-12">
          {/* Cambiamos los bordes conectados por un 'gap-6' para separar las tarjetas */}
          <div className={`grid ${gridClass} gap-6 max-[1100px]:!grid-cols-2 max-[640px]:!grid-cols-1 transition-all duration-400`}>
            {visiblePlans.map((p, i) => {
              const featured = (p as any).featured;
              return (
                <div key={p.id}
                  // Añadimos rounded-2xl, shadow-sm y bordes individuales a cada tarjeta
                  className={`border border-rule rounded-2xl shadow-sm p-9 px-7 flex flex-col relative transition-all duration-300 hover:shadow-md hover:-translate-y-1 reveal d${i}
                    ${featured ? 'bg-ink text-cream border-ink' : 'bg-cream-card'}`}
                  style={{ animation: 'planEnter 450ms cubic-bezier(.2,.8,.2,1) both', animationDelay: `${i * 80}ms` }}>

                  {p.flag && (
                    <div className={`absolute top-[18px] right-[18px] font-mono text-[10px] tracking-[0.18em] uppercase ${featured ? 'text-gold' : 'text-wine'}`}>
                      ✷ {p.flag}
                    </div>
                  )}

                  <div className="font-serif text-[32px] mb-1.5 tracking-tight">{p.name}</div>
                  <div className={`text-[13px] leading-[1.45] mb-[22px] min-h-[40px] ${featured ? 'text-cream-soft' : 'text-ink-soft'}`}>{p.tagline}</div>

                  <div className="flex items-baseline gap-2 mb-1">
                    {p.launch && <span className="line-through text-muted text-sm">${p.price.toLocaleString('es-MX')}</span>}
                    <span className="font-serif text-[40px] tracking-tight font-medium">${(p.launch || p.price).toLocaleString('es-MX')}</span>
                    <span className={`text-[13px] ${featured ? 'text-cream-soft' : 'text-muted'}`}>MXN</span>
                  </div>

                  <div className={`font-mono text-[10px] tracking-[0.16em] uppercase mb-[22px] ${featured ? 'text-gold' : 'text-wine'}`}>
                    {p.launch ? 'Precio de lanzamiento · tiempo limitado' : 'Sin descuento · proceso en dos pasos'}
                  </div>

                  <div className={`border-t my-[18px] ${featured ? 'border-forest-ink/15' : 'border-rule'}`} />

                  <div className={`font-mono text-[10px] tracking-[0.12em] uppercase mb-2.5 ${featured ? 'text-cream-soft' : 'text-muted'}`}>INCLUYE</div>

                  <ul className="list-none p-0 m-0 flex-1">
                    {p.incl.map((f, j) => (
                      <li key={j} className="py-[9px] text-[13.5px] leading-[1.4] flex gap-2.5 items-start">
                        <span className={`shrink-0 text-[11px] mt-[3px] ${featured ? 'text-gold' : 'text-wine'}`}>✷</span>{f}
                      </li>
                    ))}
                    {p.excl.map((f, j) => (
                      <li key={'x' + j} className="py-[9px] text-[13.5px] leading-[1.4] flex gap-2.5 items-start text-muted line-through decoration-1">
                        <span className="shrink-0 text-[11px] mt-[3px] text-muted no-underline">—</span><span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className={`mt-[22px] pt-[22px] border-t ${featured ? 'border-forest-ink/15' : 'border-rule'}`}>
                    {/* Botón actualizado con tonos Terracota */}
                    <a className={`inline-flex items-center gap-2.5 w-full justify-center px-[22px] py-3.5 rounded-full font-medium text-sm tracking-wide transition-all duration-150 hover:-translate-y-px border whitespace-nowrap shadow-sm
                      ${featured
                        ? 'bg-cream text-ink hover:bg-cream-soft border-transparent'
                        : 'bg-terracotta text-cream hover:bg-terracotta-light border-transparent'}`}
                      href="#cta-final"
                      // Aseguramos el color en caso de que Tailwind falle
                      style={!featured ? { backgroundColor: 'var(--color-terracotta)', color: 'var(--color-cream)' } : {}}
                    >
                      {p.cta} <span className="inline-block transition-transform duration-200"><Icon.arrow size={14} /></span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="reveal text-center mt-8 text-ink-soft italic font-serif text-[16px]">
          Todos los paquetes incluyen soporte por WhatsApp · Cambios sin costo hasta 3 días antes del evento.
        </div>
      </div>
      <style>{`@keyframes planEnter { from { opacity:0; transform:translateY(20px) scale(0.96); } to { opacity:1; transform:translateY(0) scale(1); } }`}</style>
    </section>
  );
}