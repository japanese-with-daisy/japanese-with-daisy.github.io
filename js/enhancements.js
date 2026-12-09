// Group upcoming lessons: preserve every lesson and make available lessons easy to find.
const grid=document.querySelector('#kgrid');
const upcoming=[...grid.querySelectorAll('.is-soon')];
if(upcoming.length){const detail=document.createElement('details');detail.className='upcoming-lessons';const summary=document.createElement('summary');summary.textContent='Coming next · '+upcoming.length+' kanji lessons';const inner=document.createElement('div');inner.className='kgrid';upcoming.forEach(el=>inner.append(el));detail.append(summary,inner);grid.after(detail);}

// Raster clay surfaces; all lettering remains accessible HTML.
const claySurfaces='.chapter,.section-title h2,.theme-card,.mission-entry,.paper,.letter-note,.academic-note,.welcome-note,.dl-card,.study-tabs>a,.lesson,.field-note,.panel,.consent,.cookie-banner,.art,.links a,.menu-toggle,.btn,.watch,.yt-all,.number,.step,.soon,.note-seal,.explore-directory>a,.explore-directory b,.about-portrait,.portrait-frame,.room-frame,.study-tabs .tab-action,.llist li,.llist li>a,.empty-frame,.footer-links a,.cookie-link,.start-strip,.preview-sheet,.upcoming-lessons';
document.querySelectorAll(claySurfaces).forEach(el=>el.classList.add('clay-material'));
