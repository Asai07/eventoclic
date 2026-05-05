"use client";
import React, { useState } from 'react';
import { Icon, useReveal } from './landing-ui';

const QUIZ_OPTIONS = [
    {
        id: 'esencial',
        title: 'Necesito invitar rápido y económico',
        desc: 'No me complico — quiero algo bonito que pueda compartir ya.',
        recName: 'Esencial Express',
        recPrice: '$699 MXN',
        colorTheme: '#ce5a4e',
        bgTheme: 'bg-[#ce5a4e]',
        textColor: 'text-white',
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
    },
    {
        id: 'control',
        title: 'Ya tengo invitación, quiero cero colados',
        desc: 'Mi problema es el acceso — quiero saber exactamente quién entra.',
        recName: 'Control QR',
        recPrice: '$899 MXN',
        colorTheme: '#7c3aed',
        bgTheme: 'bg-violet-600',
        textColor: 'text-white',
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h6v6H3z"></path><path d="M15 3h6v6h-6z"></path><path d="M3 15h6v6H3z"></path><path d="M21 15v6"></path><path d="M15 21h6"></path><path d="M15 15h6"></path></svg>
    },
    {
        id: 'premium',
        title: 'Quiero invitación + saber quién confirmó',
        desc: 'No quiero estar rastreando respuestas por WhatsApp una por una.',
        recName: 'Premium',
        recPrice: '$1,499 MXN',
        colorTheme: '#1a1a1a',
        bgTheme: 'bg-ink',
        textColor: 'text-white',
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
    },
    {
        id: 'elite',
        title: 'Quiero control total y algo único',
        desc: 'Mi evento es importante — quiero la experiencia completa, sin estrés.',
        recName: 'Elite',
        recPrice: '$2,999 MXN',
        colorTheme: '#1a3b32',
        bgTheme: 'bg-[#1a3b32]',
        textColor: 'text-white',
        icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
    }
];

