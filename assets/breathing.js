(() => {
  const root=document.getElementById('respira'); if(!root) return;
  const orb=root.querySelector('.breath-orb'), label=root.querySelector('[data-breath-phase]'), seconds=root.querySelector('[data-breath-seconds]');
  const phases=['Inhala','Retén','Exhala','Aguanta'];
  let running=false, visible=false, elapsed=0, started=0, frame=0;
  function render(ms) {
    const phase=Math.floor((ms%16000)/4000), progress=(ms%4000)/4000;
    const eased=(1-Math.cos(Math.PI*progress))/2;
    const scale=phase===0?.62+.38*eased:phase===1?1:phase===2?1-.38*eased:.62;
    orb.style.setProperty('--breath-scale',scale);
    if(label.textContent!==phases[phase]) label.textContent=phases[phase];
    seconds.textContent=Math.max(1,4-Math.floor((ms%4000)/1000))+' s';
  }
  function tick(now) { if(!running)return; render(elapsed+now-started); frame=requestAnimationFrame(tick); }
  function sync() {
    const active=visible&&!document.hidden;
    if(active&&!running) { running=true; started=performance.now(); render(elapsed); frame=requestAnimationFrame(tick); }
    else if(!active&&running) { elapsed+=performance.now()-started; running=false; cancelAnimationFrame(frame); }
  }
  if('IntersectionObserver' in window) {
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:.15}).observe(root.querySelector('.breath-stage'));
  } else { visible=true;sync(); }
  document.addEventListener('visibilitychange',sync);
})();
