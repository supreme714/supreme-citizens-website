(() => {
  const key = 'scc-intro-1';
  if (location.hash || !window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  try { if (sessionStorage.getItem(key)) return } catch {}
  const box = document.createElement('dialog');
  box.id = 'scc-film';
  box.setAttribute('aria-label','Welcome to the Supreme Citizens Charter');
  box.innerHTML = `<style>
  #scc-film{background:#051d42;color:white;padding:0;border:0;margin:auto;width:100vw;max-width:none;height:100vh;height:100dvh;max-height:none;transition:opacity .4s;font:16px system-ui}
  #scc-film[open]{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px}
  #scc-film::backdrop{background:transparent}
  #scc-film video{display:block;width:auto;max-width:100%;height:calc(100% - 92px);min-height:0;object-fit:contain}
  #scc-film div{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;padding-bottom:env(safe-area-inset-bottom)}
  #scc-film button{border-radius:24px;border:1px solid #fbda92;color:white;background:#051d42;padding:11px 16px;min-height:44px;font:600 15px system-ui;cursor:pointer}
  #scc-film button:last-child{background:#fbda92;color:#051d42}
  #scc-film button:focus-visible{outline:3px solid white;outline-offset:3px}
  html:has(#scc-film[open]){overflow:hidden}
  </style><video playsinline muted controls aria-label="Welcome film with captions"></video>
  <div><button>Sound on</button><button autofocus>Enter site →</button></div>`;
  document.body.append(box);
  const film = box.querySelector('video');
  const [sound, enter] = box.querySelectorAll('button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let closing = false;
  function finish() {
    if (closing) return;
    closing = true;
    film.pause();
    box.style.opacity = '0';
    setTimeout(() => {
      box.close();
      box.remove();
      const main = document.querySelector('main');
      if (main) { main.tabIndex = -1; main.focus({preventScroll:true}) }
    }, reduced ? 0 : 420);
  }
  box.oncancel = e => { e.preventDefault(); finish() };
  film.onended = film.onerror = enter.onclick = finish;
  film.onvolumechange = () => sound.textContent = film.muted ? 'Sound on' : 'Mute';
  sound.onclick = () => {
    film.muted = !film.muted;
    if (!film.muted && film.paused) film.play().catch(()=>{});
  };
  box.showModal();
  try { sessionStorage.setItem(key,'1') } catch {}
  film.muted = true;
  film.src = 'assets/Welcome.mp4';
  if (!reduced) film.play().catch(()=>{});
})();
