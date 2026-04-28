/* global React, ReactDOM,
   Nav, S1Hero, S2Confidence, S3Problem, S4Solution, S5QRDay, S6HowItWorks,
   S7Bifurcation, S8Plans, SGallery, S9Testimonials, S10FAQ, S11CTAFinal, Footer, StickyWA,
   TweaksPanel, useTweaks, TweakSection, TweakRadio, TweakToggle
*/

const { useState, useEffect } = React;

/* Tweakable defaults — persisted by host */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "cream",
  "seal_visible": true
}/*EDITMODE-END*/;

function App() {
  const [choice, setChoice] = useState(null);
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // apply palette tweak
  useEffect(() => {
    document.documentElement.setAttribute('data-palette', tweaks.palette || 'cream');
  }, [tweaks.palette]);

  return (
    <div className="page">
      <Nav/>
      <S1Hero/>
      <S2Confidence/>
      <S3Problem/>
      <S4Solution/>
      <S5QRDay/>
      <S6HowItWorks/>
      <S7Bifurcation choice={choice} setChoice={setChoice}/>
      <S8Plans choice={choice}/>
      <SGallery/>
      <S9Testimonials/>
      <S10FAQ/>
      <S11CTAFinal/>
      <Footer/>
      <StickyWA/>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Paleta" />
        <TweakRadio
          label="Modo"
          value={tweaks.palette}
          options={['cream', 'forest', 'mono']}
          onChange={v => setTweak('palette', v)}
        />
        <TweakSection label="Detalles" />
        <TweakToggle
          label="Sello de cera"
          value={tweaks.seal_visible}
          onChange={v => setTweak('seal_visible', v)}
        />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
