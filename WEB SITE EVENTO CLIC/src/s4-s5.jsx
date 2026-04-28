/* global React, Icon, Starburst, useReveal, WaxSeal, MiniCodesPanel, MiniGuestForm, MiniLiveFeed, MiniScanner, Ph, QRGraphic */

/* S4 — solution / 4 cards */
function S4Solution() {
  const ref = useReveal();
  const cards = [
    { n: '01', t: 'Código único por invitado', d: 'Cada familia o persona recibe un código irrepetible. Se acabaron los "¿quién era este número?".', M: MiniCodesPanel },
    { n: '02', t: 'Pases estrictamente limitados', d: 'Si invitaste a 3, confirman hasta 3. Sin sorpresas ni acompañantes imprevistos.', M: MiniGuestForm },
    { n: '03', t: 'Centro de Control en vivo', d: 'Confirmados, pendientes, menús, mesas. Todo actualizado al segundo.', M: MiniLiveFeed },
    { n: '04', t: 'Acceso con QR el día del evento', d: 'Cada invitado presenta su ticket, tú validas en segundos. Solo entran quienes invitaste.', M: MiniScanner },
  ];
  return (
    <section id="solucion" className="solution" ref={ref}>
      <span className="section-label">S4 / SOLUCIÓN</span>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow reveal">El sistema</span>
          <h2 className="display reveal d1">
            El <span className="italic-accent">Centro de Control</span> que te dice exactamente qué está pasando con tus invitados.
          </h2>
          <p className="subtitle reveal d2">
            Códigos únicos, confirmaciones automáticas y acceso con QR. Todo actualizado en tiempo real — desde tu celular o tu laptop.
          </p>
        </div>

        <div className="cards">
          {cards.map((c, i) => {
            const MiniComp = c.M;
            return (
              <div className={`sol-card reveal d${i}`} key={i}>
                <div className="n">{c.n}</div>
                <div className="title">{c.t}</div>
                <div className="desc">{c.d}</div>
                <div className="ph"><MiniComp/></div>
              </div>
            );
          })}
        </div>

        <div className="reveal" style={{marginTop: 44, display:'flex', gap: 14, alignItems:'center', justifyContent:'center', flexWrap:'wrap'}}>
          <span className="tiny-label" style={{color:'var(--ink-soft)'}}>→ Capturas reales del sistema · no es un render</span>
        </div>
      </div>
    </section>
  );
}

/* S5 — QR day reception */
function S5QRDay() {
  const ref = useReveal();
  return (
    <section className="qr-day" ref={ref}>
      <span className="section-label" style={{color:'rgba(233,227,215,0.5)'}}>S5 / EL DÍA DEL EVENTO</span>
      <div className="container">
        <div className="grid">
          <div>
            <div className="reveal" style={{marginBottom: 18}}>
              <span className="eyebrow" style={{color:'#E8C7A5'}}>Recepción con QR</span>
            </div>
            <h2 className="display reveal d1" style={{color:'var(--forest-ink)'}}>
              Un gran evento también comienza con <em>una gran bienvenida.</em>
            </h2>
            <p className="reveal d2" style={{marginTop: 24, fontSize: 19, color:'rgba(233,227,215,0.8)', maxWidth:'54ch', lineHeight: 1.55}}>
              El día de tu evento, cada invitado presenta su ticket con QR. Tú validas el acceso en segundos. <span style={{color:'#E8C7A5', fontStyle:'italic', fontFamily:'var(--serif)'}}>Solo entran quienes tú invitaste.</span>
            </p>

            <div className="steps">
              {[
                {n:'I', t:'El invitado recibe su ticket digital con QR al confirmar.'},
                {n:'II', t:'En la entrada, tu equipo escanea con el modo recepción.'},
                {n:'III', t:'Check-in validado: nombre, mesa y pases confirmados al instante.'},
              ].map((s, i) => (
                <div className={`step reveal d${i+1}`} key={i}>
                  <div className="n">{s.n}</div>
                  <div className="t">{s.t}</div>
                </div>
              ))}
            </div>

            <div className="reveal" style={{marginTop: 48}}>
              <a className="btn on-dark" href="#cta-final">
                Organizar mis invitados <span className="arrow"><Icon.arrow size={14}/></span>
              </a>
            </div>
          </div>

          <div className="reveal d2">
            <div className="ticket-phone">
              <div style={{display:'flex', justifyContent:'space-between', color:'#E8C7A5', fontSize: 11, fontFamily:'var(--mono)', padding: '4px 8px', opacity: 0.7}}>
                <span>19:00</span>
                <span>● ● ●</span>
              </div>
              <div className="ticket">
                <div style={{fontFamily:'var(--mono)', fontSize: 9, letterSpacing:'0.2em', color:'var(--wine)', marginBottom: 6}}>EVENTOCLIC · TICKET DIGITAL</div>
                <div className="name">Jesús Manuel</div>
                <div className="meta">Familia Álvarez · 1 pase</div>
                <div style={{fontFamily:'var(--serif)', fontStyle:'italic', fontSize: 22, color:'var(--wine)'}}>Luisa & Edgar</div>
                <div style={{fontSize: 11, color:'var(--muted)', marginTop: 4}}>27 · SEPTIEMBRE · 2026</div>
                <div className="sep"/>
                <div style={{margin: '4px auto'}}>
                  <QRGraphic size={140}/>
                </div>
                <div style={{fontFamily:'var(--mono)', fontSize: 10, letterSpacing:'0.2em', color:'var(--ink-soft)', marginTop: 10}}>AM-204 · MESA 07</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

window.S4Solution = S4Solution;
window.S5QRDay = S5QRDay;
