import {Card,Fact,Note,Detail,Step,Tabs} from '../components/Ui.jsx';

export default function Mangiare() {
  return (
    <>
<p className="lead">A Procida si mangia soprattutto pesce, quasi sempre vicino al mare. Ecco che tipo di posti trovi e cosa ordinare.</p>
<div className="menu-carta">
<Card title="Ristoranti sul molo di Corricella">Tavoli sull’acqua e menu di pesce: è la scelta più scenografica e anche la più cara. Prenota con anticipo per il tramonto e nei fine settimana.</Card>
<Card title="Trattorie e ristoranti di Chiaiolella">Più tranquilli, sul porticciolo o sul lungomare. Spesso più accessibili nei prezzi, con pesce fresco, primi di mare e qualche pizza la sera.</Card>
<Card title="Bar, pasticcerie e gelaterie">Soprattutto a Marina Grande: colazione, caffè, dolci al limone, granite e gelati. Ideali per uno spuntino prima del traghetto.</Card>
<Card title="Pizzerie e locali veloci">Ce ne sono sparsi per l’isola, utili per una cena semplice o per mangiare qualcosa dopo la spiaggia.</Card>
<Card title="Chioschi e bar delle spiagge">Panini, insalate, frutta e bibite nei lidi più grandi, comodi per un pranzo veloce senza lasciare il mare.</Card>
<h3 className="s">Cosa assaggiare</h3>
<p>Spaghetti ai frutti di mare, pesce fresco del giorno (grigliato, al forno o all’acqua pazza), frittura di pesce, polpo e calamari. In stagione puoi trovare anche i ricci di mare. Da non perdere l’insalata di limoni di Procida, fresca e profumata, e come dolci la lingua di Procida, le sfogliatelle e i babà. Per finire, limoncello e liquori al limone.</p>
</div>
<Fact label="Lo sapevi?">Il limone di Procida ha un riconoscimento IGP: la buccia spessa e profumata si usa in insalata, nei dolci e nei liquori.</Fact>
<Fact label="Consigli">Per il pesce venduto a peso chiedi sempre il prezzo al chilo prima di ordinare, e controlla gli orari: fuori stagione molti locali chiudono o aprono solo nei fine settimana.</Fact>
    </>
  );
}
