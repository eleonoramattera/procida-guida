import { useEffect } from 'react';
import useHashRoute from './hooks/useHashRoute.js';
import Home from './components/Home.jsx';
import Testata from './components/Testata.jsx';
import { View } from './components/Ui.jsx';
import { VIEWS } from './views/index.js';

export default function App() {
  const route = useHashRoute();
  const page = VIEWS[route];
  useEffect(() => {
    document.title = page ? `${page.title} – Procida` : 'Procida – guida all’isola';
  }, [page]);
  return (
    <>
      <Testata route={route} home={!page} />
      {page ? (<View key={route} id={route} title={page.title}><page.Component /></View>) : (<Home />)}
      <footer>
        <p>Guida non ufficiale all’isola di Procida, non collegata al Comune né a enti turistici.</p>
        <p>Le informazioni sono indicative: orari, tariffe e divieti vanno verificati presso le fonti ufficiali.</p>
      </footer>
    </>
  );
}
