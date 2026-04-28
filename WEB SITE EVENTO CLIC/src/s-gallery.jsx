/* global React, Icon, Starburst, useReveal, WaxSeal */
const { useState: useState_gal } = React;

const GALLERY = [
  { id: 'siena',   name: 'Siena',   type: 'boda',    style: 'Clásica floral',   plan: 'Premium · Esencial', palette: ['#F5E6D8','#8B2E26','#2A4942'], accent: '#8B2E26' },
  { id: 'olivo',   name: 'Olivo',   type: 'boda',    style: 'Botánica minimal', plan: 'Esencial · Premium', palette: ['#EFEAE0','#1F3A34','#C9A35C'], accent: '#1F3A34' },
  { id: 'aurora',  name: 'Aurora',  type: 'xv',      style: 'Editorial serif',  plan: 'Elite',              palette: ['#F3E3D8','#C94E42','#1A1614'], accent: '#C94E42' },
  { id: 'luz',     name: 'Luz',     type: 'xv',      style: 'Romántica dorada', plan: 'Premium · Elite',    palette: ['#FBE9E3','#C9A35C','#6B4A30'], accent: '#C9A35C' },
  { id: 'marble',  name: 'Mármol',  type: 'boda',    style: 'Moderna mármol',   plan: 'Elite',              palette: ['#EDE8E2','#2A2622','#8B7E72'], accent: '#2A2622' },
  { id: 'sello',   name: 'Sello',   type: 'boda',    style: 'Lacre & serif',    plan: 'Premium',            palette: ['#F5F1EC','#8B2E26','#3A2822'], accent: '#8B2E26' },
  { id: 'brisa',   name: 'Brisa',   type: 'bautizo', style: 'Suave acuarela',   plan: 'Esencial',           palette: ['#F6F0E8','#A9B9A6','#6B7A66'], accent: '#6B7A66' },
  { id: 'noche',   name: 'Noche',   type: 'xv',      style: 'Dramática oscura', plan: 'Elite',              palette: ['#14171F','#C9A35C','#E8C7A5'], accent: '#C9A35C' },
];

const FILTERS = [
  { id: 'todos',   label: 'Todos' },
  { id: 'boda',    label: 'Bodas' },
  { id: 'xv',      label: 'XV años' },
  { id: 'bautizo', label: 'Bautizos' },
];

