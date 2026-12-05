import { useRef, useState } from 'react';
import ClickSpark from '../effects/ClickSpark.jsx';
import HeroEffect from './HeroEffect.jsx';

const slides = [
  { id: 'welcome', icon: '\uE004', title: 'Boas-vindas', type: 'Design', text: 'Que bom ter você aqui.', theme: 'welcome' },
  { id: 'song', icon: '\uE001', title: 'Santo, Santo, Santo', type: 'Letra', text: 'Santo, Santo, Santo,\nDeus onipotente.', theme: 'song' },
  { id: 'verse', icon: '\uE002', title: 'Salmo 150:6', type: 'Bíblia', text: 'Tudo quanto tem fôlego\nlouve ao Senhor.', theme: 'verse' },
];

function Projection({ label, slide, live = false }) {
  return (
    <div className="demo-projection">
      <h3><span className={live && slide ? 'demo-dot demo-dot--live' : 'demo-dot'} />{label}</h3>
      <div className={`projection-screen projection-screen--${slide?.theme ?? 'blank'}`} aria-live={live ? 'polite' : 'off'}>
        {slide ? (
          <div>
            <strong>{slide.text}</strong>
            <span>{slide.title}</span>
          </div>
        ) : 'Tela em branco'}
      </div>
    </div>
  );
}

export default function PresentationDemo() {
  const [preview, setPreview] = useState(slides[1]);
  const [live, setLive] = useState(slides[0]);
  const [sendCount, setSendCount] = useState(0);
  const signal = useRef(null);

  function sendLive() {
    setLive(preview);
    setSendCount((count) => count + 1);
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      signal.current?.spark();
    }
  }

  return (
    <div className="demo-stage" id="demonstracao" data-visual>
      <HeroEffect />
      <section className="demo-window" aria-labelledby="demo-title">
        <div className="demo-titlebar">
          <img src="assets/logo.png" alt="" width="24" height="24" />
          <h2 id="demo-title">Controle da apresentação</h2>
          <span>Demonstração</span>
        </div>
        <div className="demo-body">
          <div className="demo-library">
            <h3>Repertório</h3>
            <p>Selecione um item para conferir na prévia.</p>
            <ul>
              {slides.map((slide) => (
                <li key={slide.id}>
                  <button type="button" className="demo-slide" aria-pressed={preview.id === slide.id} onClick={() => setPreview(slide)}>
                    <span className="demo-icon" aria-hidden="true">{slide.icon}</span>
                    <span><strong>{slide.title}</strong><small>{slide.type}</small></span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <ClickSpark
            ref={signal}
            triggerOnClick={false}
            sparkColor={['#84abff', '#3cf08c']}
            shape="streak"
            direction={90}
            spread={42}
            sparkRadius={42}
            sparkSize={17}
            sparkCount={7}
            duration={460}
          >
            <div className="demo-monitors">
              <Projection label="Prévia" slide={preview} />
              <div className="demo-feed" aria-hidden="true">
                <span key={sendCount} className={sendCount > 0 ? 'demo-feed-arrow is-sending' : 'demo-feed-arrow'}>→</span>
              </div>
              <Projection label="Saída ao vivo" slide={live} live />
            </div>
          </ClickSpark>
        </div>
        <div className="demo-controls">
          <button type="button" className="demo-control" onClick={() => setLive(null)} disabled={!live}>Limpar saída</button>
          <button type="button" className="demo-control demo-control--accent" onClick={sendLive}>Enviar ao vivo <span aria-hidden="true">↗</span></button>
        </div>
      </section>
    </div>
  );
}
