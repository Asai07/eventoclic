/* global React, Icon, Starburst, useReveal, WaxSeal, DashboardMock */

function S1Hero() {
  const ref = useReveal();
  return (
    <section id="top" className="hero" ref={ref}>
      <span className="section-label">S1 / HERO</span>
      <div className="container">
        <div className="grid">
          <div>
            <div className="reveal">
              <span className="tag dot" style={{marginBottom: 28}}>Ideal para bodas · XV años · eventos especiales</span>
            </div>
            <h1 className="display reveal d1">
              El sistema que organiza a tus invitados y controla <em>quién entra</em> a tu evento.
            </h1>
            <p className="lede reveal d2">
              Confirmaciones, códigos únicos y acceso con QR. Todo en un solo panel — sin revisar WhatsApp a media noche.
            </p>
            <div className="ctas reveal d3">
              <a className="btn primary" href="#cta-final">
                Organizar mis invitados <span className="arrow"><Icon.arrow size={14}/></span>
              </a>
              <a className="btn link" href="#solucion">Ver cómo funciona</a>
            </div>
            <div className="badges reveal d4">
              <div className="badge"><span className="badge-icon"><Icon.qr size={14}/></span> QR · Recepción</div>
              <div className="badge"><span className="badge-icon"><Icon.whatsapp size={14}/></span> WhatsApp</div>
              <div className="badge"><span className="badge-icon"><Icon.excel size={14}/></span> Excel · Lista</div>
            </div>
          </div>

          {/* Right visual: dashboard + polaroid overlap */}
          <div className="hero-viz reveal d2">
            <div className="polaroid" style={{top: '2%', left: '2%', width:'48%', zIndex: 2}}>
              <div className="ph photo" style={{aspectRatio: '3/4'}}>
                <div className="ph-label">foto de boda · pareja · B/W</div>
              </div>
              <div className="cap">Luisa & Edgar</div>
            </div>
            <div className="hero-dashboard" style={{left: '32%', width:'68%', height: '88%'}}>
              <DashboardMock/>
            </div>
            {/* Wax seal floating */}
            <div style={{position:'absolute', top:'4%', right:'2%', zIndex: 3}}>
              <WaxSeal size="md" letter="e"/>
            </div>
            {/* starburst accents */}
            <div style={{position:'absolute', bottom:'12%', left:'6%', zIndex: 3}}>
              <Starburst size={22}/>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

window.S1Hero = S1Hero;
