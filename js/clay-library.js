// Reuse thirty selected original clay illustrations beside the existing copy.
// Decorative groups reserve their own space; they never cover text or controls.
(()=>{'use strict';
const placements=[
  {
    "id": "home-study",
    "selector": "#home-theme-1 .card-content",
    "before": ".btn",
    "class": "mini",
    "assets": [
      "04_dictionary",
      "05_bookmark_fan"
    ]
  },
  {
    "id": "home-cafe",
    "selector": "#home-theme-2 .card-content",
    "before": ".btn",
    "class": "mini",
    "assets": [
      "71_matcha_whisk",
      "15_taiyaki"
    ]
  },
  {
    "id": "home-school",
    "selector": "#home-theme-3 .card-content",
    "before": ".btn",
    "class": "mini",
    "assets": [
      "21_randoseru",
      "22_uwabaki"
    ]
  },
  {
    "id": "home-resources",
    "selector": ".resource-copy",
    "before": ".btn",
    "class": "left",
    "assets": [
      "10_bookends",
      "50_download_tray"
    ]
  },
  {
    "id": "about-world",
    "selector": ".letter-note:first-child",
    "class": "",
    "assets": [
      "55_airplane",
      "58_folded_map",
      "93_handshake"
    ]
  },
  {
    "id": "about-growth",
    "selector": ".letter-note:nth-child(2)",
    "class": "",
    "assets": [
      "99_seedling_hands",
      "100_stepping_stones"
    ]
  },
  {
    "id": "theme-study",
    "selector": "#japanese .theme-copy",
    "before": ".field-note",
    "class": "left",
    "assets": [
      "01_microphone",
      "02_hourglass",
      "47_puzzle_pair"
    ]
  },
  {
    "id": "theme-culture",
    "selector": "#culture .theme-copy",
    "before": ".field-note",
    "class": "left",
    "assets": [
      "19_noren",
      "60_shopfront",
      "16_dango"
    ]
  },
  {
    "id": "theme-school",
    "selector": "#education .theme-copy",
    "before": ".field-note",
    "class": "left",
    "assets": [
      "23_lunch_apron",
      "24_melodica",
      "29_shoe_cubby"
    ]
  },
  {
    "id": "curriculum-tools",
    "selector": "#downloads",
    "before": ".dl-grid",
    "class": "",
    "assets": [
      "07_pencil_case",
      "06_eraser",
      "10_bookends"
    ]
  },
  {
    "id": "curriculum-practice",
    "selector": "#downloads",
    "before": ".dl-vocab",
    "class": "compact",
    "assets": [
      "30_flower_stamp",
      "04_dictionary"
    ]
  },
  {
    "id": "gallery-tools",
    "selector": ".gallery-content>.wrap",
    "before": "#galleryBox",
    "class": "",
    "assets": [
      "81_paint_tubes",
      "89_sculpting_tools",
      "82_origami_crane"
    ]
  },
  {
    "id": "gallery-send",
    "selector": ".howto",
    "class": "left compact",
    "assets": [
      "83_camera",
      "92_mailbox"
    ]
  }
];
for(const p of placements){
 const host=document.querySelector(p.selector);if(!host){console.warn('Missing clay group host:',p.id);continue;}
 const group=document.createElement('div');group.className='clay-scene '+p.class;group.dataset.clayScene=p.id;group.setAttribute('aria-hidden','true');
 for(const name of p.assets){const img=new Image();img.src='img/clay-library/'+name+'.webp';img.alt='';img.width=384;img.height=384;img.loading='lazy';img.decoding='async';img.dataset.clayLibrary=name;group.append(img);}
 if(p.class==='mini'){const prop=host.querySelector(':scope > .card-prop');if(prop){group.prepend(prop);if(prop.matches('button'))group.removeAttribute('aria-hidden');}}
 const before=p.before?host.querySelector(':scope > '+p.before):null;if(before)before.before(group);else host.append(group);
}
})();
