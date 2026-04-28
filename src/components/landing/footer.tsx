import React from 'react';

export function Footer() {
  const colorTerracotta = 'var(--color-terracotta, #8a3c2e)';
  return (
    <footer className="py-16 border-t border-rule">
      <div className="max-w-[1400px] mx-auto px-10 max-md:px-[22px]">
        <div className="grid grid-cols-4 gap-10 max-[820px]:grid-cols-2 max-[520px]:grid-cols-1">
          <div>
            <div className="text-2xl mb-3.5 font-sans font-semibold tracking-tight">
              evento<span className="font-serif italic font-medium">clic</span><span style={{ color: colorTerracotta }}>.</span>com
            </div>
            <p className="text-ink-soft max-w-[38ch] leading-relaxed font-serif italic text-[18px]">
              &ldquo;El sistema que te dice exactamente quién vendrá a tu evento — y controla quién entra.&rdquo;
            </p>
          </div>
          {[
            { title: 'Producto', links: [{ l: 'Sistema', h: '#solucion' }, { l: 'Cómo funciona', h: '#como' }, { l: 'Paquetes', h: '#paquetes' }, { l: 'Preguntas', h: '#faq' }] },
            { title: 'Eventos', links: [{ l: 'Bodas', h: '#' }, { l: 'XV años', h: '#' }, { l: 'Bautizos', h: '#' }, { l: 'Graduaciones', h: '#' }] },
            { title: 'Contacto', links: [{ l: 'WhatsApp', h: '#' }, { l: 'contacto@eventoclic.com', h: '#' }, { l: 'Instagram', h: '#' }, { l: 'Acceder al panel', h: '#' }] },
          ].map((col, i) => (
            <div key={i}>
              <h5 className="font-sans font-semibold text-sm mb-5 tracking-[0.04em]">{col.title}</h5>
              <ul className="list-none p-0 m-0 flex flex-col gap-3">
                {col.links.map((lnk, j) => (
                  <li key={j}><a href={lnk.h} className="text-[14px] text-ink-soft hover:text-ink transition-colors">{lnk.l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 pt-6 border-t border-rule flex justify-between items-center flex-wrap gap-4 text-[13px] text-muted">
          <div>© 2026 Evento Clic · Todos los derechos reservados</div>
          <div>Hecho con <span className="font-script text-[16px]" style={{ color: colorTerracotta }}>cariño</span> en México</div>
        </div>
      </div>
    </footer>
  );
}
