/* ============================================================
   TODOLIFEPERÚ — JS
   Catálogo estático + carrito persistente con localStorage.
   ============================================================ */

const CART_KEY = 'todolifeperu-cart-v1';
const THEME_KEY = 'tlp-theme';
const WHATSAPP_NUMBER = '51923898924';

let currentProducto = null;
let overlayExpanded = false;
let selectedVariantIndex = 0;
let cart = loadCart();

// ---------- Inicio ----------
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderGrid();
  initSearch();
  initScrollTop();
  initOverlay();
  initCart();
  initQrZoom();
  initFooterYear();
  updateCartUI();
});

// ---------- Tema ----------
function initTheme(){
  const btn = document.getElementById('themeToggle');
  const saved = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });
}
function applyTheme(theme){
  const btn = document.getElementById('themeToggle');
  if(theme === 'dark'){
    document.documentElement.setAttribute('data-theme','dark');
    btn.setAttribute('aria-label','Cambiar a modo claro');
  }else{
    document.documentElement.removeAttribute('data-theme');
    btn.setAttribute('aria-label','Cambiar a modo oscuro');
  }
}

// ---------- Catálogo ----------
function slugify(nombre){
  return nombre.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
}
function getVariants(producto){
  if(Array.isArray(producto.variantes) && producto.variantes.length) return producto.variantes;
  return [{nombre:'Presentación', precio:Number(producto.precio || 0)}];
}
function formatMoney(value){
  return `S/ ${Number(value).toFixed(2)}`;
}
function renderGrid(){
  const grid = document.getElementById('grid');
  if(!grid || typeof productos === 'undefined') return;
  const fragment = document.createDocumentFragment();
  productos.forEach((producto,index) => {
    const card = document.createElement('article');
    card.className = 'card';
    card.id = `producto-${slugify(producto.nombre)}`;
    card.tabIndex = 0;
    card.setAttribute('role','button');
    card.setAttribute('aria-label',`Ver detalle de ${producto.nombre}`);
    card.innerHTML = `
      <div class="card-image-wrap"><img src="${producto.portada}" alt="${producto.nombre}" class="img-loading"></div>
      <p class="card-name">${producto.nombre}</p>`;
    fragment.appendChild(card);
    card.addEventListener('click',()=>openOverlay(producto));
    card.addEventListener('keydown',(e)=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();openOverlay(producto);}
    });
  });
  grid.appendChild(fragment);
  grid.querySelectorAll('.card-image-wrap img').forEach(img=>{
    const ready=()=>{img.classList.remove('img-loading');img.closest('.card-image-wrap').classList.add('img-ready');};
    if(img.complete) ready(); else img.addEventListener('load',ready,{once:true});
  });
}

