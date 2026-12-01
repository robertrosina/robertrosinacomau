(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primaryNav');
  function closeMenu() {
    if (!menuButton || !nav) return;
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  }
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
  document.addEventListener('click', e => { if (nav && !nav.contains(e.target) && !menuButton?.contains(e.target)) closeMenu(); });

  // VIDEO: Set data-youtube-id on #videoSlot in index.html to the 11-character YouTube ID.
  // Until a valid ID is provided, the video area remains a clearly labelled placeholder.
  const videoSlot = document.getElementById('videoSlot');
  const youtubeId = videoSlot?.dataset.youtubeId?.trim();
  if (videoSlot && youtubeId && /^[A-Za-z0-9_-]{11}$/.test(youtubeId)) {
    videoSlot.replaceChildren();
    const iframe = document.createElement('iframe');
    iframe.src = `https://www.youtube-nocookie.com/embed/${youtubeId}`;
    iframe.title = 'Robert Rosina live performance video';
    iframe.loading = 'lazy';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    videoSlot.appendChild(iframe);
  }

  const search = document.getElementById('songSearch');
  const filterButtons = Array.from(document.querySelectorAll('.filter'));
  const songRows = Array.from(document.querySelectorAll('.song-row'));
  const countLabel = document.getElementById('songCount');
  const emptyLabel = document.getElementById('emptySongs');
  let filter = 'all';
  const readyCount = songRows.filter(row => row.dataset.hasAudio === 'true').length;
  const readyFilter = document.querySelector('.filter[data-filter="audio"]');
  if (readyFilter) {
    readyFilter.hidden = readyCount === 0;
    const num = readyFilter.querySelector('span');
    if (num) num.textContent = String(readyCount);
  }
  const normalise = text => (text || '').toLocaleLowerCase('en-AU').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function filterSongs() {
    const term = normalise(search?.value.trim());
    let total = 0;
    songRows.forEach(row => {
      const matchesGroup = filter === 'all' || (filter === 'audio' ? row.dataset.hasAudio === 'true' : row.dataset.genre === filter);
      const matchesSearch = normalise(row.dataset.search).includes(term);
      row.hidden = !(matchesGroup && matchesSearch);
      if (!row.hidden) total += 1;
    });
    document.querySelectorAll('[data-section]').forEach(section => {
      const hasVisible = !!section.querySelector('.song-row:not([hidden])');
      section.hidden = !hasVisible;
    });
    if (countLabel) countLabel.textContent = total === 1 ? 'Showing 1 song' : `Showing ${total} songs`;
    if (emptyLabel) emptyLabel.hidden = total > 0;
  }
  search?.addEventListener('input', filterSongs);
  filterButtons.forEach(button => button.addEventListener('click', () => {
    filter = button.dataset.filter;
    filterButtons.forEach(btn => { const selected = btn === button; btn.classList.toggle('active', selected); btn.setAttribute('aria-pressed', String(selected)); });
    filterSongs();
  }));
  filterSongs();

  const dock = document.getElementById('audioDock');
  const audio = document.getElementById('audioPlayer');
  const dockTitle = document.getElementById('dockTitle');
  const dockArtist = document.getElementById('dockArtist');
  const previews = Array.from(document.querySelectorAll('.preview-button[data-audio]:not(:disabled)'));
  let selectedButton = null;
  function syncButtons() {
    previews.forEach(button => {
      const isActive = selectedButton === button && audio && !audio.paused;
      button.classList.toggle('playing', !!isActive);
      button.setAttribute('aria-label', (isActive ? 'Pause' : 'Play') + ' a short audio sample of ' + button.dataset.title);
      const label = button.querySelector('span');
      if (label) label.textContent = isActive ? 'Pause' : 'Listen';
    });
  }
  previews.forEach(button => button.addEventListener('click', async () => {
    if (!audio || !dock) return;
    if (selectedButton === button && !audio.paused) { audio.pause(); syncButtons(); return; }
    if (selectedButton !== button) {
      selectedButton = button;
      audio.pause();
      audio.src = button.dataset.audio;
      audio.load();
    }
    if (dockTitle) dockTitle.textContent = button.dataset.title;
    if (dockArtist) dockArtist.textContent = button.dataset.artist;
    dock.hidden = false;
    try { await audio.play(); } catch (error) { /* native audio controls remain available */ }
    syncButtons();
  }));
  ['play','pause','ended'].forEach(event => audio?.addEventListener(event, syncButtons));
  document.getElementById('dockClose')?.addEventListener('click', () => {
    audio?.pause(); if (audio) audio.removeAttribute('src');
    selectedButton = null;
    if (dock) dock.hidden = true;
    syncButtons();
  });
})();