/* A stylized invitation preview — no real SVG illustration, just type + composition */
function InvitationPreview({ model }) {
  const [bg, primary, secondary] = model.palette;
  const dark = ['noche','aurora'].includes(model.id);
  const ink = dark ? '#F5F1EC' : '#1A1614';
  const soft = dark ? 'rgba(245,241,236,0.7)' : 'rgba(26,22,20,0.55)';

  return (
    <div
      style={{
        position:'absolute', inset: 0,
        background: bg,
        color: ink,
        padding: '32px 28px 28px',
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div style={{
        fontFamily:'var(--sans)', fontSize: 9, letterSpacing:'0.3em',
        color: soft, textTransform:'uppercase', textAlign:'center',
      }}>
        {model.type === 'boda' ? 'Nuestra Boda' : model.type === 'xv' ? 'Mis XV años' : 'Bautizo'}
      </div>

      {/* Hairline rule */}
      <div style={{margin:'14px auto 12px', width: 28, height: 1, background: primary, opacity: 0.8}}/>

      {/* Names / monogram */}
      <div style={{textAlign:'center', marginTop: 8}}>
        <div style={{
          fontFamily:'var(--serif)', fontWeight: 400,
          fontSize: 26, lineHeight: 1.0, letterSpacing:'-0.01em',
        }}>
          {model.type === 'boda' ? 'Luisa' : 'Valentina'}
        </div>
        <div style={{
          fontFamily:'var(--script)', fontSize: 30, color: primary,
          margin:'2px 0', lineHeight: 1,
        }}>
          {model.type === 'boda' ? '&' : '·'}
        </div>
        <div style={{
          fontFamily:'var(--serif)', fontWeight: 400,
          fontSize: 26, lineHeight: 1.0, letterSpacing:'-0.01em',
        }}>
          {model.type === 'boda' ? 'Edgar' : 'Quinceañera'}
        </div>
      </div>

      {/* Photo slot (striped placeholder, palette-tinted) */}
      <div style={{
        marginTop: 18,
        flex: 1,
        background: `
          repeating-linear-gradient(135deg, transparent 0 6px, ${dark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)'} 6px 7px),
          ${secondary}22
        `,
        border: `1px solid ${dark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.08)'}`,
        display:'flex', alignItems:'center', justifyContent:'center',
        position:'relative',
      }}>
        <span style={{
          fontFamily:'var(--mono)', fontSize: 9, letterSpacing:'0.14em',
          color: soft, textTransform:'uppercase',
        }}>foto · pareja</span>
        {/* Tiny accent (wax dot or starburst) */}
        <span style={{
          position:'absolute', bottom: -10, right: -10,
          width: 28, height: 28, borderRadius:'50%',
          background: primary,
          boxShadow:'inset -3px -3px 6px rgba(0,0,0,0.25)',
          display:'flex', alignItems:'center', justifyContent:'center',
          fontFamily:'var(--script)', color:'#F5E6D8', fontSize: 14,
        }}>e</span>
      </div>

      {/* Date */}
      <div style={{marginTop: 14, textAlign:'center'}}>
        <div style={{fontFamily:'var(--mono)', fontSize: 9, letterSpacing:'0.22em', color: soft}}>
          27 · SEPTIEMBRE · 2026
        </div>
        <div style={{
          marginTop: 8,
          fontFamily:'var(--script)', fontSize: 16,
          color: primary, lineHeight: 1,
        }}>
          {model.style}
        </div>
      </div>
    </div>
  );
}

function SGallery() {
  const ref = useReveal();
  const [filter, setFilter] = useState_gal('todos');
  const [hovered, setHovered] = useState_gal(null);

  const visible = GALLERY.filter(m => filter === 'todos' ? true : m.type === filter);

  return (
    <section id="invitaciones" ref={ref} style={{background:'var(--bg)'}}>
      <span className="section-label">S+ / GALERÍA</span>
      <div className="container wide">
        <div className="section-head">
          <span className="eyebrow reveal">Invitaciones</span>
          <h2 className="display reveal d1">
            Modelos pensados para <span className="italic-accent">bodas y XV años.</span>
          </h2>
          <p className="subtitle reveal d2">
            Cada diseño se personaliza con tus colores, textos y fotografías. Explora algunos de los modelos disponibles.
          </p>
        </div>

        {/* Filters */}
        <div className="reveal" style={{
          display:'flex', gap: 8, flexWrap:'wrap',
          marginBottom: 40, paddingBottom: 22,
          borderBottom:'1px solid var(--rule)',
          alignItems:'center', justifyContent:'space-between',
        }}>
          <div style={{display:'flex', gap: 8, flexWrap:'wrap'}}>
            {FILTERS.map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className="tag"
                style={{
                  cursor:'pointer',
                  background: filter === f.id ? 'var(--ink)' : 'transparent',
                  color: filter === f.id ? 'var(--bg)' : 'var(--ink-soft)',
                  borderColor: filter === f.id ? 'var(--ink)' : 'var(--rule)',
                  transition:'all 160ms ease',
                }}
              >
                {f.label}
                <span style={{opacity: 0.6, fontWeight: 400}}>
                  {f.id === 'todos' ? GALLERY.length : GALLERY.filter(m => m.type === f.id).length}
                </span>
              </button>
            ))}
          </div>
          <div className="tiny-label" style={{color:'var(--muted)'}}>
            {visible.length} modelo{visible.length===1?'':'s'} · se personalizan a tu gusto
          </div>
        </div>

        {/* Grid */}
        <div style={{
          display:'grid',
          gridTemplateColumns:'repeat(4, 1fr)',
          gap: 28,
        }} className="gallery-grid">
          {visible.map((m, i) => (
            <div
              key={m.id}
              className={`reveal d${i%4}`}
              onMouseEnter={() => setHovered(m.id)}
              onMouseLeave={() => setHovered(null)}
              style={{cursor:'pointer'}}
            >
              {/* Phone-ish aspect holder with the preview */}
              <div style={{
                position:'relative',
                aspectRatio: '9/14',
                border:'1px solid var(--rule)',
                background: m.palette[0],
                overflow:'hidden',
                boxShadow: hovered === m.id
                  ? '0 24px 48px -18px rgba(26,22,20,0.35)'
                  : '0 1px 0 rgba(26,22,20,0.04)',
                transform: hovered === m.id ? 'translateY(-4px)' : 'none',
                transition:'transform 300ms cubic-bezier(.2,.8,.2,1), box-shadow 300ms ease',
              }}>
                <InvitationPreview model={m}/>
                {/* Hover overlay → "Ver demo" */}
                <div style={{
                  position:'absolute', inset: 0,
                  background:'rgba(26,22,20,0.45)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  opacity: hovered === m.id ? 1 : 0,
                  transition:'opacity 220ms ease',
                }}>
                  <span className="btn ghost on-dark" style={{background:'transparent'}}>
                    Ver demo <Icon.arrow size={14}/>
                  </span>
                </div>
              </div>

              {/* Meta */}
              <div style={{marginTop: 14, display:'flex', justifyContent:'space-between', alignItems:'baseline', gap: 10}}>
                <div>
                  <div style={{fontFamily:'var(--serif)', fontSize: 22, letterSpacing:'-0.01em', lineHeight: 1.1}}>
                    {m.name}
                  </div>
                  <div className="tiny-label" style={{marginTop: 4}}>{m.style}</div>
                </div>
                {/* Color dots */}
                <div style={{display:'flex', gap: 4}}>
                  {m.palette.map((c, j) => (
                    <span key={j} style={{
                      width: 12, height: 12, borderRadius:'50%',
                      background: c,
                      border:'1px solid rgba(26,22,20,0.08)',
                    }}/>
                  ))}
                </div>
              </div>
              <div className="tiny-label" style={{marginTop: 8, color:'var(--wine)'}}>
                ✷ {m.plan}
              </div>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div className="reveal" style={{
          marginTop: 72,
          padding: '36px 40px',
          border:'1px solid var(--rule)',
          background:'var(--bg-card)',
          display:'flex', justifyContent:'space-between', alignItems:'center',
          gap: 28, flexWrap:'wrap',
        }}>
          <div>
            <div className="tiny-label" style={{color:'var(--wine)', marginBottom: 8}}>¿NO ENCUENTRAS LO QUE BUSCAS?</div>
            <div style={{fontFamily:'var(--serif)', fontSize: 26, letterSpacing:'-0.01em', maxWidth:'42ch', lineHeight:1.2}}>
              Con el paquete <span className="italic-accent">Elite</span> diseñamos una invitación exclusiva para tu evento — desde cero.
            </div>
          </div>
          <a className="btn primary" href="#paquetes">
            Ver paquete Elite <span className="arrow"><Icon.arrow size={14}/></span>
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 1100px) { .gallery-grid { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 820px)  { .gallery-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 20px !important; } }
        @media (max-width: 520px)  { .gallery-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

window.SGallery = SGallery;
