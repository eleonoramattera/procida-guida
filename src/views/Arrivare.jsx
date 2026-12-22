import {Card,Fact,Note,Detail,Step,Tabs} from '../components/Ui.jsx';

export default function Arrivare() {
  return (
    <>
<p className="lead">Procida si raggiunge solo via mare. Il porto di arrivo è Marina Grande.</p>
<Card scena="arrivare" title="Da Pozzuoli">È la strada più comoda per chi arriva dalla terra ferma: il traghetto impiega 20–25 minuti e parte tutto l'anno. Di solito è anche la soluzione più economica, con biglietti da circa 15 euro. Da Napoli arrivi a Pozzuoli in metropolitana o in treno.</Card>
<Card scena="aliscafo" title="Da Napoli">Hai due scelte. L'aliscafo è più veloce e la tratta dura circa 40 minuti. Il traghetto può superare l'ora, ma costa meno ed è più pratico se hai bagagli. Controlla sul biglietto da dove parti: Molo Beverello o Calata Porta di Massa.</Card>
<Card scena="isole" title="Da Ischia">Ischia è l'isola più vicina e le corse ci sono tutto l'anno. Se hai qualche giorno in più, puoi visitarle entrambe nello stesso viaggio.</Card>
<Card scena="isole" title="Da Monte di Procida e da Capri">D'estate grazie ad una maggiore affluenza di turisti, si aggiungono altri due collegamenti. Da Monte di Procida bastano circa 10 minuti, ma si viaggia senza auto. Da Capri ci vogliono circa due ore, a volte di più. Le corse sono poche e concentrate in certe fasce orarie: guarda gli orari prima di organizzarti.</Card>

<Fact label="Consigli">Compra il biglietto in anticipo, soprattutto in estate e nei fine settimana, e arriva al porto con un po’ di margine. Con mare molto mosso le corse possono essere sospese o ritardate.</Fact>
<Note>Orari e tariffe cambiano di stagione in stagione: verifica sul sito delle compagnie o su un comparatore.</Note> </>
  );
}
