import {Card,Fact,Note,Detail,Step,Tabs} from '../components/Ui.jsx';

export default function Luoghi() {
  return (
    <>
    <p className="lead">Procida si visita con calma. Nessun posto è lontano dall’altro, ma le salite e il caldo contano: pianifica le soste.</p>
    <Card scena="corricella" title="Marina di Corricella">Il borgo dei pescatori che tutti fotografano. È la parte più scenografica dell’isola: case sovrapposte e colorate, archi, scalette, i vefi e le barche ormeggiate sotto casa. Si visita a piedi, in mezz’ora o in un’ora se ti fermi. Le terrazze dei locali sul molo sono ottime per una pausa; per le foto migliori sali verso Terra Murata e guarda il borgo dall’alto.</Card>
    <Card scena="terramurata" title="Terra Murata">La parte più alta e antica, il vecchio borgo fortificato dove gli abitanti si rifugiavano dai pirati. Qui si trovano l’abbazia di San Michele Arcangelo, il grande palazzo che fu carcere e un belvedere sul golfo. Dal porto si sale a piedi in circa mezz’ora, oppure con il bus o il taxi. Vale la salita, soprattutto verso sera.</Card>
    <Card scena="luoghi" title="Abbazia di San Michele Arcangelo">Antica abbazia benedettina su Terra Murata, con chiesa e spazi che custodiscono opere d’arte e oggetti sacri. È il cuore religioso dell’isola e il punto di riferimento della Processione dei Misteri. Gli orari di apertura cambiano: controllali prima di salire.</Card>
    <Card scena="avalos" title="Palazzo d’Avalos">L’imponente edificio sull’altura, costruito dai signori d’Avalos e poi usato come carcere dal 1830 al 1988. Oggi è un luogo in via di recupero e riuso: gli accessi dipendono da eventi e visite organizzate, quindi informati sul posto.</Card>
    <Card scena="marinagrande" title="Marina Grande">Il porto principale, dove si arriva. Qui trovi bar, negozi, la Pro Loco con le mappe dell’isola, i pescherecci e le prime case colorate. Ottimo per una colazione, per prendere un mezzo o per passeggiare sul lungomare prima di salire.</Card>
    <Card scena="vivara" title="Chiaiolella e Vivara">Un porticciolo tranquillo nella parte sud dell’isola, con bar, locali e un lungomare piacevole. Da qui un ponte porta a Vivara, un’isola-riserva naturale, abitata fin dall’età del Bronzo e usata a lungo come riserva di caccia. Informati sulle visite guidate, che in genere vanno prenotate.</Card>
    <Card scena="limoneto" title="Le contrade e i limoneti">Fuori dai borghi, l’isola è fatta di stradine e orti con piccoli giardini di limoni. Una passeggiata o un giro in bici tra le contrade mostra un lato più quieto e rurale di Procida.</Card>
    <Fact label="Lo sapevi?">Terra Murata è il punto più alto dell’isola e per secoli è stata il rifugio di chi scappava dai pirati. La collina è a pochi minuti da Corricella, ma la vista sul golfo cambia a ogni curva.</Fact>
    <Fact label="Un consiglio">Porta scarpe comode e un po’ d’acqua: molte vie sono scalinate o in pendenza, e d’estate il sole è forte.</Fact>
    </>
  );
}
