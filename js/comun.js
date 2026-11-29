// =====================================================================
// comun.js — lo que usan TODAS las páginas: estado guardado, avisos,
// diálogo de confirmación, accesibilidad, lectura en voz, menú y modo prueba.
// Cada página carga después su propio archivo (panel.js, verificar.js…).
// =====================================================================

function $(selector) {
  return document.querySelector(selector);
}

// ---------- Estado guardado (se comparte entre páginas con localStorage) ----------

const CLAVE_GUARDADO = "tuku-demo";

function leerGuardado() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_GUARDADO));
  } catch (error) {
    return null;
  }
}

function guardar() {
  try {
    localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(estado));
  } catch (error) {

  }
}

const datosIniciales = JSON.parse(JSON.stringify(DATOS.inicial));
const guardado = leerGuardado();
// Lo guardado pisa los valores por defecto; lo que falta se completa.
let estado = Object.assign({}, datosIniciales, guardado);
// Primera visita: respetar si el sistema ya pide alto contraste.
if (guardado === null && window.matchMedia) {
  estado.hc = matchMedia("(prefers-contrast: more)").matches;
}

// ---------- Avisos y errores ----------

let temporizadorAviso;

function mostrarAviso(mensaje) {
  const aviso = $("#toast");
  aviso.textContent = mensaje;
  aviso.classList.add("on");
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(function () {
    aviso.classList.remove("on");
  }, 8000 + mensaje.length * 60); // los mensajes largos necesitan más tiempo de lectura
}

function avisarCambio(cambio) {
  if (estado.fam.length > 0) {
    mostrarAviso(`Aviso simulado a ${estado.fam[0]}: ${cambio}.`);
  } else {
    mostrarAviso(`Cambio registrado: ${cambio}.`);
  }
}

function marcarError(idCampo, mensaje) {
  const campo = $("#" + idCampo);
  $("#e-" + idCampo).textContent = mensaje;
  campo.setAttribute("aria-invalid", mensaje !== "" ? "true" : "false");
  return mensaje !== "";
}

function enfocarPrimerError(formulario) {
  const primero = formulario.querySelector("[aria-invalid=true]");
  if (primero) {
    primero.focus();
  }
}

// ---------- Confirmación sin límite de tiempo (WCAG 2.2.1) ----------
// `foco` puede ser un elemento o una función que lo devuelva, para cuando la
// acción redibuja el botón original.

const dialogo = $("#dlg");
let confirmacion = null;

function confirmar(pregunta, textoSi, accion, foco, alCancelar) {
  $("#dlgT").textContent = pregunta;
  $("#dlgSi").textContent = textoSi;
  confirmacion = { accion: accion, foco: foco, alCancelar: alCancelar, ok: false };
  dialogo.showModal();
}

$("#dlgSi").onclick = function () {
  confirmacion.ok = true;
  dialogo.close();
};

$("#dlgNo").onclick = function () {
  dialogo.close();
};

dialogo.onclose = function () {
  const c = confirmacion;
  confirmacion = null;
  if (!c) {
    return;
  }
  if (c.ok) {
    c.accion();
  } else if (c.alCancelar) {
    c.alCancelar();
  }
  const destino = typeof c.foco === "function" ? c.foco() : c.foco;
  if (destino && (!document.activeElement || document.activeElement === document.body)) {
    destino.focus();
  }
};

// ---------- Utilidades ----------

