import {Card,Fact,Note,Detail,Step,Tabs} from '../components/Ui.jsx';

export default function Dormire() {
  return (
    <>
    <p className="lead">Sull’isola ci sono pochi alberghi: prevalgono B&amp;B, affittacamere e case vacanza. Conta la zona più della struttura.</p>
    <Card title="Marina Grande">La zona più comoda per arrivare e ripartire: porto, bus, taxi e noleggi a pochi passi. C’è più movimento e più servizi, e di sera è animata.</Card>
    <Card title="Corricella">Il borgo più bello dove svegliarsi. Camere e case con vista sul mare e sul porto, ma si arriva a piedi e ci sono scale: valuta con attenzione i bagagli.</Card>
    <Card title="Terra Murata">Alta, silenziosa e panoramica, con case nel borgo antico. Più lontana dal mare, quindi meglio avere un mezzo o abituarsi alle salite.</Card>
    <Card title="Chiaiolella e il sud">Vicino a spiagge, locali sul porticciolo e Vivara. È la scelta migliore per chi vuole soprattutto il mare e un’atmosfera più rilassata.</Card>
    <Card title="B&amp;B e case vacanza">Sono la sistemazione più diffusa: camere con colazione, spesso con terrazza o giardino di limoni. Controlla se c’è l’aria condizionata e a quale distanza si trova il bus.</Card>
    <Fact label="Consiglio">In estate le sistemazioni si riempiono con mesi di anticipo: prenota presto, soprattutto per agosto e i ponti.</Fact>
    <Fact label="Da verificare">Controlla le condizioni di cancellazione, l’eventuale tassa di soggiorno e l’orario di check-in, che può essere vincolato agli orari dei traghetti.</Fact>
    </>
  );
}
