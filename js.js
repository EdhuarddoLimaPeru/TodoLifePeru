/* ============================================================
   TODOLIFEPERÚ — JS
   Depende de que data/productos.js ya haya definido `productos`
   (por eso en index.html se carga productos.js ANTES que este).
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderGrid();
  initSearch();
  initScrollTop();
});

/* ============================================================
   1. TEMA CLARO / OSCURO
   ============================================================ */

function initTheme(){
  const themeBtn = document.getElementById('themeToggle');
  const saved = localStorage.getItem('tlp-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initial = saved || (prefersDark ? 'dark' : 'light');

  applyTheme(initial);

  themeBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem('tlp-theme', next);
  });
}

function applyTheme(theme){
  const themeBtn = document.getElementById('themeToggle');
  if(theme === 'dark'){
    document.documentElement.setAttribute('data-theme', 'dark');
    themeBtn.setAttribute('aria-label', 'Cambiar a modo claro');
  } else {
    document.documentElement.removeAttribute('data-theme');
    themeBtn.setAttribute('aria-label', 'Cambiar a modo oscuro');
  }
}

/* ============================================================
   2. RENDER DEL GRID (a partir de `productos`)
   ============================================================ */

function slugify(nombre){
  return nombre
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '') // quita tildes
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function renderGrid(){
  const grid = document.getElementById('grid');
  if(!grid || typeof productos === 'undefined') return;

  const fragment = document.createDocumentFragment();

  productos.forEach((producto, index) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.id = `producto-${slugify(producto.nombre)}`;

    card.innerHTML = `
      <div class="card-flip" role="button" tabindex="0" aria-label="Ver detalle de ${producto.nombre}">
        <div class="card-face card-front">
          <img
            src="${producto.portada}"
            alt="${producto.nombre}"
            loading="${index < 6 ? 'eager' : 'lazy'}"
            class="img-loading"
          >
          <p class="card-name">${producto.nombre}</p>
        </div>
        <div class="card-face card-back">
          <img
            src="${producto.detalle}"
            alt="Detalle de ${producto.nombre}, precio y beneficios"
            loading="lazy"
          >
        </div>
      </div>
    `;

    fragment.appendChild(card);
  });

  grid.appendChild(fragment);

  // Quita el shimmer cuando cada foto de portada termina de cargar
  grid.querySelectorAll('.card-front img').forEach(img => {
    const markReady = () => {
      img.classList.remove('img-loading');
      img.closest('.card-front').classList.add('img-ready');
    };
    if(img.complete) markReady();
    else img.addEventListener('load', markReady);
  });

  // Tap / click / teclado -> voltea la tarjeta
  grid.querySelectorAll('.card-flip').forEach(flip => {
    flip.addEventListener('click', () => toggleFlip(flip));
    flip.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        toggleFlip(flip);
      }
    });
  });
}

function toggleFlip(flipEl){
  flipEl.closest('.card').classList.toggle('is-flipped');
}

/* ============================================================
   3. BUSCADOR
   ============================================================ */

function initSearch(){
  const searchToggle = document.getElementById('searchToggle');
  const searchBar = document.getElementById('searchBar');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  searchToggle.addEventListener('click', () => {
    const isOpen = searchBar.classList.toggle('is-open');
    searchToggle.setAttribute('aria-expanded', String(isOpen));
    if(isOpen) searchInput.focus();
    else {
      searchInput.value = '';
      searchResults.innerHTML = '';
    }
  });

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.trim().toLowerCase();
    searchResults.innerHTML = '';

    if(query.length === 0 || typeof productos === 'undefined') return;

    const matches = productos.filter(p => p.nombre.toLowerCase().includes(query));

    if(matches.length === 0){
      searchResults.innerHTML = `<p class="search-empty">Sin resultados para "${searchInput.value}"</p>`;
      return;
    }

    matches.slice(0, 8).forEach(producto => {
      const item = document.createElement('div');
      item.className = 'search-result-item';
      item.textContent = producto.nombre;
      item.tabIndex = 0;
      item.addEventListener('click', () => goToProduct(producto));
      item.addEventListener('keydown', (e) => {
        if(e.key === 'Enter') goToProduct(producto);
      });
      searchResults.appendChild(item);
    });
  });
}

function goToProduct(producto){
  const target = document.getElementById(`producto-${slugify(producto.nombre)}`);
  if(!target) return;

  // Cierra el buscador
  document.getElementById('searchBar').classList.remove('is-open');
  document.getElementById('searchToggle').setAttribute('aria-expanded', 'false');
  document.getElementById('searchInput').value = '';
  document.getElementById('searchResults').innerHTML = '';

  target.scrollIntoView({ behavior: 'smooth', block: 'center' });

  // Resalta brevemente la tarjeta encontrada
  target.classList.add('is-highlighted');
  setTimeout(() => target.classList.remove('is-highlighted'), 1400);
}

/* ============================================================
   4. BOTÓN "VOLVER ARRIBA"
   ============================================================ */

function initScrollTop(){
  const fabTop = document.getElementById('fabTop');

  window.addEventListener('scroll', () => {
    if(window.scrollY > 480) fabTop.classList.add('is-visible');
    else fabTop.classList.remove('is-visible');
  }, { passive: true });

  fabTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}