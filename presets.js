const example=(slug,caption)=>({before:`assets/presets/${slug}-before.jpg`,after:`assets/presets/${slug}-after.jpg`,caption});
const presetPacks = [
 {id:'2026',title:'2026',count:12,description:'12 новых пресетов, которые мы создали в 2026 году и используем в своих съёмках.',descriptionEn:'12 new presets we created in 2026 and use to edit our own photos.',rub:'2 500 ₽',checkout:'https://shagaischool.ru/checkout-presets-2026-new',examples:[example('vintage-italy','Milan Vintage'),example('sarah','Sarah'),example('drama','Drama'),example('vintage-wood','Vintage Wood')]},
 {id:'all',title:'Golden Pack',count:57,description:'Здесь собраны все пресеты, которыми мы обрабатываем свои фотографии. В набор вошли 45 пресетов прошлых лет и все 12 новинок 2026 года.',descriptionEn:'All 57 presets we use to edit our photos in one collection, including 45 from previous years and all 12 new presets for 2026.',rub:'5 500 ₽',checkout:'https://shagaischool.ru/checkout-presets-2026-gold',examples:[example('gold-xmas','Gold Xmas'),example('portofino','Portofino'),example('creamy','Creamy'),example('gelsamino','Gelsamino')]}
];
let language=new URLSearchParams(location.search).get('lang')==='en'?'en':'ru';
const t=(ru,en)=>language==='en'?en:ru;
const collections=document.querySelector('#collections');
function renderCollections(){
collections.replaceChildren();
for(const pack of presetPacks){
 const section=document.createElement('section');section.className='preset-pack';
 section.innerHTML=`<div class="preset-pack-head"><div><p class="preset-eyebrow">${pack.count} ${t('пресетов','presets')}</p><h2>${pack.title}</h2><p>${t(pack.description,pack.descriptionEn)}</p><p>${t('Внутри также найдёшь чек-лист и инструкции по установке пресетов.','You’ll also find a checklist and instructions for installing the presets.')}</p></div><aside><p class="preset-price">${pack.rub}</p><a class="preset-button" href="${pack.checkout}">${t('Купить','Buy')} ↗</a></aside></div><p class="preset-small">${t('Двигай разделитель и сравнивай оригинал с обработкой.','Drag the divider to compare the original with the edited photo.')}</p><div class="preset-examples"></div>`;
 const gallery=section.querySelector('.preset-examples');
 if(!pack.examples.length){for(let i=0;i<3;i++){const slot=document.createElement('div');slot.className='preset-placeholder';slot.textContent='Здесь появится пример до / после';gallery.append(slot);}}
 for(const [index,example] of pack.examples.entries()){
  const figure=document.createElement('figure');figure.className='preset-example';
  const frame=document.createElement('div');frame.className='comparison';
  for(const [key,label] of [['before',t('До обработки','Before editing')],['after',t('После обработки','After editing')]]){const img=document.createElement('img');img.src=example[key];img.alt=`${example.caption}: ${label.toLowerCase()}`;img.loading='lazy';img.draggable=false;img.className='comparison-'+key;frame.append(img);}
  const slider=document.createElement('input');slider.type='range';slider.min='0';slider.max='100';slider.value='50';slider.setAttribute('aria-label',`${pack.title}, ${t('пример','example')} ${index+1}: ${t('сравнение до и после','before and after comparison')}`);
  const update=()=>{frame.style.setProperty('--split',(drag?.percent ?? slider.value)+'%');slider.setAttribute('aria-valuetext',`${slider.value}% ${t('исходного кадра','original image')}`);};slider.addEventListener('input',update);
  // Keep the native range for keyboard access. On narrow screens only
  // the divider captures a drag, leaving the photo free for swiping.
  const grip=document.createElement('span');
  grip.className='comparison-grip';
  grip.setAttribute('aria-hidden','true');
  frame.append(grip);
  let drag=null;
  const move=event=>{
    if(!drag || drag.id!==event.pointerId)return;
    const percent=(event.clientX-drag.left)/drag.width*100;
    drag.percent=Math.max(0,Math.min(100,percent));
    slider.value=drag.percent;
    update();
  };
  for(const target of [slider,grip]){
    target.addEventListener('pointerdown',event=>{
      if(drag || !event.isPrimary || event.button!==0)return;
      event.preventDefault();
      const {left,width}=frame.getBoundingClientRect();
      const offset=target===grip ? event.clientX-left-width*slider.value/100 : 0;
      drag={id:event.pointerId,left:left+offset,width};
      target.setPointerCapture(event.pointerId);
      if(target===slider)slider.focus({preventScroll:true});
      move(event);
    });
    target.addEventListener('pointermove',move);
    const finish=event=>{if(drag?.id===event.pointerId)drag=null;};
    for(const type of ['pointerup','pointercancel','lostpointercapture'])target.addEventListener(type,finish);
  }
  update();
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
const englishContent = {
 '.preset-header nav a[href="#collections"]':'Collections',
 '.preset-header nav a[href="#for-whom"]':'Who it’s for',
 '.preset-hero .preset-eyebrow':'Colour you’ll want to stay in',
 '.preset-hero h1':'Your stories.<br>Our signature mood.',
 '.preset-subtitle':'Presets',
 '.preset-hero > p:nth-of-type(3)':'Warm tones, a gentle vintage mood and a modern approach to colour. Edits that capture not just what you saw, but how it felt.',
 '.preset-hero > .preset-button':'Explore the collections ↘',
 '.preset-intro .preset-eyebrow':'From our shoots to yours',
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
};
const staticContent=Object.entries(englishContent).map(([selector,en])=>{const el=document.querySelector(selector);return {el,ru:el.innerHTML,en};});
const translatedAttributes=[
 ['.preset-header > a img','alt','My Corner — home'],
 ['.preset-header nav','aria-label','Navigation'],
 ['.preset-hero-photos','aria-label','Photos edited with our presets'],
 ['.preset-hero-photos img:nth-child(1)','alt','Portrait by a canal in Venice'],
 ['.preset-hero-photos img:nth-child(2)','alt','Woman in white sunglasses and a red dress'],
 ['.preset-hero-photos img:nth-child(3)','alt','Portrait in a city gallery'],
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
