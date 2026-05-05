"use client";
import React, { useState } from 'react';
import { Icon, useReveal } from './landing-ui';

// 1. DATOS DE LA TABLA COMPARATIVA
const comparativeData = {
    columns: [
        { key: 'feature', label: 'Característica', className: 'text-left font-sans text-xs font-semibold uppercase tracking-[0.18em] text-ink' },
        { key: 'esencial', label: 'Esencial', className: 'text-center font-serif text-xl font-medium text-[#ce5a4e]' },
        { key: 'control', label: 'Control QR', className: 'text-center font-serif text-xl font-medium text-violet-600' },
        { key: 'premium', label: 'Premium', className: 'text-center font-serif text-xl font-medium text-ink' },
        { key: 'elite', label: 'Elite', className: 'text-center font-serif text-xl font-medium text-[#1a3b32] border-r border-rule/50' },
    ],
    rows: [
        { feature: 'Precio MXN', esencial: '$699', control: '$899', premium: '$1,499', elite: '$2,999', isPrice: true },
        { feature: 'Invitación digital', esencial: 'Catálogo', control: null, premium: 'Catálogo', elite: 'Diseñada para ti' },
        { feature: 'Fotografías', esencial: '3', control: '1', premium: '9', elite: '12' },
        { feature: 'Secciones a elegir', esencial: '3', control: null, premium: '6', elite: 'Flexible' },
        { feature: 'Confirmación de asistencia', esencial: 'WhatsApp', control: 'Si', premium: 'Si', elite: 'Si' },
        { feature: 'Tipo de códigos', esencial: 'Generales x5', control: 'Personalizados', premium: 'Generales x10', elite: 'Si' },
        { feature: 'Tickets QR automáticos', esencial: null, control: 'Si', premium: null, elite: 'Si' },
        { feature: 'Centro de Control', esencial: null, control: 'Si', premium: 'Básico', elite: 'Si' },
        { feature: 'Envío de invitaciones', esencial: null, control: 'Si', premium: null, elite: 'Si' },
        { feature: 'Control de acceso en puerta', esencial: null, control: 'Si', premium: 'Check manual', elite: 'Si' },
        { feature: 'Exportación de lista', esencial: null, control: 'Si', premium: 'Excel básico', elite: 'Si' },
        { feature: 'Estadísticas en tiempo real', esencial: null, control: 'Si', premium: null, elite: 'Si' },
        { feature: 'Tiempo de entrega', esencial: '48 h', control: '48 h', premium: '72 h', elite: '8 días hábiles', isHighlight: true },
        { feature: 'Visibilidad previa al evento', esencial: '3 meses', control: '3 meses', premium: '6 meses', elite: '8 meses', isHighlight: true },
        { feature: 'Vigencia post-evento', esencial: '15 días naturales', control: '15 días naturales', premium: '15 días naturales', elite: '15 días naturales', isNote: true },
    ]
};

// Funciones auxiliares
function featIsPriceOrHighlight(content: string) {
    if (!content) return false;
    return content.startsWith('$') || content.endsWith('h') || content.endsWith('meses') || content.endsWith('hábiles');
}

function renderCellContent(content: string | null | boolean, columnKey: string, isNoteRow?: boolean) {
    if (content === null || content === false) {
        return <span className="text-muted text-xl font-light opacity-60">—</span>;
    }
    if (content === 'Si' || content === true) {
        return (
            <span className="text-[#1a3b32] mx-auto flex justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </span>
        );
    }

    let textColor = 'text-[#ce5a4e]';
    let cellBgClass = '';
    let fontWeight = 'font-normal';

    if (columnKey === 'control') {
        textColor = 'text-violet-600';
        if (isNoteRow) cellBgClass = 'bg-violet-50/50 rounded-lg p-2';
    } else if (columnKey === 'elite') {
        textColor = 'text-[#1a3b32]';
        fontWeight = 'font-semibold';
    } else if (columnKey === 'premium' && (featIsPriceOrHighlight(content))) {
        textColor = 'text-ink';
        fontWeight = 'font-semibold';
    }

    return <span className={`${textColor} ${fontWeight} ${cellBgClass}`}>{content}</span>;
}


