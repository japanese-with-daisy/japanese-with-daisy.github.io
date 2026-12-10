/* Small, local interactions for the five existing pages. No tracking or new routes. */
(()=>{'use strict';
const $=s=>document.querySelector(s), reduced=matchMedia('(prefers-reduced-motion: reduce)');
const art=(src,cls='')=>{const i=new Image();i.src=src;i.alt='';i.className=cls;i.setAttribute('aria-hidden','true');i.decoding='async';return i;};
const current=()=>$('.view:not([hidden])')?.dataset.view||'home';
// 1. The selected shelf tab receives one flower, without moving its text.
const marker=art('img/clay/clay_brand_daisy_white.webp','nav-daisy');
function mark(){const selected=$('#navigation [aria-current="page"]');if(selected&&!selected.contains(marker)){selected.append(marker);marker.classList.remove('arrive');requestAnimationFrame(()=>marker.classList.add('arrive'));}}
mark();window.addEventListener('hashchange',mark);
// Shared native dialog: Escape, focus trapping and return focus work without custom key loops.
const dialog=document.createElement('dialog');dialog.id='clayDiscovery';dialog.className='delight-dialog';dialog.setAttribute('aria-labelledby','discoveryTitle');dialog.innerHTML='<button type="button" class="delight-close" aria-label="Close">×</button><div class="discovery-visual"></div><h2 id="discoveryTitle"></h2><p class="discovery-byline"></p><p class="discovery-copy"></p><a class="btn discovery-link"></a>';
document.body.append(dialog);let opener;
let lettering={};fetch('img/delight/type-map.json').then(r=>r.json()).then(m=>{lettering=m;if(dialog.open)decorateDialog();}).catch(()=>{});
function decorateDialog(){for(const [host,family]of [[dialog.querySelector('h2'),'serif'],[dialog.querySelector('.discovery-link'),'sans']]){if(host.querySelector('.cw-run'))continue;const run=document.createElement('span');run.className='cw-run';let found=false;for(const token of host.textContent.match(/\s+|[^\s]+/g)||[]){const e=lettering[family+'|'+token];if(!e){run.append(document.createTextNode(token));continue;}found=true;const wrap=document.createElement('span');wrap.className='cw-word';const source=document.createElement('span');source.className='cw-source';source.textContent=token;const img=art(e.src,'cw-art');const scale=family==='sans'?1.25:1;img.style.width=e.w*scale+'em';img.style.height=e.h*scale+'em';img.style.verticalAlign=e.b*scale+'em';img.onload=()=>wrap.classList.add('is-ready');wrap.append(source,img);run.append(wrap);}if(found)host.replaceChildren(run);}}

function close(){dialog.close();}dialog.querySelector('button').onclick=close;dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();});
function openInfo(trigger,{title,copy,src,byline='',href='',label='',gallery=false}){
 opener=trigger;dialog.classList.toggle('is-gallery',gallery);const visual=dialog.querySelector('.discovery-visual');visual.replaceChildren();if(src){const i=new Image();i.src=src;i.alt=gallery?title:'';visual.append(i);}$('#discoveryTitle').textContent=title;dialog.querySelector('.discovery-copy').textContent=copy;dialog.querySelector('.discovery-byline').textContent=byline;const a=dialog.querySelector('.discovery-link');a.hidden=!href;a.textContent=label;a.setAttribute('href',href||'#');a.onclick=()=>dialog.close();decorateDialog();dialog.showModal();}
