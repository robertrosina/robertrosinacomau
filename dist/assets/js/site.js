(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const header = document.querySelector('.site-header');
  function syncHeader() {
    header?.classList.toggle('is-scrolled', window.scrollY > 36);
  }
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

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


  const showreel = document.getElementById('playShowreel');
  showreel?.addEventListener('click', e => {
    e.preventDefault();
    const frame = document.createElement('iframe');
    frame.title = 'Robert Rosina – Performance video';
    frame.src = 'https://www.youtube-nocookie.com/embed/bZAro_2_oz4?autoplay=1';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    showreel.replaceWith(frame);
    frame.focus();
  });

  const search = document.getElementById('songSearch');
  const filterButtons = Array.from(document.querySelectorAll('.filter'));
  const songRows = Array.from(document.querySelectorAll('.song-row'));
  const countLabel = document.getElementById('songCount');
  const emptyLabel = document.getElementById('emptySongs');
  let filter = 'all';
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
  function setFilter(nextFilter) {
    filter = nextFilter;
    filterButtons.forEach(btn => { const selected = btn.dataset.filter === filter; btn.classList.toggle('active', selected); btn.setAttribute('aria-pressed', String(selected)); });
    filterSongs();
  }
  filterButtons.forEach(button => button.addEventListener('click', () => setFilter(button.dataset.filter)));
  document.querySelectorAll('[data-show-samples]').forEach(link => link.addEventListener('click', () => {
    if (search) search.value = '';
    setFilter('audio');
  }));
  nav?.querySelectorAll('a[href="#repertoire"]').forEach(link => link.addEventListener('click', () => {
    if (search) search.value = '';
    setFilter('all');
  }));
  filterSongs();

  const dock = document.getElementById('audioDock');
  const audio = document.getElementById('audioPlayer');
  const dockTitle = document.getElementById('dockTitle');
  const dockArtist = document.getElementById('dockArtist');
  const previews = Array.from(document.querySelectorAll('.preview-button[data-audio]'));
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