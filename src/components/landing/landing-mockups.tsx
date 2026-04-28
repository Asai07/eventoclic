"use client";
import React from 'react';

/* Placeholder images */
export function Ph({ label, aspect = "4/3" }: { label: string; aspect?: string }) {
  return (
    <div className="w-full h-full border border-rule flex items-center justify-center relative"
         style={{aspectRatio:aspect, background:'repeating-linear-gradient(135deg,transparent 0 9px,rgba(26,22,20,0.04) 9px 10px), #EEE7DF'}}>
      <span className="font-mono text-[11px] tracking-[0.15em] text-muted uppercase text-center px-3.5 py-2.5 bg-cream-card border border-rule max-w-[80%]">{label}</span>
    </div>
  );
}

/* Dashboard mockup */
export function DashboardMock() {
  return (
    <div className="p-[22px] flex flex-col gap-3.5 h-full">
      <div className="flex justify-between items-center">
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#E6A3A0]"/>
          <span className="w-2.5 h-2.5 rounded-full bg-[#E8CB8A]"/>
          <span className="w-2.5 h-2.5 rounded-full bg-[#9CC7A1]"/>
        </div>
        <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">centro de control · Luisa & Edgar</div>
      </div>
      <div className="grid grid-cols-3 gap-2.5 mt-1.5">
        {[{k:'Confirmados',v:'142',d:'de 180',c:'text-forest'},{k:'Pendientes',v:'31',d:'por contestar',c:'text-ink'},{k:'Declinaron',v:'7',d:'con excusa',c:'text-ink'}].map((m,i)=>(
          <div key={i} className="bg-cream border border-rule p-3.5 rounded">
            <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted mb-1.5">{m.k}</div>
            <div className={`font-serif text-[32px] tracking-tight leading-none ${m.c}`}>{m.v}</div>
            <div className="text-[11px] text-muted mt-1">{m.d}</div>
          </div>
        ))}
      </div>
      <div className="flex-1 bg-cream border border-rule rounded overflow-hidden flex flex-col">
        <div className="py-2.5 px-3.5 border-b border-rule flex justify-between items-center bg-cream-soft">
          <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">invitados · últimos</div>
          <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-wine">● en vivo</div>
        </div>
        {[{n:'Familia Álvarez Mendoza',code:'AM-204',s:'Confirmó · 4 pases',c:'#3E6B56'},{n:'Carla Gutiérrez',code:'CG-018',s:'Confirmó · 2 pases',c:'#3E6B56'},{n:'Familia Cordero',code:'CO-041',s:'Pendiente',c:'#B8884A'},{n:'Jesús Manuel',code:'JM-112',s:'Confirmó · 1 pase',c:'#3E6B56'}].map((row,i)=>(
          <div key={i} className={`grid grid-cols-[1fr_auto_auto] py-[11px] px-3.5 items-center gap-2.5 text-[12px] ${i<3?'border-b border-rule-soft':''}`}>
            <div>
              <div className="font-medium text-[12.5px]">{row.n}</div>
              <div className="font-mono text-[10px] text-muted mt-0.5">{row.code}</div>
            </div>
            <div className="text-[11px] font-medium" style={{color:row.c}}>{row.s}</div>
            <div className="font-mono text-[10px] text-muted">hace {i+1}m</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Mini codes panel */
export function MiniCodesPanel() {
  return (
    <div className="bg-cream-card p-3 h-full border border-rule flex flex-col gap-1.5" style={{aspectRatio:'4/3'}}>
      <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">mis códigos</div>
      {['AM-204','CG-018','CO-041','JM-112','RL-076'].map((c,i)=>(
        <div key={i} className="flex justify-between text-[10px] py-[5px] px-2 bg-cream rounded border border-rule-soft font-mono tracking-[0.1em]">
          <span>{c}</span><span className="text-wine">●</span>
        </div>
      ))}
    </div>
  );
}

/* Mini guest form */
export function MiniGuestForm() {
  return (
    <div className="bg-cream-card p-3.5 h-full border border-rule" style={{aspectRatio:'4/3'}}>
      <div className="w-full text-left">
        <div className="font-serif italic text-[16px] text-wine mb-2">Fuentes</div>
        <div className="text-[10px] text-ink-soft mb-2.5 leading-[1.4]">Hemos reservado <b>3 asientos</b> para su familia.</div>
        <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted mb-1">asistirás?</div>
        <div className="text-[10px] py-1.5 px-2 bg-cream border border-rule rounded flex justify-between">
          <span>3 personas</span><span>▾</span>
        </div>
        <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted mt-2.5 mb-1">código</div>
        <div className="text-[10px] font-mono py-1.5 px-2 bg-cream border border-rule rounded">AM-204</div>
      </div>
    </div>
  );
}

/* Mini QR scanner */
export function MiniScanner() {
  return (
    <div className="bg-forest p-2.5 h-full border text-forest-ink" style={{aspectRatio:'4/3', borderColor:'rgba(255,255,255,0.15)'}}>
      <div className="w-full h-full flex flex-col">
        <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-gold">modo recepción</div>
        <div className="flex-1 flex items-center justify-center my-2 relative">
          <div className="w-[90px] h-[90px] border border-gold rounded relative">
            {['nw','ne','sw','se'].map(k=>(
              <span key={k} className="absolute w-3.5 h-3.5" style={{
                borderColor:'#E8C7A5',
                top:k[0]==='n'?-2:'auto', bottom:k[0]==='s'?-2:'auto',
                left:k[1]==='w'?-2:'auto', right:k[1]==='e'?-2:'auto',
                borderTop:k[0]==='n'?'2px solid':'none', borderBottom:k[0]==='s'?'2px solid':'none',
                borderLeft:k[1]==='w'?'2px solid':'none', borderRight:k[1]==='e'?'2px solid':'none',
              }}/>
            ))}
          </div>
        </div>
        <div className="text-[10px] font-mono tracking-[0.1em] text-gold text-center">✓ JM-112 · ACCESO</div>
      </div>
    </div>
  );
}

/* Mini excel import */
export function MiniExcelImport() {
  return (
    <div className="bg-cream-card p-2.5 h-full border border-rule flex flex-col gap-[5px]" style={{aspectRatio:'16/10'}}>
      <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">importar lista · excel</div>
      {['Familia Álvarez · 4','Carla Gutiérrez · 2','Familia Cordero · 3','Jesús Manuel · 1','...178 más'].map((r,i)=>(
        <div key={i} className={`text-[10px] py-1 px-2 rounded border-l-2 border-wine ${i===4?'bg-transparent text-muted':'bg-cream text-ink'}`}>{r}</div>
      ))}
    </div>
  );
}

/* Mini whatsapp send */
export function MiniWhatsApp() {
  return (
    <div className="p-2.5 h-full border border-rule flex flex-col gap-1.5" style={{aspectRatio:'16/10', background:'#ECE5DD'}}>
      <div className="self-end max-w-[85%] text-[10px] text-ink py-2 px-2.5" style={{background:'#DCF8C6', borderRadius:'8px 8px 2px 8px'}}>
        Nuestra boda · Luisa & Edgar<br/>Tu código: <b>AM-204</b><br/>Confirma aquí →
      </div>
      <div className="self-start max-w-[80%] text-[10px] text-ink bg-white py-2 px-2.5" style={{borderRadius:'8px 8px 8px 2px'}}>
        ¡Ahí estaremos! ✨
      </div>
    </div>
  );
}

/* Mini live feed */
export function MiniLiveFeed() {
  return (
    <div className="bg-cream-card p-2.5 h-full border border-rule" style={{aspectRatio:'16/10'}}>
      <div className="flex justify-between mb-2">
        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-muted">en tiempo real</span>
        <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-wine">● 142 / 180</span>
      </div>
      <div className="h-1.5 bg-rule-soft rounded-full overflow-hidden mb-2.5">
        <div className="w-[78%] h-full bg-forest" />
      </div>
      {[{n:'Carla G.',t:'hace 2m'},{n:'Familia Ruiz',t:'hace 8m'},{n:'Jesús M.',t:'hace 14m'}].map((r,i)=>(
        <div key={i} className={`flex justify-between py-1 text-[10px] ${i<2?'border-b border-rule-soft':''}`}>
          <span>{r.n} confirmó</span><span className="text-muted">{r.t}</span>
        </div>
      ))}
    </div>
  );
}

/* QR graphic */
export function QRGraphic({ size = 150 }) {
  const seed = [1,1,1,1,1,1,1,0,1,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1,0,0,1,1,0,1,0,0,0,0,0,1,1,1,0,1,1,1,0,1,0,1,1,0,0,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,0,1,1,0,1,1,0,1,1,1,0,1,1,1,0,0,0,0,0,1,0,0,1,1,0,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,0,1,0,0,0,0,0,0,0,1,1,0,1,1,0,1,1,0,0,0,1,1,1,0,1,1,0,1,0,1,0,1,0,0,1,0,1,1,1,1,0,0,1,1,0,0,1,0,1,0,1,0,1,1,0,1,0,1,0,1,1,1,0,1,0,1,1,0,1,1,0,1,1,0,1,1,1,0,1,1,0,0,1,0,1,1,0,1,0,0,1,0,1,0,1,0,1,0,1,0,1,1,0,1,0,1,1,1,0,1,0,0,0,0,0,0,0,0,1,1,0,1,1,0,1,0,0,0,1,0,1,1,1,1,1,1,1,0,0,1,1,0,1,0,1,0,1,1,0,1,1,0,0,0,0,0,1,0,1,0,1,1,0,0,0,1,1,0,1,1,1,0,1,1,1,0,1,0,0,1,0,1,1,1,1,0,1,1,0,0,1,0,1,1,1,0,1,0,1,0,1,0,1,0,1,1,0,0,1,1,1,0,1,1,1,0,1,0,0,1,1,1,0,1,0,1,1,0,1,1,1,0,0,0,0,0,1,0,1,0,0,0,1,0,1,0,1,1,0,1,1,1,1,1,1,1,1,0,1,1,1,0,0,1,1,1,0,0,1,0];
  const cols = 20;
  const cell = size / cols;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="bg-white block">
      {seed.slice(0, cols*cols).map((v,i) => {
        if (!v) return null;
        const x = (i % cols) * cell;
        const y = Math.floor(i / cols) * cell;
        return <rect key={i} x={x} y={y} width={cell} height={cell} fill="#1A1614"/>;
      })}
    </svg>
  );
}