// 2. COMPONENTE PRINCIPAL DE LA SECCIÓN
export function S8ComparisonTable() {
    const ref = useReveal();
    const [showTable, setShowTable] = useState(false);

    return (
        <section className="pt-8 pb-[140px] max-md:pt-4 max-md:pb-[80px] bg-white relative overflow-hidden" ref={ref}>
            <div className="max-w-[1400px] mx-auto px-10 max-md:px-[22px] relative z-10">

                {/* Botón Desplegable Independiente (Usando TUS estilos exactos) */}
                <div className="text-center mb-8 reveal">
                    {/* Botón Desplegable Independiente (Forzado anti-bugs de Tailwind) */}
                    <div className="text-center mb-8 reveal">
                        <button
                            onClick={() => setShowTable(!showTable)}
                            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-medium text-[15px] tracking-wide bg-[#ce5a4e] text-white hover:bg-[#ba4c41] shadow-[0_8px_20px_-6px_rgba(206,90,78,0.5)] hover:shadow-[0_12px_20px_-8px_rgba(206,90,78,0.6)] transition-all duration-300 hover:-translate-y-0.5 whitespace-nowrap"
                        >
                            {showTable ? "Ocultar comparativa de paquetes" : "Comparar paquetes a detalle"}
                            <span className={`inline-block transition-transform duration-300 ${showTable ? 'rotate-[-90deg]' : 'group-hover:translate-x-1'}`}>
                                <Icon.arrow size={15} />
                            </span>
                        </button>
                    </div>
                </div>

                {/* Tabla Animada */}
                <div className={`grid transition-[grid-template-rows] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${showTable ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                        <div className="border border-[#ce5a4e]/10 rounded-[2.5rem] shadow-[0_20px_50px_-15px_rgba(206,90,78,0.08)] bg-[#fffcf9] overflow-hidden mt-4">
                            <div className="p-12 max-md:p-8">

                                {/* Títulos de Tabla */}
                                <div className="mb-[60px] text-center">
                                    <span className="font-sans text-[11px] font-medium tracking-[0.22em] uppercase text-[#ce5a4e] inline-flex items-center gap-3">
                                        <span className="w-8 h-[2px] bg-[#ce5a4e]/30 inline-block rounded-full" />
                                        COMPARATIVA
                                        <span className="w-8 h-[2px] bg-[#ce5a4e]/30 inline-block rounded-full" />
                                    </span>
                                    <h2 className="font-serif font-normal text-[clamp(32px,3vw,48px)] leading-[1.05] tracking-tight text-ink mt-3">
                                        ¿Qué incluye cada paquete?
                                    </h2>
                                    <p className="text-[17px] text-ink-soft mt-5 max-w-[42ch] mx-auto text-pretty">
                                        Una vista rápida para que elijas sin dudas el plan ideal para tu evento.
                                    </p>
                                </div>

                                {/* Estructura de la Tabla */}
                                <div className="overflow-x-auto">
                                    <table className="w-full min-w-[800px] border-collapse text-[15px] leading-relaxed">
                                        <thead>
                                            <tr className="border-b border-rule-soft/60">
                                                {comparativeData.columns.map((col, i) => (
                                                    <th key={col.key} className={`px-6 py-6 whitespace-nowrap ${col.className} ${i === comparativeData.columns.length - 1 ? 'pr-10' : ''}`}>
                                                        {col.label}
                                                    </th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody className="font-sans text-ink-soft">
                                            {comparativeData.rows.map((row, i) => (
                                                <tr key={i} className={`border-b border-rule-soft/50 hover:bg-[#fff7f2]/50 transition-colors ${row.isNote ? 'bg-rule-soft/10 font-medium' : ''}`}>
                                                    <td className={`px-6 py-5 font-medium whitespace-nowrap ${row.isHighlight ? 'text-[#1a3b32] font-semibold' : ''}`}>
                                                        {row.feature}
                                                    </td>
                                                    <td className={`px-6 py-5 text-center whitespace-nowrap ${row.isPrice ? 'font-serif text-2xl text-[#ce5a4e] font-medium' : ''}`}>
                                                        {renderCellContent(row.esencial, 'esencial')}
                                                    </td>
                                                    <td className={`px-6 py-5 text-center whitespace-nowrap ${row.isPrice ? 'font-serif text-2xl text-violet-600 font-medium' : ''}`}>
                                                        {renderCellContent(row.control, 'control', row.isNote)}
                                                    </td>
                                                    <td className={`px-6 py-5 text-center whitespace-nowrap ${row.isPrice ? 'font-serif text-2xl text-ink font-semibold' : ''}`}>
                                                        {renderCellContent(row.premium, 'premium')}
                                                    </td>
                                                    <td className={`px-6 py-5 text-center whitespace-nowrap pr-10 border-r border-rule-soft ${row.isPrice ? 'font-serif text-2xl text-[#1a3b32] font-semibold' : ''}`}>
                                                        {renderCellContent(row.elite, 'elite')}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
}