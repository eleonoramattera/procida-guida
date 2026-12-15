import {Card,Fact,Note,Detail,Step,Tabs} from '../components/Ui.jsx';

export default function Arrivare() {
  return (
    <>
<p className="lead">Procida si raggiunge solo via mare. Il porto di arrivo è Marina Grande.</p>
<Card title="Da Pozzuoli">Traghetti di linea, circa 20–25 minuti. È la traversata più breve e di solito la più economica; i biglietti partono da circa 15 euro, con prezzi variabili. Pozzuoli è raggiungibile da Napoli con la metropolitana e i treni.</Card>
<Card title="Da Napoli">Aliscafi e traghetti da Molo Beverello e da Calata Porta di Massa. La durata va dalla mezz’ora a oltre un’ora, secondo il mezzo: l’aliscafo è più veloce, il traghetto più economico e più adatto ai bagagli.</Card>
<Card title="Da Ischia e dintorni">Collegamenti con Ischia, Monte di Procida e Capri, secondo la stagione. Utili per chi vuole unire più isole in un viaggio.</Card>
<Fact label="Consigli">Compra il biglietto in anticipo, soprattutto in estate e nei fine settimana, e arriva al porto con un po’ di margine. Con mare molto mosso le corse possono essere sospese o ritardate.</Fact>
<Note>Orari e tariffe cambiano di stagione in stagione: verifica sul sito delle compagnie (come Caremar) o su un comparatore.</Note>    </>
  );
}
