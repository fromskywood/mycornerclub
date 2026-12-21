const example=(slug,caption)=>({before:`assets/presets/${slug}-before.jpg`,after:`assets/presets/${slug}-after.jpg`,caption});
const presetPacks = [
 {id:'2026',title:'2026',count:'10 пресетов',description:'Новая коллекция: тёплый цвет и винтажное настроение в современной стилистике. Для твоих новых историй.',rub:'1 900 ₽',eur:'20 €',payments:{rub:null,eur:null},examples:[example('vintage-italy','Milan Vintage'),example('sarah','Sarah'),example('drama','Drama'),example('vintage-wood','Vintage Wood')]},
 {id:'all',title:'All Presets',count:'55 пресетов',description:'Полная коллекция: 45 пресетов прошлых лет и 10 пресетов 2026 года. Больше оттенков настроения для разных сюжетов и съёмок.',rub:'5 000 ₽',eur:'50 €',payments:{rub:null,eur:null},examples:[example('gold-xmas','Gold Xmas'),example('gelsamino','Gelsamino'),example('portofino','Portofino'),example('creamy','Creamy')]}
];
let language=new URLSearchParams(location.search).get('lang')==='en'?'en':'ru';
const t=(ru,en)=>language==='en'?en:ru;
const collections=document.querySelector('#collections');
function renderCollections(){
collections.replaceChildren();
for(const pack of presetPacks){
 const section=document.createElement('section');section.className='preset-pack';
 section.innerHTML=`<div class="preset-pack-head"><div><p class="preset-eyebrow">${t(pack.count,pack.id==='2026'?'10 presets':'55 presets')}</p><h2>${pack.title}</h2><p>${t(pack.description,pack.id==='2026'?'A new collection of warm tones and vintage character with a modern feel. Made for your next stories.':'The complete collection: 45 presets from previous years plus all 10 presets from 2026. More moods to explore, for every story and shoot.')}</p></div><aside><p class="preset-price">${pack.rub} / ${pack.eur}</p><button class="preset-button" type="button">${t('Купить','Buy')} ↗</button></aside></div><p class="preset-small">${t('Двигай разделитель и сравнивай оригинал с обработкой.','Drag the divider to compare the original with the edited photo.')}</p><div class="preset-examples"></div>`;
 section.querySelector('button').addEventListener('click',()=>openPurchase(pack));
 const gallery=section.querySelector('.preset-examples');
 if(!pack.examples.length){for(let i=0;i<3;i++){const slot=document.createElement('div');slot.className='preset-placeholder';slot.textContent='Здесь появится пример до / после';gallery.append(slot);}}
 for(const [index,example] of pack.examples.entries()){
  const figure=document.createElement('figure');figure.className='preset-example';
  const frame=document.createElement('div');frame.className='comparison';
  for(const [key,label] of [['before',t('До обработки','Before editing')],['after',t('После обработки','After editing')]]){const img=document.createElement('img');img.src=example[key];img.alt=`${example.caption}: ${label.toLowerCase()}`;img.loading='lazy';img.draggable=false;img.className='comparison-'+key;frame.append(img);}
  const slider=document.createElement('input');slider.type='range';slider.min='0';slider.max='100';slider.value='50';slider.setAttribute('aria-label',`${pack.title}, ${t('пример','example')} ${index+1}: ${t('сравнение до и после','before and after comparison')}`);
  const update=()=>{frame.style.setProperty('--split',slider.value+'%');slider.setAttribute('aria-valuetext',`${slider.value}% ${t('исходного кадра','original image')}`);};slider.addEventListener('input',update);
  const move=event=>{const rect=frame.getBoundingClientRect();slider.value=Math.max(0,Math.min(100,(event.clientX-rect.left)/rect.width*100));update();};
  slider.addEventListener('pointerdown',event=>{event.preventDefault();slider.focus();slider.setPointerCapture(event.pointerId);move(event);});
  slider.addEventListener('pointermove',event=>{if(slider.hasPointerCapture(event.pointerId))move(event);});
  slider.addEventListener('pointerup',event=>{if(slider.hasPointerCapture(event.pointerId))slider.releasePointerCapture(event.pointerId);});update();
  frame.insertAdjacentHTML('beforeend',`<span class="comparison-line" aria-hidden="true"></span><span class="comparison-label before">${t('До','Before')}</span><span class="comparison-label after">${t('После','After')}</span>`);frame.append(slider);
  const caption=document.createElement('figcaption');caption.textContent=example.caption;figure.append(frame,caption);gallery.append(figure);
 }
 const paging=document.createElement('div');
 paging.className='example-paging';
 const counter=document.createElement('span');
 counter.setAttribute('aria-live','polite');
 const arrow=(direction,label)=>{
   const button=document.createElement('button');
   button.type='button';
   button.textContent=direction<0?'←':'→';
   button.setAttribute('aria-label',label);
   button.onclick=()=>gallery.scrollBy({left:direction*gallery.children[1].offsetLeft,behavior:'smooth'});
   return button;
 };
 const prev=arrow(-1,t('Предыдущий пример','Previous example'));
 const next=arrow(1,t('Следующий пример','Next example'));
 paging.append(prev,counter,next);
 gallery.after(paging);
 const refresh=()=>{
   const current=Math.round(gallery.scrollLeft/(gallery.children[1].offsetLeft||1));
   counter.textContent=(current+1)+' / '+gallery.children.length;
   prev.disabled=current<=0;
   next.disabled=current>=gallery.children.length-1;
 };
 gallery.addEventListener('scroll',refresh);
 refresh();
 collections.append(section);
}
}
const purchase=document.querySelector('#purchase');
purchase.querySelector('.preset-close').addEventListener('click',()=>purchase.close());
purchase.addEventListener('click',event=>{if(event.target===purchase){const r=purchase.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)purchase.close();}});
function openPurchase(pack){
 document.querySelector('#purchase-title').textContent=pack.title;
 const options=document.querySelector('#payment-options');options.replaceChildren();
 for(const [currency,label] of [['rub',t('В рублях','Pay in rubles')],['eur',t('В евро','Pay in euros')]]){
  const url=pack.payments[currency];const option=document.createElement(url?'a':'button');option.className='preset-button';option.textContent=`${label} · ${pack[currency]}`;
  if(url)option.href=url;else{option.type='button';option.disabled=true;}
  options.append(option);
 }
 document.querySelector('#payment-status').textContent=Object.values(pack.payments).some(Boolean)?'':t('Продажи скоро откроются.','Sales will open soon.');
 purchase.showModal();
}

