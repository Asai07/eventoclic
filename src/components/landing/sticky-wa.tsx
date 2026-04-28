"use client";
import React, { useState, useEffect } from 'react';
import { Icon } from './landing-ui';

export function StickyWA() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 1.2);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const waMsg = encodeURIComponent('¡Hola! Quiero organizar mis invitados. ¿Pueden ayudarme?');
  return (
    <div className={`fixed bottom-0 inset-x-0 z-50 flex justify-center pb-5 pointer-events-none transition-all duration-300 md:hidden ${show ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'}`}>
      <a href={`https://wa.me/5215555555555?text=${waMsg}`} target="_blank" rel="noopener"
        className="pointer-events-auto inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-medium text-sm bg-wa text-white shadow-xl">
        <Icon.whatsapp size={18} /> Organizar mis invitados
      </a>
    </div>
  );
}
