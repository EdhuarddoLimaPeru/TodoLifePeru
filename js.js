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
  initOverlay();
  initQrZoom();
  initFooterYear();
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

  productos.forEach((producto) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.id = `producto-${slugify(producto.nombre)}`;
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `Ver detalle de ${producto.nombre}`);

    card.innerHTML = `
      <div class="card-image-wrap">
        <img
          src="${producto.portada}"
          alt="${producto.nombre}"
          class="img-loading"
        >
      </div>
      <p class="card-name">${producto.nombre}</p>
    `;

    fragment.appendChild(card);
  });

  grid.appendChild(fragment);

  // Quita el shimmer cuando cada foto de portada termina de cargar
  grid.querySelectorAll('.card-image-wrap img').forEach(img => {
    const markReady = () => {
      img.classList.remove('img-loading');
      img.closest('.card-image-wrap').classList.add('img-ready');
    };
    if(img.complete) markReady();
    else img.addEventListener('load', markReady);
  });

  // Tap / click / teclado -> abre el overlay con el detalle
  grid.querySelectorAll('.card').forEach((card, index) => {
    const producto = productos[index];
    card.addEventListener('click', () => openOverlay(producto));
    card.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' '){
        e.preventDefault();
        openOverlay(producto);
      }
    });
  });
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
  // Cierra el buscador
  document.getElementById('searchBar').classList.remove('is-open');
  document.getElementById('searchToggle').setAttribute('aria-expanded', 'false');
  document.getElementById('searchInput').value = '';
  document.getElementById('searchResults').innerHTML = '';

  openOverlay(producto);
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

/* ============================================================
   5. OVERLAY DE DETALLE — flujo en 2 pasos
   Paso 1: se abre mostrando la PORTADA + hint "toca para ver detalles"
   Paso 2: al tocar la imagen, se revela la foto de DETALLE + WhatsApp + Yape
   ============================================================ */

let currentProducto = null;
let overlayExpanded = false;

function initOverlay(){
  const overlay = document.getElementById('overlay');
  const backdrop = document.getElementById('overlayBackdrop');
  const closeBtn = document.getElementById('overlayClose');
  const imageBtn = document.getElementById('overlayImageBtn');

  backdrop.addEventListener('click', closeOverlay);
  closeBtn.addEventListener('click', closeOverlay);
  imageBtn.addEventListener('click', expandOverlay);

  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && !overlay.hidden) closeOverlay();
  });
}

function openOverlay(producto){
  const overlay = document.getElementById('overlay');
  const image = document.getElementById('overlayImage');
  const title = document.getElementById('overlayTitle');
  const hint = document.getElementById('overlayHint');
  const details = document.getElementById('overlayDetails');

  currentProducto = producto;
  overlayExpanded = false;

  // Paso 1: siempre arranca mostrando la portada, con el hint visible
  // y los detalles (WhatsApp/Yape) ocultos.
  image.src = producto.portada;
  image.alt = producto.nombre;
  title.textContent = producto.nombre;
  hint.hidden = false;
  details.hidden = true;

  overlay.hidden = false;
  document.body.style.overflow = 'hidden';
  overlay.querySelector('.overlay-scroll').scrollTop = 0;
}

function expandOverlay(){
  if(overlayExpanded || !currentProducto) return;
  overlayExpanded = true;

  const image = document.getElementById('overlayImage');
  const hint = document.getElementById('overlayHint');
  const details = document.getElementById('overlayDetails');
  const detailSrc = currentProducto.detalle;
  const detailAlt = `Detalle de ${currentProducto.nombre}, precio y beneficios`;

  hint.hidden = true;

  // Precarga en segundo plano y, apenas está lista (normalmente
  // instantáneo, ya viene en caché), la mostramos directo. Sin
  // pausas ni cambios de opacidad artificiales que generen la
  // sensación de parpadeo/loop.
  const preload = new Image();
  preload.onload = () => {
    image.src = detailSrc;
    image.alt = detailAlt;
  };
  preload.onerror = () => {
    image.src = detailSrc;
    image.alt = detailAlt;
  };
  preload.src = detailSrc;

  details.hidden = false;
}

function closeOverlay(){
  const overlay = document.getElementById('overlay');
  overlay.hidden = true;
  document.body.style.overflow = '';
  currentProducto = null;
  overlayExpanded = false;
}

/* ============================================================
   6. ZOOM DEL QR DE YAPE
   ============================================================ */

function initQrZoom(){
  const qrBtn = document.getElementById('yapeQrBtn');
  const qrZoom = document.getElementById('qrZoom');
  const qrBackdrop = document.getElementById('qrZoomBackdrop');
  if(!qrBtn || !qrZoom) return;

  qrBtn.addEventListener('click', () => {
    qrZoom.hidden = false;
  });

  qrBackdrop.addEventListener('click', () => {
    qrZoom.hidden = true;
  });

  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && !qrZoom.hidden) qrZoom.hidden = true;
  });
}

/* ============================================================
   7. AÑO DINÁMICO DEL FOOTER
   ============================================================ */

function initFooterYear(){
  const el = document.getElementById('footerYear');
  if(el) el.textContent = new Date().getFullYear();
}
