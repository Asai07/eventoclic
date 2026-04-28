"use client";

import React, { useEffect, useRef } from "react";

/* ---------- ICONS ---------- */
export const Icon = {
  arrow: (p: { size?: number }) => (
    <svg viewBox="0 0 24 24" width={p.size || 16} height={p.size || 16} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="13 6 19 12 13 18" />
    </svg>
  ),
  check: (p: { size?: number }) => (
    <svg viewBox="0 0 24 24" width={p.size || 14} height={p.size || 14} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="4 12 10 18 20 6" />
    </svg>
  ),
  qr: (p: { size?: number }) => (
    <svg viewBox="0 0 24 24" width={p.size || 14} height={p.size || 14} fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" /><path d="M14 14h3v3M20 14v3M14 20h7" />
    </svg>
  ),
  whatsapp: (p: { size?: number }) => (
    <svg viewBox="0 0 24 24" width={p.size || 16} height={p.size || 16} fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.76.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 004.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.02A9.86 9.86 0 0012.04 2zm0 18.13h-.01a8.22 8.22 0 01-4.19-1.15l-.3-.18-3.11.82.83-3.03-.2-.31a8.22 8.22 0 01-1.26-4.37c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.41a8.18 8.18 0 012.41 5.83c0 4.54-3.7 8.22-8.23 8.22zm4.52-6.16c-.25-.12-1.47-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.77-1.84-.2-.48-.4-.42-.56-.42-.14-.01-.31-.01-.48-.01-.16 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.02 2.57.12.16 1.76 2.69 4.27 3.77.6.26 1.06.41 1.42.53.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.08.14-1.18-.06-.1-.22-.16-.47-.28z" />
    </svg>
  ),
  star: (p: { size?: number }) => (
    <svg viewBox="0 0 24 24" width={p.size || 14} height={p.size || 14} fill="currentColor">
      <path d="M12 2l3 7 7 .6-5.3 4.7 1.6 7-6.3-3.8L6 21l1.6-7L2.3 9.6 9.3 9z" />
    </svg>
  ),
  sparkle: (p: { size?: number }) => (
    <svg viewBox="0 0 20 20" width={p.size || 12} height={p.size || 12} fill="currentColor">
      <path d="M10 0 L11.2 8.8 L20 10 L11.2 11.2 L10 20 L8.8 11.2 L0 10 L8.8 8.8 Z" />
    </svg>
  ),
  excel: (p: { size?: number }) => (
    <svg viewBox="0 0 24 24" width={p.size || 14} height={p.size || 14} fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="3" y="3" width="18" height="18" rx="1" />
      <line x1="3" y1="9" x2="21" y2="9" /><line x1="3" y1="15" x2="21" y2="15" />
      <line x1="9" y1="3" x2="9" y2="21" /><line x1="15" y1="3" x2="15" y2="21" />
    </svg>
  ),
};

/* ---------- Starburst / sparkle ---------- */
export function Starburst({ size = 14, color }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ color: color || 'var(--color-wine)' }} fill="currentColor" aria-hidden="true">
      <path d="M12 1 L13.2 10.8 L23 12 L13.2 13.2 L12 23 L10.8 13.2 L1 12 L10.8 10.8 Z" />
    </svg>
  );
}

/* ---------- Scroll reveal hook ---------- */
export function useReveal() {
  const ref = useRef<any>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = el.querySelectorAll('.reveal');
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    items.forEach((i: Element) => obs.observe(i));
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ---------- Wax seal component ---------- */
export function WaxSeal({ size = "md", letter = "e" }: { size?: "sm" | "md" | "lg", letter?: string }) {
  const dims = size === "sm" ? "w-16 h-16 text-2xl" : size === "lg" ? "w-32 h-32 text-[44px]" : "w-[92px] h-[92px] text-[32px]";
  return (
    <span
      className={`${dims} rounded-full inline-flex items-center justify-center font-serif italic shrink-0 relative`}
      style={{
        background: 'radial-gradient(circle at 30% 28%, #B14536 0%, #8B2E26 45%, #5A1A15 100%)',
        color: '#F5E6D8',
        boxShadow: 'inset -6px -6px 16px rgba(0,0,0,0.35), inset 6px 6px 12px rgba(255,200,180,0.15), 0 8px 24px -8px rgba(90,26,21,0.5)',
      }}
      aria-hidden="true"
    >
      <span
        className="absolute inset-1.5 rounded-full"
        style={{ border: '1px dashed rgba(245,230,216,0.35)' }}
      />
      <span className="font-script relative" style={{ fontStyle: 'normal' }}>{letter}</span>
    </span>
  );
}
