(() => {
  const key = 'scc-intro-2';
  const replay = document.getElementById('watch-welcome');
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  function openFilm(manual) {
  if (document.getElementById('scc-film')) return;
  const box = document.createElement('dialog');
  box.id = 'scc-film';
  box.setAttribute('aria-label','Welcome to the Supreme Citizens Charter');
  box.innerHTML = `<style>
  #scc-film{background:#051d42;color:white;padding:0;border:0;margin:auto;box-sizing:border-box;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom);width:100vw;max-width:none;height:100vh;height:100dvh;max-height:none;transition:opacity .4s;font:16px system-ui}
  #scc-film[open]{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px}
  #scc-film::backdrop{background:transparent}
  #scc-film video{display:block;flex:1 1 0;width:100%;height:0;min-height:0;object-fit:contain}
  #scc-film div{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;padding:0 8px 12px;flex:none}
  #scc-film button{border-radius:24px;border:1px solid #fbda92;color:white;background:#051d42;padding:10px 12px;min-height:44px;font:600 14px system-ui;cursor:pointer}
  #scc-film button:last-child{background:#fbda92;color:#051d42}
  #scc-film button:focus-visible{outline:3px solid white;outline-offset:3px}
  html:has(#scc-film[open]){overflow:hidden}
  </style><video playsinline webkit-playsinline muted controls preload="metadata" poster="/assets/welcome-cover.jpg" aria-label="Welcome film with captions"></video>
  <div><button>Play video</button><button>Sound on</button><button autofocus>Enter site →</button></div>`;
  document.body.append(box);
  const film = box.querySelector('video');
  const [play, sound, enter] = box.querySelectorAll('button');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let closing = false;
  function remember() { try { sessionStorage.setItem(key,'1') } catch {} }
  function finish() {
    remember();
    if (closing) return;
    closing = true;
    film.pause();
    box.style.opacity = '0';
    setTimeout(() => {
      box.close();
      box.remove();
      const main = manual ? replay : document.querySelector('main');
      if (main) { if (!manual) main.tabIndex = -1; main.focus({preventScroll:true}) }
    }, reduced ? 0 : 420);
  }
  box.oncancel = e => { e.preventDefault(); finish() };
  film.onended = enter.onclick = finish;
  film.onplaying = () => { remember(); play.hidden = true };
  film.onpause = () => { play.hidden = false };
  function retry() { if (!closing) play.hidden = false }
  film.onerror = () => {
    retry();
    play.textContent = 'Open video';
    play.onclick = () => location.assign(replay.href);
    sound.hidden = true;
  };
  play.onclick = () => { film.play().catch(retry) };
  film.onvolumechange = () => sound.textContent = film.muted ? 'Sound on' : 'Mute';
  sound.onclick = () => {
    film.muted = !film.muted;
    if (!film.muted && film.paused) film.play().catch(()=>{});
  };
  box.showModal();
  film.muted = true;
  film.src = replay.href;
  if (manual || !reduced) film.play().catch(retry);
  }
  if (!replay) return;
  replay.addEventListener('click', e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openFilm(true);
  });
  if (location.hash) return;
  try { if (sessionStorage.getItem(key)) return } catch {}
  openFilm(false);
})();
