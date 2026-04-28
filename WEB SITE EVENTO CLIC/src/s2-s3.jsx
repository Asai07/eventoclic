/* global React, useReveal, WaxSeal, Starburst, Ph */

/* S2 — confidence bar */
function S2Confidence() {
  const ref = useReveal();
  return (
    <section className="confidence-bar" ref={ref} style={{padding:'56px 0'}}>
      <div className="container">
        <div className="confidence-grid">
          {[
            {n: '+620', sub: 'eventos organizados'},
            {n: '+80K', sub: 'invitados confirmados'},
            {n: '48h', sub: 'entrega paquete Esencial'},
            {n: '4.9/5', sub: 'valoración promedio'},
          ].map((m, i) => (
            <div key={i} className={`metric reveal d${i}`}>
              <div className="n"><em>{m.n}</em></div>
              <div className="label">{m.sub}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop: 28, textAlign:'center', fontFamily:'var(--serif)', fontStyle:'italic', fontSize: 17, color:'var(--ink-soft)'}}>
          Bodas · XV años · Bautizos · Graduaciones <span style={{color:'var(--muted)'}}>·</span> en todo México
        </div>
      </div>
    </section>
  );
}

/* S3 — problem */
function S3Problem() {
  const ref = useReveal();
  const consequences = [
    '¿Cuántos platillos debo pedir exactamente?',
    'Invitados no contemplados que llegan sin avisar.',
    'Ajustes de logística y mesas a última hora.',
    '¿Cuántos de los que dijeron "sí" realmente irán?',
  ];
  return (
    <section className="problem" ref={ref}>
      <span className="section-label">S3 / PROBLEMA</span>
      <div className="container">
        <div className="grid">
          <div>
            <div className="reveal">
              <span className="eyebrow">El dolor real</span>
            </div>
            <h2 className="display reveal d1" style={{marginTop: 22}}>
              Invitar es fácil. <span className="italic-accent">Saber quién realmente vendrá…</span> no tanto.
            </h2>
            <p className="reveal d2" style={{marginTop: 22, fontSize: 19, color:'var(--ink-soft)', maxWidth:'52ch'}}>
              Cuando las confirmaciones llegan tarde — o no llegan — todo tu evento se vuelve incierto.
            </p>
            <div className="consequence-list reveal d3">
              {consequences.map((c, i) => (
                <div className="consequence" key={i}>
                  <span className="num">0{i+1}</span>
                  <span className="txt">{c}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="reveal d2" style={{alignSelf:'stretch'}}>
            <Ph label="foto · anfitriona revisando WhatsApp · 4:5" aspect="4/5"/>
          </div>
        </div>

        <div className="problem-block reveal">
          <WaxSeal size="md" letter="?"/>
          <div className="tiny-label" style={{color:'rgba(233,227,215,0.7)', marginBottom: 24}}>La pregunta que te quita el sueño</div>
          <div className="q">¿Cuántas personas <span style={{color:'#E8C7A5', fontStyle:'italic'}}>realmente</span> asistirán a tu evento?</div>
        </div>
      </div>
    </section>
  );
}

window.S2Confidence = S2Confidence;
window.S3Problem = S3Problem;
