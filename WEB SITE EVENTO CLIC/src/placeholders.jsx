/* global React */

/* Placeholder images — striped, labeled, with monospace hint for real asset */
function Ph({ label, aspect = "4/3", variant = "default", style = {} }) {
  const cls = variant === "forest" ? "ph forest" : "ph";
  return (
    <div className={cls} style={{aspectRatio: aspect, ...style}}>
      <div className="ph-label">{label}</div>
    </div>
  );
}

/* Dashboard mockup — simulated "Centro de Control" */
function DashboardMock() {
  return (
    <div style={{padding: 22, display: 'flex', flexDirection: 'column', gap: 14, height: '100%'}}>
      {/* topbar */}
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div style={{display:'flex', gap: 6}}>
          <span style={{width:10, height:10, borderRadius:'50%', background:'#E6A3A0'}}/>
          <span style={{width:10, height:10, borderRadius:'50%', background:'#E8CB8A'}}/>
          <span style={{width:10, height:10, borderRadius:'50%', background:'#9CC7A1'}}/>
        </div>
        <div className="tiny-label">centro de control · Luisa & Edgar</div>
      </div>

      {/* metrics */}
      <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap: 10, marginTop: 6}}>
        {[
          {k:'Confirmados', v:'142', d:'de 180'},
          {k:'Pendientes', v:'31', d:'por contestar'},
          {k:'Declinaron', v:'7', d:'con excusa'},
        ].map((m,i)=>(
          <div key={i} style={{
            background:'var(--bg)',
            border:'1px solid var(--rule)',
            padding: '14px 14px',
            borderRadius: 4,
          }}>
            <div className="tiny-label" style={{marginBottom: 6}}>{m.k}</div>
            <div style={{fontFamily:'var(--serif)', fontSize: 32, letterSpacing:'-0.02em', lineHeight: 1, color: i===0 ? 'var(--forest)' : 'var(--ink)'}}>{m.v}</div>
            <div style={{fontSize: 11, color: 'var(--muted)', marginTop: 4}}>{m.d}</div>
          </div>
        ))}
      </div>

      {/* guest list */}
      <div style={{
        flex: 1,
        background: 'var(--bg)',
        border: '1px solid var(--rule)',
        borderRadius: 4,
        overflow: 'hidden',
        display: 'flex', flexDirection: 'column',
      }}>
        <div style={{
          padding:'10px 14px', borderBottom:'1px solid var(--rule)',
          display:'flex', justifyContent:'space-between', alignItems:'center',
          background: 'var(--bg-soft)',
        }}>
          <div className="tiny-label">invitados · últimos</div>
          <div className="tiny-label" style={{color:'var(--wine)'}}>● en vivo</div>
        </div>
        {[
          {n:'Familia Álvarez Mendoza', code:'AM-204', s:'Confirmó · 4 pases', c:'#3E6B56'},
          {n:'Carla Gutiérrez', code:'CG-018', s:'Confirmó · 2 pases', c:'#3E6B56'},
          {n:'Familia Cordero', code:'CO-041', s:'Pendiente', c:'#B8884A'},
          {n:'Jesús Manuel', code:'JM-112', s:'Confirmó · 1 pase', c:'#3E6B56'},
        ].map((row,i)=>(
          <div key={i} style={{
            display:'grid', gridTemplateColumns:'1fr auto auto',
            padding:'11px 14px',
            borderBottom: i<3 ? '1px solid var(--rule-soft)' : 'none',
            alignItems:'center', gap:10,
            fontSize: 12,
          }}>
            <div>
              <div style={{fontWeight:500, fontSize: 12.5}}>{row.n}</div>
              <div style={{fontFamily:'var(--mono)', fontSize:10, color:'var(--muted)', marginTop: 2}}>{row.code}</div>
            </div>
            <div style={{fontSize: 11, color: row.c, fontWeight: 500}}>{row.s}</div>
            <div style={{fontFamily:'var(--mono)', fontSize:10, color:'var(--muted)'}}>hace {i+1}m</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Mini screenshot — codes panel */
function MiniCodesPanel() {
  return (
    <div className="ph" style={{background: 'var(--bg-card)', padding: 12, aspectRatio:'4/3', borderColor:'var(--rule)', backgroundImage:'none'}}>
      <div style={{width:'100%', height:'100%', display:'flex', flexDirection:'column', gap:6}}>
        <div className="tiny-label">mis códigos</div>
        {['AM-204','CG-018','CO-041','JM-112','RL-076'].map((c,i)=>(
          <div key={i} style={{display:'flex', justifyContent:'space-between', fontSize:10, padding:'5px 8px', background:'var(--bg)', borderRadius:3, border:'1px solid var(--rule-soft)', fontFamily:'var(--mono)', letterSpacing:'0.1em'}}>
            <span>{c}</span><span style={{color:'var(--wine)'}}>●</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Mini guest form */
function MiniGuestForm() {
  return (
    <div className="ph" style={{background: 'var(--bg-card)', padding: 14, aspectRatio:'4/3', borderColor:'var(--rule)', backgroundImage:'none', justifyContent:'flex-start'}}>
      <div style={{width:'100%', textAlign:'left'}}>
        <div style={{fontFamily:'var(--serif)', fontStyle:'italic', fontSize: 16, color:'var(--wine)', marginBottom: 8}}>Fuentes</div>
        <div style={{fontSize: 10, color:'var(--ink-soft)', marginBottom: 10, lineHeight:1.4}}>Hemos reservado <b>3 asientos</b> para su familia.</div>
        <div className="tiny-label" style={{marginBottom: 4}}>asistirás?</div>
        <div style={{fontSize: 10, padding:'6px 8px', background:'var(--bg)', border:'1px solid var(--rule)', borderRadius: 3, display:'flex', justifyContent:'space-between'}}>
          <span>3 personas</span><span>▾</span>
        </div>
        <div className="tiny-label" style={{marginTop:10, marginBottom:4}}>código</div>
        <div style={{fontSize:10, fontFamily:'var(--mono)', padding:'6px 8px', background:'var(--bg)', border:'1px solid var(--rule)', borderRadius:3}}>AM-204</div>
      </div>
    </div>
  );
}

/* Mini QR scanner view */
function MiniScanner() {
  return (
    <div className="ph" style={{background:'#1F3A34', padding:10, aspectRatio:'4/3', borderColor:'rgba(255,255,255,0.15)', backgroundImage:'none', color:'var(--forest-ink)'}}>
      <div style={{width:'100%', height:'100%', display:'flex', flexDirection:'column'}}>
        <div className="tiny-label" style={{color:'#E8C7A5'}}>modo recepción</div>
        <div style={{flex:1, display:'flex', alignItems:'center', justifyContent:'center', margin:'8px 0', position:'relative'}}>
          <div style={{width:90, height:90, border:'1px solid #E8C7A5', borderRadius:4, position:'relative'}}>
            {/* corner brackets */}
            {['nw','ne','sw','se'].map(k=>(
              <span key={k} style={{
                position:'absolute',
                width:14, height:14,
                borderColor:'#E8C7A5',
                top: k[0]==='n' ? -2 : 'auto',
                bottom: k[0]==='s' ? -2 : 'auto',
                left: k[1]==='w' ? -2 : 'auto',
                right: k[1]==='e' ? -2 : 'auto',
                borderTop: k[0]==='n' ? '2px solid' : 'none',
                borderBottom: k[0]==='s' ? '2px solid' : 'none',
                borderLeft: k[1]==='w' ? '2px solid' : 'none',
                borderRight: k[1]==='e' ? '2px solid' : 'none',
              }}/>
            ))}
          </div>
        </div>
        <div style={{fontSize:10, fontFamily:'var(--mono)', letterSpacing:'0.1em', color:'#E8C7A5', textAlign:'center'}}>✓ JM-112 · ACCESO</div>
      </div>
    </div>
  );
}

/* Mini excel import */
function MiniExcelImport() {
  return (
    <div className="ph" style={{background:'var(--bg-card)', padding:10, aspectRatio:'16/10', borderColor:'var(--rule)', backgroundImage:'none'}}>
      <div style={{width:'100%', height:'100%', display:'flex', flexDirection:'column', gap:5}}>
        <div className="tiny-label">importar lista · excel</div>
        {['Familia Álvarez · 4','Carla Gutiérrez · 2','Familia Cordero · 3','Jesús Manuel · 1','...178 más'].map((r,i)=>(
          <div key={i} style={{fontSize:10, padding:'4px 8px', background: i===4 ? 'transparent' : 'var(--bg)', borderRadius:2, borderLeft:'2px solid var(--wine)', color: i===4 ? 'var(--muted)' : 'var(--ink)'}}>
            {r}
          </div>
        ))}
      </div>
    </div>
  );
}

/* Mini whatsapp send */
function MiniWhatsApp() {
  return (
    <div className="ph" style={{background:'#ECE5DD', padding:10, aspectRatio:'16/10', borderColor:'var(--rule)', backgroundImage:'none'}}>
      <div style={{width:'100%', display:'flex', flexDirection:'column', gap:6}}>
        <div style={{background:'#DCF8C6', padding:'8px 10px', borderRadius:'8px 8px 2px 8px', fontSize:10, color:'#1A1614', alignSelf:'flex-end', maxWidth:'85%'}}>
          Nuestra boda · Luisa & Edgar<br/>Tu código: <b>AM-204</b><br/>Confirma aquí →
        </div>
        <div style={{background:'white', padding:'8px 10px', borderRadius:'8px 8px 8px 2px', fontSize:10, color:'#1A1614', alignSelf:'flex-start', maxWidth:'80%'}}>
          ¡Ahí estaremos! ✨
        </div>
      </div>
    </div>
  );
}

/* Live confirmations ticker */
function MiniLiveFeed() {
  return (
    <div className="ph" style={{background:'var(--bg-card)', padding:10, aspectRatio:'16/10', borderColor:'var(--rule)', backgroundImage:'none'}}>
      <div style={{width:'100%'}}>
        <div style={{display:'flex', justifyContent:'space-between', marginBottom: 8}}>
          <span className="tiny-label">en tiempo real</span>
          <span className="tiny-label" style={{color:'var(--wine)'}}>● 142 / 180</span>
        </div>
        <div style={{height: 6, background:'var(--rule-soft)', borderRadius: 3, overflow:'hidden', marginBottom: 10}}>
          <div style={{width:'78%', height:'100%', background:'var(--forest)'}}/>
        </div>
        {[
          {n:'Carla G.', t:'hace 2m'},
          {n:'Familia Ruiz', t:'hace 8m'},
          {n:'Jesús M.', t:'hace 14m'},
        ].map((r,i)=>(
          <div key={i} style={{display:'flex', justifyContent:'space-between', padding:'4px 0', fontSize:10, borderBottom: i<2 ? '1px solid var(--rule-soft)' : 'none'}}>
            <span>{r.n} confirmó</span><span style={{color:'var(--muted)'}}>{r.t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* QR graphic (CSS-grid squares, not real QR) */
function QRGraphic({ size = 150 }) {
  const cells = [];
  // pseudo-random but stable pattern
  const seed = [
    1,1,1,1,1,1,1,0,1,0,0,1,1,1,1,1,1,1,1,1,
    1,0,0,0,0,0,1,0,0,1,1,0,1,0,0,0,0,0,1,1,
    1,0,1,1,1,0,1,0,1,1,0,0,1,0,1,1,1,0,1,1,
    1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,1,1,0,1,1,
    1,0,1,1,1,0,1,0,1,1,0,1,1,0,1,1,1,0,1,1,
    1,0,0,0,0,0,1,0,0,1,1,0,1,0,0,0,0,0,1,1,
    1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,1,1,1,1,1,
    0,0,0,0,0,0,0,0,1,1,0,1,0,0,0,0,0,0,0,1,
    1,0,1,1,0,1,1,0,0,0,1,1,1,0,1,1,0,1,0,1,
    0,1,0,0,1,0,1,1,1,1,0,0,1,1,0,0,1,0,1,0,
    1,0,1,1,0,1,0,1,0,1,1,1,0,1,0,1,1,0,1,1,
    0,1,1,0,1,1,1,0,1,1,0,0,1,0,1,1,0,1,0,0,
    1,0,1,0,1,0,1,0,1,0,1,1,0,1,0,1,1,1,0,1,
    0,0,0,0,0,0,0,0,1,1,0,1,1,0,1,0,0,0,1,0,
    1,1,1,1,1,1,1,0,0,1,1,0,1,0,1,0,1,1,0,1,
    1,0,0,0,0,0,1,0,1,0,1,1,0,0,0,1,1,0,1,1,
    1,0,1,1,1,0,1,0,0,1,0,1,1,1,1,0,1,1,0,0,
    1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,1,0,0,1,1,
    1,0,1,1,1,0,1,0,0,1,1,1,0,1,0,1,1,0,1,1,
    1,0,0,0,0,0,1,0,1,0,0,0,1,0,1,0,1,1,0,1,
    1,1,1,1,1,1,1,0,1,1,1,0,0,1,1,1,0,0,1,0,
  ];
  const cols = 20;
  const cell = size / cols;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{background:'white', display:'block'}}>
      {seed.slice(0, cols*cols).map((v,i)=>{
        if (!v) return null;
        const x = (i % cols) * cell;
        const y = Math.floor(i / cols) * cell;
        return <rect key={i} x={x} y={y} width={cell} height={cell} fill="#1A1614"/>;
      })}
    </svg>
  );
}

Object.assign(window, { Ph, DashboardMock, MiniCodesPanel, MiniGuestForm, MiniScanner, MiniExcelImport, MiniWhatsApp, MiniLiveFeed, QRGraphic });
