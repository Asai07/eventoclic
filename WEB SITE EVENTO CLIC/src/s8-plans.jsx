/* global React, Icon, useReveal */

/* S8 — 4 plans */
const PLANS = [
  {
    id: 'esencial',
    name: 'Esencial',
    tagline: 'Invitación digital + confirmaciones con códigos. Lista en 48 horas.',
    price: 899, launch: 699,
    group: 'BOTH',
    cta: 'Quiero mi Esencial',
    incl: [
      'Invitación digital de catálogo personalizada',
      'Hasta 6 fotografías',
      '4 secciones a elegir',
      'Contador regresivo',
      'Confirmación con códigos por grupos (hasta 6)',
      'Entrega en 48 horas hábiles',
    ],
    excl: [
      'Centro de Control con dashboard',
      'Recordatorios automáticos',
      'Tickets QR digitales',
      'Modo recepción con QR',
    ],
  },
  {
    id: 'control',
    name: 'Control QR',
    tagline: 'Ya tienes invitación. Ahora controla quién entra a tu evento.',
    price: 1099, launch: 899,
    group: 'A',
    cta: 'Quiero Control QR',
    incl: [
      'Formulario de confirmación personalizado',
      'Códigos únicos ilimitados por familia',
      'Pases estrictamente limitados',
      'Boletos digitales con QR automáticos',
      'Centro de Control completo',
      'Recordatorios automáticos por WhatsApp',
      'Modo recepción con escaneo QR',
      'Exportación a Excel',
    ],
    excl: ['Invitación digital de diseño'],
  },
  {
    id: 'premium',
    name: 'Premium',
    tagline: 'Invitación elegante + confirmaciones organizadas. Todo en un solo lugar.',
    price: 1599, launch: 1299,
    group: 'B',
    featured: true,
    flag: 'El más vendido',
    cta: 'Quiero mi Premium',
    incl: [
      'Invitación digital de catálogo personalizada',
      'Hasta 10 fotografías + galería',
      'Todas las secciones disponibles',
      'Confirmación integrada (hasta 15 códigos)',
      'Centro de Control con exportación Excel',
      'Modo recepción básico (check-in manual)',
      'Entrega en 3 días hábiles',
    ],
    excl: [
      'Tickets QR automáticos',
      'Recordatorios automáticos',
      'Escaneo QR en recepción',
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    tagline: 'Diseño exclusivo para tu evento + control total de principio a fin.',
    price: 2799, launch: null,
    group: 'B',
    flag: 'Diseño exclusivo',
    cta: 'Agendar llamada',
    incl: [
      'Invitación diseñada exclusivamente (no catálogo)',
      'Códigos únicos ilimitados',
      'Boletos digitales con QR automáticos',
      'Centro de Control + estadísticas en tiempo real',
      'Recordatorios y comunicación directa',
      'Modo recepción con escaneo QR',
      'Exportación avanzada (mesas, menús, invitados)',
      'Soporte VIP durante todo el proceso',
      'Disponibilidad el día del evento',
      'Dominio personalizado opcional',
      'Entrega en 7–8 días hábiles',
    ],
    excl: [],
  },
];

function S8Plans({ choice }) {
  const ref = useReveal();
  const isActive = (plan) => {
    if (!choice) return true;
    if (choice === 'A') return plan.group === 'A' || plan.id === 'esencial';
    if (choice === 'B') return plan.group === 'B' || plan.id === 'esencial';
    return true;
  };

  return (
    <section ref={ref} style={{paddingTop: 40}}>
      <div className="container wide">
        <div className="plans-wrap">
          <div className="plans-grid">
            {PLANS.map((p, i) => {
              const active = isActive(p);
              return (
                <div
                  key={p.id}
                  className={`plan reveal d${i} ${p.featured ? 'featured' : ''} ${active ? '' : 'dimmed'}`}
                >
                  {p.flag && (
                    <div className="badge-top">✷ {p.flag}</div>
                  )}
                  <div className="name">{p.name}</div>
                  <div className="tagline">{p.tagline}</div>
                  <div className="price">
                    {p.launch && <span className="strike">${p.price.toLocaleString('es-MX')}</span>}
                    <span className="now">${(p.launch || p.price).toLocaleString('es-MX')}</span>
                    <span className="mxn">MXN</span>
                  </div>
                  <div className="launch-tag">
                    {p.launch ? 'Precio de lanzamiento · tiempo limitado' : 'Sin descuento · proceso en dos pasos'}
                  </div>
                  <div className="divider"/>
                  <div className="tiny-label" style={{marginBottom: 10, color: p.featured ? 'var(--bg-soft)' : undefined}}>INCLUYE</div>
                  <ul className="feat-list">
                    {p.incl.map((f, j) => <li key={j}>{f}</li>)}
                    {p.excl.map((f, j) => <li key={'x'+j} className="excluded">{f}</li>)}
                  </ul>
                  <div className="cta">
                    <a
                      className={`btn ${p.featured ? 'ghost on-dark' : 'primary'}`}
                      href="#cta-final"
                      style={{width:'100%', justifyContent:'center'}}
                    >
                      {p.cta} <span className="arrow"><Icon.arrow size={14}/></span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="reveal" style={{textAlign:'center', marginTop: 32, color:'var(--ink-soft)', fontStyle:'italic', fontFamily:'var(--serif)', fontSize: 16}}>
          Todos los paquetes incluyen soporte por WhatsApp · Cambios sin costo hasta 3 días antes del evento.
        </div>
      </div>
    </section>
  );
}

window.S8Plans = S8Plans;
