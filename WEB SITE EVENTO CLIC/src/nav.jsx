/* global React */
const { useEffect, useState } = React;

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="logo" aria-label="Evento Clic">
          evento<span className="italic">clic</span><span style={{color:'var(--wine)'}}>.</span>com
        </a>
        <div className="nav-links">
          <a href="#como">Cómo funciona</a>
          <a href="#paquetes">Paquetes</a>
          <a href="#invitaciones">Invitaciones</a>
          <a href="#faq">Preguntas</a>
        </div>
        <div className="nav-cta">
          <a className="btn primary" href="#cta-final">
            Organizar mis invitados <span className="arrow"><Icon.arrow size={14}/></span>
          </a>
        </div>
      </div>
    </nav>
  );
}

window.Nav = Nav;