function escapar(texto) {
  return texto
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const FORMATO_SOLES = new Intl.NumberFormat("es-PE", { useGrouping: "always" });

function soles(monto) {
  return "S/ " + FORMATO_SOLES.format(monto);
}

// Ícono del sprite SVG de la página; decorativo, oculto al lector de pantalla.
function icono(id) {
  return `<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`;
}

// ---------- Accesibilidad: tamaño de texto y alto contraste ----------

function aplicarAccesibilidad() {
  document.documentElement.classList.toggle("big", estado.tam === 1);
  document.documentElement.classList.toggle("xl", estado.tam === 2);
  document.documentElement.classList.toggle("hc", estado.hc);
  for (const boton of document.querySelectorAll(".tam .btn")) {
    boton.setAttribute("aria-pressed", Number(boton.dataset.t) === estado.tam);
  }
  $("#bHc").setAttribute("aria-pressed", estado.hc);
}

function elegirTamano(boton) {
  estado.tam = Number(boton.dataset.t);
  guardar();
  aplicarAccesibilidad();
}

function alternarAltoContraste() {
  estado.hc = !estado.hc;
  guardar();
  aplicarAccesibilidad();
}

for (const botonTamano of document.querySelectorAll(".tam .btn")) {
  botonTamano.onclick = function () {
    elegirTamano(botonTamano);
  };
}
$("#bHc").onclick = alternarAltoContraste;

$("#reset").onclick = function () {
  confirmar("¿Reiniciar la demostración? Se borrarán los cambios que hiciste.", "Sí, reiniciar", function () {
    try {
      localStorage.removeItem(CLAVE_GUARDADO);
    } catch (error) {

    }
    location.reload();
  });
};

// ---------- Lectura en voz alta ----------
// Mientras lee, el botón pasa a "Detener"; al volver a pulsarlo se corta la lectura.

let botonLeyendo = null;

function restaurarBotonDeVoz() {
  if (!botonLeyendo) {
    return;
  }
  botonLeyendo.innerHTML = botonLeyendo.dataset.html;
  botonLeyendo.setAttribute("aria-label", botonLeyendo.dataset.label);
  botonLeyendo = null;
}

function detenerLectura() {
  if ("speechSynthesis" in window) {
    speechSynthesis.cancel();
  }
  restaurarBotonDeVoz();
}

function leerEnVoz(boton) {
  if (!("speechSynthesis" in window)) {
    mostrarAviso("Tu navegador no tiene lectura en voz alta.");
    return;
  }
  const eraEste = botonLeyendo === boton;
  detenerLectura();
  if (eraEste) {
    return;
  }

  // innerText separa párrafos; "S/ 1,850" se lee como "1,850 soles".
  const texto = $("#" + boton.dataset.leer).innerText.replace(/S\/\s?([\d,]+)/g, "$1 soles");
  const lectura = new SpeechSynthesisUtterance(texto);
  lectura.lang = "es-PE";
  lectura.onend = lectura.onerror = function () {
    if (botonLeyendo === boton) {
      restaurarBotonDeVoz();
    }
  };

  boton.dataset.html = boton.innerHTML;
  boton.dataset.label = boton.getAttribute("aria-label");
  boton.innerHTML = icono("i-stop") + " Detener";
  boton.setAttribute("aria-label", "Detener la lectura");
  botonLeyendo = boton;
  speechSynthesis.speak(lectura);
}

function activarBotonesDeVoz() {
  const botones = document.querySelectorAll("[data-leer]");
  for (const boton of botones) {
    boton.onclick = function () {
      leerEnVoz(boton);
    };
  }
}

// ---------- Menú: cada rol ve solo las páginas que le sirven ----------

const PAGINAS = [
  { archivo: "index.html", nombre: "Inicio", vistas: ["am", "fa", "an"] },
  { archivo: "mi-panel.html", nombre: "Mi panel", vistas: ["am"] },
  { archivo: "verificar.html", nombre: "¿Es real?", vistas: ["am"] },
  { archivo: "aprender.html", nombre: "Aprender", vistas: ["am", "fa"] },
  { archivo: "configuracion.html", nombre: "Configuración", vistas: ["am"] },
  { archivo: "registro.html", nombre: "Registro", vistas: ["am"] },
  { archivo: "familia.html", nombre: "Mi familia", vistas: ["fa"] },
  { archivo: "analista.html", nombre: "Vista del analista", vistas: ["an"] }
];

// Cada página dice su rol en <body data-vista="…">; "Inicio" y "Aprender" no cambian el rol.
if (document.body.dataset.vista) {
  estado.vista = document.body.dataset.vista;
  guardar();
}

function dibujarMenu() {
  const actual = location.pathname.split("/").pop() || "index.html";
  const sufijo = location.search.includes("prueba") ? "?prueba" : "";
  let html = "";
  for (const pagina of PAGINAS) {
    const esActual = pagina.archivo === actual;
    if (esActual || pagina.vistas.includes(estado.vista)) {
      const marca = esActual ? ' aria-current="page"' : "";
      html += `<li><a href="${pagina.archivo}${sufijo}"${marca}>${pagina.nombre}</a></li>`;
    }
  }
  $("#menu").innerHTML = html;
}

// ---------- Modo prueba (agregar ?prueba a la dirección) ----------
// Cronómetro para sesiones de usabilidad. Guarda en sessionStorage para
// seguir contando aunque la persona cambie de página.

function leerSesion(clave) {
  try {
    return JSON.parse(sessionStorage.getItem("tuku-prueba-" + clave));
  } catch (error) {
    return null;
  }
}

function guardarSesion(clave, valor) {
  try {
    sessionStorage.setItem("tuku-prueba-" + clave, JSON.stringify(valor));
  } catch (error) {

  }
}

function iniciarModoPrueba() {
  const tareas = ["Responder la alerta", "Revisar un mensaje sospechoso", "Cambiar lo que ve mi familiar"];
  let opciones = "";
  for (const tarea of tareas) {
    opciones += `<option>${tarea}</option>`;
  }
  const barra = document.createElement("aside");
  barra.className = "prueba";
  barra.setAttribute("aria-label", "Modo prueba de usabilidad");
  barra.innerHTML =
    '<p><b>Modo prueba</b> (solo para quien modera la sesión)</p>' +
    `<label for="tarea">Tarea</label><select id="tarea">${opciones}</select>` +
    '<button class="btn" id="bCron" type="button">Iniciar</button> <span id="cron" role="timer">0:00</span>' +
    '<ul class="lista" id="tiempos"></ul>' +
    '<button class="btn s" id="bCopiaT" type="button">Copiar tiempos</button><p id="okT" role="status"></p>';
  $(".demo").after(barra);

  let inicio = leerSesion("inicio");
  let reloj = null;
  const resultados = leerSesion("resultados") || [];

  function formato(ms) {
    const total = Math.floor(ms / 1000);
    return Math.floor(total / 60) + ":" + String(total % 60).padStart(2, "0");
  }

  function dibujarTiempos() {
    $("#tiempos").innerHTML = resultados.map(function (r) { return "<li>" + r + "</li>"; }).join("");
  }

  function arrancarReloj() {
    $("#bCron").textContent = "Detener";
    reloj = setInterval(function () {
      $("#cron").textContent = formato(Date.now() - inicio);
    }, 1000);
  }

  $("#bCron").onclick = function () {
    if (inicio === null) {
      inicio = Date.now();
      guardarSesion("inicio", inicio);
      arrancarReloj();
    } else {
      clearInterval(reloj);
      resultados.push($("#tarea").value + ": " + formato(Date.now() - inicio));
      guardarSesion("resultados", resultados);
      dibujarTiempos();
      inicio = null;
      guardarSesion("inicio", null);
      $("#bCron").textContent = "Iniciar";
      $("#cron").textContent = "0:00";
    }
  };

  $("#bCopiaT").onclick = async function () {
    try {
      await navigator.clipboard.writeText(resultados.join("\n"));
      $("#okT").textContent = "Tiempos copiados.";
    } catch (error) {
      $("#okT").textContent = "No se pudo copiar: anótalos a mano.";
    }
  };

  dibujarTiempos();
  if (inicio !== null) {
    arrancarReloj();
  }
}

// ---------- Arranque común ----------

aplicarAccesibilidad();
activarBotonesDeVoz();
dibujarMenu();
if (location.search.includes("prueba")) {
  iniciarModoPrueba();
}
