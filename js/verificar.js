// verificar.js — "¿Es real?": analizar un mensaje y reportar un intento de fraude.

function analizarMensaje() {
  const mensaje = $("#txt").value.trim();
  const resultado = $("#res");

  if (mensaje === "") {
    resultado.textContent = "Pega primero el mensaje.";
    return;
  }

  // El resultado se redibuja: cortar una lectura anterior del análisis.
  detenerLectura();

  const texto = mensaje.toLowerCase();
  const detectadas = [];
  for (const patron of DATOS.patrones) {
    for (const palabra of patron.palabras) {
      if (texto.includes(palabra)) {
        detectadas.push(patron);
        break;
      }
    }
  }

  if (detectadas.length === 0) {
    resultado.innerHTML = "<p>No vimos señales conocidas. Ante la duda, llama al número oficial de tu banco.</p>";
    return;
  }

  let lista = "";
  for (const patron of detectadas) {
    lista += `<li><b>${patron.t}.</b> ${patron.e} <b>Qué hacer:</b> ${patron.a}</li>`;
  }
  resultado.innerHTML =
    `<div id="resTxt"><p class="res-tit">${icono("i-alerta")} <b>Posible fraude: ${detectadas.length} ${detectadas.length === 1 ? "señal" : "señales"}.</b></p><ul>${lista}</ul></div>` +
    `<button class="btn s" type="button" data-leer="resTxt" aria-label="Escuchar el análisis">${icono("i-voz")} Escuchar</button>`;
  activarBotonesDeVoz();
}

$("#bAn").onclick = analizarMensaje;

// Mensajes de ejemplo: rellenan el cuadro y lo analizan al instante.
function dibujarEjemplos() {
  let botones = "";
  for (let i = 0; i < DATOS.ejemplos.length; i++) {
    botones += `<button class="btn s" type="button" data-i="${i}">${DATOS.ejemplos[i].t}</button>`;
  }
  $("#ejemplos").innerHTML = botones;
  for (const boton of $("#ejemplos").querySelectorAll("button")) {
    boton.onclick = function () {
      $("#txt").value = DATOS.ejemplos[Number(boton.dataset.i)].m;
      analizarMensaje();
    };
  }
}

function enviarReporte(evento) {
  evento.preventDefault();
  const falloTipo = marcarError("tip", $("#tip").value === "" ? "Elige el tipo de intento." : "");
  const falloDescripcion = marcarError("des", $("#des").value.trim().length < 10 ? "Cuéntanos un poco más (mínimo 10 letras)." : "");

  if (falloTipo || falloDescripcion) {
    $("#okRep").textContent = "Revisa los campos marcados.";
    enfocarPrimerError($("#fRep"));
    return;
  }
  $("#okRep").textContent = "Reporte enviado. Gracias por avisar: no fue tu culpa.";
  avisarCambio("nuevo reporte de intento de fraude");
}

$("#fRep").onsubmit = enviarReporte;

dibujarEjemplos();
