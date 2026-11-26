/* Reflejo cálido compartido: no intercepta enlaces ni controles. */
(() => {
  const allowed = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const style = document.createElement('style');
  style.textContent = `.nomade-cursor-glow { position:fixed; top:0; left:0; width:640px; height:640px; border-radius:50%; z-index:9999; pointer-events:none; opacity:0; background:radial-gradient(circle,rgba(217,138,61,.18),rgba(255,244,223,.045) 38%,transparent 70%); mix-blend-mode:screen; transition:opacity .25s ease; will-change:transform; } @media (prefers-reduced-motion:reduce), (hover:none), (pointer:coarse) { .nomade-cursor-glow { display:none; } }`;
  document.head.appendChild(style);
  const glow = document.createElement('div');
  glow.className = 'nomade-cursor-glow';
  glow.setAttribute('aria-hidden', 'true');
  document.body.appendChild(glow);
  let frame = 0, x = 0, y = 0;
  const hide = () => { glow.style.opacity = '0'; if (frame) cancelAnimationFrame(frame); frame = 0; };
  document.addEventListener('pointermove', e => {
    if (!allowed.matches || e.pointerType === 'touch') return;
    x = e.clientX; y = e.clientY;
    if (!frame) frame = requestAnimationFrame(() => {
      glow.style.transform = `translate3d(${x - 320}px,${y - 320}px,0)`;
      glow.style.opacity = '1'; frame = 0;
    });
  }, { passive:true });
  document.documentElement.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);
  document.addEventListener('visibilitychange', () => { if (document.hidden) hide(); });
  allowed.addEventListener('change', hide);
})();
