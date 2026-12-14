
(() => {
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const {projects,translations}=window.FOTODISOGNO, files=window.FOTODISOGNO_IMAGES;
const host='https://fotodisogno.com/';
const params=new URLSearchParams(location.search);
const languages=['nl','en','pl'];
const lang=languages.includes(params.get('lang'))?params.get('lang'):'nl';
const tr=(...v)=>v[languages.indexOf(lang)], local=v=>v[lang].replace(/\s*[—–]\s*/g,', ');
const t=translations[lang], p=projects.find(item=>item.id===document.body.dataset.project);
const all=projects.flatMap(group=>group.photos.map(photo=>({...photo,group})));
const series=item=>'/projects/'+item.id+'/?lang='+lang;
const home=p?'/?lang='+lang:'';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const fmt=n=>String(n).padStart(2,'0');
const enc=v=>v.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const count=n=>n+' '+tr('foto’s','photos',n%10>=2&&n%10<=4&&!(n%100>=12&&n%100<=14)?'zdjęcia':'zdjęć');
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
const brand=`<a class="brand" href="${home}#top"><img alt="" src="/iris.svg"><span>Fotodi<i>Sogno</i></span></a>`;
const ig='https://instagram.com/fotodisogno';
const open=tr('Openen','Open','Otwórz');
const pause=tr('Pauzeren','Pause','Wstrzymaj'),play=tr('Diavoorstelling','Slideshow','Pokaz slajdów');
const names=[tr('Start','Home','Start'),'Portfolio',t.navAbout,t.navContact];
const nav=['top','work','about','contact'];
const modes=[['grid',tr('Collecties','Collections','Kolekcje')],['cube',tr('3D-galerij','3D gallery','Galeria 3D')],['archive',tr('Alle foto’s','All photos','Wszystkie zdjęcia')]];
const coverNames={"people": "DSCF4051-2.jpg", "street": "2026/street/DSCF5274.jpg", "animals": "DSCF3455.jpg", "nature": "2026/nature/DSC_0723.avif", "travel": "A7406616.avif", "food-drink": "2026/food-drink/A7406473.avif", "creative": "A7406311-2.avif", "solar-eclipse-2026": "DSC00139.avif"};
const covers=projects.map(group=>group.photos.find(f=>f.src===coverNames[group.id])||group.photos[0]);
const selection=["2026/travel/A7409306.avif", "A7409293.jpg", "A7407052.jpg", "A7408846.avif", "DSC_2985.avif", "A7407366.jpg", "A7408793.jpg", "2026/travel/DJI_20260604165338_0015_D.avif"];
const reel=[...selection.map(src=>all.find(f=>f.src===src)).filter(Boolean),...all.filter(f=>!selection.includes(f.src))];
const source=f=>files[f.src].variants;
const still=(f,size,lazy=true,alt=f.alt)=> {
 const {width,height}=files[f.src], variants=source(f);
 return `<img alt="${enc(alt)}" width="${width}" height="${height}" src="${host+variants[0].webp}" srcset="${variants.map(v=>host+v.webp+' '+v.width+'w').join(',')}" sizes="${size}" decoding="async" ${lazy?'loading="lazy"':''}>`;
};
const controls=prefix=>btn(prefix+'Prev','prev',t.previous)+btn(prefix+'Next','next',t.next);
const hero=()=>`<section class="hero" aria-label="FotodiSogno">
<div class="landscape"><a id="feature" href="${series(reel[0].group)}">${still(reel[0],'100vw',false).replace('<img','<img fetchpriority="high"')}</a></div>
<div class="intro">
<p class="eyebrow">${tr('Fotograaf in Nederland','Photographer in the Netherlands','Fotograf w Holandii')}</p>
<h1>Rafał <em>Wilk</em></h1>
<p class="topics">${tr('Portret','Portrait','Portret')}<b></b>${tr('Straat','Street','Ulica')}<b></b>${tr('Reizen','Travel','Podróże')}</p>
<a class="primary" href="#work">${icon('grid')}${tr('Bekijk portfolio','Explore portfolio','Zobacz portfolio')}</a>
</div>
<div class="transport">${controls('slide')}<div class="position"><span id="slideNo">01</span><div class="meter"><div></div></div>${reel.length}</div>${btn('auto','play',play)}</div>
<div class="film"><div class="strip"></div></div>
<a id="caption" href="${series(reel[0].group)}"></a>
</section>`;
const work=()=>`<section id="work" class="block">
<div class="workhead"><h2>Portfolio</h2>
<div class="switch" aria-label="Portfolio">${modes.map(([k,label],i)=>`<button aria-pressed="${!i}" data-mode="${k}">${icon(k)}${label}</button>`).join('')}</div></div>
<div id="display"></div></section>`;
const about=()=>`<section id="about" class="block">
<div class="prints"><div class="portrait"><img src="${host}images/rafal-wilk-portrait-studio-20261101.webp" alt="Rafał Wilk" loading="lazy" width="1254" height="1254"></div>
<button id="authorWork" aria-label="${t.viewImage}"><img loading="lazy" src="${host}images/responsive/DSCF4051-jpg-800.webp" alt="${tr('Vrouw met kat','Woman with a cat','Kobieta z kotem')}" width="1766" height="2048"></button></div>
<div class="bio"><p class="eyebrow">${t.navAbout}</p><h2>${t.aboutTitle}.</h2><p>${tr('Een vrouw met haar fiets aan het meer. Een silhouet in een smalle straat. Ik zoek naar het moment waarop het licht iets vertelt over de mensen in beeld.','A woman with her bicycle by the lake. A silhouette in a narrow street. I look for the moment when the light tells you something about the people in the frame.','Kobieta z rowerem nad jeziorem. Sylwetka w wąskiej uliczce. Szukam momentu, w którym światło opowiada coś o ludziach w kadrze.')}</p><p>${tr('Ik woon in Nederland en werk ook op locatie in het buitenland.','I’m based in the Netherlands and available for travel projects.','Mieszkam w Holandii i realizuję też sesje za granicą.')}</p><span class="signature">Rafał Wilk</span></div></section>
<section id="contact" class="block"><div><p class="eyebrow">${t.navContact}</p><h2>${t.contactTitle}</h2><p>${t.contactLead}</p></div>
<div class="socials">${[['mail','mailto:fotodisogno@gmail.com','E-mail','fotodisogno@gmail.com'],['whatsapp','https://wa.me/31644747733','WhatsApp','+31 6 44 74 77 33'],['instagram',ig,'Instagram','@fotodisogno']].map(([key,url,name,value])=>`<a href="${url}">${icon(key)}<span>${name}</span>${value}</a>`).join('')}</div></section>`;
const gallery=()=>{
 const next=projects[(projects.indexOf(p)+1)%projects.length];
 return `<section class="collection block"><div class="heading">
 <a href="${home}#work">${icon('grid')} Portfolio</a>
 <h1>${local(p.title)}</h1><p>${local(p.description)}</p>
 <div class="meta">${local(p.location)} · ${p.year.replace('—',' / ')} · ${count(p.photos.length)}</div>
 <button class="primary" id="screen">${icon('play')}${play}</button>
 </div><div class="masonry">${p.photos.map((f,i)=>`<button class="art" data-photo="${i}" aria-label="${t.viewImage} · ${enc(f.alt)}">${still(f,'(max-width:680px) 94vw, (max-width:1000px) 44vw, 30vw',i>2)}<span>${icon('open')}</span></button>`).join('')}</div>
 <a class="continue" href="${series(next)}">${still(covers[projects.indexOf(next)],'100vw')}<span class="eyebrow">${t.nextProject}</span><h2>${local(next.title)}</h2></a></section>`;
};
document.documentElement.lang=lang;
document.title=(p?local(p.title)+' | ':'')+'FotodiSogno | Rafał Wilk';
$('#site').innerHTML=`<div id="top"></div><a class="skip" href="#main">${tr('Naar de inhoud','Skip to content','Przejdź do treści')}</a>
<header>${brand}<nav id="nav">${nav.map((v,i)=>`<a href="${home}#${v}" data-nav="${v}">${names[i]}</a>`).join('')}</nav>
<div class="tools"><a class="ig" href="${ig}" aria-label="Instagram">${icon('instagram')}</a>
<details id="lang"><summary aria-label="${tr('Taal','Language','Język')}">${icon('globe')}${lang.toUpperCase()}${icon('down')}</summary>
<div>${languages.map((l,i)=>`<a hreflang="${l}" lang="${l}" class="${lang===l?'active':''}" href="?lang=${l}">${['Nederlands','English','Polski'][i]}</a>`).join('')}</div></details>
<button id="menu" aria-label="Menu" aria-controls="nav" aria-expanded="false">${icon('menu')}</button></div></header>
<main id="main">${p?gallery():hero()+work()+about()}</main>
<footer class="site-footer">${brand}<small>© ${new Date().getFullYear()} Rafał Wilk</small><a class="round" href="#top" aria-label="${names[0]}">${icon('up')}</a></footer>
<dialog id="viewer" aria-label="${t.viewImage}"><div class="screenbar"><span id="viewTitle"></span><span id="index"></span>${btn('run','play',play)}${btn('zoom','zoom',tr('Zoomen','Zoom','Powiększ'))}${btn('exit','close',t.close)}</div>
<div id="canvas"></div>${controls('view')}<div id="note"></div></dialog>`;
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
 let x,y;
 el.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
 el.addEventListener('touchend',e=>{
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
function playView(value){running=value;buttonState($('#run'),value)}
function updatePhoto(delta){
 index=wrap(index+delta,pool.length);
 const f=pool[index],group=f.group||p;
 canvas.classList.remove('zoomed');$('#zoom').setAttribute('aria-pressed','false');
 $('#viewTitle').textContent=group?local(group.title):'FotodiSogno';
 $('#index').textContent=fmt(index+1)+' / '+fmt(pool.length);
 $('#note').textContent=f.note?local(f.note):'';
 const img=new Image();
 img.alt=f.alt;
 img.onload=()=>{if(pool[index]===f)canvas.replaceChildren(img)};
 img.onerror=()=>{img.onerror=null;img.src=host+'images/'+f.src};
 img.src=f.special||host+source(f).at(-1).webp;
 if(!f.special){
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
setInterval(()=>{if(running&&viewer.open&&!document.hidden)updatePhoto(1)},6000);
function changeHero(delta){
 heroIndex=wrap(heroIndex+delta,reel.length);
 const f=reel[heroIndex],link=$('#feature'),caption=$('#caption');
 link.href=caption.href=series(f.group)+'&frame='+encodeURIComponent(f.src);
 caption.innerHTML=icon('open')+local(f.group.title);
 link.setAttribute('aria-label',t.viewImage+' · '+f.alt);
 if(delta){
  const img=new Image();img.alt=f.alt;img.sizes='100vw';
  img.onerror=()=>{img.onerror=null;img.removeAttribute('srcset');img.src=host+'images/'+f.src};
  img.onload=()=>{
   if(reel[heroIndex]!==f)return;
   const vertical=files[f.src].height>files[f.src].width;
   link.classList.toggle('vertical',vertical);
   if(vertical){
    const backdrop=img.cloneNode();backdrop.alt='';backdrop.className='backdrop';
    link.replaceChildren(backdrop,img);
   }else link.replaceChildren(img);
   if(!reduce.matches)img.animate([{opacity:.45},{opacity:1}],{duration:480});
  };
  img.srcset=source(f).map(v=>host+v.webp+' '+v.width+'w').join(',');img.src=host+source(f).at(-1).webp;
 }
 $('#slideNo').textContent=fmt(heroIndex+1);
 $('.meter div').style.width=(6+94*heroIndex/(reel.length-1))+'%';
 $('.strip').innerHTML=Array.from({length:6},(_,i)=>{
 const art=reel[wrap(heroIndex+i,reel.length)];
 return `<button data-step="${i}" aria-label="${i===0?t.viewImage:open} · ${enc(art.alt)}"><span>${still(art,'120px',false,'')}</span></button>`;
 }).join('');
}
function projectTile(item,i,room=false){
 const f=covers[i];
 return `<a class="tile" href="${series(item)}" ${room?`data-item="${i}"`:`id="chapter-${item.id}"`}>
 <div class="mount">${still(f,'(max-width:680px) 55vw, (max-width:980px) 45vw, 29vw',!room,'')}</div>
 <div class="legend"><h3>${local(item.title)}</h3><span>${count(item.photos.length)}</span></div></a>`;
}
function rotate(delta){
 rotation=wrap(rotation+delta,projects.length);
 $$('.room .tile').forEach((el,i)=>{
  const d=wrap(i-rotation+4,8)-4,n=Math.abs(d);
  el.style.setProperty('--shift',(Math.sign(d)*[0,94,165,216,240][n])+'%');
  el.style.setProperty('--depth',(-n*135)+'px');el.style.setProperty('--turn',(-Math.sign(d)*[0,32,49,60,65][n])+'deg');
  el.style.setProperty('--light',[1,.74,.46,.2,0][n]);
  el.style.zIndex=8-n;el.tabIndex=d? -1:0;el.inert=n>2;
 });
 $('#roomTitle').textContent=local(projects[rotation].title);
 $('#roomTitle').href=series(projects[rotation]);
 $('#roomCount').textContent=fmt(rotation+1)+' / '+fmt(projects.length);
}
function switchMode(k){
 mode=k;
 $$('.switch button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===k));
 const d=$('#display');
 if(k==='grid')d.innerHTML=`<div class="tiles">${projects.map((item,i)=>projectTile(item,i)).join('')}</div>`;
 if(k==='archive')d.innerHTML=`<div class="archive">${all.map((f,i)=>`<button data-photo="${i}" aria-label="${t.viewImage} · ${enc(f.alt)}">${still(f,'(max-width:680px) 30vw, 15vw')}</button>`).join('')}</div>`;
 if(k==='cube'){
  d.innerHTML=`<div class="hall"><div class="room">${projects.map((item,i)=>projectTile(item,i,true)).join('')}</div>
  <div class="roomTools">${btn('roomPrev','prev',t.previousProject)}<div><a id="roomTitle" aria-live="polite"></a><span id="roomCount"></span></div>${btn('roomNext','next',t.nextProject)}</div></div>`;
  rotate(0);swipe($('.room'),rotate);
  $('#roomPrev').onclick=()=>rotate(-1);$('#roomNext').onclick=()=>rotate(1);
 }
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){showMenu(false);langMenu.open=false}
 const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(!dir||e.altKey||e.ctrlKey||e.metaKey)return;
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
 if(step!=null){if(Number(step)===0)view(reel,heroIndex);else changeHero(Number(step))}
 if(target.id==='feature'||target.id==='caption'){
  if(e.ctrlKey||e.metaKey)return;
  e.preventDefault();view(reel,heroIndex);
 }
});
if(p){
 $('#screen').onclick=()=>view(p.photos,0,true);
 const initial=p.photos.findIndex(f=>f.src===params.get('frame'));
 if(initial>=0)view(p.photos,initial);
}else{
 switchMode(reduce.matches||location.hash.startsWith('#chapter-')?'grid':'cube');changeHero(0);
 const direct=reel.findIndex(f=>f.src===params.get('frame'));
 if(direct>=0)view(reel,direct);
 $('#slidePrev').onclick=()=>changeHero(-1);$('#slideNext').onclick=()=>changeHero(1);
 $('#auto').onclick=()=>{heroPlaying=!heroPlaying;buttonState($('#auto'),heroPlaying)};
 setInterval(()=>{if(heroPlaying&&!document.hidden&&!viewer.open&&scrollY<innerHeight*.6)changeHero(1)},7500);
 swipe($('.hero'),changeHero);
 $('#authorWork').onclick=()=>view([{special:host+'images/responsive/DSCF4051-jpg-1766.webp',alt:$('#authorWork img').alt},...all],0);
}
function tilt(e){
 const card=e.target.closest('.tile');if(!card||e.pointerType!=='mouse'||reduce.matches)return;
 const rect=card.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
 card.style.setProperty('--rx',(0.5-y)*7+'deg');card.style.setProperty('--ry',(x-.5)*8+'deg');
 card.style.setProperty('--x',x*100+'%');card.style.setProperty('--y',y*100+'%');
}
if(!p)$('#display').addEventListener('pointermove',tilt);
updateHeader();
if(location.hash){const target=document.getElementById(location.hash.slice(1));if(target)requestAnimationFrame(()=>target.scrollIntoView({behavior:'instant'}))}
})();

