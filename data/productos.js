/*
  DATOS DE PRODUCTOS — TODOLIFEPERÚ
  Las imágenes de portada y detalle se conservan de la versión original.
  El precio usado por el carrito corresponde al precio visible en la ficha
  de detalle que acompaña a cada producto en este proyecto.
*/

const productos = [
  { nombre: "Magnus", portada: "img/productos/portada/photo01.jpg", detalle: "img/productos/detalle/detail01.jpg", variantes: [{nombre:"Caja", precio:142},{nombre:"Sobre", precio:5}] },
  { nombre: "Optimus Limón", portada: "img/productos/portada/photo02.jpg", detalle: "img/productos/detalle/detail02.jpg", variantes: [{nombre:"Caja", precio:167},{nombre:"Sobre", precio:6}] },
  { nombre: "Starbien", portada: "img/productos/portada/photo03.jpg", detalle: "img/productos/detalle/detail03.jpg", precio:155 },
  { nombre: "Flu-y", portada: "img/productos/portada/photo04.jpg", detalle: "img/productos/detalle/detail04.jpg", precio:85 },
  { nombre: "IQU", portada: "img/productos/portada/photo05.jpg", detalle: "img/productos/detalle/detail05.jpg", variantes: [{nombre:"1 lata", precio:18},{nombre:"6 latas", precio:108}] },
  { nombre: "Omniviu", portada: "img/productos/portada/photo06.jpg", detalle: "img/productos/detalle/detail06.jpg", precio:164 },
  { nombre: "Omniplus Evolution", portada: "img/productos/portada/photo07.jpg", detalle: "img/productos/detalle/detail07.jpg", precio:218 },
  { nombre: "One C Mix", portada: "img/productos/portada/photo08.jpg", detalle: "img/productos/detalle/detail08.jpg", variantes: [{nombre:"Caja", precio:130},{nombre:"Sobre", precio:5}] },
  { nombre: "Uzo Supreme", portada: "img/productos/portada/photo09.jpg", detalle: "img/productos/detalle/detail09.jpg", variantes: [{nombre:"Caja", precio:353},{nombre:"Sobre", precio:12}] },
  { nombre: "Power Maker", portada: "img/productos/portada/photo10.jpg", detalle: "img/productos/detalle/detail10.jpg", variantes: [{nombre:"Caja", precio:254},{nombre:"Sobre", precio:9}] },
  { nombre: "Undú", portada: "img/productos/portada/photo11.jpg", detalle: "img/productos/detalle/detail11.jpg", variantes: [{nombre:"Caja", precio:241},{nombre:"Sobre", precio:8.5}] },
  { nombre: "Omniost Supreme", portada: "img/productos/portada/photo12.jpg", detalle: "img/productos/detalle/detail12.jpg", variantes: [{nombre:"Caja", precio:181},{nombre:"Sobre", precio:7}] },
  { nombre: "Pump Supreme", portada: "img/productos/portada/photo13.jpg", detalle: "img/productos/detalle/detail13.jpg", variantes: [{nombre:"Caja", precio:184},{nombre:"Sobre", precio:15}] },
  { nombre: "Cafezzino Plus", portada: "img/productos/portada/photo14.jpg", detalle: "img/productos/detalle/detail14.jpg", variantes: [{nombre:"Caja", precio:149},{nombre:"Sobre", precio:6}] },
  { nombre: "TMGN Coffee", portada: "img/productos/portada/photo15.jpg", detalle: "img/productos/detalle/detail15.jpg", variantes: [{nombre:"Caja", precio:117},{nombre:"Sobre", precio:5}] },
  { nombre: "Teatino Limón", portada: "img/productos/portada/photo16.jpg", detalle: "img/productos/detalle/detail16.jpg", variantes: [{nombre:"Caja", precio:159},{nombre:"Sobre", precio:6}] },
  { nombre: "Teatino Maracuyá", portada: "img/productos/portada/photo17.jpg", detalle: "img/productos/detalle/detail17.jpg", variantes: [{nombre:"Caja", precio:244},{nombre:"Sobre", precio:9}] },
  { nombre: "Supermix", portada: "img/productos/portada/photo18.jpg", detalle: "img/productos/detalle/detail18.jpg", variantes: [{nombre:"Caja", precio:213},{nombre:"Sobre", precio:8}] },
  { nombre: "V-Kids", portada: "img/productos/portada/photo19.jpg", detalle: "img/productos/detalle/detail19.jpg", precio:201 },
  { nombre: "Fiber n' Plus", portada: "img/productos/portada/photo20.jpg", detalle: "img/productos/detalle/detail20.jpg", variantes: [{nombre:"Caja", precio:206},{nombre:"Sobre", precio:7.5}] },
  { nombre: "Dolce Vita", portada: "img/productos/portada/photo21.jpg", detalle: "img/productos/detalle/detail21.jpg", variantes: [{nombre:"Caja", precio:191},{nombre:"Sobre", precio:7}] },
  { nombre: "Shake Supreme", portada: "img/productos/portada/photo22.jpg", detalle: "img/productos/detalle/detail22.jpg", variantes: [{nombre:"Caja", precio:198},{nombre:"Sobre", precio:18}] },
  { nombre: "Probiotic", portada: "img/productos/portada/photo23.jpg", detalle: "img/productos/detalle/detail23.jpg", variantes: [{nombre:"Caja", precio:185},{nombre:"Sobre", precio:7}] },
  { nombre: "Ego Frutas", portada: "img/productos/portada/photo24.jpg", detalle: "img/productos/detalle/detail24.jpg", variantes: [{nombre:"1 lata", precio:18},{nombre:"6 latas", precio:106}] },
  { nombre: "Aqtúa Supreme", portada: "img/productos/portada/photo25.jpg", detalle: "img/productos/detalle/detail25.jpg", variantes: [{nombre:"Caja", precio:230},{nombre:"Sobre", precio:8}] },
  { nombre: "Estop Plus", portada: "img/productos/portada/photo26.jpg", detalle: "img/productos/detalle/detail26.jpg", variantes: [{nombre:"Caja", precio:290},{nombre:"Sobre", precio:10}] },
  { nombre: "Fem Plus", portada: "img/productos/portada/photo27.jpg", detalle: "img/productos/detalle/detail27.jpg", variantes: [{nombre:"Caja", precio:135},{nombre:"Sobre", precio:5}] },
  { nombre: "Homo Plus", portada: "img/productos/portada/photo28.jpg", detalle: "img/productos/detalle/detail28.jpg", variantes: [{nombre:"Caja", precio:135},{nombre:"Sobre", precio:5}] },
  { nombre: "Chiva Cola", portada: "img/productos/portada/photo29.jpg", detalle: "img/productos/detalle/detail29.jpg", variantes: [{nombre:"Botella", precio:8.8},{nombre:"1 lata", precio:7.2},{nombre:"6 latas", precio:43}] },
  { nombre: "Inca FX", portada: "img/productos/portada/photo30.jpg", detalle: "img/productos/detalle/detail30.jpg", variantes: [{nombre:"1 lata", precio:7.8},{nombre:"6 latas", precio:46}] },
  { nombre: "Kolina", portada: "img/productos/portada/photo31.jpg", detalle: "img/productos/detalle/detail31.jpg", precio:17.5 },
  { nombre: "Ego Life", portada: "img/productos/portada/photo32.jpg", detalle: "img/productos/detalle/detail32.jpg", variantes: [{nombre:"Caja", precio:108},{nombre:"Sobre", precio:5}] },
  { nombre: "Ego Plant", portada: "img/productos/portada/photo33.jpg", detalle: "img/productos/detalle/detail33.jpg", precio:17.5 },
  { nombre: "Ego 10", portada: "img/productos/portada/photo34.jpg", detalle: "img/productos/detalle/detail34.jpg", precio:17 },
  { nombre: "Agua Blu", portada: "img/productos/portada/photo35.jpg", detalle: "img/productos/detalle/detail35.jpg", variantes: [{nombre:"Botella individual", precio:5.9},{nombre:"2 botellas", precio:10.7}] },
  { nombre: "Áloe Beta Supreme", portada: "img/productos/portada/photo36.jpg", detalle: "img/productos/detalle/detail36.jpg", variantes: [{nombre:"Botella grande", precio:82},{nombre:"Botella pequeña", precio:17.5}] },
];