// ---------- Buscador ----------
function initSearch(){
  const toggle=document.getElementById('searchToggle');
  const bar=document.getElementById('searchBar');
  const input=document.getElementById('searchInput');
  const results=document.getElementById('searchResults');
  toggle.addEventListener('click',()=>{
    const open=bar.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded',String(open));
    if(open) input.focus(); else {input.value='';results.innerHTML='';}
  });
  input.addEventListener('input',()=>{
    const q=input.value.trim().toLowerCase();
    results.innerHTML='';
    if(!q) return;
    const matches=productos.filter(p=>p.nombre.toLowerCase().includes(q));
    if(!matches.length){results.innerHTML=`<p class="search-empty">Sin resultados para "${escapeHtml(input.value)}"</p>`;return;}
    matches.slice(0,8).forEach(p=>{
      const item=document.createElement('div');
      item.className='search-result-item'; item.textContent=p.nombre; item.tabIndex=0;
      item.addEventListener('click',()=>goToProduct(p));
      item.addEventListener('keydown',e=>{if(e.key==='Enter')goToProduct(p);});
      results.appendChild(item);
    });
  });
}
function goToProduct(producto){
  document.getElementById('searchBar').classList.remove('is-open');
  document.getElementById('searchToggle').setAttribute('aria-expanded','false');
  document.getElementById('searchInput').value='';
  document.getElementById('searchResults').innerHTML='';
  openOverlay(producto);
}
function escapeHtml(text){return String(text).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#039;','"':'&quot;'}[c]));}

// ---------- Scroll top ----------
function initScrollTop(){
  const btn=document.getElementById('fabTop');
  window.addEventListener('scroll',()=>btn.classList.toggle('is-visible',window.scrollY>480),{passive:true});
  btn.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
}

// ---------- Detalle ----------
function initOverlay(){
  document.getElementById('overlayBackdrop').addEventListener('click',closeOverlay);
  document.getElementById('overlayClose').addEventListener('click',closeOverlay);
  document.getElementById('overlayImageBtn').addEventListener('click',expandOverlay);
  document.getElementById('addToCartBtn').addEventListener('click',addCurrentToCart);
  document.getElementById('buyNowBtn').addEventListener('click',buyCurrentNow);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      if(!document.getElementById('qrZoom').hidden) closeQrZoom();
      else if(!document.getElementById('cartOverlay').hidden) closeCart();
      else if(!document.getElementById('overlay').hidden) closeOverlay();
    }
  });
}
function openOverlay(producto){
  currentProducto=producto; overlayExpanded=false; selectedVariantIndex=0;
  const overlay=document.getElementById('overlay');
  const img=document.getElementById('overlayImage');
  document.getElementById('overlayTitle').textContent=producto.nombre;
  img.src=producto.portada; img.alt=producto.nombre;
  document.getElementById('overlayHint').hidden=false;
  document.getElementById('overlayDetails').hidden=true;
  document.getElementById('cartAddedNote').hidden=true;
  overlay.hidden=false; document.body.style.overflow='hidden';
  overlay.querySelector('.overlay-scroll').scrollTop=0;
}
function expandOverlay(){
  if(overlayExpanded||!currentProducto)return;
  overlayExpanded=true;
  const img=document.getElementById('overlayImage');
  const preload=new Image();
  preload.onload=()=>{img.src=currentProducto.detalle;img.alt=`Detalle de ${currentProducto.nombre}`;};
  preload.onerror=()=>{img.src=currentProducto.detalle;};
  preload.src=currentProducto.detalle;
  document.getElementById('overlayHint').hidden=true;
  document.getElementById('overlayDetails').hidden=false;
  renderVariantSelector();
}
function renderVariantSelector(){
  const box=document.getElementById('variantBox');
  const options=document.getElementById('variantOptions');
  const variants=getVariants(currentProducto);
  if(variants.length<=1){box.hidden=true;return;}
  box.hidden=false; options.innerHTML='';
  variants.forEach((variant,index)=>{
    const btn=document.createElement('button');
    btn.type='button'; btn.className=`variant-option${index===selectedVariantIndex?' is-selected':''}`;
    btn.innerHTML=`${escapeHtml(variant.nombre)}<span class="variant-price">${formatMoney(variant.precio)}</span>`;
    btn.addEventListener('click',()=>{selectedVariantIndex=index;renderVariantSelector();});
    options.appendChild(btn);
  });
}
function closeOverlay(){
  document.getElementById('overlay').hidden=true;
  document.body.style.overflow='';
  currentProducto=null;overlayExpanded=false;
}
function currentVariant(){return getVariants(currentProducto)[selectedVariantIndex] || getVariants(currentProducto)[0];}
function addCurrentToCart(){
  if(!currentProducto)return;
  const variant=currentVariant();
  addToCart(currentProducto,variant,1);
  const note=document.getElementById('cartAddedNote');
  note.hidden=false;
  showToast(`${currentProducto.nombre} agregado al carrito`);
}
function buyCurrentNow(){
  if(!currentProducto)return;
  const variant=currentVariant();
  const message=`Hola, TodoLifePerú. Quiero comprar:\n• ${currentProducto.nombre}${variant.nombre!=='Presentación'?` — ${variant.nombre}`:''} × 1 — ${formatMoney(variant.precio)}\n• Total: ${formatMoney(variant.precio)}\n\nQuisiera coordinar el pago y envío.`;
  openWhatsApp(message);
}

