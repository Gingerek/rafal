
(() => {
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const {projects,translations}=window.FOTODISOGNO, files=window.FOTODISOGNO_IMAGES;
const host='https://fotodisogno.com/';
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
 "A7406311-2.avif": "Lanterna decorativa con luci calde",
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
  for(const field of [group.title,group.description,group.location])field.it=labels[field.en]||field.en;
  for(const photo of group.photos){
   photo.alt=alternatives[photo.src]||photo.alt;
   if(photo.note)photo.note.it=labels[photo.note.en]||photo.note.en;
  }
 }
}
const t=translations[lang], p=projects.find(item=>item.id===document.body.dataset.project);
const all=projects.flatMap(group=>group.photos.map(photo=>({...photo,group})));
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
const brand=`<a class="brand" href="${home}#top"><svg aria-hidden="true" class="fds-camera-mark" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 325" fill="currentColor"><path fill-rule="evenodd" d="M276.13 16.00L381.10 16.36L387.17 18.14L392.17 20.64L393.24 22.07L395.39 23.14L400.38 28.50L403.96 34.57L406.45 43.49L406.45 266.30L404.67 272.72L402.17 277.72L398.96 281.29L398.96 282.01L393.96 286.29L389.67 288.79L385.75 290.22L379.68 291.29L295.05 291.29L295.05 290.58L295.77 290.58L297.55 288.43L298.27 288.43L300.05 286.29L300.77 286.29L308.26 279.15L308.98 279.15L311.12 276.65L312.19 276.29L380.03 276.29L385.75 273.79L388.24 271.29L390.39 267.72L391.46 263.80L391.46 113.83L320.40 113.83L317.90 110.26L307.55 100.27L307.55 99.19L391.46 99.19L391.46 46.35L390.03 40.64L386.82 35.64L382.17 32.07L378.96 31.00L278.63 30.64L274.70 31.71L271.13 34.92L267.20 43.85L262.92 50.28L257.92 54.56L252.21 57.06L246.85 57.78L194.01 57.78L190.79 59.20L188.65 60.99L186.15 65.27L183.65 74.91L179.37 82.77L174.73 87.41L171.16 89.20L170.80 89.91L166.16 91.70L159.02 92.77L69.39 92.41L64.40 93.84L61.90 95.27L56.54 100.27L54.40 103.48L51.90 109.55L51.18 118.12L144.73 118.47L134.38 132.76L51.18 132.76L51.18 263.80L52.97 269.15L57.25 273.79L62.97 276.29L151.16 276.29L154.73 279.86L156.87 280.93L160.09 284.51L160.80 284.51L167.23 290.58L167.94 290.58L167.94 291.29L62.61 291.29L57.25 290.22L52.61 288.43L46.54 284.51L39.76 276.29L37.97 272.37L36.19 265.58L36.19 111.69L39.40 99.91L45.47 90.27L50.11 85.63L54.76 82.41L60.83 79.56L66.90 78.13L161.51 77.77L165.09 75.99L167.58 73.49L169.37 69.92L170.44 64.92L173.30 57.42L176.51 52.42L183.65 46.35L188.29 44.21L192.94 43.14L247.57 42.78L250.42 41.35L252.21 39.57L257.21 28.85L258.28 28.14L259.70 25.28L263.63 21.36L269.35 17.79ZM101.89 25.64L156.87 25.64L160.44 27.07L162.94 29.57L164.01 32.07L164.01 36.35L162.59 39.57L160.44 41.71L157.94 42.78L100.82 42.78L97.24 40.99L95.10 38.14L94.39 32.78L95.82 29.21L97.96 27.07ZM324.69 46.35L369.32 46.71L372.18 47.78L375.75 50.99L377.89 56.35L377.89 74.20L376.82 77.77L373.25 81.70L368.96 83.48L322.90 83.48L318.62 81.70L315.76 78.48L314.33 74.91L314.33 55.63L315.41 52.42L318.62 48.49L320.40 47.42ZM80.11 52.42L157.23 52.42L160.80 53.85L162.94 55.99L164.01 58.85L164.01 62.06L162.94 64.92L160.44 67.42L156.52 68.84L80.46 68.84L77.25 67.42L75.11 65.27L73.68 61.70L73.68 58.85L75.46 55.28L77.96 53.13ZM231.14 77.77L243.99 78.13L254.35 79.56L266.85 82.77L277.91 87.05L285.77 90.98L286.13 91.70L288.27 92.41L289.70 93.84L295.41 97.05L300.77 101.69L301.48 101.69L303.62 104.19L304.34 104.19L313.98 113.83L313.98 114.55L316.48 116.69L316.48 117.40L320.40 121.69L322.19 124.90L323.62 125.97L325.76 130.26L327.90 132.76L333.62 143.83L337.90 154.54L341.47 167.03L342.90 175.25L343.97 185.96L343.97 196.67L341.83 213.45L338.26 225.95L334.33 235.95L327.90 248.44L318.98 261.65L313.26 267.72L313.26 268.44L302.91 278.79L298.98 281.29L293.98 285.93L285.77 291.29L277.20 295.93L276.13 295.93L267.20 300.22L260.06 302.72L249.71 305.21L239.35 306.64L227.57 307.00L217.93 306.29L207.57 304.50L196.51 301.29L186.15 297.00L171.51 288.43L166.16 283.79L165.44 283.79L164.01 282.01L163.30 282.01L155.44 274.15L154.02 273.44L154.02 272.72L147.23 265.58L147.23 264.87L140.45 256.30L140.09 254.87L133.66 245.23L128.31 234.16L124.74 224.52L122.24 215.24L120.45 203.81L120.10 190.24L120.81 181.67L122.60 171.32L123.31 170.25L125.45 160.61L127.24 157.04L127.59 154.89L129.02 152.75L129.38 150.61L139.38 132.04L140.45 131.33L143.30 126.33L147.23 122.05L148.30 119.90L155.09 113.12L155.09 112.40L165.80 102.76L167.58 102.05L168.66 100.62L171.51 99.19L173.65 97.05L181.51 92.77L182.94 91.34L184.72 90.98L191.86 87.05L210.79 80.63ZM230.78 92.41L223.29 93.12L211.50 95.62L200.08 99.55L188.29 105.26L174.01 115.26L161.87 127.04L161.87 127.76L155.44 135.26L151.52 142.04L150.09 143.47L141.88 160.25L139.38 167.39L136.88 177.75L135.45 191.31L135.45 198.10L136.52 208.10L138.31 216.31L142.59 228.45L150.45 243.80L153.30 247.37L155.09 250.94L156.52 252.01L156.52 252.73L159.73 256.30L159.73 257.01L161.87 258.80L161.87 259.51L164.37 261.65L164.37 262.37L175.44 272.72L189.37 282.01L195.08 284.86L205.79 288.79L213.29 290.58L223.64 292.00L240.78 291.65L249.35 290.22L257.21 288.08L257.92 287.36L265.77 284.86L277.56 278.79L285.06 273.79L291.84 267.72L292.55 267.72L297.55 262.37L299.70 260.94L299.70 260.23L306.12 253.44L311.48 245.23L312.55 244.52L317.19 235.23L317.90 234.87L321.48 227.02L325.05 216.67L327.19 207.74L328.62 196.67L328.62 186.32L327.55 176.32L325.05 165.25L322.19 156.32L319.69 150.25L312.91 137.40L309.34 132.04L307.91 130.97L307.19 129.19L303.27 125.26L301.48 122.40L295.05 115.98L294.34 115.98L289.70 111.33L285.41 108.83L284.70 107.76L278.63 104.55L278.27 103.84L266.85 98.48L250.78 93.84L243.28 92.77ZM270.77 115.62L276.13 115.62L283.27 117.40L287.20 119.55L291.13 123.12L293.98 128.12L295.05 132.76L294.70 138.47L292.91 143.11L289.34 147.04L286.13 148.82L282.91 149.54L277.56 148.82L275.42 147.75L272.92 145.25L271.49 142.04L271.13 138.83L272.92 134.19L274.70 132.40L276.84 131.33L280.77 130.97L280.06 128.12L278.27 126.33L275.77 125.26L270.42 125.26L266.13 127.04L262.92 129.54L262.92 130.26L260.42 132.40L257.56 136.68L252.92 146.33L247.21 163.11L243.99 174.89L243.99 176.67L244.71 177.03L249.71 177.03L251.14 177.75L252.21 179.53L252.21 182.74L251.49 184.17L249.35 185.60L241.85 185.60L241.14 186.32L240.07 191.31L229.36 224.16L227.93 226.66L226.14 232.38L221.50 241.66L217.22 247.01L217.22 247.73L212.93 252.01L212.22 252.01L209.00 254.87L204.00 257.37L197.58 259.15L188.65 259.15L180.08 256.30L176.51 253.80L176.15 252.73L173.30 250.23L170.08 243.44L169.73 235.23L171.87 229.52L175.08 225.95L179.37 223.45L186.87 223.09L189.01 223.81L192.58 226.66L194.36 229.88L194.36 235.95L192.94 238.80L190.79 240.94L187.22 242.37L183.65 242.37L183.30 243.80L184.01 245.94L185.79 248.09L188.65 249.51L193.29 249.87L197.93 248.44L202.22 244.52L205.08 239.16L209.72 226.31L210.79 220.59L211.86 218.45L220.43 187.39L220.43 185.60L216.50 185.60L213.64 183.46L213.29 180.25L214.00 178.46L216.14 177.03L221.50 177.03L223.29 175.96L225.78 166.68L232.21 150.25L238.64 138.47L242.57 132.76L244.71 130.97L244.71 130.26L250.42 124.54L251.14 124.54L255.78 120.62L262.56 117.40Z"/></svg><span>Fotodi<i>Sogno</i></span></a>`;
const ig='https://instagram.com/fotodisogno';

