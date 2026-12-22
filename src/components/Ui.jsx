import { useState } from 'react';
import Scene from './Scene.jsx';
import { TILES } from '../data/tiles.js';

export function View({ id, title, children }) {
  const i = TILES.findIndex((t) => t.id === id);
  const casa = TILES[i];
  const prossima = TILES[(i + 1) % TILES.length];
  return (
    <main id="contenuto" className={`pagina ${casa.color} p-${id}`} tabIndex="-1">
      <div className="facciata">
        <h1>{title}</h1>
        <span className="finestra grande"><span className="arco"><Scene id={id} /></span><i className="anta sx" /><i className="anta dx" /></span>
      </div>
      <div className="testo">{children}</div>
      <a className={'prossima ' + prossima.color} href={'#' + prossima.id}>
        <span><small>Continua con</small><strong>{prossima.title}</strong></span>
        <span className="arco"><Scene id={prossima.id} /></span>
      </a>
    </main>
  );
}

export const Card = ({ title, scena, children }) => (
  <section className="voce">
    {scena && <span className="figura"><Scene id={scena} /></span>}
    <div className="corpo"><h2>{title}</h2><p>{children}</p></div>
  </section>
);
// Un'epoca della storia: ogni strato è una fascia di colore
export const Strato = ({ title, children }) => (<section className="strato"><h2>{title}</h2><p>{children}</p></section>);
export const Fact = ({ label = 'Lo sapevi?', children }) => (<aside className="fatto"><b>{label}</b><p>{children}</p></aside>);
export const Note = ({ children }) => <p className="avviso">{children}</p>;
export const Detail = ({ title, children }) => (<details><summary>{title}</summary><p>{children}</p></details>);
export const Step = ({ label, children }) => (<li className="tappa"><b>{label}</b><p>{children}</p></li>);

// Schede degli itinerari: items = [[etichetta, contenuto], ...]
export function Tabs({ items }) {
  const [active, setActive] = useState(0);
  const onKey = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    const n = (active + d + items.length) % items.length;
    setActive(n);
    document.getElementById('t' + (n + 1)).focus();
  };
  return (
    <div className="schede">
      <div className="durata" role="tablist" aria-label="Durata" onKeyDown={onKey}>
        {items.map(([label], i) => (
          <button key={label} role="tab" id={'t' + (i + 1)} aria-controls={'p' + (i + 1)}
            aria-selected={active === i} tabIndex={active === i ? 0 : -1} onClick={() => setActive(i)}>{label}</button>
        ))}
      </div>
      {items.map(([label, content], i) => (
        <div key={label} id={'p' + (i + 1)} role="tabpanel"
          aria-labelledby={'t' + (i + 1)} hidden={active !== i}><ol>{content}</ol></div>
      ))}
    </div>
  );
}