export function S9Quiz() {
    const ref = useReveal();
    const [selected, setSelected] = useState<typeof QUIZ_OPTIONS[0] | null>(null);
    const [isAnimating, setIsAnimating] = useState(false);

    // Manejo suave de la transición
    const handleSelect = (option: typeof QUIZ_OPTIONS[0]) => {
        setIsAnimating(true);
        setTimeout(() => {
            setSelected(option);
            setIsAnimating(false);
        }, 400);
    };

    const handleReset = () => {
        setIsAnimating(true);
        setTimeout(() => {
            setSelected(null);
            setIsAnimating(false);
        }, 400);
    };

    return (
        <section className="py-[120px] max-md:py-[80px] bg-[#fffcf9] relative overflow-hidden" ref={ref}>

            {/* Círculos decorativos desenfocados en el fondo */}
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#ffa364] rounded-full mix-blend-multiply filter blur-[150px] opacity-[0.04] pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#ce5a4e] rounded-full mix-blend-multiply filter blur-[150px] opacity-[0.04] pointer-events-none" />

            <div className="max-w-[1000px] mx-auto px-10 max-md:px-[22px] relative z-10 min-h-[450px] flex flex-col justify-center">

                {/* ENCABEZADO FIJO */}
                <div className="text-center mb-14 reveal">
                    <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-[#ce5a4e] inline-flex items-center gap-3">
                        <span className="w-8 h-[2px] bg-[#ce5a4e]/30 inline-block rounded-full" />
                        Descubre tu plan ideal
                        <span className="w-8 h-[2px] bg-[#ce5a4e]/30 inline-block rounded-full" />
                    </span>
                    <h2 className="font-serif font-normal text-[clamp(34px,4vw,54px)] leading-[1.05] tracking-tight text-ink mt-4">
                        ¿Qué es lo más importante para ti?
                    </h2>
                </div>

                {/* CONTENEDOR DINÁMICO */}
                <div className="relative w-full">

                    {/* ESTADO 1: MOSTRAR LAS 4 OPCIONES */}
                    {!selected && (
                        <div className={`grid grid-cols-2 max-md:grid-cols-1 gap-6 transition-all duration-400 ease-out 
              ${isAnimating ? 'opacity-0 scale-95 translate-y-4 pointer-events-none' : 'opacity-100 scale-100 translate-y-0'}`}>

                            {QUIZ_OPTIONS.map((opt, i) => (
                                <button
                                    key={opt.id}
                                    onClick={() => handleSelect(opt)}
                                    className="group flex flex-col text-left p-8 rounded-[2rem] bg-white border border-[#ce5a4e]/15 shadow-[0_10px_30px_-15px_rgba(206,90,78,0.05)] hover:shadow-[0_20px_40px_-15px_rgba(206,90,78,0.15)] hover:-translate-y-1.5 hover:border-[#ce5a4e]/40 transition-all duration-300 outline-none"
                                    style={{ animation: 'fadeUp 500ms ease-out both', animationDelay: `${i * 100}ms` }}
                                >
                                    <div className="w-12 h-12 rounded-full bg-[#fffcf9] border border-[#ce5a4e]/20 flex items-center justify-center text-[#ce5a4e] mb-6 group-hover:scale-110 transition-transform duration-300">
                                        {opt.icon}
                                    </div>
                                    <h3 className="font-serif text-[26px] leading-[1.2] text-ink mb-3 group-hover:text-[#ce5a4e] transition-colors">
                                        {opt.title}
                                    </h3>
                                    <p className="text-[16px] text-ink-soft leading-relaxed flex-1">
                                        {opt.desc}
                                    </p>

                                    {/* AQUÍ ESTÁ LA CORRECCIÓN DEL ÍCONO */}
                                    <div className="mt-8 flex items-center gap-2 text-[13px] font-sans font-semibold tracking-wider uppercase text-[#ce5a4e] opacity-60 group-hover:opacity-100 transition-opacity">
                                        Ver recomendación <span className="inline-block transition-transform duration-300 group-hover:translate-x-1"><Icon.arrow size={14} /></span>
                                    </div>
                                </button>
                            ))}
                        </div>
                    )}

                    {/* ESTADO 2: MOSTRAR EL RESULTADO / RECOMENDACIÓN */}
                    {selected && (
                        <div className={`mx-auto max-w-[600px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
              ${isAnimating ? 'opacity-0 scale-95 translate-y-8' : 'opacity-100 scale-100 translate-y-0'}`}>

                            <div className={`relative overflow-hidden rounded-[2.5rem] p-12 max-md:p-8 text-center shadow-[0_30px_60px_-15px_rgba(0,0,0,0.15)] ${selected.bgTheme} ${selected.textColor}`}>

                                <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />

                                <div className="relative z-10">
                                    <span className="font-sans text-[12px] font-bold tracking-[0.2em] uppercase opacity-80 mb-6 block">
                                        La mejor opción para tu evento es:
                                    </span>

                                    <h3 className="font-serif text-[clamp(42px,5vw,56px)] leading-none mb-4">
                                        {selected.recName}
                                    </h3>

                                    <div className="font-serif text-[32px] opacity-90 mb-10">
                                        {selected.recPrice}
                                    </div>

                                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                        <a
                                            href="#paquetes"
                                            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full font-medium text-[15px] tracking-wide bg-white text-ink hover:bg-[#f4f4f4] transition-all duration-300 shadow-lg hover:-translate-y-1"
                                            style={{ color: selected.colorTheme }}
                                        >
                                            Ver detalles del plan
                                        </a>

                                        <button
                                            onClick={handleReset}
                                            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-4 rounded-full font-medium text-[14px] tracking-wide border border-white/30 hover:bg-white/10 transition-all duration-300"
                                        >
                                            Elegir otra opción
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                </div>
            </div>

            <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
        </section>
    );
}