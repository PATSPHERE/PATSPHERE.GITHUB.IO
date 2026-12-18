/* Focus the requested case below the sticky navigation once its accordion opens. */
(() => {
  function showCase() {
    const id=location.hash.slice(1);
    if (id!=='proppy' && id!=='relearn-qpm') return;
    const entry=document.getElementById(id);
    if (!entry) return;
    const details=entry.closest('details');
    if (!details) return;
    details.open=true;
    requestAnimationFrame(() => {
      if(location.hash === '#'+id){
        entry.scrollIntoView({block:'start',behavior:'instant'});
      }
    });
  }
  addEventListener('hashchange',showCase);
  showCase();
})();
