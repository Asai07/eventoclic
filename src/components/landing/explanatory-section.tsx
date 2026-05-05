"use client";
import React from 'react';
import { useReveal } from './landing-ui';

export function S10Explanatory() {
    const ref = useReveal();

    return (
        <section className="py-[140px] max-md:py-[80px] bg-white relative overflow-hidden" ref={ref}>

            {/* --- BLOQUE 1: CÓDIGOS DE INVITACIÓN --- */}
            <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px] mb-[160px] max-md:mb-[100px]">
                <div className="text-center mb-16 reveal">
                    <span className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-ink-soft mb-4 block">
                        Entiende la diferencia
                    </span>
                    <h2 className="font-serif text-[clamp(36px,4vw,54px)] leading-[1.05] tracking-tight text-ink mb-4">
                        ¿Qué son los códigos de invitación?
                    </h2>
                    <p className="text-[18px] text-ink-soft max-w-[60ch] mx-auto">
                        Aquí está la clave para entender cómo Evento Clic controla a tus invitados.
                    </p>
                </div>

                <div className="grid grid-cols-2 max-md:grid-cols-1 gap-8">
                    {/* Tarjeta Código General */}
                    <div className="group relative p-10 max-md:p-8 rounded-[2.5rem] bg-[#fffcf9] border border-[#ce5a4e]/20 transition-all duration-500 hover:shadow-[0_20px_50px_-15px_rgba(206,90,78,0.25)] hover:-translate-y-2 overflow-hidden reveal d1">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ce5a4e] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <h3 className="font-serif text-[28px] text-ink mb-4 group-hover:text-[#ce5a4e] transition-colors">
                            Código general
                        </h3>
                        <p className="text-[16px] leading-[1.6] text-ink-soft mb-8">
                            Un código para un grupo de personas (familia y/o amigos). Le das el mismo código a varias personas y el sistema les asigna sus pases correspondientes.
                        </p>
                        <div className="mt-auto inline-flex items-center gap-2 px-4 py-2.5 bg-[#ce5a4e]/10 text-[#ce5a4e] rounded-xl font-mono text-[13px] font-semibold tracking-wide">
                            <span>Ej:</span> <span className="opacity-80">AYD-123 · 4 pases</span>
                        </div>
                    </div>

                    {/* Tarjeta Código Personalizado (Violeta) */}
                    <div className="group relative p-10 max-md:p-8 rounded-[2.5rem] bg-[#faf5ff] border border-violet-200 transition-all duration-500 hover:shadow-[0_20px_50px_-15px_rgba(124,58,237,0.25)] hover:-translate-y-2 overflow-hidden reveal d2">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-violet-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                        <h3 className="font-serif text-[28px] text-ink mb-4 group-hover:text-violet-700 transition-colors">
                            Código personalizado por invitado
                        </h3>
                        <p className="text-[16px] leading-[1.6] text-ink-soft mb-8">
                            Cada invitado tiene su propio código único. El sistema sabe exactamente quién es, cuántos pases tiene, qué mesa le corresponde y qué menú eligió.
                        </p>
                        <div className="mt-auto inline-flex items-center gap-2 px-4 py-2.5 bg-violet-100 text-violet-700 rounded-xl font-mono text-[12px] font-semibold tracking-wide">
                            <span>Ej:</span> <span className="opacity-80">FAM. GARCÍA - INV-2847 · 4 pases · Mesa 12</span>
                        </div>
                    </div>
                </div>
            </div>


            {/* --- BLOQUE 2: LA IMPORTANCIA DEL CONTROL --- */}
            <div className="max-w-[1280px] mx-auto px-10 max-md:px-[22px] mb-[160px] max-md:mb-[100px]">
                <div className="text-center mb-16 reveal">
                    <span className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-ink-soft mb-4 block">
                        Por qué importa
                    </span>
                    <h2 className="font-serif text-[clamp(36px,4vw,54px)] leading-[1.05] tracking-tight text-ink mb-4">
                        ¿Por qué el control de invitados es tan importante?
                    </h2>
                    <p className="text-[18px] text-ink-soft max-w-[60ch] mx-auto">
                        Organizar un evento sin un sistema es mucho más estresante de lo que parece.
                    </p>
                </div>

                <div className="flex max-md:flex-col rounded-[2.5rem] overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] border border-rule-soft reveal">

                    {/* Zona Sin Control (Alerta Roja) */}
                    <div className="flex-1 p-12 max-md:p-8 bg-[#fff5f5] group hover:bg-[#ffebeb] transition-colors duration-500 relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 text-red-100 opacity-50 font-serif italic text-[150px] leading-none select-none group-hover:scale-110 transition-transform duration-700">!</div>
                        <div className="relative z-10">
                            <h3 className="font-serif text-[28px] text-red-700 mb-5 flex items-center gap-3">
                                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" /> Sin control
                            </h3>
                            <p className="text-[17px] leading-[1.7] text-red-900/80">
                                No sabes cuántos van a ir. Alguien trae personas extra. Un colado entra sin que te des cuenta. Pagas 120 platillos y aparecen 150. <b className="font-semibold text-red-800">Caos en la entrada y no puedes disfrutar tu evento.</b>
                            </p>
                        </div>
                    </div>

                    {/* Zona Con Evento Clic (Éxito Verde Bosque) */}
                    <div className="flex-1 p-12 max-md:p-8 bg-[#f0fdf4] group hover:bg-[#dcfce7] transition-colors duration-500 relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 text-green-100 opacity-50 font-serif italic text-[150px] leading-none select-none group-hover:scale-110 transition-transform duration-700">✓</div>
                        <div className="relative z-10">
                            <h3 className="font-serif text-[28px] text-[#1a3b32] mb-5 flex items-center gap-3">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#1a3b32]" /> Con Evento Clic
                            </h3>
                            <p className="text-[17px] leading-[1.7] text-[#1a3b32]/80">
                                Sabes exactamente quién confirmó, cuántos pases tiene cada quien y quién entró el día del evento. <b className="font-semibold text-[#1a3b32]">Tú y tu familia disfrutan — el sistema hace el trabajo.</b>
                            </p>
                        </div>
                    </div>

                </div>
            </div>


            {/* --- BLOQUE 3: 4 PASOS (Tarjetas iluminadas) --- */}
            <div className="max-w-[1400px] mx-auto px-10 max-md:px-[22px]">
                <div className="text-center mb-20 reveal">
                    <span className="font-sans text-[11px] font-bold tracking-[0.2em] uppercase text-ink-soft mb-4 block">
                        Súper Sencillo
                    </span>
                    <h2 className="font-serif text-[clamp(36px,4vw,54px)] leading-[1.05] tracking-tight text-ink mb-4">
                        Cómo funciona Evento Clic en 4 pasos
                    </h2>
                    <p className="text-[18px] text-ink-soft max-w-[60ch] mx-auto">
                        No necesitas saber nada de tecnología. En serio.
                    </p>
                </div>

                <div className="grid grid-cols-4 max-[1024px]:grid-cols-2 max-md:grid-cols-1 gap-6">
                    {[
                        { n: '1', t: 'Eliges tu paquete', d: 'Te contactamos y te pedimos los datos de tu evento.' },
                        { n: '2', t: 'Creamos tu invitación', d: 'La configuramos con tus colores, fotos y datos. Tú la apruebas.' },
                        { n: '3', t: 'Tus invitados confirman', d: 'Comparten el link y confirman directo desde ahí. Tú ves todo en tu panel.' },
                        { n: '4', t: 'El día del evento', d: 'Escaneas los QR en la entrada y controlas quién entra. Sin papel, sin caos.' },
                    ].map((step, i) => (
                        <div
                            key={i}
                            className="group relative p-10 max-md:p-8 rounded-[2rem] bg-[#fffcf9] border border-[#ce5a4e]/10 transition-all duration-500 hover:bg-white hover:border-transparent overflow-hidden hover:shadow-[0_25px_50px_-12px_rgba(206,90,78,0.15)] hover:-translate-y-2 reveal d1"
                            style={{ animationDelay: `${i * 150}ms` }}
                        >
                            {/* Número Gigante de Fondo que se colorea en Hover */}
                            <div className="absolute -right-4 -bottom-10 font-serif italic text-[180px] leading-none text-ink-soft opacity-5 group-hover:opacity-20 group-hover:text-[#ce5a4e] transition-all duration-700 select-none group-hover:scale-110 origin-bottom-right">
                                {step.n}
                            </div>

                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-full bg-[#ce5a4e]/10 text-[#ce5a4e] font-serif text-[28px] italic flex items-center justify-center mb-8 group-hover:bg-[#ce5a4e] group-hover:text-white transition-colors duration-500 shadow-sm">
                                    {step.n}
                                </div>
                                <h3 className="font-serif text-[24px] text-ink mb-4 leading-tight group-hover:text-[#ce5a4e] transition-colors duration-500">
                                    {step.t}
                                </h3>
                                <p className="text-[15px] leading-[1.6] text-ink-soft">
                                    {step.d}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}