"use client";
import React from 'react';

export function Footer() {
  const linksData = [
    {
      title: 'Producto',
      links: [{ l: 'Sistema', h: '#solucion' }, { l: 'Cómo funciona', h: '#como' }, { l: 'Paquetes', h: '#paquetes' }, { l: 'Preguntas', h: '#faq' }]
    },
    {
      title: 'Eventos',
      links: [{ l: 'Bodas', h: '#' }, { l: 'XV años', h: '#' }, { l: 'Bautizos', h: '#' }, { l: 'Graduaciones', h: '#' }]
    },
    {
      title: 'Contacto',
      links: [{ l: 'WhatsApp', h: '#' }, { l: 'contacto@eventoclic.com', h: '#' }, { l: 'Instagram', h: '#' }, { l: 'Acceder al panel', h: '#' }]
    },
  ];

  return (
    <footer className="pt-[140px] pb-10 max-md:pt-[100px] bg-[#1a3b32] relative overflow-hidden border-t border-[#ffa364]/20">

      {/* --- LUCES Y GRADIENTES DE FONDO --- */}
      {/* Resplandor Ámbar en la esquina superior izquierda */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[60%] bg-[#ffa364] rounded-full mix-blend-overlay filter blur-[150px] opacity-40 pointer-events-none" />

      {/* Resplandor Terracota en la esquina inferior derecha */}
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[60%] bg-[#ce5a4e] rounded-full mix-blend-overlay filter blur-[150px] opacity-40 pointer-events-none" />

      {/* Luz central muy sutil para dar volumen */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[300px] bg-[radial-gradient(ellipse_at_center,rgba(255,163,100,0.05),transparent_70%)] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-10 max-md:px-[22px] relative z-10">

        {/* --- CONTENIDO PRINCIPAL --- */}
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr] max-[1024px]:grid-cols-2 max-[640px]:grid-cols-1 gap-12 lg:gap-20 mb-20">

          {/* Columna de Marca */}
          <div className="max-[1024px]:col-span-2 max-[640px]:col-span-1">
            <a href="#" className="inline-block text-[34px] mb-6 font-sans font-semibold tracking-tight text-white transition-transform hover:scale-105 origin-left drop-shadow-md">
              evento<span className="font-serif italic font-medium">clic</span><span className="text-[#ffa364]">.</span>com
            </a>
            <p className="text-white/70 max-w-[42ch] leading-[1.8] font-serif italic text-[20px] max-md:text-[18px]">
              &ldquo;El sistema que te dice exactamente quién vendrá a tu evento — y controla quién entra.&rdquo;
            </p>
          </div>

          {/* Columnas de Enlaces */}
          {linksData.map((col, i) => (
            <div key={i}>
              <h5 className="font-sans font-bold text-[11px] mb-8 tracking-[0.2em] uppercase text-[#ffa364] drop-shadow-sm">
                {col.title}
              </h5>
              <ul className="list-none p-0 m-0 flex flex-col gap-5">
                {col.links.map((lnk, j) => (
                  <li key={j}>
                    <a
                      href={lnk.h}
                      className="group inline-flex items-center text-[15.5px] font-medium text-white/60 hover:text-white transition-colors duration-300"
                    >
                      {/* Flecha Naranja que aparece en hover */}
                      <span className="overflow-hidden w-0 group-hover:w-4 transition-all duration-300 ease-out flex items-center text-[#ffa364]">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mr-1.5">
                          <polyline points="9 18 15 12 9 6"></polyline>
                        </svg>
                      </span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300 ease-out">
                        {lnk.l}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* --- MARCA DE AGUA GIGANTE --- */}
        <div className="w-full overflow-hidden flex justify-center items-center py-10 select-none pointer-events-none">
          <h2 className="text-[14vw] leading-none font-serif tracking-tighter text-white/[0.03] whitespace-nowrap drop-shadow-sm">
            evento<span className="italic">clic</span>
          </h2>
        </div>

        {/* --- BARRA INFERIOR LEGAL --- */}
        <div className="pt-8 border-t border-white/10 flex justify-between items-center flex-wrap gap-6 text-[13px] font-medium text-white/50">
          <div className="flex gap-6 flex-wrap">
            <span>© {new Date().getFullYear()} Evento Clic. Todos los derechos reservados.</span>
            <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Términos y Condiciones</a>
          </div>

          <div className="flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            Hecho con <span className="font-script text-[20px] text-[#ffa364] -mt-1 mx-0.5">cariño</span> en México
          </div>
        </div>

      </div>
    </footer>
  );
}