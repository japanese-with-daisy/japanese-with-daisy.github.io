// Keep repeated theme jumps useful, including keyboard focus on the destination.
document.querySelectorAll('.theme-jump a').forEach(link=>{
  link.addEventListener('click',event=>{
    if(event.button!==0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
    if(location.hash!==link.hash)return;
    const target=document.getElementById(link.hash.split('/')[1]);
    if(!target)return;
    event.preventDefault();
    target.scrollIntoView({block:'start'});
    target.setAttribute('tabindex','-1');
    target.focus({preventScroll:true});
  });
});
// CSS :active covers pointer input; this state also gives keyboard presses feedback.
const clayControls='a.btn,button.btn,.menu-toggle,.theme-jump a,.llist li>a,.footer-links a,.cookie-link,.yt-all';
function clearClayPress(){document.querySelectorAll('.is-clay-pressed').forEach(el=>el.classList.remove('is-clay-pressed'));}
document.addEventListener('keydown',event=>{
  const control=event.target.closest(clayControls);
  if(control && (event.key==='Enter' || (event.key===' ' && control.tagName==='BUTTON')))control.classList.add('is-clay-pressed');
});
document.addEventListener('keyup',clearClayPress);
document.addEventListener('focusout',clearClayPress);
document.addEventListener('click',clearClayPress);
window.addEventListener('blur',clearClayPress);