// 2. React only to an intentional hover, focus or tap. Each movement is brief.
function wrapObject(img,kind,label){
 if(!img||img.closest('a,button'))return null;
 const b=document.createElement('button');b.type='button';b.className=img.className+' clay-play play-'+kind;b.removeAttribute('aria-hidden');b.setAttribute('aria-label',label);b.title=label;
 for(const k of ['width','height'])if(img.getAttribute(k))b.setAttribute('data-'+k,img.getAttribute(k));
 const rack=img.parentElement.closest('[aria-hidden="true"]');if(rack)rack.removeAttribute('aria-hidden');
 img.before(b);b.append(img);img.className='clay-play-art';img.removeAttribute('width');img.removeAttribute('height');img.removeAttribute('style');img.alt='';
 if(kind==='book'){const page=art(img.src,'turning-page');b.append(page);}
 if(kind==='tea'){const steam=document.createElement('span');steam.className='tea-steam';steam.setAttribute('aria-hidden','true');steam.innerHTML='<i></i><i></i><i></i>';b.append(steam);}
 let timer;function play(){if(reduced.matches)return;clearTimeout(timer);b.classList.remove('is-playing');void b.offsetWidth;b.classList.add('is-playing');timer=setTimeout(()=>b.classList.remove('is-playing'),1100);}
 b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')play();});b.addEventListener('focus',play);b.addEventListener('click',play);return b;
}
wrapObject($('.shelf-deco-left'),'book','Turn the little clay book');
wrapObject($('#hiragana [data-clay-story="pencil"]'),'pencil','Give the clay pencil a little wiggle');
// 5. Small discoveries use the surrounding topic and accurate native Japanese text.
const discoveries=[
{selector:'.theme-1 .field-note [data-clay-story="flashcards"]',kind:'book',title:'A little Japanese',copy:'Try one word, then one short sentence. A little practice is a lovely place to start.',href:'#curriculum/hiragana',label:'Explore hiragana'},
{selector:'.theme-2 [data-clay-story="teapot"]',kind:'tea',title:'Tea time',copy:'お茶（おちゃ） means “tea”. Have you tried Japanese green tea?',href:'#themes/culture',label:'Explore culture & life'},
{selector:'[data-clay-story="school_lunch"]',kind:'wiggle',title:'School lunch',copy:'給食（きゅうしょく） means “school lunch”. What did you enjoy eating at school?',href:'#themes/education',label:'Explore school life'},
{selector:'[data-clay-story="broom_dustpan"]',kind:'wiggle',title:'Cleaning time',copy:'掃除（そうじ） means “cleaning”. Explore cleaning time, clubs and a teacher’s day with Daisy.',href:'#themes/education',label:'Explore school life'},
{selector:'.resource-charm',kind:'wiggle',title:'A little practice',copy:'Keep a kana chart beside you, or try a verb quiz. Print the sheets and learn at your own pace.',href:'#curriculum/downloads',label:'Download free PDFs'}
];
for(const d of discoveries){const img=$(d.selector);if(!img)continue;const src=img.src;const b=wrapObject(img,d.kind,'Discover: '+d.title);if(!b)continue;b.classList.add('has-discovery');const plus=document.createElement('span');plus.className='discovery-plus';plus.setAttribute('aria-hidden','true');plus.textContent='+';b.append(plus);b.addEventListener('click',()=>openInfo(b,{...d,src}));}
// Give the already visible matcha cup a steam response without making it a link.
wrapObject($('.theme-card.theme-2 .card-prop'),'tea','Make a little steam rise from the tea');
// 3. A short once-per-page bloom at the actual footer. No reading-progress tracking.
const footer=$('footer'),garden=document.createElement('div');garden.className='footer-garden';garden.setAttribute('aria-hidden','true');
for(let n=0;n<9;n++){const stem=document.createElement('span');stem.className='garden-stem';stem.style.setProperty('--bloom-delay',(n*.08)+'s');stem.style.setProperty('--stem-height',(26+(n%3)*9)+'px');stem.append(art('img/clay/clay_brand_daisy_'+(n%4===0?'pink':n%3===0?'yellow':'white')+'.webp'));garden.append(stem);}footer.prepend(garden);
const bloomed=new Set();let route=current();function bloom(){if(!bloomed.has(route)){bloomed.add(route);garden.classList.add('is-bloomed');}}
const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))bloom();},{threshold:.6});observer.observe(garden);
window.addEventListener('hashchange',()=>{const next=current();if(next!==route){route=next;garden.classList.toggle('is-bloomed',bloomed.has(route));}});
// 4. Use approved uploaded work when present. Empty frames stay clearly labelled previews.
function galleryFrames(){
 document.querySelectorAll('#galleryBox .art:not([data-lightbox])').forEach((fig,n)=>{
  fig.dataset.lightbox='ready';fig.classList.add('gallery-exhibit','exhibit-'+(n%3));const img=fig.querySelector('img');if(!img)return;const q=fig.querySelector('.q')?.textContent||'',who=fig.querySelector('.who')?.textContent||'';const title=fig.dataset.title||q||'Learner drawing';
  const b=document.createElement('button');b.type='button';b.className='art-open';b.setAttribute('aria-label','View drawing: '+title);img.before(b);b.append(img);b.addEventListener('click',()=>openInfo(b,{title,copy:q===title?'':q,src:img.src,byline:who,gallery:true}));
 });
 document.querySelectorAll('#galleryBox .empty-frame:not([data-lightbox])').forEach((old,n)=>{
  old.parentElement.removeAttribute('aria-hidden');const b=document.createElement('button');b.type='button';b.className=old.className+' gallery-frame-preview';b.dataset.lightbox='ready';b.setAttribute('aria-label','Preview gallery frame '+(n+1));b.append(...old.childNodes);old.replaceWith(b);const img=b.querySelector('img:not(.scattered-daisy)');const hint=document.createElement('small');hint.className='frame-preview-label';hint.textContent='Preview frame';b.append(hint);b.addEventListener('click',()=>openInfo(b,{title:'Your drawing here',copy:'An example frame, ready for your drawing. Daisy checks each drawing before sharing it in the gallery.',src:img?.src,byline:'Frame preview',href:'#gallery/send-drawing',label:'Send your drawing',gallery:true}));
 });
}
galleryFrames();new MutationObserver(galleryFrames).observe($('#galleryBox'),{childList:true,subtree:true});
// 6. Japan's calendar chooses the initial season. Visitors can explore the four corners.
const seasonData={spring:{name:'Spring',src:'img/clay/clay_japan_sakura.webp',copy:'A little cherry blossom for spring.'},summer:{name:'Summer',src:'img/delight/summer-wind-chime.webp',copy:'A little clay wind chime for summer.'},autumn:{name:'Autumn',src:'img/delight/autumn-leaf.webp',copy:'A warm little leaf for autumn.'},winter:{name:'Winter',src:'img/delight/winter-snowflake.webp',copy:'A little snowflake for winter.'}};
const month=Number(new Intl.DateTimeFormat('en',{timeZone:'Asia/Tokyo',month:'numeric'}).format(new Date()));let season=month>=3&&month<=5?'spring':month>=6&&month<=8?'summer':month>=9&&month<=11?'autumn':'winter';
const corner=document.createElement('div');corner.className='season-corner';corner.innerHTML='<img alt=""><div><p class="season-caption"></p><fieldset><legend>Choose a seasonal detail</legend></fieldset></div>';const field=corner.querySelector('fieldset');
for(const [key,v]of Object.entries(seasonData)){const label=document.createElement('label'),input=document.createElement('input');input.type='radio';input.name='clay-season';input.value=key;input.addEventListener('change',()=>{season=key;setSeason();});label.append(input,document.createTextNode(v.name));field.append(label);}footer.append(corner);
const charms=[...document.querySelectorAll('.view .chapter')].map(h=>{const i=art('','seasonal-charm');h.append(i);return i;});
function setSeason(){const v=seasonData[season];charms.forEach(i=>{i.src=v.src;i.dataset.season=season;});corner.querySelector('img').src=v.src;corner.querySelector('img').alt=v.name+' clay decoration';corner.querySelector('.season-caption').textContent=v.copy;corner.querySelectorAll('input').forEach(i=>i.checked=i.value===season);document.documentElement.dataset.claySeason=season;}
setSeason();
})();
