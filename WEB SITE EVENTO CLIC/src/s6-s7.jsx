/* global React, useState, Icon, useReveal, MiniExcelImport, MiniWhatsApp, MiniLiveFeed */
const { useState: useState_s6 } = React;

/* S6 — 3 steps how it works */
function S6HowItWorks() {
  const ref = useReveal();
  return (
    <section id="como" ref={ref}>
      <span className="section-label">S6 / CÓMO FUNCIONA</span>
      <div className="container">
        <div className="section-head">
          <span className="eyebrow reveal">Tres pasos</span>
          <h2 className="display reveal d1">
            Organizar tus invitados es <span className="italic-accent">más fácil</span> de lo que imaginas.
          </h2>
          <p className="subtitle reveal d2">
            Desde que cargas tu lista hasta que escaneas el último QR en la entrada de tu evento.
          </p>
        </div>

        <div className="steps3">
          {[
            {n: '1', t: 'Importa tu lista', d: 'Sube tu Excel o escribe los nombres directamente. Nosotros te ayudamos si lo prefieres.', M: MiniExcelImport},
            {n: '2', t: 'Envía tu invitación', d: 'Comparte el link por WhatsApp. Cada invitado recibe su código único automáticamente.', M: MiniWhatsApp},
            {n: '3', t: 'Ve las confirmaciones en vivo', d: 'Cada confirmación aparece al instante en tu Centro de Control. Listas, mesas, menús.', M: MiniLiveFeed},
          ].map((s, i) => {
            const Mini = s.M;
            return (
              <div className={`step3 reveal d${i+1}`} key={i}>
                <div className="n">{s.n}</div>
                <div className="t">{s.t}</div>
                <div className="d">{s.d}</div>
                <div className="mini-shot"><Mini/></div>
              </div>
            );
          })}
        </div>

        <div className="step-note reveal">
          Tus invitados <b>no necesitan descargar ninguna aplicación.</b> Confirman desde su WhatsApp o desde un link — como si fuera un mensaje normal. Hasta los abuelos.
        </div>
      </div>
    </section>
  );
}

/* S7 — bifurcation */
function S7Bifurcation({ choice, setChoice }) {
  const ref = useReveal();
  return (
    <section id="paquetes" ref={ref} style={{paddingBottom: 40}}>
      <span className="section-label">S7 / DECISIÓN</span>
      <div className="container">
        <div className="section-head" style={{textAlign:'center', justifyItems:'center', marginBottom: 40}}>
          <span className="eyebrow reveal no-rule" style={{justifyContent:'center'}}>Antes que nada</span>
          <h2 className="display reveal d1" style={{textAlign:'center', maxWidth:'20ch', marginLeft:'auto', marginRight:'auto'}}>
            Elige según <span className="italic-accent">lo que necesitas.</span>
          </h2>
          <p className="subtitle reveal d2" style={{textAlign:'center', marginLeft:'auto', marginRight:'auto'}}>
            Dos caminos. Te mostramos solo los paquetes que aplican a tu caso.
          </p>
        </div>

        <div className="bifurcation">
          <button
            className={`choice reveal d1 ${choice === 'A' ? 'active' : ''}`}
            onClick={() => setChoice(choice === 'A' ? null : 'A')}
          >
            <div className="letter">A —</div>
            <div className="q">
              Ya tengo invitación.
              <br/>
              <span style={{color: 'var(--ink-soft)'}}>Solo necesito organizar mis invitados.</span>
            </div>
            <div className="shows">MUESTRA · ESENCIAL · CONTROL QR</div>
          </button>

          <button
            className={`choice reveal d2 ${choice === 'B' ? 'active' : ''}`}
            onClick={() => setChoice(choice === 'B' ? null : 'B')}
          >
            <div className="letter">B —</div>
            <div className="q">
              Quiero invitación digital
              <br/>
              <span style={{color: 'var(--ink-soft)'}}>+ organización de invitados.</span>
            </div>
            <div className="shows">MUESTRA · ESENCIAL · PREMIUM · ELITE</div>
          </button>
        </div>

        {choice && (
          <div style={{textAlign:'center', marginTop: 28, fontFamily:'var(--serif)', fontStyle:'italic', fontSize: 17, color:'var(--wine)'}}>
            ✷ Mostrando los paquetes para tu caso · <button className="btn link" style={{fontSize:14, fontStyle:'normal', fontFamily:'var(--sans)'}} onClick={() => setChoice(null)}>ver todos</button>
          </div>
        )}
      </div>
    </section>
  );
}

window.S6HowItWorks = S6HowItWorks;
window.S7Bifurcation = S7Bifurcation;
