/* ============================================================
   TodoLifePerú — Memoria de Productos
   Lógica del juego (JavaScript vanilla, sin dependencias)
   ============================================================ */

(function () {
  "use strict";

  // ----------------------- Constantes -----------------------

  const TOTAL_PRODUCTOS = 36;
  const PAREJAS_POR_PARTIDA = 8;
  const OPORTUNIDADES_INICIALES = 10;
  const TIEMPO_MOSTRAR_ERROR = 1000;
  const TIEMPO_ZOOM = 1500;

  const RUTA_PORTADA = "img/productos/portada/";
  const RUTA_DETALLE = "img/productos/detalle/";

  // ------------------------- Estado --------------------------

  let oportunidades = OPORTUNIDADES_INICIALES;
  let parejasEncontradas = 0;
  let primeraCard = null;
  let segundaCard = null;
  let tableroBloqueado = false;
  let temporizadorError = null;
  let temporizadorZoom = null;

  // ---------------------- Referencias DOM ---------------------

  const gameBoard = document.getElementById("gameBoard");
  const attemptsCountEl = document.getElementById("attemptsCount");
  const pairsCountEl = document.getElementById("pairsCount");
  const gameMessage = document.getElementById("gameMessage");
  const messageTitle = document.getElementById("messageTitle");
  const messageText = document.getElementById("messageText");
  const restartBtn = document.getElementById("restartBtn");
  const zoomOverlay = document.getElementById("zoomOverlay");
  const zoomImage = document.getElementById("zoomImage");

  // ------------------------ Utilidades -------------------------

  // Baraja un array in-place (Fisher-Yates) y lo devuelve
  function barajar(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // Elige N números de producto distintos entre 1 y TOTAL_PRODUCTOS
  function elegirProductos(cantidad) {
    const todos = [];
    for (let n = 1; n <= TOTAL_PRODUCTOS; n++) todos.push(n);
    barajar(todos);
    return todos.slice(0, cantidad);
  }

  // Formatea el número de producto a dos dígitos: 3 -> "03"
  function numeroProducto(n) {
    return String(n).padStart(2, "0");
  }

  // ------------------------ Construcción -------------------------

  // Crea el objeto de datos de una tarjeta
  function crearDatosCard(numero, tipo) {
    const xx = numeroProducto(numero);
    const src = tipo === "portada" ? `${RUTA_PORTADA}photo${xx}.jpg` : `${RUTA_DETALLE}detail${xx}.jpg`;
    const alt = tipo === "portada" ? `Portada del producto ${xx}` : `Detalle del producto ${xx}`;
    return { numero, tipo, src, alt };
  }

  // Crea el elemento DOM de una tarjeta a partir de sus datos
  function crearCard(datos) {
    const card = document.createElement("div");
    card.className = "card";
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-label", "Tarjeta oculta");
    card.dataset.numero = datos.numero;
    card.dataset.tipo = datos.tipo;

    const inner = document.createElement("div");
    inner.className = "card-inner";

    const back = document.createElement("div");
    back.className = "card-face card-back";

    const front = document.createElement("div");
    front.className = "card-face card-front";

    const img = document.createElement("img");
    img.src = datos.src;
    img.alt = datos.alt;
    img.loading = "eager";
    img.decoding = "async";
    front.appendChild(img);

    inner.appendChild(back);
    inner.appendChild(front);
    card.appendChild(inner);

    card.addEventListener("click", () => seleccionarCard(card));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        seleccionarCard(card);
      }
    });

    return card;
  }

  // Crea el tablero completo: elige productos, arma 16 tarjetas y las mezcla
  function crearTablero() {
    gameBoard.innerHTML = "";

    const productos = elegirProductos(PAREJAS_POR_PARTIDA);
    let datosCards = [];

    productos.forEach((numero) => {
      datosCards.push(crearDatosCard(numero, "portada"));
      datosCards.push(crearDatosCard(numero, "detalle"));
    });

    datosCards = barajar(datosCards);

    datosCards.forEach((datos) => {
      const card = crearCard(datos);
      gameBoard.appendChild(card);
    });
  }

  // ------------------------ Marcadores -------------------------

  function actualizarMarcadores() {
    attemptsCountEl.textContent = String(oportunidades);
    pairsCountEl.textContent = `${parejasEncontradas} / ${PAREJAS_POR_PARTIDA}`;

    attemptsCountEl.classList.toggle("warn", oportunidades <= 1);

    [attemptsCountEl, pairsCountEl].forEach((el) => {
      el.classList.remove("bump");
      // Forzar reflow para poder re-disparar la animación
      void el.offsetWidth;
      el.classList.add("bump");
    });
  }

  // ------------------------ Interacción -------------------------

  function mostrarCard(card) {
    card.classList.add("is-flipped");
    card.setAttribute("aria-label", "Tarjeta visible");
  }

  function ocultarCard(card) {
    card.classList.remove("is-flipped", "is-wrong");
    card.setAttribute("aria-label", "Tarjeta oculta");
  }

  function esPareja(cardA, cardB) {
    const mismoNumero = cardA.dataset.numero === cardB.dataset.numero;
    const tipoDistinto = cardA.dataset.tipo !== cardB.dataset.tipo;
    return mismoNumero && tipoDistinto;
  }

  function seleccionarCard(card) {
    if (tableroBloqueado) return;
    if (card.classList.contains("is-matched")) return;
    if (card.classList.contains("is-flipped")) return;
    if (card === primeraCard) return;

    tableroBloqueado = true;
    mostrarCard(card);
    mostrarZoom(card);
  }

  // Muestra la vista ampliada de la tarjeta en el centro de la pantalla
  function mostrarZoom(card) {
    const img = card.querySelector(".card-front img");
    zoomImage.src = img.src;
    zoomImage.alt = img.alt;

    zoomOverlay.classList.add("active");
    zoomOverlay.setAttribute("aria-hidden", "false");

    temporizadorZoom = setTimeout(() => {
      ocultarZoom();
      resolverSeleccion(card);
      temporizadorZoom = null;
    }, TIEMPO_ZOOM);
  }

  function ocultarZoom() {
    zoomOverlay.classList.remove("active");
    zoomOverlay.setAttribute("aria-hidden", "true");
  }

  function cancelarZoom() {
    if (temporizadorZoom) {
      clearTimeout(temporizadorZoom);
      temporizadorZoom = null;
    }
    ocultarZoom();
  }

  // Decide si la tarjeta ampliada era la primera del turno o la segunda,
  // y en ese caso resuelve si forman pareja
  function resolverSeleccion(card) {
    if (!primeraCard) {
      primeraCard = card;
      tableroBloqueado = false;
      return;
    }

    segundaCard = card;

    if (esPareja(primeraCard, segundaCard)) {
      procesarParejaCorrecta();
    } else {
      procesarParejaIncorrecta();
    }
  }

  function procesarParejaCorrecta() {
    primeraCard.classList.add("is-matched");
    segundaCard.classList.add("is-matched");
    primeraCard.setAttribute("aria-label", "Pareja encontrada");
    segundaCard.setAttribute("aria-label", "Pareja encontrada");

    parejasEncontradas++;
    actualizarMarcadores();

    primeraCard = null;
    segundaCard = null;
    tableroBloqueado = false;

    if (parejasEncontradas >= PAREJAS_POR_PARTIDA) {
      ganarJuego();
    }
  }

  function procesarParejaIncorrecta() {
    primeraCard.classList.add("is-wrong");
    segundaCard.classList.add("is-wrong");

    cancelarTemporizador();

    temporizadorError = setTimeout(() => {
      ocultarCard(primeraCard);
      ocultarCard(segundaCard);

      primeraCard = null;
      segundaCard = null;
      tableroBloqueado = false;

      oportunidades--;
      actualizarMarcadores();

      if (oportunidades <= 0) {
        perderJuego();
      }

      temporizadorError = null;
    }, TIEMPO_MOSTRAR_ERROR);
  }

  function cancelarTemporizador() {
    if (temporizadorError) {
      clearTimeout(temporizadorError);
      temporizadorError = null;
    }
  }

  // ------------------------ Fin de partida -------------------------

  function ganarJuego() {
    tableroBloqueado = true;
    mostrarMensaje(
      "🧠🔥 ¡Cerebro en modo campeón!",
      "¡Encontraste las 8 parejas! 🏆\n\n" +
        "🥗 Come sano.\n" +
        "🏃 Haz deporte.\n" +
        "😌 Menos estrés, más vida.\n" +
        "😂 ¡Y disfruta cada momento!\n\n" +
        "💚 Gracias por tu confianza en OMNILIFE.\n" +
        "🇵🇪 ¡Y gracias por visitar TodoLifePerú!"
    );
  }

  function perderJuego() {
    tableroBloqueado = true;
    mostrarMensaje(
      "😅 ¡Se acabaron tus oportunidades!",
      "Esta vez la memoria te jugó una mala pasada.\n\n" +
        "💪 No te rindas. ¡Vuelve a intentarlo!\n\n" +
        "💚 Gracias por visitar TodoLifePerú."
    );
  }

  function mostrarMensaje(titulo, texto) {
    messageTitle.textContent = titulo;
    messageText.textContent = texto;
    gameMessage.hidden = false;
  }

  function ocultarMensaje() {
    gameMessage.hidden = true;
  }

  // ------------------------ Reinicio / arranque -------------------------

  function iniciarPartida() {
    cancelarTemporizador();
    cancelarZoom();

    oportunidades = OPORTUNIDADES_INICIALES;
    parejasEncontradas = 0;
    primeraCard = null;
    segundaCard = null;
    tableroBloqueado = false;

    ocultarMensaje();
    actualizarMarcadores();
    crearTablero();
  }

  restartBtn.addEventListener("click", iniciarPartida);

  iniciarPartida();
})();