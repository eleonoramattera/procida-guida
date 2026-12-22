import {Card,Fact,Note,Detail,Step,Tabs} from '../components/Ui.jsx';

export default function Muoversi() {
  return (
    <>
    <p className="lead">L’isola è piccola e le distanze sono brevi: si gira a piedi o con mezzi leggeri.</p>
    <Card scena="piedi" title="A piedi">Da Marina Grande a Corricella e a Terra Murata si va a piedi, con qualche salita e molte scalinate. Corricella è pedonale. È il modo migliore per godersi l’isola, con scarpe comode.</Card>
    <Card scena="bus" title="Autobus">Quattro linee collegano porto, Corricella, Terra Murata, Chiaiolella e le spiagge. In agosto e nelle ore di punta si riempiono: conviene muoversi presto.</Card>
    <Card scena="muoversi" title="Taxi e microtaxi">Veicoli piccoli, adatti alle strade strette, che si prendono al porto. Sono utili per salire a Terra Murata o per spostarsi con i bagagli. Non ho trovato un tariffario ufficiale: chiedi il prezzo prima di salire.</Card>
    <Card scena="bici" title="Scooter e bici elettriche">Noleggi vicino al porto per scooter, biciclette (anche elettriche) e minicar. In agosto conviene prendere il mezzo al mattino. Guida con prudenza: le strade sono strette e frequentate dai pedoni.</Card>
    <Card scena="biro" title="Birò in condivisione">Microauto elettriche condivise, che si usano con un’app. Verifica se il servizio è attivo nel periodo del viaggio.</Card>
    <Card scena="auto" title="La tua auto">In alta e media stagione i non residenti non possono sbarcare con auto e moto. Controlla la regola per le tue date sul sito del Comune o della Prefettura. Sull’isola l’auto non serve.</Card>
    <Fact label="Consiglio">Per un giro completo dell’isola, una bici elettrica è un buon compromesso: veloce, silenziosa e comoda nelle salite.</Fact>
    </>
  );
}