const englishContent = {
 '.preset-header nav a[href="#collections"]':'Collections',
 '.preset-header nav a[href="#for-whom"]':'Who it’s for',
 '.preset-hero .preset-eyebrow':'Colour you’ll want to stay in',
 '.preset-hero h1':'Your stories.<br>Our signature mood.',
 '.preset-subtitle':'Presets',
 '.preset-hero > p:nth-of-type(3)':'Warm tones, a gentle vintage mood and a modern approach to colour. Edits that capture not just what you saw, but how it felt.',
 '.preset-hero > .preset-button':'Explore the collections ↘',
 '.preset-signature':'happiness in the moment',
 '.preset-intro .preset-eyebrow':'From our shoots to yours',
 '.preset-intro h2':'A familiar frame.<br><em>A new feeling.</em>',
 '.preset-intro > p:nth-of-type(2)':'We use these presets for our personal photography and commercial work with brands. They bring a cohesive mood to everyday details, portraits, product photography and visual stories for social media.',
 '.preset-intro .preset-small':'A preset is a starting point. The result depends on the light and your original photo: a small adjustment to exposure or white balance may be all you need.',
 '.preset-audience > .preset-eyebrow':'For big projects and little moments',
 '.preset-audience > h2':'Who are these <em>presets for?</em>',
 '.preset-audience article:nth-child(1) h3':'Everyday storytellers',
 '.preset-audience article:nth-child(1) p':'For travels, family memories and the beautiful details of everyday life. Give your favourite photographs the feeling you want to remember.',
 '.preset-audience article:nth-child(2) h3':'Artists and makers',
 '.preset-audience article:nth-child(2) p':'Show your work and creative process with a cohesive aesthetic, bringing colour, texture and detail into focus.',
 '.preset-audience article:nth-child(3) h3':'Experts and content creators',
 '.preset-audience article:nth-child(3) p':'Build a recognisable visual mood on Instagram and other social platforms, from portraits and working days to personal stories.',
 '.preset-audience article:nth-child(4) h3':'Professional photographers',
 '.preset-audience article:nth-child(4) p':'A foundation for editing client shoots and brand projects. These are the same collections we use in our own commercial work.',
 '.preset-footer span':'Happiness in the moment',
 '#purchase .preset-eyebrow':'Your collection',
 '#purchase > p:nth-of-type(2)':'Choose your payment currency'
};
const staticContent=Object.entries(englishContent).map(([selector,en])=>{const el=document.querySelector(selector);return {el,ru:el.innerHTML,en};});
const translatedAttributes=[
 ['.preset-header > a img','alt','My Corner — home'],
 ['.preset-header nav','aria-label','Navigation'],
 ['.preset-hero-photos','aria-label','Photos edited with our presets'],
 ['.preset-hero-photos img:nth-child(1)','alt','Portrait by a canal in Venice'],
 ['.preset-hero-photos img:nth-child(2)','alt','Woman in white sunglasses and a red dress'],
 ['.preset-hero-photos img:nth-child(3)','alt','Portrait in a city gallery'],
 ['.preset-close','aria-label','Close']
].map(([selector,attribute,en])=>{const el=document.querySelector(selector);return {el,attribute,en,ru:el.getAttribute(attribute)};});
const description=document.querySelector('meta[name="description"]');
const russianDescription=description.content;
function applyLanguage(){
 document.documentElement.lang=language;
 document.title=t('Пресеты · My Corner','Presets · My Corner');
 description.content=t(russianDescription,'Warm, modern presets with a vintage feel by My Corner. For personal stories and commercial photography.');
 for(const item of staticContent)item.el.innerHTML=item[language];
 for(const item of translatedAttributes)item.el.setAttribute(item.attribute,item[language]);
 for(const button of document.querySelectorAll('[data-language]'))button.setAttribute('aria-pressed',String(button.dataset.language===language));
 renderCollections();
}
for(const button of document.querySelectorAll('[data-language]'))button.addEventListener('click',()=>{
 language=button.dataset.language;
 const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(null,'',url);
 applyLanguage();
});
applyLanguage();
