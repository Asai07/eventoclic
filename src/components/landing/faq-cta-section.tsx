"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Icon, useReveal, WaxSeal } from './landing-ui';

/* S9 — Testimonials (Efecto Scroll Awwwards + Botón Expandido) */
export function S9Testimonials() {
  const ref = useReveal();
  const bgRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  // Observador de Scroll: Cambia los colores cuando la sección está visible
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.4 } // Se activa cuando el 40% de la sección es visible
    );

    if (bgRef.current) observer.observe(bgRef.current);
    return () => {
      if (bgRef.current) observer.unobserve(bgRef.current);
    };
  }, []);

  const items = [
    { q: 'Finalmente supe exactamente cuántos platillos pedir. El panel me decía en vivo quién había confirmado y quién no.', name: 'Mariana R.', event: 'Boda · Querétaro · 2025', initial: 'M' },
    { q: 'El día del evento nadie entró sin su QR. Cero dramas en la puerta, cero colados. Fue lo más tranquilo de toda la noche.', name: 'Alejandro & Paulina', event: 'Boda · CDMX · 2025', initial: 'A' },
    { q: 'Hasta mi suegra de 72 años confirmó sola desde WhatsApp. No tuve que explicarle nada — solo abrió el link.', name: 'Sofía G.', event: 'XV Años · Monterrey · 2024', initial: 'S' },
  ];

  return (
    <section
      className={`py-[140px] max-md:py-[80px] relative overflow-hidden transition-colors duration-[1000ms] ease-in-out ${inView ? 'bg-[#1a3b32]' : 'bg-[#fffcf9]'}`}
      ref={ref}
    >
      {/* Div invisible para detectar el scroll */}
      <div ref={bgRef} className="absolute inset-0 pointer-events-none" />

      {/* Destellos de luz de fondo (solo visibles cuando es verde) */}
      <div className={`absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_top_right,rgba(255,163,100,0.1),transparent_60%)] pointer-events-none transition-opacity duration-[1000ms] ${inView ? 'opacity-100' : 'opacity-0'}`} />
      <div className={`absolute bottom-0 left-0 w-[600px] h-[600px] bg-[radial-gradient(circle_at_bottom_left,rgba(206,90,78,0.15),transparent_60%)] pointer-events-none transition-opacity duration-[1000ms] ${inView ? 'opacity-100' : 'opacity-0'}`} />

      <div className="max-w-[1400px] mx-auto px-10 max-md:px-[22px] relative z-10">

        {/* Encabezado Dinámico */}
        <div className="text-center mb-[80px] reveal">
          <span className={`font-sans text-[11px] font-bold tracking-[0.25em] uppercase inline-flex items-center gap-3 transition-colors duration-[1000ms] ${inView ? 'text-[#ffa364]' : 'text-[#ce5a4e]'}`}>
            <span className={`w-8 h-[2px] inline-block rounded-full transition-colors duration-[1000ms] ${inView ? 'bg-[#ffa364]/50' : 'bg-[#ce5a4e]/30'}`} />
            Historias Reales
            <span className={`w-8 h-[2px] inline-block rounded-full transition-colors duration-[1000ms] ${inView ? 'bg-[#ffa364]/50' : 'bg-[#ce5a4e]/30'}`} />
          </span>
          <h2 className={`font-serif font-normal text-[clamp(36px,4.5vw,64px)] leading-[1.05] tracking-tight mt-5 text-balance transition-colors duration-[1000ms] ${inView ? 'text-white' : 'text-ink'}`}>
            +620 eventos organizados.<br />
            <span className={`italic font-medium transition-colors duration-[1000ms] ${inView ? 'text-white/80' : 'text-ink-soft'}`}>Estas son sus historias.</span>
          </h2>
        </div>

        {/* Cuadrícula de Testimonios Dinámica */}
        <div className="grid grid-cols-3 gap-8 max-[1024px]:grid-cols-2 max-[768px]:grid-cols-1">
          {items.map((t, i) => (
            <div key={i} className={`group backdrop-blur-md p-10 max-md:p-8 flex flex-col rounded-[2.5rem] transition-all duration-[1000ms] hover:-translate-y-2 shadow-xl reveal d${i} 
              ${inView ? 'bg-white/5 border border-white/10 hover:bg-white/10' : 'bg-[#fff7f2]/50 border border-[#ce5a4e]/10 hover:bg-[#fff7f2]'}`}>

              <div className={`font-serif italic text-[80px] leading-none opacity-50 -mt-6 mb-4 group-hover:opacity-80 transition-all duration-[1000ms] ${inView ? 'text-[#ffa364]' : 'text-[#ce5a4e]'}`}>
                &ldquo;
              </div>
              <div className={`font-serif text-[22px] max-md:text-[20px] leading-[1.5] mb-10 transition-colors duration-[1000ms] ${inView ? 'text-white/90' : 'text-ink'}`}>
                {t.q}
              </div>

              <div className={`mt-auto flex items-center gap-4 pt-6 border-t transition-colors duration-[1000ms] ${inView ? 'border-white/10' : 'border-[#ce5a4e]/10'}`}>
                <div
                  className="w-[50px] h-[50px] rounded-full text-white flex items-center justify-center font-serif text-[22px] shrink-0 shadow-inner transition-all duration-[1000ms]"
                  style={{ background: inView ? 'linear-gradient(to bottom right, #ce5a4e, #ffa364)' : '#ce5a4e' }}
                >
                  {t.initial}
                </div>
                <div>
                  <div className={`font-sans font-bold text-[15px] tracking-wide mb-0.5 transition-colors duration-[1000ms] ${inView ? 'text-white' : 'text-ink'}`}>
                    {t.name}
                  </div>
                  <div className={`font-sans text-[12px] tracking-widest uppercase transition-colors duration-[1000ms] ${inView ? 'text-[#ffa364]/80' : 'text-[#ce5a4e]/80'}`}>
                    {t.event}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Resumen de Calificaciones y Botón */}
        <div className={`mt-14 max-w-[700px] mx-auto border p-6 px-10 rounded-[3rem] flex justify-between items-center max-md:flex-col max-md:text-center gap-6 shadow-2xl reveal transition-colors duration-[1000ms]
          ${inView ? 'bg-[#132a24] border-[#ffa364]/20' : 'bg-white border-[#ce5a4e]/10'}`}>

          <div className="flex items-center max-md:flex-col gap-5">
            <div className={`font-serif text-[34px] tracking-[0.1em] drop-shadow-sm transition-colors duration-[1000ms] ${inView ? 'text-[#ffa364]' : 'text-[#ce5a4e]'}`}>
              ★★★★★
            </div>
            <div className="max-md:mt-1 text-left max-md:text-center">
              <div className={`font-serif text-[26px] tracking-tight leading-none mb-1 transition-colors duration-[1000ms] ${inView ? 'text-white' : 'text-ink'}`}>
                4.9<span className={`text-[18px] transition-colors duration-[1000ms] ${inView ? 'text-white/40' : 'text-ink-soft'}`}>/5</span>
              </div>
              <div className={`font-mono text-[10px] tracking-[0.15em] uppercase transition-colors duration-[1000ms] ${inView ? 'text-white/50' : 'text-ink-soft'}`}>
                basado en 180+ reseñas verificadas
              </div>
            </div>
          </div>

          <a
            href="#cta-final"
            className={`group shrink-0 inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-medium text-[15px] tracking-wide transition-all duration-500 hover:-translate-y-1 whitespace-nowrap
              ${inView
                ? 'bg-[#ffa364] text-[#1a3b32] shadow-[0_8px_20px_-6px_rgba(255,163,100,0.4)] hover:shadow-[0_12px_25px_-8px_rgba(255,163,100,0.6)]'
                : 'bg-[#ce5a4e] text-white shadow-[0_8px_20px_-6px_rgba(206,90,78,0.4)] hover:shadow-[0_12px_25px_-8px_rgba(206,90,78,0.6)]'}`}
          >
            Quiero mi evento así
            <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              <Icon.arrow size={15} />
            </span>
          </a>
        </div>

      </div>
    </section>
  );
}

/* S10 — FAQ (Diseño Editorial 2 Columnas) */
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

  return (
    <section id="faq" className="py-[160px] max-md:py-[100px] bg-[#fffcf9]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-10 max-md:px-[22px]">

        <div className="grid grid-cols-[1fr_1.5fr] max-[1024px]:grid-cols-1 gap-20 max-md:gap-12 items-start">

          {/* Columna Izquierda: Sticky Header */}
          <div className="lg:sticky lg:top-40 reveal">
            <span className="font-sans text-[11px] font-bold tracking-[0.25em] uppercase text-[#ce5a4e] inline-flex items-center gap-3 mb-6">
              <span className="w-8 h-[2px] bg-[#ce5a4e]/30 inline-block rounded-full" />
              Preguntas Frecuentes
            </span>
            <h2 className="font-serif font-normal text-[clamp(42px,5vw,72px)] leading-[1.05] tracking-tight text-ink mb-8 text-balance">
              ¿Tienes dudas?<br />
              <span className="italic font-medium text-[#ce5a4e]">Aquí las resolvemos.</span>
            </h2>
            <p className="text-[19px] text-ink-soft max-w-[32ch] mb-12">
              Todo lo que necesitas saber sobre nuestra plataforma y proceso de trabajo.
            </p>
            <a
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full font-medium text-[15px] tracking-wide transition-all duration-300 shadow-[0_8px_20px_-6px_rgba(206,90,78,0.5)] hover:shadow-[0_12px_25px_-8px_rgba(206,90,78,0.6)] hover:-translate-y-1 bg-[#ce5a4e] text-white"
              href="#cta-final"
            >
              ¿Tienes otra duda? Escríbenos <span className="inline-block transition-transform duration-300 translate-x-0 group-hover:translate-x-1.5"><Icon.arrow size={15} /></span>
            </a>
          </div>

          {/* Columna Derecha: Acordeón */}
          <div className="reveal d2 flex flex-col border-t border-[#ce5a4e]/20">
            {FAQ_ITEMS.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={i} className="border-b border-[#ce5a4e]/20 group">
                  <button
                    className="w-full flex justify-between items-start gap-8 py-8 text-left cursor-pointer outline-none bg-transparent"
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                  >
                    <span className={`font-serif text-[22px] md:text-[26px] leading-[1.3] transition-colors duration-400 ease-out pr-8
                      ${isOpen ? 'text-[#ce5a4e]' : 'text-ink group-hover:text-[#ce5a4e]'}`}>
                      {f.q}
                    </span>

                    {/* Ícono de + y - animado */}
                    <span className={`shrink-0 relative w-6 h-6 flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] mt-1.5
                      ${isOpen ? 'rotate-180 text-[#ce5a4e]' : 'rotate-0 text-ink-soft group-hover:text-[#ce5a4e]'}`}>
                      <span className="absolute w-full h-[2px] bg-current rounded-full" />
                      <span className={`absolute h-full w-[2px] bg-current rounded-full transition-transform duration-500 ease-out ${isOpen ? 'rotate-90 scale-0' : 'rotate-0 scale-100'}`} />
                    </span>
                  </button>

                  {/* Contenedor Desplegable */}
                  <div
                    className="overflow-hidden transition-all duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      maxHeight: isOpen ? '500px' : '0px',
                      opacity: isOpen ? 1 : 0
                    }}
                  >
                    <p className="text-ink-soft text-[17px] md:text-[19px] leading-[1.65] pb-10 pr-12 m-0 font-sans">
                      {f.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}

/* S11 — CTA FINAL (Gran Cierre Estilo Tarjeta Flotante) */
export function S11CTAFinal() {
  const ref = useReveal();
  const waMsg = encodeURIComponent('¡Hola! Quiero organizar mis invitados para mi evento. ¿Pueden ayudarme a elegir el paquete ideal?');

  return (
    <section id="cta-final" className="py-[140px] max-md:py-[80px] bg-white relative overflow-hidden flex justify-center items-center" ref={ref}>

      <div className="max-w-[1400px] w-full px-10 max-md:px-[22px] relative z-10 reveal">

        <div className="relative bg-[#ce5a4e] rounded-[3rem] overflow-hidden px-10 py-24 max-md:py-16 text-center shadow-[0_40px_80px_-20px_rgba(206,90,78,0.4)]">

          {/* Luces Ambientales dentro de la tarjeta */}
          <div className="absolute top-[-30%] left-[-10%] w-[60%] h-[80%] bg-[#ffa364] rounded-full mix-blend-overlay filter blur-[100px] opacity-60 pointer-events-none" />
          <div className="absolute bottom-[-30%] right-[-10%] w-[60%] h-[80%] bg-white rounded-full mix-blend-overlay filter blur-[120px] opacity-20 pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">

            <div className="mb-8 drop-shadow-xl hover:scale-105 transition-transform duration-500">
              <WaxSeal size="md" letter="e" />
            </div>

            <h2 className="font-serif font-normal text-[clamp(42px,5.5vw,80px)] leading-[1.02] tracking-tight text-white text-balance max-w-[20ch]">
              ¿Listo para organizar tu evento <span className="italic font-medium text-[#ffa364]">sin estrés?</span>
            </h2>

            <p className="mt-8 text-[21px] text-white/90 max-w-[48ch] mx-auto leading-relaxed">
              Cuéntanos sobre tu evento y te ayudamos a elegir el plan ideal en menos de 5 minutos.
            </p>

            <div className="mt-14 flex gap-5 justify-center flex-wrap w-full">
              <a
                href={`https://wa.me/5215555555555?text=${waMsg}`}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-3 px-10 py-5 rounded-full font-medium text-[16px] tracking-wide bg-white text-[#ce5a4e] hover:bg-[#fffcf9] shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <span className="text-green-500 flex items-center justify-center"><Icon.whatsapp size={20} /></span> Organizar mis invitados              </a>

              <a
                href="#paquetes"
                className="group inline-flex items-center gap-3 px-10 py-5 rounded-full font-medium text-[16px] tracking-wide border border-white/40 text-white hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 backdrop-blur-sm"
              >
                Ver los paquetes
              </a>
            </div>

            <div className="mt-16 pt-10 border-t border-white/20 flex gap-8 max-md:gap-4 justify-center flex-wrap">
              {['Sin contratos forzosos', 'Soporte por WhatsApp', 'Cambios sin costo'].map((g, i) => (
                <div key={i} className="flex items-center gap-2.5 text-[14px] text-white/80 font-sans font-semibold tracking-wider uppercase bg-black/10 px-4 py-2 rounded-full backdrop-blur-sm">
                  <span className="text-[#ffa364]">✷</span>{g}
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}