const pause=tr('Pauzeren','Pause','Wstrzymaj',"Pausa"),play=tr('Diavoorstelling','Slideshow','Pokaz slajdów',"Presentazione");
const names=[tr('Start','Home','Start',"Home"),'Portfolio',t.navAbout,t.navContact];
const nav=['top','work','about','contact'];
const modes=[['grid',tr('Collecties','Collections','Kolekcje',"Collezioni")],['cube',tr('3D-galerij','3D gallery','Galeria 3D',"Galleria 3D")],['archive',tr('Alle foto’s','All photos','Wszystkie zdjęcia',"Tutte le foto")]];
const coverNames={"people": "DSCF4051-2.jpg", "street": "2026/street/DSCF5274.jpg", "animals": "DSCF3455.jpg", "nature": "2026/nature/DSC_0723.avif", "travel": "A7406616.avif", "food-drink": "2026/food-drink/A7406473.avif", "creative": "A7406311-2.avif", "solar-eclipse-2026": "DSC00139.avif"};
const covers=projects.map(group=>group.photos.find(f=>f.src===coverNames[group.id])||group.photos[0]);
const selection=['A7409293.jpg','A7408793.jpg','2026/street/DSCF5274.jpg','2026/travel/A7409306.avif','DSCF3455.jpg','DSC_2985.avif','2026/nature/DSC_0723.avif','A7408846.avif','2026/food-drink/A7406473.avif','DSC00230.avif'];
const lighting=['143 180 215','251 171 72','200 204 213','243 162 106','206 158 85','147 173 226','125 165 100','217 157 81','234 120 64','255 147 36'];
const reel=selection.map(src=>all.find(f=>f.src===src)).filter(Boolean);
const source=f=>files[f.src].variants;
const still=(f,size,lazy=true,alt=f.alt)=> {
 const {width,height}=files[f.src], variants=source(f);
 return `<img alt="${enc(alt)}" width="${width}" height="${height}" src="${host+variants[0].webp}" srcset="${variants.map(v=>host+v.webp+' '+v.width+'w').join(',')}" sizes="${size}" decoding="async" ${lazy?'loading="lazy"':''}>`;
};
const controls=prefix=>btn(prefix+'Prev','prev',t.previous)+btn(prefix+'Next','next',t.next);

const filmstrip=()=>`<div class="deck">
 <div class="deckInfo">
  ${btn('auto','play',play)}
  <div class="legendNow">
   <div class="position"><span id="slideNo">01</span><span class="meter"><span></span></span><span>${fmt(reel.length)}</span></div>
   <a id="caption" href="${series(reel[0].group)}" aria-live="polite"></a>
  </div>
 </div>
 <div class="railControl">
  ${btn('slidePrev','prev',t.previous)}
  <div class="film" role="group" aria-label="${t.selectedFrames}">
   <div class="strip">${reel.map((art,i)=>{
    const {width,height}=files[art.src];
    return `<button type="button" class="frame" data-step="${i}" style="--aspect:${(width/height).toFixed(5)}" aria-label="${fmt(i+1)} · ${local(art.group.title)}" aria-pressed="${!i}">
      <span class="print">${still(art,'135px',false,'').replace('<img','<img draggable="false" fetchpriority="low"')}</span>
    </button>`;
   }).join('')}</div>
  </div>
  ${btn('slideNext','next',t.next)}
 </div></div>`;

