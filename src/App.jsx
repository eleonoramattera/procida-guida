import useHashRoute from './hooks/useHashRoute.js';
import Defs from './components/Defs.jsx';
import Home from './components/Home.jsx';
import { View } from './components/Ui.jsx';
import { VIEWS } from './views/index.js';

export default function App() {
  const route = useHashRoute();
  const page = VIEWS[route];
  return (
    <>
      <Defs />
      {page ? ( <View title={page.title}><page.Component /></View> ) : ( <Home /> )}
      <footer>
        <p>Guida non ufficiale all’isola di Procida.</p>
        <p>Le informazioni sono indicative: orari, tariffe e divieti vanno verificati presso le fonti ufficiali.</p>
      </footer>
    </>
  );
}
