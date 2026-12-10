// Curated single objects: one illustration per decorative group.
(()=>{'use strict';
const art=name=>{const i=new Image();i.src='img/clay-library/'+name+'.webp';i.alt='';i.width=384;i.height=384;i.loading='lazy';i.decoding='async';i.dataset.clayLibrary=name;i.setAttribute('aria-hidden','true');return i;};
function single(host,name,before){if(!host)return;const row=document.createElement('div');row.className='clay-scene';row.setAttribute('aria-hidden','true');row.dataset.clayScene=name;row.append(art(name));const anchor=before?host.querySelector(before):null;if(anchor)anchor.before(row);else host.append(row);return row;}
// Remove old rows before adding a single item in the same content area.
document.querySelectorAll('.letter-note>.story-clay-rack,#education .theme-copy>.story-clay-rack').forEach(el=>el.remove());
document.querySelectorAll('.story-clay-rack').forEach(row=>{[...row.children].slice(1).forEach(el=>el.remove());});
document.querySelector('.shelf-deco-right')?.remove();
document.querySelectorAll('.chapter-prop.right').forEach(el=>el.remove());
document.querySelector('.gallery-shelf>.clay-prop:last-child')?.remove();
for(const [id,name]of [['home-theme-1','04_dictionary'],['home-theme-3','21_randoseru']]){const host=document.querySelector('#'+id+' .card-content');host.querySelector('.card-prop')?.remove();single(host,name,'.btn');}
// Preserve the already working tea animation, with only the cup in its group.
const cafe=document.querySelector('#home-theme-2 .card-content'),cup=cafe.querySelector('.card-prop');if(cup){const row=document.createElement('div');row.className='clay-scene';row.dataset.clayScene='tea';row.append(cup);cafe.querySelector('.btn').before(row);}
single(document.querySelector('.letter-note:first-child'),'55_airplane',':scope > .archive-label');
single(document.querySelector('.letter-note:nth-child(2)'),'99_seedling_hands',':scope > .archive-label');
single(document.querySelector('#culture .theme-copy'),'16_dango',':scope > .field-note');
single(document.querySelector('#education .theme-copy'),'23_lunch_apron',':scope > .field-note');
single(document.querySelector('.gallery-content>.wrap'),'81_paint_tubes',':scope > #galleryBox');
// Build shelves around the real, unchanged PDF previews and download controls.
for(const grid of document.querySelectorAll('.resource-previews,#downloads>.dl-grid')){
 const shelf=document.createElement('div');shelf.className='pdf-shelf';grid.before(shelf);shelf.append(grid);const end=art('10_bookends');end.className='pdf-bookend';shelf.append(end);
}
document.querySelector('.resource-copy>.resource-charm')?.remove();
// One focused next step at the end of each existing page. Reuse existing copy.
const next=[
 {page:'home',title:'Learn at your own pace',copy:'Start with hiragana. I’ll show you how to read and write each character.',label:'View lessons',href:'#curriculum/hiragana'},
 {page:'about',title:'Three themes to explore',copy:'Language, life, and a closer look at Japanese schools.',label:'Explore the themes',href:'#themes'},
 {page:'themes',title:'Learn at your own pace',copy:'Hiragana, katakana and kanji',label:'See the curriculum',href:'#curriculum'},
 {page:'curriculum',title:'Free downloads',copy:'Keep a kana chart beside you, or try a verb quiz. Print the sheets and learn at your own pace.',label:'Download free PDFs',href:'#curriculum/downloads'},
 {page:'gallery',title:'Keep exploring',copy:'Language, life, and a closer look at Japanese schools.',label:'Explore the themes',href:'#themes'}
];
document.querySelector('.teaching-philosophy .center-action')?.remove();
for(const n of next){const section=document.createElement('aside');section.className='next-step-sign';section.setAttribute('aria-labelledby','next-'+n.page);const title=document.createElement('h2');title.id='next-'+n.page;title.textContent=n.title;const copy=document.createElement('p');copy.textContent=n.copy;const link=document.createElement('a');link.className='btn pink clay-material';link.href=n.href;link.textContent=n.label+' →';section.append(title,copy,link);document.querySelector('.view[data-view="'+n.page+'"]').append(section);}
})();
