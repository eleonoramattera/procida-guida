import { useState } from 'react';
import Banner from './Banner.jsx';

export function View({ title, children }) {
  return (
    <div className="view on">
      <div className="vh">
        <div className="in">
          <a className="back" href="#">← Procida</a>
          <h1>{title}</h1>
        </div>
        <Banner />
      </div>
      <div className="wrap">{children}</div>
    </div>
  );
}

export const Card = ({ title, children }) => (<div className="card"><h3>{title}</h3><p>{children}</p></div>);
export const Fact = ({ label = 'Lo sapevi?', children }) => (<div className="fact"><b>{label}</b><p>{children}</p></div>);
export const Note = ({ children }) => <div className="note">{children}</div>;
export const Detail = ({ title, children }) => (<details><summary>{title}</summary><p>{children}</p></details>);
export const Step = ({ label, children }) => (<div className="step"><b>{label}</b><p>{children}</p></div>);

// Schede degli itinerari: items = [[etichetta, contenuto], ...]
export function Tabs({ items }) {
  const [active, setActive] = useState(0);
  return (
    <>
      <div className="tabs" role="tablist" aria-label="Durata">
        {items.map(([label], i) => (
          <button key={label} role="tab" id={'t' + (i + 1)} aria-controls={'p' + (i + 1)}
            aria-selected={active === i} onClick={() => setActive(i)}>{label}</button>
        ))}
      </div>
      {items.map(([label, content], i) => (
        <div key={label} className="panel" id={'p' + (i + 1)} role="tabpanel"
          aria-labelledby={'t' + (i + 1)} hidden={active !== i}>{content}</div>
      ))}
    </>
  );
}