const hero=()=>`<section class="hero" aria-label="FotodiSogno">
<div class="landscape"><a id="feature" href="${series(reel[0].group)}"><span class="exposure">${still(reel[0],'100vw',false).replace('<img','<img fetchpriority="high"')}</span></a></div>
<div class="intro">
<p class="eyebrow">${tr('Fotograaf in Nederland','Photographer in the Netherlands','Fotograf w Holandii',"Fotografo nei Paesi Bassi")}</p>
<h1>Rafał <em>Wilk</em></h1>
<p class="topics">${tr('Portret','Portrait','Portret',"Ritratto")}<b></b>${tr('Straat','Street','Ulica',"Street")}<b></b>${tr('Reizen','Travel','Podróże',"Viaggi")}</p>
<a class="primary" href="#work">${icon('grid')}${tr('Bekijk portfolio','Explore portfolio','Zobacz portfolio',"Esplora il portfolio")}</a>
</div>
${filmstrip()}
</section>`;
const work=()=>`<section id="work" class="block">
<div class="workhead"><h2>Portfolio</h2>
<div class="switch" role="group" aria-label="Portfolio">${modes.map(([k,label],i)=>`<button aria-pressed="${!i}" data-mode="${k}">${icon(k)}${label}</button>`).join('')}</div>
<label class="modeChoice">${icon('cube')}<select id="mobileMode" aria-label="${tr('Weergave','Display mode','Widok portfolio',"Modalità di visualizzazione")}">${modes.map(([k,label])=>`<option value="${k}">${label}</option>`).join('')}</select>${icon('down')}</label></div>
<div id="display"></div></section>`;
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
,"Mi piace provare fotocamere e obiettivi diversi e sperimentare con le forme e la luce. A volte basta che la luce cada da un’altra angolazione per cambiare l’atmosfera di una fotografia. In musica, un solo accento può cambiare il carattere di un’intera frase.")}</p><span class="signature" role="img" aria-label="Rafał Wilk ${lang==='it'?'Fotografia':'Fotografie'}"><img loading="lazy" src="${host}images/responsive/A7408846-avif-1800.webp" width="1800" height="1200" alt=""></span></div></section>
<section id="contact" class="block"><div class="horizon" aria-hidden="true">${still(reel[3],'100vw',true,'')}</div><div><p class="eyebrow">${t.navContact}</p><h2>${tr('Zullen we samen iets maken?','Let’s create something together.','Zróbmy razem coś wyjątkowego.',"Creiamo qualcosa insieme?")}</h2><p>${tr('Vertel me over je idee, de locatie en wanneer je wilt afspreken.','Tell me about your idea, the location and a date that works for you.','Napisz, jaki masz pomysł, gdzie i kiedy chcesz się spotkać.',"Raccontami la tua idea e dimmi dove e quando ti piacerebbe incontrarci.")}</p></div>
<div class="socials">${[['mail','mailto:fotodisogno@gmail.com','E-mail','fotodisogno@gmail.com'],['whatsapp','https://wa.me/31644747733','WhatsApp','+31 6 44 74 77 33'],['instagram',ig,'Instagram','@fotodisogno']].map(([key,url,name,value])=>`<a href="${url}">${icon(key)}<span>${name}</span><strong>${value}</strong></a>`).join('')}</div></section>`;
const gallery=()=>{
 const cover=(p.id==='travel'?p.photos.find(f=>f.src==='2026/travel/A7409306.avif'):null)??covers[projects.indexOf(p)],shot=p.photos.indexOf(cover);

 const next=projects[(projects.indexOf(p)+1)%projects.length];
 return `<section class="collection block"><div class="frontispiece"><div class="heading">
 <a href="${home}#work">${icon('grid')} Portfolio</a>
 <h1>${local(p.title)}</h1><p>${local(p.description)}</p>
 <div class="meta">${local(p.location)} · ${p.year.replace('—',' / ')} · ${count(p.photos.length)}</div>
 <button class="primary" id="screen">${icon('play')}${play}</button>
 </div><button class="leadPrint" aria-label="${t.viewImage} · ${enc(cover.alt)}" data-photo="${shot}">${still(cover,'(max-width:680px) 90vw, 45vw',false)}<span>${icon('open')}</span></button></div>
 <div class="masonry">${p.photos.map((f,i)=>i===shot?'':`<button class="art" data-photo="${i}" aria-label="${t.viewImage} · ${enc(f.alt)}">${still(f,'(max-width:680px) 94vw, (max-width:1000px) 44vw, 30vw',i>2)}<span>${icon('open')}</span></button>`).join('')}</div>
 <a class="continue" href="${series(next)}">${still(covers[projects.indexOf(next)],'100vw')}<span class="eyebrow">${t.nextProject}</span><h2>${local(next.title)}</h2></a></section>`;
};
document.documentElement.lang=lang;
document.title=(p?local(p.title)+' | ':'')+'FotodiSogno | Rafał Wilk';
$('#site').innerHTML=`<div id="top"></div><a class="skip" href="#main">${tr('Naar de inhoud','Skip to content','Przejdź do treści',"Vai al contenuto")}</a>
<header>${brand}<nav id="nav">${nav.map((v,i)=>`<a href="${home}#${v}" data-nav="${v}">${names[i]}</a>`).join('')}</nav>
<div class="tools"><button id="ambience" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19"/><path class="mute" d="M2 2L22 22"/></svg></button><a class="ig" href="${ig}" aria-label="Instagram">${icon('instagram')}</a>
<details id="lang"><summary aria-label="${tr('Taal','Language','Język',"Lingua")}">${icon('globe')}${lang.toUpperCase()}${icon('down')}</summary>
<div>${languages.map((l,i)=>`<a hreflang="${l}" lang="${l}" class="${lang===l?'active':''}" href="?lang=${l}">${['Nederlands','English','Polski','Italiano'][i]}</a>`).join('')}</div></details>
<button id="menu" aria-label="Menu" aria-controls="nav" aria-expanded="false">${icon('menu')}</button></div></header>
<main id="main">${p?gallery():hero()+work()+about()}</main>
<footer class="site-footer">${brand}<small>© ${new Date().getFullYear()} Rafał Wilk</small><a class="round" href="#top" aria-label="${names[0]}">${icon('up')}</a></footer>
<dialog id="viewer" aria-label="${t.viewImage}"><div class="screenbar"><span id="viewTitle"></span><span id="index"></span>${btn('run','play',play)}${btn('zoom','zoom',tr('Zoomen','Zoom','Powiększ',"Ingrandisci"))}${btn('exit','close',t.close)}</div>
<div id="canvas"></div>${controls('view')}<div id="note"></div></dialog>`;
const style=document.createElement('style');
style.textContent=`
.brand span{color:white}
.fds-camera-mark{width:1.45em;height:1.45em;color:var(--shot,var(--accent));transition:color 1.15s,transform .6s}
.brand:hover .fds-camera-mark{transform:scale(1.07)}
.intro h1,.intro h1 em{color:var(--shot,var(--accent));transition:color 1.15s}
.intro h1{text-shadow:0 2px 9px #000b,0 5px 35px #0009}
.intro .primary{background:var(--shot,var(--accent));transition:background-color 1.15s,transform .25s,filter .25s}
.hall .illumination{opacity:var(--fixture);pointer-events:none}
.hall .museumSpot{position:absolute;width:15%;height:auto;left:42.5%;top:-1%;overflow:visible;transform:translateY(calc((var(--fixture) - 1)*12%));filter:drop-shadow(0 3px 4px #0009)}
.hall .museumSpot *{position:static}
.museumSpot .glass{opacity:var(--ignition)}
.hall .air{opacity:var(--ignition);background:radial-gradient(ellipse 32% 26% at 50% 20%,#fff5cd85,#ffc28330 48%,transparent)}
.hall .rays{top:8%;height:81%;opacity:calc(.63 * var(--beam));transform-origin:50% 0;transform:skewX(calc(var(--dx,0)*5deg)) scaleX(var(--fan)) scaleY(var(--reach));transition:none}
.hall .pool{opacity:var(--beam);transform-origin:50% 4%;transform:scaleX(var(--fan)) scaleY(var(--reach));background:radial-gradient(ellipse 42% 52% at 50% 28%,#ffdfab75,#f0b87933 53%,transparent),radial-gradient(ellipse 49% 70% at 50% 35%,#ffa14542,transparent)}
.hall .footlight{opacity:calc(.68 * var(--bounce));filter:blur(4px)}
.hall .reflection{opacity:calc(.035 + .26 * var(--bounce))}
.hall .mount:after{content:'';position:absolute;pointer-events:none;opacity:var(--beam);
 background:radial-gradient(ellipse 75% 55% at calc(50% + 9% * var(--dx,0)) -8%,#fff5cf4d,transparent 90%),linear-gradient(112deg,transparent 37%,#fff5dc12 48%,transparent 59%) 0 0/210% 100%;
 background-position:50% 0,calc(100% - var(--beam)*68%) 0}
.hall .shaft{position:absolute;pointer-events:none;left:-18%;top:-23%;width:136%;height:112%;transform-origin:50% 0;
 transform:translateZ(19px) scaleX(var(--fan)) scaleY(var(--reach)) skewX(calc(var(--dx,0)*-4deg));
 opacity:var(--beam);background:conic-gradient(from 147deg at 50% -6%,transparent 2deg,#ffdfa117 12deg,#fff1ce22 32deg,#ffdc9c20 47deg,transparent 64deg);filter:blur(5px);
 mask-image:linear-gradient(#000c,transparent 85%)}

.hall .room .tile:before{
 content:'';position:absolute;inset:1% 1.5% 0;pointer-events:none;
 transform:translate3d(var(--shadow-x),var(--shadow-y),-13px);
 box-shadow:0 6px clamp(18px,2.1vw,38px) 2px #000b;
 background:#070504;opacity:var(--shade)
}
.hall .room .mount{
 box-shadow:0 0 0 1px #080604,inset 0 0 0 2px #100e0c96,
 0 2px 3px #000c,0 6px 9px -3px #000c,0 16px 21px -12px #0009;
 border-top-color:rgb(161 142 116 / .72)
}
.hall .room .mount:before{
 height:1px;z-index:1;opacity:calc(.12 + .72 * var(--beam));
 background:radial-gradient(ellipse 42% 100% at var(--glint) 50%,#fff5d8,#d6af7855 61%,transparent)
}
.hall .frameSide{filter:brightness(calc(.76 + .28 * var(--beam)))}
.hall .room .tile:hover .illumination{filter:none}
.tiles .mount,.archive button,.masonry .art{
 box-shadow:0 2px 5px #000a,0 17px 30px -13px #000c;
 transition:box-shadow .45s ease,transform .45s ease
}
@media(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){
 .tiles .tile:hover .mount,.archive button:hover,.masonry .art:hover{
 box-shadow:0 3px 6px #0009,0 24px 37px -14px #000d,0 -1px 0 #f7e3bc45}
 .tiles .tile:hover .mount:after{background:none;box-shadow:inset 0 1px 1px #fff3d852,inset 0 0 0 1px #fff3dc24}
 .archive button:hover,.masonry .art:hover{transform:translateY(-2px)}
}
#ambience{width:32px;height:40px;padding:4px;color:white}
#ambience svg{width:21px;height:21px}
#ambience[aria-pressed=true]{color:var(--shot,var(--accent))}
#ambience[aria-pressed=true] .mute{display:none}
@media(max-width:480px){header .tools{gap:5px}header .brand{gap:5px;font-size:clamp(18px,5.6vw,24px)}}
`;
document.head.append(style);
const audioButton=$('#ambience');
let ctx,bus,enabled=true;
function indicate(){
 const playing=enabled;
 audioButton.setAttribute('aria-pressed',String(playing));
 audioButton.title=playing?tr('Geluid uit','Mute sound','Wycisz dźwięk',"Disattiva l’audio"):tr('Geluid aan','Enable sound','Włącz dźwięk',"Attiva l’audio");
 audioButton.setAttribute('aria-label',audioButton.title);
}
let pageSample;
// Beussa, Page turned, CC0 https://freesound.org/people/Beussa/sounds/749880/
async function loadPaper(){
 try{
  const response=await fetch('/page.mp3');
  if(response.ok)pageSample=await ctx.decodeAudioData(await response.arrayBuffer());
 }catch{}
}
function syncSound(){
 indicate();
 const on=enabled&&!document.hidden&&ctx?.state==='running';
 if(bus)bus.gain.setTargetAtTime(on?.38:0,ctx.currentTime,.09);

}
function startSound(){
 if(!enabled||document.hidden)return;
 try{
  if(!ctx){
   ctx=new (window.AudioContext||window.webkitAudioContext)();
   bus=ctx.createGain();bus.gain.value=0;bus.connect(ctx.destination);
   ctx.onstatechange=syncSound;loadPaper();
  }
  if(ctx.state!=='running')ctx.resume().catch(()=>{});
  syncSound();
 }catch{audioButton.hidden=true}
}
audioButton.onclick=()=>{
 enabled=!enabled;
 if(enabled)startSound();else syncSound();
};
for(const event of ['pointerdown','pointerup','touchend','click','keydown'])document.addEventListener(event,e=>{
 if(enabled&&!audioButton.contains(e.target)&&ctx?.state!=='running')startSound();
},true);
document.addEventListener('visibilitychange',()=>document.hidden?syncSound():startSound());
indicate();startSound();
window.addEventListener("pageshow",()=>{if(enabled&&ctx?.state!=="running")startSound()});
let lastTurn=-1;
function pageTurn(){
 if(!enabled||ctx?.state!=='running'||ctx.currentTime-lastTurn<.16)return;
 const t=lastTurn=ctx.currentTime;
 if(!pageSample)return;
 const src=ctx.createBufferSource(),gain=ctx.createGain();
 src.buffer=pageSample;
 gain.gain.value=.82;src.connect(gain).connect(bus);src.start(t);
}
const header=$('header'),menu=$('#menu'),langMenu=$('#lang');
function showMenu(active){
 header.classList.toggle('expanded',active);
 menu.setAttribute('aria-expanded',active);menu.innerHTML=icon(active?'close':'menu');
}
menu.onclick=()=>showMenu(!header.classList.contains('expanded'));
function updateHeader(){
 header.classList.toggle('solid',scrollY>35||!!p);
 let current=p?'work':nav.filter(key=>$('#'+key).getBoundingClientRect().top<=innerHeight*.38).pop();
 if(!p && scrollY+innerHeight>=document.documentElement.scrollHeight-4) current='contact';
 $$('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===current));
}
addEventListener('scroll',updateHeader,{passive:true});
document.addEventListener('click',e=>{
 if(!langMenu.contains(e.target))langMenu.open=false;
 if(header.classList.contains('expanded')&&!e.target.closest('#menu'))showMenu(false);
});
langMenu.ontoggle=()=>{if(langMenu.open)$$('#lang a').forEach(a=>{
 const url=new URL(location.href);url.searchParams.set('lang',a.lang);a.href=url.href;
})};
function swipe(el,move){
 let x,y,skip;
 el.addEventListener('touchstart',e=>{skip=e.touches.length!==1||!!e.target.closest('.film');x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',e=>{
 if(skip||e.touches.length)return;
 const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
 if(Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)*1.6 && !el.classList.contains('zoomed'))move(dx<0?1:-1);
 },{passive:true});
}
function buttonState(el,on){
 el.innerHTML=icon(on?'pause':'play');el.title=on?pause:play;el.setAttribute('aria-label',el.title);
}
function wrap(i,n){return (i%n+n)%n}


const viewer=$('#viewer'),canvas=$('#canvas');
let pool=[],index=0,running=false,heroPlaying=false,heroIndex=0,mode='grid',rotation=0;
let viewTimer;
function playView(value){
 running=value;buttonState($('#run'),value);
 clearInterval(viewTimer);
 if(value)viewTimer=setInterval(()=>{if(viewer.open&&!document.hidden)updatePhoto(1)},6000);
}
function updatePhoto(delta){
 if(delta)pageTurn();
 index=wrap(index+delta,pool.length);
 const f=pool[index],group=f.group||p;
 canvas.classList.remove('zoomed');$('#zoom').setAttribute('aria-pressed','false');
 $('#viewTitle').textContent=group?local(group.title):'FotodiSogno';
 $('#index').textContent=fmt(index+1)+' / '+fmt(pool.length);
 $('#note').textContent=f.note?local(f.note):'';
 const img=new Image();
 img.alt=f.alt;
 img.onload=()=>{if(pool[index]===f){canvas.replaceChildren(img);if(!reduce.matches)img.animate([{opacity:.55},{opacity:1}],{duration:360})}};
 img.onerror=()=>{img.onerror=null;img.src=host+'images/'+f.src};
 img.src=host+source(f).at(-1).webp;
 {
  const u=new URL(location.href);u.searchParams.set('frame',f.src);history.replaceState(null,'',u);
 }
}
function view(list,i,playNow=false){
 pool=list;index=i;playView(playNow);viewer.showModal();
 $('#exit').focus({preventScroll:true});updatePhoto(0);
}
function closeView(){
 playView(false);viewer.close();canvas.replaceChildren();pool=[];
 const u=new URL(location.href);u.searchParams.delete('frame');history.replaceState(null,'',u)
}
viewer.oncancel=e=>{e.preventDefault();closeView()};
$('#exit').onclick=closeView;
$('#viewPrev').onclick=()=>updatePhoto(-1);
$('#viewNext').onclick=()=>updatePhoto(1);
$('#run').onclick=()=>playView(!running);
function toggleZoom(){
 const on=canvas.classList.toggle('zoomed');$('#zoom').setAttribute('aria-pressed',on);
 if(on){playView(false);canvas.scrollLeft=(canvas.scrollWidth-canvas.clientWidth)/2;canvas.scrollTop=(canvas.scrollHeight-canvas.clientHeight)/2}
}
$('#zoom').onclick=toggleZoom;
canvas.onclick=e=>{if(e.target===canvas)closeView();else toggleZoom()};
swipe(canvas,updatePhoto);



function markFilm(align=true){
 const film=$('.film');
 const buttons=$$('.frame');
 buttons.forEach((b,i)=>{
  b.setAttribute('aria-pressed',String(i===heroIndex));
  b.dataset.proximity=String(Math.min(Math.abs(heroIndex-i),2));
 });
 const active=buttons[heroIndex];
 if(align && film.scrollWidth>film.clientWidth+1){
  const center=active.offsetLeft+active.offsetWidth/2;
  film.scrollTo({left:center-film.clientWidth/2,behavior:reduce.matches?'instant':'smooth'});
 }
}
function setupFilm(){
 const film=$('.film');
 const refit=new ResizeObserver(()=>markFilm(true));
 refit.observe(film);
 film.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  const i=Number(e.target.closest('.frame')?.dataset.step);
  if(!Number.isInteger(i))return;
  const to={ArrowLeft:wrap(i-1,reel.length),ArrowRight:wrap(i+1,reel.length),Home:0,End:reel.length-1}[e.key];
  if(to===undefined)return;
  e.preventDefault();e.stopPropagation();
  $$('.frame')[to].focus({preventScroll:true});
  if(to!==requested)changeHero(to-requested);
 });
 film.addEventListener('focusin',e=>{
  const b=e.target.closest('.frame');
  if(b&&b.matches(':focus-visible')&&film.scrollWidth>film.clientWidth){
   film.scrollTo({left:b.offsetLeft+(b.offsetWidth-film.clientWidth)/2,behavior:'instant'});
  }
 });
}

let requested=0, loadTicket=0;
function changeHero(delta){
 requested=wrap(requested+delta,reel.length);
 const ticket=++loadTicket,target=requested,f=reel[target],link=$('#feature'),caption=$('#caption'),scene=$('.hero');
 function display(img){
  if(ticket!==loadTicket)return;
  if(heroIndex!==target)pageTurn();
  heroIndex=target;
  const shot=selection.indexOf(f.src);
  document.body.style.setProperty('--shot',['#b7dafa','#ffc479','#d9dce6','#ffb691','#e9c188','#b7cafa','#bbd99e','#f3bb76','#ff7771','#ff9d42'][shot]||'#fff');
  if(img){
   const old=link.lastElementChild,frame=document.createElement('span');
   frame.className='exposure';
   if(files[f.src].height>files[f.src].width){
    frame.classList.add('vertical');
    const backdrop=img.cloneNode();backdrop.alt='';backdrop.className='backdrop';frame.append(backdrop);
   }
   for(const child of [...link.children])if(child!==old)child.remove();
   frame.append(img);link.append(frame);
   old.setAttribute('aria-hidden','true');
   if(reduce.matches)old.remove();
   else{
    frame.animate([{opacity:0,transform:`translateX(${Math.sign(delta)*1.1}%) scale(1.035)`},{opacity:1,transform:'translateX(0) scale(1)'}],{duration:700,easing:'cubic-bezier(.19,.62,.34,1)'}).onfinish=()=>old.remove();
   }
  }
  scene.style.setProperty('--tone',shot===8?'224 61 48':lighting[shot]);
  scene.dataset.shot=heroIndex;
  link.href=caption.href=series(f.group)+'&frame='+encodeURIComponent(f.src);
  caption.innerHTML=local(f.group.title)+icon('open');
  link.setAttribute('aria-label',t.viewImage+' · '+f.alt);
  $('#slideNo').textContent=fmt(heroIndex+1);
  $('.meter span').style.width=(100*(heroIndex+1)/reel.length)+'%';
  markFilm();
 }
 if(!delta){display();return}
 const img=new Image();img.alt=f.alt;img.sizes='100vw';img.fetchPriority='high';
 img.onerror=()=>{img.onerror=null;img.removeAttribute('srcset');img.src=host+'images/'+f.src};
 img.onload=()=>display(img);
 img.srcset=source(f).map(v=>host+v.webp+' '+v.width+'w').join(',');img.src=host+source(f).at(-1).webp;
}
function parallax(scene){
 if(!scene)return;
 function move(x,y){
  scene.style.setProperty('--dx',x.toFixed(3));scene.style.setProperty('--dy',y.toFixed(3));
 }
 scene.addEventListener('pointermove',e=>{
  if(reduce.matches||e.pointerType!=='mouse')return;
  const r=scene.getBoundingClientRect();
  move(2*(e.clientX-r.left)/r.width-1,2*(e.clientY-r.top)/r.height-1);
 });
 scene.addEventListener('pointerleave',()=>move(0,0));
}

// Bake a tapered, amber haze once. Its motion and intensity are tied to the
// projection of each photograph, independent of GPU / WebGL availability.
const galleryLamp=`<div class="illumination" aria-hidden="true">
 <div class="pool"></div><div class="rays"></div>
 <svg class="museumSpot" viewBox="0 0 120 86" focusable="false">
<defs>
<linearGradient id="fdsSteel"><stop stop-color="#07080a"/><stop offset=".18" stop-color="#28282a"/><stop offset=".34" stop-color="#4c4945"/><stop offset=".62" stop-color="#242427"/><stop offset=".94" stop-color="#090a0d"/><stop offset="1" stop-color="#5a5650"/></linearGradient>
<radialGradient id="fdsLens"><stop stop-color="#fffdf3"/><stop offset=".55" stop-color="#fff2cb"/><stop offset=".88" stop-color="#d89f5b"/><stop offset="1" stop-color="#533820"/></radialGradient></defs>
<rect x="37" y="1" width="46" height="6" rx="3" fill="url(#fdsSteel)"/>
<path d="M60 6V13M34 39V19Q34 13 40 13H80Q86 13 86 19V39" stroke="#484641" stroke-width="4" fill="none"/>
<path d="M38 25Q60 17 82 25L86 62Q60 78 34 62Z" fill="url(#fdsSteel)"/>
<path d="M37 33Q60 26 83 33M35 55Q60 46 85 55" stroke="#101011" fill="none" stroke-width="2"/>
<ellipse cx="60" cy="63" rx="26" ry="10" fill="#121213" stroke="#756957"/>
<ellipse cx="60" cy="63" rx="21" ry="7" stroke="#393531" fill="#080809"/>
<ellipse class="glass" cx="60" cy="63" rx="17" ry="5.7" fill="url(#fdsLens)"/></svg><div class="air"></div>
 </div><div class="shaft" aria-hidden="true"></div><div class="footlight" aria-hidden="true"></div>`;
let hazeTexture;
function bakeHaze(room){
 if(!room.isConnected)return;
 if(!hazeTexture){
  const c=document.createElement('canvas'),w=640,h=384;
  c.width=w;c.height=h;
  const ctx=c.getContext('2d');if(!ctx)return;
  const texture=ctx.createImageData(w,h),pixels=texture.data;
  let seed=812;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  // Angular scattering sampled in several bands, without a repeating stripe pattern.
  const bands=[13,32,89].map(n=>Float32Array.from({length:n},random));
  function sample(b,t){
   const f=t*(b.length-1),i=Math.floor(f),p=f-i;
   return b[i]+(b[i+1]-b[i])*p*p*(3-2*p);
  }
  for(let j=0;j<h;j++){
   const y=j/h,depth=.142+y*.58,fall=Math.exp(-2.95*y)*(1-y*y);
   for(let i=0;i<w;i++){
    const x=(i+.5)/w-.5,u=x/depth,theta=.5+Math.atan(u)/Math.PI;
    const spread=u*u;
    const core=Math.exp(-spread*3.1),penumbra=Math.exp(-spread*1.14);
    const scatter=.69+.39*sample(bands[0],theta)+.18*sample(bands[1],theta)+.08*sample(bands[2],theta);
    const glow=Math.exp(-x*x*54-y*6);
    const shaft=(.53*core+.285*penumbra)*scatter*fall;
    const gain=(shaft+.27*glow)*(1+.092*(random()-.5))*Math.min(1,(.5-Math.abs(x))*14);
    const k=4*(j*w+i);
    pixels[k]=255;pixels[k+1]=167+66*gain;pixels[k+2]=78+91*gain;
    pixels[k+3]=255*gain;
   }
  }
  ctx.putImageData(texture,0,0);
  // Sparse motes near the luminous axis.
  for(let i=0;i<90;i++){
   const v=.025+random()*.55,x=w*(.5+(random()-.5)*(.08+.77*v));
   ctx.fillStyle='rgba(255,221,161,'+(.06+random()*.45)+')';
   ctx.beginPath();ctx.arc(x,h*v,.23+.91*random(),0,Math.PI*2);ctx.fill();
  }
  hazeTexture=new Promise(done=>c.toBlob(blob=>done(blob?'url("'+URL.createObjectURL(blob)+'")':null)));
 }
 hazeTexture.then(url=>{if(url&&room.isConnected)room.style.setProperty('--haze',url)});
}

// Use one continuous phase for position, exposure, spill and reflections. There
// is no per-frame layout read or permanent render loop while the gallery rests.
let galleryScene;
function setupGallery(room){
 const hall=room.closest('.hall'),tiles=[...room.querySelectorAll('.tile')],size=tiles.length;
 let phase=rotation,target=rotation,raf=0,gesture=null,blockClick=false;
 const blend=(values,d)=>{
  const i=Math.min(Math.floor(d),values.length-2);
  return values[i]+(values[i+1]-values[i])*(d-i);
 };
 const shifts=[0,119,224,340,440],depths=[0,11,26,45,68],turns=[0,21,34,41,48];
 const ramp=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
 const holder=document.createElement('template');
 holder.innerHTML=galleryLamp;
 const lampNodes=Array.from(holder.content.children);
 let exposure=0,lastPaint=0;
 function paint(now=performance.now(),moving=false){
  const dt=Math.max(0,Math.min(50,now-lastPaint));lastPaint=now;
  const focused=wrap(Math.round(phase),size);
  const center=Math.abs(phase-Math.round(phase));
  const settled=Math.abs(phase-target)<.00001&&!gesture?.drag;
  if(reduce.matches)exposure=settled?1:0;
  else if(!settled)exposure=Math.min(exposure,ramp(1-center/.18));
  else exposure=Math.min(1,exposure+dt/1100);
  if(lampNodes[0].parentNode!==tiles[focused]){
   tiles[focused].prepend(...lampNodes);
   if(!reduce.matches)exposure=0;
  }
  tiles.forEach((el,i)=>{
   const offset=wrap(i-phase+size/2,size)-size/2;
   const d=Math.abs(offset),sign=Math.sign(offset);
   const proximity=i===focused?exposure:0;
   const ignition=ramp((proximity-.10)/.42),level=ramp((proximity-.16)/.74);
   const bounce=ramp((proximity-.45)/.55);
   const light=.34+.18*Math.exp(-2*d*d)+.55*level;
   const set=(key,v,unit='')=>el.style.setProperty(key,v.toFixed(4)+unit);
   set('--shift',sign*blend(shifts,d),'%');
   set('--depth',-blend(depths,d),'vw');
   set('--turn',-sign*blend(turns,d),'deg');
   set('--fixture',ramp(proximity/.32));set('--ignition',ignition);set('--beam',level);set('--bounce',bounce);
   set('--fan',.44+.56*level);set('--reach',.15+.85*ramp(proximity*1.16));
   set('--power',level);
   const side=Math.sin(sign*blend(turns,d)*Math.PI/180);
   set('--shadow-x',side*6.4,'%');
   set('--shadow-y',1.8+1.6*level+Math.abs(side)*.8,'%');
   set('--shade',.38+.34*level+.12*Math.abs(side));
   set('--glint',50-side*48,'%');
   set('--light',light);
   set('--aim',-sign*Math.min(1,d));
   el.style.zIndex=String(100-Math.round(d*20));
   el.style.visibility=d>2.86?'hidden':'visible';
  });
 }
 function go(to){
  cancelAnimationFrame(raf);
  if(to!==target)pageTurn();
  target=to;
  rotation=wrap(target,size);
  tiles.forEach((el,i)=>{
   const d=wrap(i-rotation+size/2,size)-size/2;
   el.dataset.pos=d;
   el.tabIndex=d?-1:0;el.inert=Math.abs(d)>2;
  });
  $('#roomTitle').textContent=local(projects[rotation].title);
  $('#roomTitle').href=series(projects[rotation]);
  $('#roomCount').textContent=fmt(rotation+1)+' / '+fmt(size);
  const start=phase,dist=target-phase;
  if(reduce.matches){phase=target;paint();return}
  const duration=Math.abs(dist)<.001?1:Math.min(1000,480+440*Math.abs(dist)),at=performance.now();
  function tick(now){
   if(!room.isConnected)return;
   const t=Math.max(0,Math.min(1,(now-at)/duration));
   phase=t===1?target:start+dist*(t*t*(3-2*t));
   paint(now,true);
   if(t<1||exposure<1)raf=requestAnimationFrame(tick);
  }
  raf=requestAnimationFrame(tick);
 }
 function step(delta){gesture=null;go(target+wrap(delta+size/2,size)-size/2)}
 // Swiping changes the emphasis under the finger, including a cancelled swipe.
 hall.addEventListener('pointerdown',e=>{
  blockClick=false;
  if(e.target.closest('.roomTools')||!e.isPrimary||e.button!==0||e.pointerType==='mouse')return;
  gesture={id:e.pointerId,x:e.clientX,y:e.clientY,unit:tiles[0].offsetWidth*1.12,drag:false};
 });
 hall.addEventListener('pointermove',e=>{
  const g=gesture;if(!g||e.pointerId!==g.id)return;
  const dx=g.x-e.clientX,dy=g.y-e.clientY;
  if(!g.drag){
   if(Math.abs(dy)>Math.abs(dx)&&Math.abs(dy)>8){gesture=null;return}
   if(Math.abs(dx)<9)return;
   cancelAnimationFrame(raf);
   g.drag=true;g.start=phase;blockClick=true;
   hall.setPointerCapture(e.pointerId);
  }
  g.delta=Math.max(-1,Math.min(1,dx/g.unit));
  if(!reduce.matches){phase=g.start+g.delta;paint()}
 });
 function finish(e){
  const g=gesture;if(!g||g.id!==e.pointerId)return;
  gesture=null;
  if(g.drag)go(target+(e.type==='pointerup'&&Math.abs(g.delta*g.unit)>35?Math.sign(g.delta):0));
 }
 hall.addEventListener('pointerup',finish);
 hall.addEventListener('pointercancel',finish);
 hall.addEventListener('click',e=>{
  if(blockClick&&e.detail){blockClick=false;e.preventDefault();e.stopPropagation()}
 },true);
 // Horizontal wheel gestures only. Leave vertical scrolling and zoom to the browser.
 let lastWheel=-Infinity,lastStep=-Infinity,wheelSum=0,wheelDir=0;
 hall.addEventListener('wheel',e=>{
  if(e.ctrlKey||e.metaKey||e.defaultPrevented||gesture?.drag||viewer.open)return;
  const x=e.deltaX;
  if(!x||Math.abs(x)<=Math.abs(e.deltaY))return;
  if(e.cancelable)e.preventDefault();
  const now=performance.now(),dir=Math.sign(x);
  if(now-lastWheel>160||dir!==wheelDir){wheelSum=0;lastStep=-Infinity}
  lastWheel=now;wheelDir=dir;
  if(now-lastStep<380)return;
  wheelSum+=Math.abs(x)*(e.deltaMode===1?32:e.deltaMode===2?hall.clientWidth:1);
  if(wheelSum<12)return;
  wheelSum=0;lastStep=now;
  step(dir);
 },{passive:false});
 galleryScene={step};
 go(rotation);
 parallax(hall);
 if('requestIdleCallback' in window)requestIdleCallback(()=>bakeHaze(room),{timeout:320});
 else requestAnimationFrame(()=>bakeHaze(room));
}
function rotate(delta){galleryScene?.step(delta)}

function projectTile(item,i,room=false){
 const f=covers[i];
 return `<a class="tile" aria-label="${t.openStory} · ${local(item.title)}" href="${series(item)}" ${room?`data-item="${i}"`:`id="chapter-${item.id}"`}>
 ${room?`<div class="reflection" aria-hidden="true">${still(f,'27vw',true,'')}</div><div class="frameSide"></div><div class="frameSide second"></div>`:''}
 <div class="mount">${still(f,'(max-width:680px) 55vw, (max-width:980px) 45vw, 29vw',!room,'')}</div>
 <div class="legend"><h3>${local(item.title)}</h3><span>${count(item.photos.length)}</span></div></a>`;
}
function switchMode(k){
 galleryScene=null;mode=k;
 $('#mobileMode').value=k;
 $('.modeChoice svg').outerHTML=icon(k);
 $$('.switch button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===k));
 const d=$('#display');
 if(k==='grid')d.innerHTML=`<div class="tiles">${projects.map((item,i)=>projectTile(item,i)).join('')}</div>`;
 if(k==='archive')d.innerHTML=`<div class="archive">${all.map((f,i)=>`<button data-photo="${i}" aria-label="${t.viewImage} · ${enc(f.alt)}">${still(f,'(max-width:680px) 30vw, 15vw')}</button>`).join('')}</div>`;
 if(k==='cube'){
  d.innerHTML=`<div class="hall"><div class="room"><div class="camera"><div class="track">${projects.map((item,i)=>projectTile(item,i,true)).join('')}</div></div></div>
  <div class="roomTools">${btn('roomPrev','prev',t.previousProject)}<div><a id="roomTitle" aria-live="polite"></a><span id="roomCount"></span></div>${btn('roomNext','next',t.nextProject)}</div></div>`;
  const room=$('.room');
  setupGallery(room);
  $('#roomPrev').onclick=()=>rotate(-1);$('#roomNext').onclick=()=>rotate(1);
 }
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){showMenu(false);langMenu.open=false}
 const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(!dir||e.altKey||e.ctrlKey||e.metaKey||e.target.tagName==='SELECT')return;
 if(viewer.open)updatePhoto(dir);
 else if(!p && mode==='cube' && $('.hall').getBoundingClientRect().top<innerHeight*.6 && $('.hall').getBoundingClientRect().bottom>100)rotate(dir);
 else if(!p&&scrollY<innerHeight*.6)changeHero(dir);
});
$('#main').addEventListener('click',e=>{
 const target=e.target.closest('button,a');if(!target)return;
 const {mode:k,photo,item,step}=target.dataset;
 if(k){switchMode(k);history.replaceState(null,'','#work');$('#work').scrollIntoView({block:'start'})}
 if(photo!=null)view(p?p.photos:all,Number(photo));
 if(item!=null&&Number(item)!==rotation){e.preventDefault();rotate(Number(item)-rotation)}
 if(step!=null){
  const next=Number(step);
  if(next===heroIndex&&next===requested)view(reel,heroIndex);
  else if(next!==requested)changeHero(next-requested);
 }
 if(target.id==='feature'||target.id==='caption'){
  if(e.ctrlKey||e.metaKey)return;
  e.preventDefault();view(reel,heroIndex);
 }
});
if(p){
 parallax($('.frontispiece'));
 $('#screen').onclick=()=>view(p.photos,0,true);
 const initial=p.photos.findIndex(f=>f.src===params.get('frame'));
 if(initial>=0)view(p.photos,initial);
}else{
 switchMode(reduce.matches||location.hash.startsWith('#chapter-')?'grid':'cube');changeHero(0);
 const direct=all.findIndex(f=>f.src===params.get('frame'));
 if(direct>=0)view(all,direct);
 parallax($('.hero'));
 $('#mobileMode').onchange=e=>{switchMode(e.target.value);$('#work').scrollIntoView({block:'start'})};
 $('#slidePrev').onclick=()=>changeHero(-1);$('#slideNext').onclick=()=>changeHero(1);
 let heroTimer;
 $('#auto').onclick=()=>{
  heroPlaying=!heroPlaying;buttonState($('#auto'),heroPlaying);clearInterval(heroTimer);
  if(heroPlaying)heroTimer=setInterval(()=>{if(!document.hidden&&!viewer.open&&scrollY<innerHeight*.6)changeHero(1)},7500);
 };
 setupFilm();
 swipe($('.hero'),changeHero);
}
function tilt(e){
 const card=e.target.closest('.tiles .tile');if(!card||e.pointerType!=='mouse'||reduce.matches)return;
 const rect=card.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
 card.style.setProperty('--rx',(0.5-y)*7+'deg');card.style.setProperty('--ry',(x-.5)*8+'deg');
 card.style.setProperty('--x',x*100+'%');card.style.setProperty('--y',y*100+'%');
}
if(!p)$('#display').addEventListener('pointermove',tilt);
updateHeader();
if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant'}))}
})();

