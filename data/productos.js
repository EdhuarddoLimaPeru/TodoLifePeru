/* ============================================================
   DATA — TODOLIFEPERÚ
   Lista de productos. Cada producto tiene:
   - nombre   : usado por el buscador y mostrado en la interfaz
   - portada  : foto de fondo blanco (se ve en el grid principal)
   - detalle  : foto con precio/beneficios/contenido (se ve al tap)

   Para agregar un producto nuevo: copiar un bloque { }, cambiar
   el nombre y las rutas de foto. No es necesario tocar HTML,
   CSS ni js.js.
   ============================================================ */

const productos = [
  { nombre: "Magnus",                portada: "img/productos/portada/photo01.jpg", detalle: "img/productos/detalle/detail01.jpg" },
  { nombre: "Optimus Limón",         portada: "img/productos/portada/photo02.jpg", detalle: "img/productos/detalle/detail02.jpg" },
  { nombre: "Starbien",              portada: "img/productos/portada/photo03.jpg", detalle: "img/productos/detalle/detail03.jpg" },
  { nombre: "Flu-y",                 portada: "img/productos/portada/photo04.jpg", detalle: "img/productos/detalle/detail04.jpg" },
  { nombre: "IQU",                   portada: "img/productos/portada/photo05.jpg", detalle: "img/productos/detalle/detail05.jpg" },
  { nombre: "Omniviu",               portada: "img/productos/portada/photo06.jpg", detalle: "img/productos/detalle/detail06.jpg" },
  { nombre: "Omniplus Evolution",    portada: "img/productos/portada/photo07.jpg", detalle: "img/productos/detalle/detail07.jpg" },
  { nombre: "One C Mix",             portada: "img/productos/portada/photo08.jpg", detalle: "img/productos/detalle/detail08.jpg" },
  { nombre: "Uzo Supreme",           portada: "img/productos/portada/photo09.jpg", detalle: "img/productos/detalle/detail09.jpg" },
  { nombre: "Power Maker",           portada: "img/productos/portada/photo10.jpg", detalle: "img/productos/detalle/detail10.jpg" },
  { nombre: "Undú",                  portada: "img/productos/portada/photo11.jpg", detalle: "img/productos/detalle/detail11.jpg" },
  { nombre: "Omniost Supreme",       portada: "img/productos/portada/photo12.jpg", detalle: "img/productos/detalle/detail12.jpg" },
  { nombre: "Pump Supreme",          portada: "img/productos/portada/photo13.jpg", detalle: "img/productos/detalle/detail13.jpg" },
  { nombre: "Cafezzino Plus",        portada: "img/productos/portada/photo14.jpg", detalle: "img/productos/detalle/detail14.jpg" },
  { nombre: "TMGN Coffee",           portada: "img/productos/portada/photo15.jpg", detalle: "img/productos/detalle/detail15.jpg" },
  { nombre: "Teatino Limón",         portada: "img/productos/portada/photo16.jpg", detalle: "img/productos/detalle/detail16.jpg" },
  { nombre: "Teatino Maracuyá",      portada: "img/productos/portada/photo17.jpg", detalle: "img/productos/detalle/detail17.jpg" },
  { nombre: "Supermix",              portada: "img/productos/portada/photo18.jpg", detalle: "img/productos/detalle/detail18.jpg" },
  { nombre: "V-Kids",                portada: "img/productos/portada/photo19.jpg", detalle: "img/productos/detalle/detail19.jpg" },
  { nombre: "Fiber n' Plus",         portada: "img/productos/portada/photo20.jpg", detalle: "img/productos/detalle/detail20.jpg" },
  { nombre: "Dolce Vita",            portada: "img/productos/portada/photo21.jpg", detalle: "img/productos/detalle/detail21.jpg" },
  { nombre: "Shake Supreme",         portada: "img/productos/portada/photo22.jpg", detalle: "img/productos/detalle/detail22.jpg" },
  { nombre: "Probiotic",             portada: "img/productos/portada/photo23.jpg", detalle: "img/productos/detalle/detail23.jpg" },
  { nombre: "Ego Frutas",            portada: "img/productos/portada/photo24.jpg", detalle: "img/productos/detalle/detail24.jpg" },
  { nombre: "Aqtúa Supreme",         portada: "img/productos/portada/photo25.jpg", detalle: "img/productos/detalle/detail25.jpg" },
  { nombre: "Estop Plus",            portada: "img/productos/portada/photo26.jpg", detalle: "img/productos/detalle/detail26.jpg" },
  { nombre: "Fem Plus",              portada: "img/productos/portada/photo27.jpg", detalle: "img/productos/detalle/detail27.jpg" },
  { nombre: "Homo Plus",             portada: "img/productos/portada/photo28.jpg", detalle: "img/productos/detalle/detail28.jpg" },
  { nombre: "Chiva Cola",            portada: "img/productos/portada/photo29.jpg", detalle: "img/productos/detalle/detail29.jpg" },
  { nombre: "Inca FX",               portada: "img/productos/portada/photo30.jpg", detalle: "img/productos/detalle/detail30.jpg" },
  { nombre: "Kolina",                portada: "img/productos/portada/photo31.jpg", detalle: "img/productos/detalle/detail31.jpg" },
  { nombre: "Ego Life",              portada: "img/productos/portada/photo32.jpg", detalle: "img/productos/detalle/detail32.jpg" },
  { nombre: "Ego Plant",             portada: "img/productos/portada/photo33.jpg", detalle: "img/productos/detalle/detail33.jpg" },
  { nombre: "Ego 10",                portada: "img/productos/portada/photo34.jpg", detalle: "img/productos/detalle/detail34.jpg" },
  { nombre: "Agua Blu",              portada: "img/productos/portada/photo35.jpg", detalle: "img/productos/detalle/detail35.jpg" },
  { nombre: "Áloe Beta Supreme",     portada: "img/productos/portada/photo36.jpg", detalle: "img/productos/detalle/detail36.jpg" },
];