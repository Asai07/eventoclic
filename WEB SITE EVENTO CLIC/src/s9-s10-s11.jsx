/* global React, Icon, Starburst, useReveal, WaxSeal */
const { useState: useState_s9 } = React;

/* S9 — testimonials */
function S9Testimonials() {
  const ref = useReveal();
  const items = [
    {
      q: 'Finalmente supe exactamente cuántos platillos pedir. El panel me decía en vivo quién había confirmado y quién no.',
      name: 'Mariana R.',
      event: 'Boda · Querétaro · 2025',
      initial: 'M',
    },
    {
      q: 'El día del evento nadie entró sin su QR. Cero dramas en la puerta, cero colados. Fue lo más tranquilo de toda la noche.',
      name: 'Alejandro & Paulina',
      event: 'Boda · CDMX · 2025',
      initial: 'A',
    },
    {
      q: 'Hasta mi suegra de 72 años confirmó sola desde WhatsApp. No tuve que explicarle nada — solo abrió el link.',
      name: 'Sofía G.',
      event: 'XV Años · Monterrey · 2024',
      initial: 'S',
    },
  ];
  return (
    <section ref={ref} style={{background:'var(--bg-soft)'}}>
      <span className="section-label">S9 / TESTIMONIOS</span>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow reveal">Historias reales</span>
          <h2 className="display reveal d1">
            +620 eventos organizados. <span className="italic-accent">Estas son algunas de sus historias.</span>
          </h2>
        </div>

        <div className="testi-grid">
          {items.map((t, i) => (
            <div key={i} className={`testi reveal d${i}`}>
              <div className="quote-mark">"</div>
              <div className="quote">{t.q}</div>
              <div className="who">
                <div className="avatar">{t.initial}</div>
                <div>
                  <div className="name">{t.name}</div>
                  <div className="event">{t.event}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="rating-bar reveal">
          <div style={{display:'flex', alignItems:'center', gap:14}}>
            <div className="stars">★★★★★</div>
            <div>
              <div className="n">4.9<span style={{color:'var(--muted)'}}>/5</span></div>
              <div className="tiny-label">basado en 180+ reseñas · Bodas.com.mx</div>
            </div>
          </div>
          <a className="btn link" href="#cta-final">Ver más historias</a>
        </div>
      </div>
    </section>
  );
}

/* S10 — FAQ */
const FAQ_ITEMS = [
  {q: '¿Mis invitados necesitan descargar alguna aplicación?', a: 'No. Ninguna. Tus invitados confirman desde WhatsApp o desde un link normal en su navegador — exactamente como abrir cualquier mensaje. Funciona en cualquier celular, incluso los más básicos.'},
  {q: '¿Los adultos mayores van a poder confirmar?', a: 'Sí, y es la pregunta que más recibimos. El formulario está diseñado para una sola pantalla: nombre, cuántas personas asistirán y un botón grande. Si alguno realmente no puede, tú mismo puedes confirmar por él desde tu Centro de Control.'},
  {q: '¿Cuál es la diferencia entre los paquetes?', a: 'Esencial incluye invitación digital sencilla. Control QR es solo sistema (sin invitación, si ya tienes una). Premium combina invitación + organización. Elite es diseño exclusivo + soporte VIP con llamada personalizada.'},
  {q: '¿Cómo funciona el QR el día del evento?', a: 'Tu equipo abre el "Modo Recepción" desde cualquier celular, escanea el QR de cada invitado en la entrada y el sistema valida el acceso al instante: nombre, mesa y pases confirmados.'},
  {q: '¿Puedo cambiar algo después de contratar?', a: 'Sí. Textos, fotos, secciones, incluso la fecha — todos los cambios son gratuitos hasta 3 días antes del evento. Solo nos avisas por WhatsApp.'},
  {q: '¿Puedo subir mi lista desde Excel?', a: 'Sí, es la forma más rápida. Te compartimos una plantilla simple; la llenas con nombres y pases, la subes y todos los códigos se generan automáticamente.'},
  {q: '¿Qué pasa si cambio la fecha del evento?', a: 'Se actualiza en minutos: la invitación, los recordatorios, los tickets con QR. No pierdes nada de lo ya configurado y no hay costo extra.'},
  {q: '¿Mis datos y los de mis invitados están seguros?', a: 'Sí. Tu evento vive en un subdominio privado, los datos están cifrados y no compartimos información con terceros. Al terminar tu evento, puedes pedir la eliminación completa.'},
];

function S10FAQ() {
  const ref = useReveal();
  const [open, setOpen] = React.useState([0,1,2]); // first three open by default
  const toggle = (i) => setOpen(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);

  return (
    <section id="faq" ref={ref}>
      <span className="section-label">S10 / PREGUNTAS</span>
      <div className="container narrow">
        <div className="section-head">
          <span className="eyebrow reveal">Preguntas frecuentes</span>
          <h2 className="display reveal d1">
            ¿Tienes dudas? <span className="italic-accent">Aquí las resolvemos.</span>
          </h2>
          <p className="subtitle reveal d2">
            Las preguntas más comunes de quienes están organizando su evento.
          </p>
        </div>

        <div className="faq reveal">
          {FAQ_ITEMS.map((f, i) => (
            <div className={`faq-item ${open.includes(i) ? 'open' : ''}`} key={i}>
              <button className="faq-q" onClick={() => toggle(i)} aria-expanded={open.includes(i)}>
                <span>{f.q}</span>
                <span className="toggle">+</span>
              </button>
              <div className="faq-a"><p style={{margin:0}}>{f.a}</p></div>
            </div>
          ))}
        </div>

        <div className="reveal" style={{marginTop: 40, textAlign:'center'}}>
          <a className="btn ghost" href="#cta-final">
            ¿Tienes otra duda? Escríbenos <span className="arrow"><Icon.arrow size={14}/></span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* S11 — CTA final */
function S11CTAFinal() {
  const ref = useReveal();
  const waMsg = encodeURIComponent('¡Hola! Quiero organizar mis invitados para mi evento. ¿Pueden ayudarme a elegir el paquete ideal?');
  return (
    <section id="cta-final" className="cta-final" ref={ref}>
      <span className="section-label">S11 / SIGUIENTE PASO</span>
      <div className="container narrow">
        <div className="reveal" style={{marginBottom: 24}}>
          <WaxSeal size="md" letter="e"/>
        </div>
        <h2 className="display reveal d1">
          ¿Listo para organizar tu evento <span className="italic-accent">sin estrés?</span>
        </h2>
        <p className="sub reveal d2">
          Cuéntanos sobre tu evento y te ayudamos a elegir el plan ideal en menos de 5 minutos.
        </p>
        <div className="buttons reveal d3">
          <a className="btn wa" href={`https://wa.me/5215555555555?text=${waMsg}`} target="_blank" rel="noopener">
            <Icon.whatsapp size={16}/> Organizar mis invitados
          </a>
          <a className="btn ghost" href="#paquetes">Ver los paquetes</a>
        </div>
        <div className="guarantees reveal d4">
          <div className="guarantee"><span className="dot">✷</span> Sin contratos</div>
          <div className="guarantee"><span className="dot">✷</span> Soporte por WhatsApp</div>
          <div className="guarantee"><span className="dot">✷</span> Cambios sin costo</div>
        </div>
      </div>
    </section>
  );
}

/* Footer */
function Footer() {
  return (
    <footer>
      <div className="container wide">
        <div className="foot-grid">
          <div>
            <div className="logo" style={{fontSize: 24, marginBottom: 14}}>
              evento<span className="italic">clic</span><span style={{color:'var(--wine)'}}>.</span>com
            </div>
            <p style={{color:'var(--ink-soft)', maxWidth:'38ch', lineHeight:1.6, fontFamily:'var(--serif)', fontStyle:'italic', fontSize: 18}}>
              "El sistema que te dice exactamente quién vendrá a tu evento — y controla quién entra."
            </p>
          </div>
          <div>
            <h5>Producto</h5>
            <ul>
              <li><a href="#solucion">Sistema</a></li>
              <li><a href="#como">Cómo funciona</a></li>
              <li><a href="#paquetes">Paquetes</a></li>
              <li><a href="#faq">Preguntas</a></li>
            </ul>
          </div>
          <div>
            <h5>Eventos</h5>
            <ul>
              <li><a href="#">Bodas</a></li>
              <li><a href="#">XV años</a></li>
              <li><a href="#">Bautizos</a></li>
              <li><a href="#">Graduaciones</a></li>
            </ul>
          </div>
          <div>
            <h5>Contacto</h5>
            <ul>
              <li><a href="#">WhatsApp</a></li>
              <li><a href="#">contacto@eventoclic.com</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">Acceder al panel</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <div>© 2026 Evento Clic · Todos los derechos reservados</div>
          <div>Hecho con <span style={{color:'var(--wine)', fontFamily:'var(--script)', fontSize:16}}>cariño</span> en México</div>
        </div>
      </div>
    </footer>
  );
}

/* Sticky mobile WA CTA — shows from S3 onward */
function StickyWA() {
  const [show, setShow] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 1.2);
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const waMsg = encodeURIComponent('¡Hola! Quiero organizar mis invitados. ¿Pueden ayudarme?');
  return (
    <div className={`sticky-wa ${show ? 'in' : ''}`}>
      <a href={`https://wa.me/5215555555555?text=${waMsg}`} target="_blank" rel="noopener">
        <Icon.whatsapp size={18}/> Organizar mis invitados
      </a>
    </div>
  );
}

window.S9Testimonials = S9Testimonials;
window.S10FAQ = S10FAQ;
window.S11CTAFinal = S11CTAFinal;
window.Footer = Footer;
window.StickyWA = StickyWA;
