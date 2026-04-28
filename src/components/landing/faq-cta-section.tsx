"use client";
import React, { useState, useEffect } from 'react';
import { Icon, useReveal, WaxSeal } from './landing-ui';

/* S9 — Testimonials */
export function S9Testimonials() {
  const ref = useReveal();
  const colorTerracotta = 'var(--color-terracotta, #8a3c2e)';
  const items = [
    { q: 'Finalmente supe exactamente cuántos platillos pedir. El panel me decía en vivo quién había confirmado y quién no.', name: 'Mariana R.', event: 'Boda · Querétaro · 2025', initial: 'M' },
    { q: 'El día del evento nadie entró sin su QR. Cero dramas en la puerta, cero colados. Fue lo más tranquilo de toda la noche.', name: 'Alejandro & Paulina', event: 'Boda · CDMX · 2025', initial: 'A' },
    { q: 'Hasta mi suegra de 72 años confirmó sola desde WhatsApp. No tuve que explicarle nada — solo abrió el link.', name: 'Sofía G.', event: 'XV Años · Monterrey · 2024', initial: 'S' },
  ];
  return (
    <section className="py-[120px] max-md:py-[72px] bg-cream-soft" ref={ref}>
      <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px]">
        <div className="grid gap-[18px] mb-14">
          <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-wine inline-flex items-center gap-2.5 reveal">
            <span className="w-7 h-px bg-current inline-block" />Historias reales
          </span>
          <h2 className="font-serif font-normal text-[clamp(34px,4.4vw,64px)] leading-[1.02] tracking-tight text-balance reveal d1">
            +620 eventos organizados. <span className="italic font-medium">Estas son algunas de sus historias.</span>
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-[18px] max-[960px]:grid-cols-1">
          {items.map((t, i) => (
            <div key={i} className={`bg-cream-card border border-rule p-9 flex flex-col rounded-2xl reveal d${i}`}>
              <div className="font-serif text-[72px] leading-none text-wine -mt-2 mb-2">&ldquo;</div>
              <div className="font-serif italic text-[20px] leading-[1.4] mb-8">{t.q}</div>
              <div className="mt-auto flex items-center gap-4 pt-5 border-t border-rule">
                <div className="w-[44px] h-[44px] rounded-full text-white flex items-center justify-center font-serif text-lg shrink-0" style={{ backgroundColor: colorTerracotta }}>{t.initial}</div>
                <div>
                  <div className="font-medium text-sm">{t.name}</div>
                  <div className="text-[12px] text-muted">{t.event}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-between items-center bg-cream-card border border-rule p-6 px-8 gap-5 rounded-2xl flex-wrap reveal">
          <div className="flex items-center gap-3.5">
            <div className="font-serif text-[28px]" style={{ color: colorTerracotta }}>★★★★★</div>
            <div>
              <div className="font-serif text-[22px] tracking-tight">4.9<span className="text-muted">/5</span></div>
              <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">basado en 180+ reseñas · Bodas.com.mx</div>
            </div>
          </div>
          <a className="text-sm font-medium border-b border-current pb-1 hover:text-ink transition-colors" href="#cta-final">Ver más historias</a>
        </div>
      </div>
    </section>
  );
}

/* S10 — FAQ DISEÑO EDITORIAL MINIMALISTA */
const FAQ_ITEMS = [
  { q: '¿Mis invitados necesitan descargar alguna aplicación?', a: 'No. Ninguna. Tus invitados confirman desde WhatsApp o desde un link normal en su navegador — exactamente como abrir cualquier mensaje. Funciona en cualquier celular, incluso los más básicos.' },
  { q: '¿Los adultos mayores van a poder confirmar?', a: 'Sí, y es la pregunta que más recibimos. El formulario está diseñado para una sola pantalla: nombre, cuántas personas asistirán y un botón grande. Si alguno realmente no puede, tú mismo puedes confirmar por él desde tu Centro de Control.' },
  { q: '¿Cuál es la diferencia entre los paquetes?', a: 'Esencial incluye invitación digital sencilla. Control QR es solo sistema (sin invitación, si ya tienes una). Premium combina invitación + organización. Elite es diseño exclusivo + soporte VIP con llamada personalizada.' },
  { q: '¿Cómo funciona el QR el día del evento?', a: 'Tu equipo abre el "Modo Recepción" desde cualquier celular, escanea el QR de cada invitado en la entrada y el sistema valida el acceso al instante: nombre, mesa y pases confirmados.' },
  { q: '¿Puedo cambiar algo después de contratar?', a: 'Sí. Textos, fotos, secciones, incluso la fecha — todos los cambios son gratuitos hasta 3 días antes del evento. Solo nos avisas por WhatsApp.' },
  { q: '¿Puedo subir mi lista desde Excel?', a: 'Sí, es la forma más rápida. Te compartimos una plantilla simple; la llenas con nombres y pases, la subes y todos los códigos se generan automáticamente.' },
  { q: '¿Qué pasa si cambio la fecha del evento?', a: 'Se actualiza en minutos: la invitación, los recordatorios, los tickets con QR. No pierdes nada de lo ya configurado y no hay costo extra.' },
  { q: '¿Mis datos y los de mis invitados están seguros?', a: 'Sí. Tu evento vive en un subdominio privado, los datos están cifrados y no compartimos información con terceros. Al terminar tu evento, puedes pedir la eliminación completa.' },
];

export function S10FAQ() {
  const ref = useReveal();
  const [open, setOpen] = useState<number | null>(0);
  const toggle = (i: number) => setOpen(open === i ? null : i);

  const colorTerracotta = 'var(--color-terracotta, #8a3c2e)';

  return (
    <section id="faq" className="py-[120px] max-md:py-[72px] bg-cream" ref={ref}>
      <div className="max-w-[860px] mx-auto px-10 max-md:px-[22px]">
        <div className="grid gap-[18px] mb-14 text-center justify-items-center">
          <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-wine inline-flex items-center gap-2.5 reveal">
            <span className="w-7 h-px bg-current inline-block" />Preguntas frecuentes
          </span>
          <h2 className="font-serif font-normal text-[clamp(34px,4.4vw,64px)] leading-[1.02] tracking-tight text-balance reveal d1">
            ¿Tienes dudas? <span className="italic font-medium">Aquí las resolvemos.</span>
          </h2>
        </div>

        {/* Contenedor principal con solo una línea superior */}
        <div className="reveal border-t border-rule">
          {FAQ_ITEMS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={i} className="border-b border-rule group">
                <button
                  className="w-full flex justify-between items-center gap-6 py-7 md:py-8 text-left cursor-pointer outline-none bg-transparent"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                >
                  <span
                    className="font-serif text-[20px] md:text-[24px] leading-[1.3] transition-colors duration-300"
                    // Si está abierto, usa terracota, de lo contrario color tinta normal
                    style={{ color: isOpen ? colorTerracotta : 'var(--color-ink)' }}
                  >
                    {f.q}
                  </span>

                  {/* Icono + minimalista que se convierte en X */}
                  <span
                    className="shrink-0 relative w-6 h-6 flex items-center justify-center transition-transform duration-500 ease-in-out"
                    style={{
                      transform: isOpen ? 'rotate(135deg)' : 'rotate(0deg)',
                      color: isOpen ? colorTerracotta : 'var(--color-ink-soft)'
                    }}
                  >
                    <span className="absolute w-full h-[1.5px] bg-current rounded-full" />
                    <span className="absolute h-full w-[1.5px] bg-current rounded-full" />
                  </span>
                </button>

                {/* Contenedor de la respuesta con slide suave */}
                <div
                  className="overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{
                    maxHeight: isOpen ? '500px' : '0px',
                    opacity: isOpen ? 1 : 0
                  }}
                >
                  <p className="text-ink-soft text-[16px] md:text-[18px] leading-[1.6] pb-8 pr-12 m-0 font-sans">
                    {f.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="reveal mt-14 text-center">
          <a
            className="inline-flex items-center gap-2.5 px-[28px] py-4 rounded-full font-medium text-sm tracking-wide transition-all duration-150 hover:-translate-y-px shadow-sm hover:shadow-md"
            style={{ backgroundColor: colorTerracotta, color: '#fff' }}
            href="#cta-final"
          >
            ¿Tienes otra duda? Escríbenos <span className="inline-block transition-transform duration-200"><Icon.arrow size={14} /></span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* S11 — CTA FINAL ACTUALIZADO */
export function S11CTAFinal() {
  const ref = useReveal();
  const colorTerracotta = 'var(--color-terracotta, #8a3c2e)';
  const waMsg = encodeURIComponent('¡Hola! Quiero organizar mis invitados para mi evento. ¿Pueden ayudarme a elegir el paquete ideal?');

  return (
    <section id="cta-final" className="py-[140px] max-md:py-[90px] bg-cream-soft text-center relative overflow-hidden" ref={ref}>
      <div className="max-w-[980px] mx-auto px-10 max-md:px-[22px] relative z-10">
        <div className="reveal mb-6 flex justify-center"><WaxSeal size="md" letter="e" /></div>
        <h2 className="font-serif font-normal text-[clamp(34px,4.4vw,64px)] leading-[1.02] tracking-tight text-balance reveal d1">
          ¿Listo para organizar tu evento <span className="italic font-medium">sin estrés?</span>
        </h2>
        <p className="mt-5 text-[19px] text-ink-soft max-w-[48ch] mx-auto reveal d2">
          Cuéntanos sobre tu evento y te ayudamos a elegir el plan ideal en menos de 5 minutos.
        </p>
        <div className="mt-12 flex gap-5 justify-center flex-wrap reveal d3">
          <a className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-medium text-sm tracking-wide bg-wa text-white hover:bg-wa-dark shadow-lg transition-all duration-150 hover:-translate-y-px"
            href={`https://wa.me/5215555555555?text=${waMsg}`} target="_blank" rel="noopener">
            <Icon.whatsapp size={18} /> Organizar mis invitados
          </a>
          <a className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-medium text-sm tracking-wide border transition-all duration-150 hover:-translate-y-px bg-white shadow-sm hover:shadow-md"
            style={{ borderColor: colorTerracotta, color: colorTerracotta }}
            href="#paquetes">
            Ver los paquetes
          </a>
        </div>
        <div className="mt-14 flex gap-10 justify-center flex-wrap reveal d4">
          {['Sin contratos', 'Soporte por WhatsApp', 'Cambios sin costo'].map((g, i) => (
            <div key={i} className="flex items-center gap-2.5 text-[14px] text-ink-soft font-medium">
              <span style={{ color: colorTerracotta }}>✷</span>{g}
            </div>
          ))}
        </div>
      </div>

      <div className="absolute -bottom-24 -right-24 w-96 h-96 opacity-[0.03] rounded-full blur-3xl pointer-events-none" style={{ backgroundColor: colorTerracotta }} />
      <div className="absolute -top-24 -left-24 w-96 h-96 opacity-[0.03] rounded-full blur-3xl pointer-events-none" style={{ backgroundColor: colorTerracotta }} />
    </section>
  );
}
