import {Card,Fact,Note,Detail,Step,Tabs} from '../components/Ui.jsx';

export default function Spiagge() {
  return (
    <>
    <p className="lead">Sabbia scura di origine vulcanica, spiagge piccole e ben servite, con acqua pulita e fondali che scendono gradualmente.</p>
    <Card title="Ciraccio">La più lunga e comoda, vicino a Chiaiolella. Ci sono lidi con lettini e ombrelloni, bar, servizi e acqua bassa vicino a riva: adatta a famiglie e bambini. È anche la più facile da raggiungere con il bus.</Card>
    <Card title="Chiaia">Una caletta chiusa tra le rocce, a cui si scende con una lunga scalinata. Il panorama è bello e l’atmosfera più raccolta, ma al ritorno la salita si fa sentire. Vai con calzature adatte e porta acqua.</Card>
    <Card title="Pozzo Vecchio">La spiaggia del film <i>Il postino</i>: ampia, con sabbia scura e sfondo di case. Molto fotografata e in estate affollata, quindi conviene andarci la mattina o a settembre.</Card>
    <Card title="Corricella">Una piccola spiaggia sotto le case colorate: comoda per un tuffo dopo pranzo senza spostarsi dal borgo.</Card>
    <Card title="Calette meno battute">Lungo la costa ci sono insenature più tranquille, tra scogli e pareti di tufo. Sono meno servite: porta scarpe da scoglio, acqua e riporta a casa i rifiuti.</Card>
    <Fact label="Lo sapevi?">La sabbia scura si scalda molto, soprattutto nelle ore centrali: porta le ciabatte e un telo spesso.</Fact>
    <Fact label="Quando andare">I mesi migliori per il mare sono giugno, luglio e settembre. In agosto le spiagge sono piene e i lidi vanno prenotati con anticipo.</Fact>
    </>
  );
}
