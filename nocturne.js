
(() => {
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const {projects,translations}=window.FOTODISOGNO, files=window.FOTODISOGNO_IMAGES;
const host='/';
const params=new URLSearchParams(location.search);
const languages=['nl','en','pl','it'];
const lang=languages.includes(params.get('lang'))?params.get('lang'):'nl';
const tr=(...v)=>v[languages.indexOf(lang)], local=v=>v[lang].replace(/\s*[—–]\s*/g,', ');
if(lang==='it'){
 translations.it={navAbout:'Chi sono',navContact:'Contatti',previous:'Foto precedente',next:'Foto successiva',selectedFrames:'Foto selezionate',viewImage:'Apri la foto',nextProject:'Galleria successiva',previousProject:'Galleria precedente',close:'Chiudi',openStory:'Apri la galleria'};
 const labels={
 "People & Portraits": "Persone e ritratti",
 "Portraits and human moments shaped by character, gesture and natural light.": "Ritratti e momenti di vita raccontati attraverso i gesti, il carattere e la luce naturale.",
 "The Netherlands & beyond": "Paesi Bassi e oltre",
 "A direct portrait carried by posture and gaze.": "La postura e lo sguardo danno forza a questo ritratto.",
 "A quiet moment between observation and presence.": "Un momento di quiete tra osservazione e presenza.",
 "The series closes with an open, unforced gesture.": "Un gesto spontaneo chiude la serie.",
 "Street & Stories": "Storie di strada",
 "Quiet scenes, movement and accidental stories found in everyday life.": "Scene silenziose, movimento e storie colte per caso nella vita di tutti i giorni.",
 "Europe": "Europa",
 "A small human presence set against a larger landscape.": "Una piccola figura umana nell’immensità del paesaggio.",
 "A quiet ending in which direction matters more than destination.": "Un finale silenzioso in cui la direzione conta più della meta.",
 "Animals": "Animali",
 "Animals photographed with attention to character, movement and natural light.": "Ritratti di animali in luce naturale, con attenzione al carattere e al movimento.",
 "The Netherlands": "Paesi Bassi",
 "An eye-level encounter without urgency.": "Un incontro senza fretta, occhi negli occhi.",
 "The series closes with movement in a quiet winter setting.": "La serie si chiude con un movimento nella quiete invernale.",
 "Macro & Detail": "Macro e dettagli",
 "Plants, forms and small details that reveal themselves when you slow down.": "Piante, forme e piccoli dettagli che si rivelano quando rallenti il passo.",
 "A small landscape built from light and soft forms.": "Un piccolo paesaggio di luce e forme morbide.",
 "The series closes with colour, texture and a single detail.": "Colore e materia si concentrano in un ultimo dettaglio.",
 "Travel Notes": "Appunti di viaggio",
 "Places and memories collected on the road — from coastlines to winter landscapes.": "Luoghi e ricordi raccolti in viaggio, dalle coste ai paesaggi invernali.",
 "Italy & Europe": "Italia ed Europa",
 "A landscape read through distance and height.": "Un paesaggio visto da lontano e dall’alto.",
 "The journey ends not with a destination, but with space.": "Alla fine del viaggio lo sguardo si apre sullo spazio.",
 "Food & Drink": "Sapori e bevande",
 "Food, drinks and shared moments at the table, photographed along the way.": "Cibi, bevande e momenti di convivialità fotografati in viaggio.",
 "Italy": "Italia",
 "Creative Light": "Giochi di luce",
 "Experiments with light, form, colour and atmosphere.": "Esperimenti con la luce, le forme, i colori e l’atmosfera.",
 "Personal work": "Progetto personale",
 "Here light is used not only to reveal, but to create tension.": "Qui la luce rivela le forme e crea tensione.",
 "The series closes where form dissolves back into light.": "La serie si chiude dove la forma si dissolve nella luce.",
 "Solar Eclipse 2026": "Eclissi di Sole 2026",
 "A new photographic series dedicated to the 2026 solar eclipse.": "Una nuova serie fotografica dedicata all’eclissi solare del 2026.",
 "New series": "Nuova serie"
};
 const alternatives={
 "A7409293.jpg": "Ritratto di un ciclista",
 "DSC04191-2.avif": "Ritratto con una mela",
 "A7407652.jpg": "Ritratto con berretto bianco e viso dipinto d’oro",
 "A7407707.jpg": "Ritratto in bianco e nero con macchina fotografica",
 "DSC03914.avif": "Musicista al violoncello",
 "DSC04580.avif": "Batterista durante un concerto",
 "DSC05317.avif": "Cantante con chitarra",
 "A7407666.jpg": "Ritratto in costume d’epoca",
 "DSCF4051-2.jpg": "Ritratto con un gatto",
 "2026/people/DSCF4386-2.avif": "Ritratto in bianco e nero sul mare",
 "DSC_5379.avif": "Ritratto in bianco e nero di un uomo sorridente",
 "2026/people/DSCF5223.jpg": "Donna che legge il giornale a Napoli",
 "A7408793.jpg": "Figura al tramonto",
 "A7407052.jpg": "Ciclista nella nebbia in riva al lago",
 "A7408846.avif": "Canestro al tramonto",
 "DSC_3422.jpg": "Scorcio di una strada italiana",
 "A7409276.jpg": "Autobus in città",
 "DSC_0372.jpg": "Paesaggio in bianco e nero lungo l’acqua",
 "A7407373.jpg": "Bicicletta coperta di neve in città",
 "A7407402.jpg": "Figura su un sentiero invernale",
 "2026/street/DSCF5340.jpg": "Mercato notturno a Napoli con uno scooter di passaggio",
 "2026/street/DSCF5380.jpg": "Insegna a forma di cuore con la scritta «Napoli è mille culture»",
 "2026/street/DSCF5103.jpg": "Ritratto di Diego Maradona su un portone di Napoli",
 "2026/street/DSCF5250.jpg": "Murale di Maradona su una parete ricoperta di graffiti a Napoli",
 "2026/street/DSCF5274.jpg": "Calciatore in un vicolo di Napoli di notte",
 "2026/street/DSCF5358.jpg": "Maglie del Napoli su una bancarella",
 "2026/street/DSCF5156.jpg": "Vicolo di Napoli tra palazzi storici",
 "2026/street/DSCF5176.jpg": "Due motociclisti visti dall’alto in una strada di Napoli",
 "2026/street/DSCF5232.jpg": "Tavolini e insegne nei Quartieri Spagnoli a Napoli",
 "DSCF3455.jpg": "Ritratto di un pettirosso",
 "A7406653.avif": "Gabbiano vicino all’acqua",
 "DSCF4010.jpg": "Uccello su un posatoio di legno",
 "A7407839.jpg": "Primo piano di un gatto",
 "DSC_0250.jpg": "Gatto bianco e marrone a riposo",
 "A7407059.jpg": "Gatto che cammina nella neve",
 "2026/nature/A7409870.jpg": "Foglie di quercia rosse e verdi tra i colori caldi dell’autunno",
 "2026/nature/A7409876.jpg": "Amanita muscaria tra le foglie autunnali",
 "2026/nature/A7409887.jpg": "Primo piano di una foglia autunnale rossa e gialla",
 "2026/nature/A7409905.jpg": "Foglie dorate di quercia nella luce soffusa",
 "A7400567.png": "Fiori di campo nella luce soffusa",
 "A7403102.avif": "Primo piano di una margherita",
 "2026/nature/DSC04815.jpg": "Fiori di camomilla nella luce dorata del tramonto",
 "2026/nature/A7409060.jpg": "Soffione nella luce naturale diffusa",
 "2026/nature/DSC_0046.jpg": "Bacche rosse e foglie verdi nella luce calda",
 "2026/nature/DSC_0731.avif": "Macro di un fiore giallo nella luce naturale calda",
 "2026/nature/DSC_0723.avif": "Funghi nel bosco nella luce naturale calda",
 "2026/nature/DSC06964.avif": "Fiore di cardo in controluce",
 "2026/nature/DSCF4656.avif": "Girasole contro il cielo azzurro estivo",
 "2026/nature/A7409516.avif": "Fiori di campo gialli con primo piano sfocato",
 "2026/nature/A7409527.avif": "Fiori gialli su uno sfondo dai toni caldi",
 "2026/nature/A7409504.avif": "Bacche arancioni di sorbo nella luce diffusa",
 "A7407521.png": "Primo piano di bacche rosse",
 "DSC_0032.jpg": "Dettaglio di bacche rosse",
 "DSC_0052.jpg": "Piccoli fiori gialli",
 "DSC_0057.jpg": "Gruppo di fiorellini",
 "DSC_0352.jpg": "Macro di un fiore bianco",
 "DSC_0492.jpg": "Dettaglio di un fiore viola",
 "2026/travel/A7409882.jpg": "Paesaggio autunnale sotto un cielo nuvoloso",
 "DJI_20260605013443_0005_D.jpg": "Torre costiera vista dall’alto",
 "2026/travel/DJI_20260604165338_0015_D.avif": "Veduta aerea di una baia e di un borgo sul Mediterraneo",
 "2026/travel/DSCF4389.avif": "Porto italiano con edifici colorati sul lungomare",
 "2026/travel/A7408639-2.avif": "Costa rocciosa del Mediterraneo e mare aperto",
 "2026/travel/DSCF4413.avif": "Costa mediterranea incorniciata da fiori gialli",
 "2026/travel/A7408676.avif": "Ombrelloni in controluce al tramonto",
 "2026/travel/A7408782.avif": "Limone nella calda luce della sera in Italia",
 "A7406616.avif": "Paesaggio costiero con mare e montagne",
 "A7406608.jpg": "Barca blu vicino alla costa",
 "2026/travel/A7408599-2.avif": "Barche a vela al tramonto in una baia tranquilla",
 "2026/travel/A7409306.avif": "Profili delle montagne sul lago al tramonto",
 "2026/travel/A7409225.avif": "Torre dell’orologio con il tricolore italiano",
 "A7406725.jpg": "Rovine antiche",
 "A7408532.jpg": "Interno italiano",
 "A7407232.jpg": "Bosco innevato al sole d’inverno",
 "A7407252-2.jpg": "Paesaggio invernale in bianco e nero",
 "A7407409.jpg": "Torre panoramica in inverno",
 "DSC_2985.avif": "Terrazza sul mare",
 "2026/travel/DSCF5315.jpg": "Napoli e il Vesuvio tra i fiori",
 "2026/travel/DSCF5331.jpg": "Napoli e il Vesuvio al crepuscolo",
 "2026/travel/DSCF5377-sky-removed.png": "Lungomare di Napoli di notte con il Vesuvio e scie luminose",
 "2026/travel/DSCF5109.jpg": "Leone di pietra e facciata di una chiesa in una piazza di Napoli",
 "2026/travel/DSCF5418.jpg": "Facciata di un palazzo napoletano incorniciata da un albero",
 "2026/travel/DSCF5438.jpg": "Lungomare di Napoli e Castel dell’Ovo visti dalla passeggiata",
 "2026/travel/DSCF5452.jpg": "Lungomare di Napoli tra le foglie autunnali",
 "2026/travel/DSCF5643.jpg": "Napoli e il Vesuvio visti dall’aereo",
 "2026/food-drink/DSCF5400.jpg": "Dolci napoletani su un piatto al bar",
 "2026/food-drink/DSCF5096.jpg": "Calici di Aperol Spritz ai tavolini di un bar a Napoli",
 "2026/food-drink/A7406473.avif": "Aperol in riva al lago",
 "2026/food-drink/A7408381.avif": "Pane piatto e sushi condivisi a tavola",
 "DSC_5304.jpg": "Libro illuminato da una luce intensa",
 "DSC_4824.avif": "Fili d’erba in controluce al tramonto",
 "DSC_5304.jpg": "Lanterna decorativa con luci calde",
 "A7406347.avif": "Luci urbane astratte dai toni caldi",
 "2026/creative/A7408799.avif": "Occhiali in controluce al tramonto sul cielo arancione",
 "2026/creative/A7400358.webp": "Luci natalizie dorate e un albero luminoso a Rzeszów",
 "2026/creative/A7400361.webp": "Candele e albero di Natale di notte a Rzeszów",
 "2026/creative/A7400368.webp": "Decorazione blu e bokeh natalizio a Rzeszów",
 "2026/creative/A7400389.webp": "Regali luminosi e cavallo a dondolo a Rzeszów",
 "2026/creative/A7400401.webp": "Archi luminosi natalizi a Rzeszów",
 "2026/creative/A7400406.webp": "Trenino natalizio rosso e oro a Rzeszów",
 "2026/creative/A7400410.webp": "Babbo Natale circondato da luci festive a Rzeszów",
 "A7407223.jpg": "Luna tra rami e nuvole",
 "A7407366.jpg": "Candele in un interno buio",
 "A7407810.jpg": "Luna piena nel cielo nero",
 "DSC_0007-2.jpg": "Spirale astratta di luce arancione",
 "A7409171.avif": "Sole tra rami e nuvole",
 "DSC00139.avif": "Falce di sole durante l’eclissi su fondo nero",
 "eclipse-DSC00111-v4.jpg": "Falce di sole durante l’eclissi parziale su fondo nero",
 "eclipse-DSC00250-v4.jpg": "Eclissi parziale di Sole vista tra i rami",
 "DSC00240.png": "Eclissi di Sole incorniciata da rami e foglie",
 "DSC00238.avif": "Eclissi parziale di Sole che risplende dietro i rami",
 "DSC00230.avif": "Eclissi di Sole accanto alla sagoma di un albero"
};
 for(const group of projects){
  for(const field of [group.title,group.description,group.location])field.it??=labels[field.en]||field.en;
  for(const photo of group.photos){
   photo.alt=alternatives[photo.src]||photo.alt;
   if(photo.note)photo.note.it=labels[photo.note.en]||photo.note.en;
  }
 }
}

const christmas=projects[0];
const captions=[
 ['Kerstman tussen de lichtjes','Mikołaj pośród świateł','Babbo Natale tra le luci'],
 ['Gouden lichtjes en een kerstboom','Choinka w złotym świetle','Albero di Natale e luci dorate'],
 ['Kaarsen en kerstboom','Świece i choinka nocą','Candele e albero di Natale'],
 ['Blauwe kerstbal','Niebieska bombka','Pallina di Natale blu'],
 ['Cadeaus en een hobbelpaard','Prezenty i koń na biegunach','Regali e cavallo a dondolo'],
 ['Bogen van kerstlichtjes','Łuki ze świątecznych lampek','Archi di luci natalizie'],
 ['Verlichte kersttrein','Czerwono-złoty pociąg świąteczny','Treno natalizio illuminato'],
 ['Kerstman in een lantaarn','Mikołaj w latarence','Babbo Natale nella lanterna'],
 ['Slinger van lichtjes','Sznur złotych lampek','Filo di luci dorate']
];
christmas.photos.forEach((f,i)=>{
 const [nl,pl,it]=captions[i];
 f.alt=tr(nl,i===7?'Santa in a lantern':i===8?'Golden fairy lights':f.alt,pl,it);
});
const frame=params.get('frame');
const requested=projects.find(g=>g.id===document.body.dataset.project);
const p=projects.find(g=>g.photos.some(f=>f.src===frame))||requested;
const t=translations[lang];
const series=item=>'/projects/'+item.id+'/?lang='+lang;
const home=p?'/?lang='+lang:'';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const fmt=n=>String(n).padStart(2,'0');
const enc=v=>v.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const count=n=>n+' '+tr('foto’s','photos',n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?'zdjęcia':'zdjęć',"foto");
const icons={
 prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',down:'M5 9l7 7 7-7',up:'M5 15l7-7 7 7',
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 cube:'M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10',
 archive:'M3 3h18v18H3z M3 9h18M3 15h18M9 3v18M15 3v18',
 globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4" ry="9.5"/><path d="M2.5 12h19"/>',
 instagram:'<rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.4"/><circle cx="17.6" cy="6.4" r=".65" fill="currentColor"/>',
 mail:'M2 5h20v14H2z M2 5l10 8L22 5',
 whatsapp:'M5 18a9.5 9.5 0 1 1 3.4 2.5L3 22z M9 7l1.5 3-1.3 1.3q1.2 2.6 3.8 3.6l1.4-1.5 3 1.5q0 3-3.5 2.3Q8 15 7 9.6 6.8 7 9 7Z',
 open:'M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6',
 menu:'M2 8h20M2 16h20',close:'M5 5l14 14M19 5L5 19',pause:'M9 5v14M15 5v14',play:'M7 4l12 8-12 8z',
 zoom:'<circle cx="10" cy="10" r="7"/><path d="M15 15l6 6M7 10h6M10 7v6"/>'
};
const icon=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k][0]==='<'?icons[k]:`<path d="${icons[k]}"/>`}</svg>`;
const btn=(id,k,title)=>`<button class="round" id="${id}" aria-label="${title}" title="${title}">${icon(k)}</button>`;
const brand=`<a class="brand" href="${home}#top"><svg aria-hidden="true" class="fds-camera-mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 325" fill="currentColor"><path fill-rule="evenodd" d="M276.13 16.00L381.10 16.36L387.17 18.14L392.17 20.64L393.24 22.07L395.39 23.14L400.38 28.50L403.96 34.57L406.45 43.49L406.45 266.30L404.67 272.72L402.17 277.72L398.96 281.29L398.96 282.01L393.96 286.29L389.67 288.79L385.75 290.22L379.68 291.29L295.05 291.29L295.05 290.58L295.77 290.58L297.55 288.43L298.27 288.43L300.05 286.29L300.77 286.29L308.26 279.15L308.98 279.15L311.12 276.65L312.19 276.29L380.03 276.29L385.75 273.79L388.24 271.29L390.39 267.72L391.46 263.80L391.46 113.83L320.40 113.83L317.90 110.26L307.55 100.27L307.55 99.19L391.46 99.19L391.46 46.35L390.03 40.64L386.82 35.64L382.17 32.07L378.96 31.00L278.63 30.64L274.70 31.71L271.13 34.92L267.20 43.85L262.92 50.28L257.92 54.56L252.21 57.06L246.85 57.78L194.01 57.78L190.79 59.20L188.65 60.99L186.15 65.27L183.65 74.91L179.37 82.77L174.73 87.41L171.16 89.20L170.80 89.91L166.16 91.70L159.02 92.77L69.39 92.41L64.40 93.84L61.90 95.27L56.54 100.27L54.40 103.48L51.90 109.55L51.18 118.12L144.73 118.47L134.38 132.76L51.18 132.76L51.18 263.80L52.97 269.15L57.25 273.79L62.97 276.29L151.16 276.29L154.73 279.86L156.87 280.93L160.09 284.51L160.80 284.51L167.23 290.58L167.94 290.58L167.94 291.29L62.61 291.29L57.25 290.22L52.61 288.43L46.54 284.51L39.76 276.29L37.97 272.37L36.19 265.58L36.19 111.69L39.40 99.91L45.47 90.27L50.11 85.63L54.76 82.41L60.83 79.56L66.90 78.13L161.51 77.77L165.09 75.99L167.58 73.49L169.37 69.92L170.44 64.92L173.30 57.42L176.51 52.42L183.65 46.35L188.29 44.21L192.94 43.14L247.57 42.78L250.42 41.35L252.21 39.57L257.21 28.85L258.28 28.14L259.70 25.28L263.63 21.36L269.35 17.79ZM101.89 25.64L156.87 25.64L160.44 27.07L162.94 29.57L164.01 32.07L164.01 36.35L162.59 39.57L160.44 41.71L157.94 42.78L100.82 42.78L97.24 40.99L95.10 38.14L94.39 32.78L95.82 29.21L97.96 27.07ZM324.69 46.35L369.32 46.71L372.18 47.78L375.75 50.99L377.89 56.35L377.89 74.20L376.82 77.77L373.25 81.70L368.96 83.48L322.90 83.48L318.62 81.70L315.76 78.48L314.33 74.91L314.33 55.63L315.41 52.42L318.62 48.49L320.40 47.42ZM80.11 52.42L157.23 52.42L160.80 53.85L162.94 55.99L164.01 58.85L164.01 62.06L162.94 64.92L160.44 67.42L156.52 68.84L80.46 68.84L77.25 67.42L75.11 65.27L73.68 61.70L73.68 58.85L75.46 55.28L77.96 53.13ZM231.14 77.77L243.99 78.13L254.35 79.56L266.85 82.77L277.91 87.05L285.77 90.98L286.13 91.70L288.27 92.41L289.70 93.84L295.41 97.05L300.77 101.69L301.48 101.69L303.62 104.19L304.34 104.19L313.98 113.83L313.98 114.55L316.48 116.69L316.48 117.40L320.40 121.69L322.19 124.90L323.62 125.97L325.76 130.26L327.90 132.76L333.62 143.83L337.90 154.54L341.47 167.03L342.90 175.25L343.97 185.96L343.97 196.67L341.83 213.45L338.26 225.95L334.33 235.95L327.90 248.44L318.98 261.65L313.26 267.72L313.26 268.44L302.91 278.79L298.98 281.29L293.98 285.93L285.77 291.29L277.20 295.93L276.13 295.93L267.20 300.22L260.06 302.72L249.71 305.21L239.35 306.64L227.57 307.00L217.93 306.29L207.57 304.50L196.51 301.29L186.15 297.00L171.51 288.43L166.16 283.79L165.44 283.79L164.01 282.01L163.30 282.01L155.44 274.15L154.02 273.44L154.02 272.72L147.23 265.58L147.23 264.87L140.45 256.30L140.09 254.87L133.66 245.23L128.31 234.16L124.74 224.52L122.24 215.24L120.45 203.81L120.10 190.24L120.81 181.67L122.60 171.32L123.31 170.25L125.45 160.61L127.24 157.04L127.59 154.89L129.02 152.75L129.38 150.61L139.38 132.04L140.45 131.33L143.30 126.33L147.23 122.05L148.30 119.90L155.09 113.12L155.09 112.40L165.80 102.76L167.58 102.05L168.66 100.62L171.51 99.19L173.65 97.05L181.51 92.77L182.94 91.34L184.72 90.98L191.86 87.05L210.79 80.63ZM230.78 92.41L223.29 93.12L211.50 95.62L200.08 99.55L188.29 105.26L174.01 115.26L161.87 127.04L161.87 127.76L155.44 135.26L151.52 142.04L150.09 143.47L141.88 160.25L139.38 167.39L136.88 177.75L135.45 191.31L135.45 198.10L136.52 208.10L138.31 216.31L142.59 228.45L150.45 243.80L153.30 247.37L155.09 250.94L156.52 252.01L156.52 252.73L159.73 256.30L159.73 257.01L161.87 258.80L161.87 259.51L164.37 261.65L164.37 262.37L175.44 272.72L189.37 282.01L195.08 284.86L205.79 288.79L213.29 290.58L223.64 292.00L240.78 291.65L249.35 290.22L257.21 288.08L257.92 287.36L265.77 284.86L277.56 278.79L285.06 273.79L291.84 267.72L292.55 267.72L297.55 262.37L299.70 260.94L299.70 260.23L306.12 253.44L311.48 245.23L312.55 244.52L317.19 235.23L317.90 234.87L321.48 227.02L325.05 216.67L327.19 207.74L328.62 196.67L328.62 186.32L327.55 176.32L325.05 165.25L322.19 156.32L319.69 150.25L312.91 137.40L309.34 132.04L307.91 130.97L307.19 129.19L303.27 125.26L301.48 122.40L295.05 115.98L294.34 115.98L289.70 111.33L285.41 108.83L284.70 107.76L278.63 104.55L278.27 103.84L266.85 98.48L250.78 93.84L243.28 92.77ZM270.77 115.62L276.13 115.62L283.27 117.40L287.20 119.55L291.13 123.12L293.98 128.12L295.05 132.76L294.70 138.47L292.91 143.11L289.34 147.04L286.13 148.82L282.91 149.54L277.56 148.82L275.42 147.75L272.92 145.25L271.49 142.04L271.13 138.83L272.92 134.19L274.70 132.40L276.84 131.33L280.77 130.97L280.06 128.12L278.27 126.33L275.77 125.26L270.42 125.26L266.13 127.04L262.92 129.54L262.92 130.26L260.42 132.40L257.56 136.68L252.92 146.33L247.21 163.11L243.99 174.89L243.99 176.67L244.71 177.03L249.71 177.03L251.14 177.75L252.21 179.53L252.21 182.74L251.49 184.17L249.35 185.60L241.85 185.60L241.14 186.32L240.07 191.31L229.36 224.16L227.93 226.66L226.14 232.38L221.50 241.66L217.22 247.01L217.22 247.73L212.93 252.01L212.22 252.01L209.00 254.87L204.00 257.37L197.58 259.15L188.65 259.15L180.08 256.30L176.51 253.80L176.15 252.73L173.30 250.23L170.08 243.44L169.73 235.23L171.87 229.52L175.08 225.95L179.37 223.45L186.87 223.09L189.01 223.81L192.58 226.66L194.36 229.88L194.36 235.95L192.94 238.80L190.79 240.94L187.22 242.37L183.65 242.37L183.30 243.80L184.01 245.94L185.79 248.09L188.65 249.51L193.29 249.87L197.93 248.44L202.22 244.52L205.08 239.16L209.72 226.31L210.79 220.59L211.86 218.45L220.43 187.39L220.43 185.60L216.50 185.60L213.64 183.46L213.29 180.25L214.00 178.46L216.14 177.03L221.50 177.03L223.29 175.96L225.78 166.68L232.21 150.25L238.64 138.47L242.57 132.76L244.71 130.97L244.71 130.26L250.42 124.54L251.14 124.54L255.78 120.62L262.56 117.40Z"/></svg><span>Foto di <i>Sogno</i></span></a>`;
const ig='https://instagram.com/fotodisogno';
const coverNames={
 people:'DSC_5379.avif',travel:'2026/travel/DSCF4389.avif',street:'2026/street/DSCF5340.jpg',
 christmas:'2026/creative/A7400410.webp',animals:'DSCF3455.jpg',nature:'2026/nature/DSC_0723.avif',
 'food-drink':'2026/food-drink/DSCF5400.jpg',creative:'DSC_5304.jpg','solar-eclipse-2026':'DSC00139.avif'
};
const order=['people','travel','street','animals','nature','food-drink','creative','solar-eclipse-2026','christmas'];
Object.assign(coverNames,{street:'2026/street/DSCF5156.jpg',animals:'A7407839.jpg','food-drink':'2026/food-drink/A7406473.avif',creative:'DSC_0007-2.jpg'});
projects.sort((a,b)=>order.indexOf(a.id)-order.indexOf(b.id));
for(const g of projects){
 const pos=g.photos.findIndex(f=>f.src===coverNames[g.id]);
 if(pos>=0)g.photos.push(...g.photos.splice(pos,1));
 g.art=g.photos.at(-1);
 g.other=g.photos.find(f=>f!==g.art&&f.src!=='A7409293.jpg');
}
const source=f=>files[f.src].variants;
const still=(f,size,lazy=true,alt=f.alt)=> {
 const {width,height}=files[f.src], variants=source(f);
 return `<img alt="${enc(alt)}" width="${width}" height="${height}" src="${host+variants[0].webp}" srcset="${variants.map(v=>host+v.webp+' '+v.width+'w').join(',')}" sizes="${size}" decoding="async" ${lazy?'loading="lazy"':''}>`;
};
const about=()=>`<section id="about" class="block">
<div class="portrait"><img src="${host}images/rafal-wilk-portrait-studio-20261101.webp" alt="Rafał Wilk" loading="lazy" decoding="async" width="1254" height="1254"></div>
<div class="bio"><p class="eyebrow">${t.navAbout}</p><h2>${tr(
  "Het begon met muziek.",
  "It started with music.",
  "Najpierw była muzyka."
,"Tutto è cominciato con la musica.")}</h2><p>${tr(
  "Ik ben opgeleid als musicus. De behoefte om iets te maken is er altijd geweest. Tegenwoordig pak ik na het werk mijn camera en fotografeer ik voor mijn plezier.",
  "I’m a musician by training. I’ve always felt the need to create. These days, I pick up my camera after work and take photographs for the pleasure of it.",
  "Z wykształcenia jestem muzykiem. Potrzeba tworzenia towarzyszy mi od zawsze. Dziś po pracy sięgam po aparat i fotografuję dla przyjemności."
,"Ho una formazione musicale e ho sempre sentito il bisogno di creare. Oggi, dopo il lavoro, prendo la macchina fotografica e scatto per il puro piacere di farlo.")}</p><p>${tr(
  "Ik probeer graag verschillende camera’s en objectieven uit en experimenteer met vorm en licht. Als het licht net iets anders valt, kan de hele sfeer van een foto veranderen. In de muziek kan één accent hetzelfde doen met een frase.",
  "I like trying out different cameras and lenses and experimenting with light and form. A subtle shift in the light can change the mood of a photograph, much as a single accent can change the feel of a musical phrase.",
  "Testuję różne aparaty i obiektywy, eksperymentuję z formą i światłem. Czasem wystarczy, że światło padnie pod innym kątem, by zmienił się nastrój zdjęcia. W muzyce jeden akcent potrafi tak samo zmienić charakter całej frazy."
,"Mi piace provare fotocamere e obiettivi diversi e sperimentare con le forme e la luce. A volte basta che la luce cada da un’altra angolazione per cambiare l’atmosfera di una fotografia. In musica, un solo accento può cambiare il carattere di un’intera frase.")}</p></div></section>
<section id="contact" class="block"><div><p class="eyebrow">${t.navContact}</p><h2>${tr('Zullen we samen iets maken?','Let’s create something together.','Zróbmy razem coś wyjątkowego.',"Creiamo qualcosa insieme?")}</h2><p>${tr('Vertel me over je idee, de locatie en wanneer je wilt afspreken.','Tell me about your idea, the location and a date that works for you.','Napisz, jaki masz pomysł, gdzie i kiedy chcesz się spotkać.',"Raccontami la tua idea e dimmi dove e quando ti piacerebbe incontrarci.")}</p></div>
<div class="socials">${[['mail','mailto:fotodisogno@gmail.com','E-mail','fotodisogno@gmail.com'],['whatsapp','https://wa.me/31644747733','WhatsApp','+31 6 44 74 77 33'],['instagram',ig,'Instagram','@fotodisogno']].map(([key,url,name,value])=>`<a href="${url}">${icon(key)}<span>${name}</span><strong>${value}</strong></a>`).join('')}</div></section>`;
const play=tr("Diavoorstelling","Slideshow","Pokaz slajdów","Presentazione"),pause=tr("Pauzeren","Pause","Wstrzymaj","Pausa");
const galleries=tr('Galerijen','Galleries','Galerie','Gallerie');
const total=projects.reduce((n,g)=>n+g.photos.length,0);
const href=(g,f)=>series(g)+'&frame='+encodeURIComponent(f.src);
const title=g=>local(g.title);
const reel=[];
for(let n=0;n<Math.max(...projects.map(g=>g.photos.length));n++){
 for(const g of projects){
  const f=g.photos[n];
  if(f&&f!==g.art&&files[f.src].width/files[f.src].height>=1.2&&files[f.src].width/files[f.src].height<=1.8&&!reel.some(x=>x.f.src===f.src))reel.push({g,f});
 }
}
const first=reel.findIndex(x=>x.f.src==='A7409293.jpg');
if(first>0)reel.unshift(...reel.splice(first,1));
const portfolio=tr('Fotografie','Photography','Fotografia','Fotografia');
const explore=tr('Bekijk galerijen','View galleries','Zobacz galerie','Esplora le gallerie');
const art=(g,f)=>still(f,'(max-width:760px) 46vw, 31vw',true,'');
const indexPage=()=>`<div id="atmosphere" aria-hidden="true"></div><section class="hero">
<div class="identity"><h1>Rafał <i>Wilk</i></h1><p>${portfolio}</p><a href="#work">${explore} ↓</a></div>
<div class="screen"><div id="feature"></div></div>
</section>
<section class="index" id="work"><h2>${galleries}</h2>
<div class="covers">${projects.map(g=>`<a class="entry" data-id="${g.id}" href="${series(g)}">
<div class="print">${art(g,g.art)}</div><span>${title(g)}</span></a>`).join('')}</div>
</section>${about()}`;
const full=tr('Vergroten','Enlarge','Powiększ','Ingrandisci');
const galleryPage=()=>`<section class="gallery">
<div class="heading"><a href="${home}#work">${icon('prev')}${galleries}</a><h1>${title(p)}</h1><small>${count(p.photos.length)}</small></div>
<button id="stage" aria-label="${full}"><span>${full}</span></button>
<div class="tools">${btn('prev','prev',t.previous)}<output></output>${btn('next','next',t.next)}${btn('play','play',play)}</div>
${btn('close','close',t.close)}
</section>`;
document.documentElement.lang=lang;
document.title=(p?title(p)+' | ':'')+'FotodiSogno | Rafał Wilk';
document.querySelector('meta[name=description]').content=p?local(p.description):t.aboutLead||'Fotografia di Rafał Wilk';
$('#site').innerHTML=`<header id="top">${brand}<nav>
${p?'':`<a href="#work">Portfolio</a><a href="#about">${t.navAbout}</a>`}<a href="${home}#contact">${t.navContact}</a>
<select aria-label="${tr('Taal','Language','Język','Lingua')}">${languages.map(l=>`<option ${l===lang?'selected':''}>${l.toUpperCase()}</option>`).join('')}</select>
</nav></header><main>${p?galleryPage():indexPage()}</main>
<footer class="site-footer"><a href="${home}#top">© ${new Date().getFullYear()} ↑</a><a href="${ig}">Instagram ↗</a></footer>`;
$('select').onchange=e=>{
 const u=new URL(location.href);
 u.searchParams.set('lang',e.target.value.toLowerCase());
 location.assign(u);
};
const stage=$(p?'#stage':'#feature'),gallery=$('.gallery');
let expanded=false;
const items=p?p.photos.map(f=>({g:p,f})):reel;
const cache=new Map();
let current=-1,target=Math.max(0,items.findIndex(x=>x.f.src===frame)),ticket=0,clock;
let playing=!p,visible=true;
const wrap=n=>(n+items.length)%items.length;
function prepare(f){
 const versions=source(f);
 const ratio=files[f.src].width/files[f.src].height;
 const width=p?Math.min(innerWidth,innerHeight*ratio)*devicePixelRatio:
  Math.max(stage.clientWidth,stage.clientHeight*ratio)*Math.max(1.5,devicePixelRatio);
 const url=host+(versions.find(v=>v.width>=width)||versions.at(-1)).webp;
 if(cache.has(url))return cache.get(url);
 const im=new Image();
 im.alt=f.alt;
 im.src=url;
 const pending=im.decode().catch(()=>{im.src=host+'images/'+f.src;return im.decode()})
 .then(()=>im).catch(err=>{cache.delete(url);throw err});
 cache.set(url,pending);
 if(cache.size>6)cache.delete(cache.keys().next().value);
 return pending;
}
function reveal(el,img,dir){
 const old=el.querySelector('img');
 if(old?.src===img.src)return;
 for(const other of el.querySelectorAll('img'))if(other!==old)other.remove();
 const next=img.cloneNode();
 el.prepend(next);
 if(!old||reduce.matches){old?.remove();return}
 const options={duration:p?760:2100,easing:'cubic-bezier(.33,0,.2,1)'};
 if(!p){
  const dissolve=old.animate([{opacity:1},{opacity:0}],{...options,fill:'forwards'});
  dissolve.onfinish=()=>old.remove();
  return;
 }
 const shift=dir*1.6;
 next.animate([{opacity:0,transform:`translateX(${shift}%) scale(1.012)`},{opacity:1,transform:'none'}],options);
 const opacity=getComputedStyle(old).opacity;
 old.getAnimations().forEach(a=>a.cancel());
 const fade=old.animate([{opacity,transform:'none'},{opacity:0,transform:`translateX(${-shift}%)`}],{...options,fill:'forwards'});
 fade.onfinish=()=>old.remove();
}
function loadOriginal(f){
 const node=stage.querySelector('img');
 const original=new Image();
 original.src=host+'images/'+f.src;
 original.decode().then(()=>{
  if(expanded&&node===stage.querySelector('img')&&items[current].f===f)node.src=original.src;
 }).catch(()=>{});
}
// Sample only colours. No photograph is rendered outside the frame.
function lightScene(img){
 const canvas=document.createElement('canvas');
 canvas.width=36;canvas.height=24;
 let pixels;
 try{
  const c=canvas.getContext('2d',{willReadFrequently:true});
  c.drawImage(img,0,0,36,24);
  pixels=c.getImageData(0,0,36,24).data;
 }catch{return}
 function tone(y0,y1){
  const rgb=[0,0,0];
  let total=0;
  for(let i=y0*144;i<y1*144;i+=4){
   const r=pixels[i],g=pixels[i+1],b=pixels[i+2];
   const peak=Math.max(r,g,b),spread=peak-Math.min(r,g,b);
   const weight=(.12+spread/90)**2*(peak/255);
   for(let j=0;j<3;j++)rgb[j]+=weight*pixels[i+j];
   total+=weight;
  }
  const max=Math.max(...rgb,1);
  const mean=(rgb[0]+rgb[1]+rgb[2])/3;
  const brightness=36+Math.min(29,max/Math.max(1,total)*.15);
  return 'rgb('+rgb.map(x=>Math.max(5,Math.round((mean+1.6*(x-mean))/max*brightness))).join(' ')+')';
 }
 const layer=document.createElement('div');
 layer.className='light';
 layer.style.setProperty('--sky',tone(0,10));
 layer.style.setProperty('--glow',tone(7,18));
 layer.style.setProperty('--earth',tone(14,24));
 const field=$('#atmosphere'),old=field.lastElementChild;
 field.append(layer);
 if(old&&!reduce.matches){
  layer.animate([{opacity:0},{opacity:1}],{duration:2100,easing:'ease-in-out'}).onfinish=()=>old.remove();
 }else old?.remove();
}

const desktopGallery=matchMedia('(min-width:801px)');
function galleryLight(img){
 if(!p||!desktopGallery.matches||!img?.naturalWidth)return;
 const canvas=document.createElement('canvas');
 canvas.width=36;canvas.height=24;
 let pixels;
 try{
  const c=canvas.getContext('2d',{willReadFrequently:true});
  c.drawImage(img,0,0,36,24);
  pixels=c.getImageData(0,0,36,24).data;
 }catch{return}
 // Sample broad edge colours, balancing vivid hues and naturally neutral portraits.
 function colour(x0,x1,y0,y1,level){
  const rgb=[0,0,0];let total=0;
  for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){
   const i=(y*36+x)*4,r=pixels[i],g=pixels[i+1],b=pixels[i+2];
   const peak=Math.max(r,g,b),spread=peak-Math.min(r,g,b);
    const weight=(.25+peak/255)*(.45+Math.pow(spread/90,1.35));
   rgb[0]+=r*weight;rgb[1]+=g*weight;rgb[2]+=b*weight;total+=weight;
  }
  const peak=Math.max(...rgb,1),mean=(rgb[0]+rgb[1]+rgb[2])/3;
  const brightness=level*(.68+.32*Math.min(1,peak/Math.max(1,total)/140));
  const saturation=(Math.max(...rgb)-Math.min(...rgb))/peak;
  const gain=1.18+Math.min(.62,saturation*1.25);
  return 'rgb('+rgb.map(v=>Math.max(9,Math.min(178,Math.round((mean+gain*(v-mean))/peak*brightness)))).join(' ')+')';
 }
 const layer=document.createElement('div');
 layer.className='gallery-ambient';
 layer.setAttribute('aria-hidden','true');
 layer.style.setProperty('--lt',colour(0,10,0,12,153));
 layer.style.setProperty('--lb',colour(0,10,12,24,144));
 layer.style.setProperty('--rt',colour(26,36,0,12,153));
 layer.style.setProperty('--rb',colour(26,36,12,24,144));
 const layers=[...stage.querySelectorAll('.gallery-ambient')],old=layers.pop();
 for(const previous of layers)previous.remove();
 old?.getAnimations().forEach(a=>a.cancel());
 stage.insertBefore(layer,stage.firstChild);
 if(old&&!reduce.matches){
  // The outgoing layer fades above its replacement, behind the photograph.
  const a=old.animate([{opacity:1},{opacity:0}],{duration:760,easing:'ease-in-out',fill:'forwards'});
  a.onfinish=()=>old.remove();
 }else old?.remove();
}
desktopGallery.addEventListener('change',()=>{
 if(!p)return;
 if(desktopGallery.matches)galleryLight(stage.querySelector('img'));
 else stage.querySelectorAll('.gallery-ambient').forEach(el=>el.remove());
});

async function change(delta=0,attempt=0){
 const id=++ticket;
 target=wrap(target+delta);
 const {g,f}=items[target];
 let ready;
 try{ready=await prepare(f)}catch{
  if(id===ticket&&attempt<items.length-1)return change(delta<0?-1:1,attempt+1);
  return;
 }
 if(id!==ticket)return;
 current=target;
 if(!p)lightScene(ready);else galleryLight(ready);
 reveal(stage,ready,Math.sign(delta));
 if(expanded)loadOriginal(f);
 if(p){
  $('output').textContent=fmt(current+1)+' / '+fmt(items.length);
  if(delta||frame)history.replaceState(null,'',href(g,f));
 }
 for(const d of [1,-1])prepare(items[wrap(current+d)].f).catch(()=>{});
}
function gestures(el,move){
 let start,last=0;
 el.addEventListener('wheel',e=>{
  if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)||e.ctrlKey)return;
  e.preventDefault();
  const now=performance.now();
  if(Math.abs(e.deltaX)>5&&(!last||now-last>240))move(Math.sign(e.deltaX));
  last=now;
 },{passive:false});
 el.addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null},{passive:true});
 el.addEventListener('touchend',e=>{
  if(!start||e.touches.length||window.visualViewport?.scale>1)return;
  const end=e.changedTouches[0],x=end.clientX-start.clientX,y=end.clientY-start.clientY;
  if(Math.abs(x)>42&&Math.abs(x)>Math.abs(y)*1.5){
   if(e.cancelable)e.preventDefault();
   move(x<0?1:-1);
  }
  start=null;
 },{passive:false});
}
function schedule(){
 clearInterval(clock);
 for(const button of $$('#play')){
  button.innerHTML=icon(playing?'pause':'play');
  button.title=playing?pause:play;
  button.setAttribute('aria-label',button.title);
 }
 if(playing&&(visible||expanded)&&!document.hidden)clock=setInterval(()=>change(1),10000);
}
function move(d){if(p)playing=false;change(d);schedule()}
for(const button of $$('#play'))button.onclick=()=>{playing=!playing;schedule()};
if(p){
$('#prev').onclick=()=>move(-1);
$('#next').onclick=()=>move(1);
gestures(stage,move);
function setExpanded(on){
 if(expanded===on||current<0)return;
 expanded=on;
 gallery.classList.toggle('expanded',on);
 document.body.classList.toggle('viewing',on);
 stage.setAttribute('aria-label',on?t.close:full);
 if(on){
  if(gallery.requestFullscreen&&document.fullscreenEnabled){
   gallery.requestFullscreen().then(()=>{
    if(!expanded&&document.fullscreenElement===gallery)return document.exitFullscreen();
   }).catch(()=>{});
  }
  loadOriginal(items[current].f);
  $('#close').focus({preventScroll:true});
 }else{
  if(document.fullscreenElement===gallery)document.exitFullscreen().catch(()=>{});
  stage.focus({preventScroll:true});
 }
 schedule();
}
stage.onclick=()=>setExpanded(!expanded);
$('#close').onclick=()=>setExpanded(false);
document.addEventListener('fullscreenchange',()=>{
 if(!document.fullscreenElement)setExpanded(false);
});
document.addEventListener('keydown',e=>{
 if(e.target.tagName==='SELECT'||e.altKey||e.ctrlKey||e.metaKey||(!visible&&!expanded))return;
 if(e.key==='Escape')setExpanded(false);
 if(e.key==='ArrowRight')move(1);
 if(e.key==='ArrowLeft')move(-1);
});
}
new IntersectionObserver(([entry])=>{visible=!p||entry.isIntersecting;schedule()}).observe(stage);
document.addEventListener('visibilitychange',schedule);
change();schedule();
})();