// ---------- Carrito ----------
function loadCart(){
  try{
    const saved=JSON.parse(localStorage.getItem(CART_KEY)||'[]');
    return Array.isArray(saved)?saved:[];
  }catch{return []}
}
function saveCart(){localStorage.setItem(CART_KEY,JSON.stringify(cart));}
function addToCart(producto,variant,qty){
  const productIndex=productos.indexOf(producto);
  const variantIndex=getVariants(producto).findIndex(v=>v.nombre===variant.nombre && Number(v.precio)===Number(variant.precio));
  const id=`${productIndex}-${variantIndex}`;
  const existing=cart.find(i=>i.id===id);
  if(existing) existing.qty+=qty;
  else cart.push({id,productIndex,variantIndex,qty});
  saveCart();updateCartUI();
}
function updateCartUI(){
  const totalItems=cart.reduce((sum,i)=>sum+i.qty,0);
  const badge=document.getElementById('cartBadge');
  badge.textContent=totalItems;
  badge.hidden=totalItems===0;
  renderCart();
}
function renderCart(){
  const itemsEl=document.getElementById('cartItems');
  const empty=document.getElementById('cartEmpty');
  const summary=document.getElementById('cartSummary');
  if(!itemsEl)return;
  itemsEl.innerHTML='';
  if(!cart.length){empty.hidden=false;summary.hidden=true;return;}
  empty.hidden=true;summary.hidden=false;
  let total=0,units=0;
  cart.forEach(item=>{
    const p=productos[item.productIndex];
    if(!p)return;
    const v=getVariants(p)[item.variantIndex] || getVariants(p)[0];
    const subtotal=v.precio*item.qty; total+=subtotal;units+=item.qty;
    const row=document.createElement('article');row.className='cart-item';
    row.innerHTML=`
      <div class="cart-item-image"><img src="${p.portada}" alt="${escapeHtml(p.nombre)}"></div>
      <div>
        <p class="cart-item-name">${escapeHtml(p.nombre)}</p>
        <p class="cart-item-variant">${escapeHtml(v.nombre)}</p>
        <p class="cart-item-price">${formatMoney(v.precio)} c/u</p>
        <div class="qty-controls">
          <button class="qty-btn" type="button" data-action="minus" aria-label="Disminuir cantidad">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" type="button" data-action="plus" aria-label="Aumentar cantidad">+</button>
        </div>
        <button class="remove-item" type="button">Eliminar</button>
      </div>
      <p class="cart-item-subtotal">${formatMoney(subtotal)}</p>`;
    row.querySelector('[data-action="minus"]').addEventListener('click',()=>changeQty(item.id,-1));
    row.querySelector('[data-action="plus"]').addEventListener('click',()=>changeQty(item.id,1));
    row.querySelector('.remove-item').addEventListener('click',()=>removeCartItem(item.id));
    itemsEl.appendChild(row);
  });
  document.getElementById('cartTotalItems').textContent=units;
  document.getElementById('cartTotal').textContent=formatMoney(total);
}
function changeQty(id,delta){
  const item=cart.find(i=>i.id===id);if(!item)return;
  item.qty+=delta;
  if(item.qty<=0)cart=cart.filter(i=>i.id!==id);
  saveCart();updateCartUI();
}
function removeCartItem(id){cart=cart.filter(i=>i.id!==id);saveCart();updateCartUI();showToast('Producto eliminado del carrito');}
function cartTotal(){
  return cart.reduce((sum,item)=>{
    const p=productos[item.productIndex];if(!p)return sum;
    const v=getVariants(p)[item.variantIndex]||getVariants(p)[0];
    return sum+v.precio*item.qty;
  },0);
}
function buildOrderMessage(){
  const lines=cart.map(item=>{
    const p=productos[item.productIndex];const v=getVariants(p)[item.variantIndex]||getVariants(p)[0];
    return `• ${p.nombre}${v.nombre!=='Presentación'?` — ${v.nombre}`:''} × ${item.qty} — ${formatMoney(v.precio*item.qty)}`;
  });
  return `Hola, TodoLifePerú. Quiero realizar este pedido:\n\n${lines.join('\n')}\n\nTOTAL: ${formatMoney(cartTotal())}\n\nQuisiera coordinar el pago y envío.`;
}
function initCart(){
  document.getElementById('cartToggle').addEventListener('click',openCart);
  document.getElementById('cartClose').addEventListener('click',closeCart);
  document.getElementById('cartBackdrop').addEventListener('click',closeCart);
  document.getElementById('cartWhatsappBtn').addEventListener('click',()=>{
    if(!cart.length){showToast('Agrega al menos un producto al carrito');return;}
    openWhatsApp(buildOrderMessage());
  });
  document.getElementById('cartYapeBtn').addEventListener('click',()=>openQrZoom());
}
function openCart(){
  renderCart();document.getElementById('cartOverlay').hidden=false;document.body.style.overflow='hidden';
}
function closeCart(){document.getElementById('cartOverlay').hidden=true;document.body.style.overflow='';}
function openWhatsApp(message){window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,'_blank','noopener');}

// ---------- QR ----------
function initQrZoom(){
  document.getElementById('yapeQrBtn').addEventListener('click',openQrZoom);
  document.getElementById('qrZoomBackdrop').addEventListener('click',closeQrZoom);
}
function openQrZoom(){document.getElementById('qrZoom').hidden=false;}
function closeQrZoom(){document.getElementById('qrZoom').hidden=true;}

// ---------- Toast ----------
let toastTimer=null;
function showToast(message){
  const toast=document.getElementById('toast');toast.textContent=message;toast.classList.add('is-visible');
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('is-visible'),2200);
}

// ---------- Footer ----------
function initFooterYear(){document.getElementById('footerYear').textContent=new Date().getFullYear();}
