/* ============================================================================
   TUKU - Landing page: interacciones (main.js)

   Cómo está organizado este archivo, de arriba hacia abajo:
     1. Herramientas base          (atajo $, estado guardado, avisos, errores)
     2. Accesibilidad              (HU-045, HU-046)
     3. Registro, identidad y sesión (HU-001, 002, 003, 004, 006, 019)
     4. Alerta e historial         (HU-007, 008, 009, 010, 011, 012)
     5. Vista del analista         (HU-039, 040, 041, 042)
     6. Mi familia                 (HU-022, 023, 024, 028)
     7. Configuración              (HU-013, 015, 017, 020)
     8. ¿Es real? y reporte        (HU-029, 030, 032)
     9. Contenido educativo        (apoya a las HU-029 y HU-030)
    10. Pestañas por rol y arranque

   Los datos de ejemplo están en data.js (objeto DATOS). Aquí solo está la lógica.
   Todo es simulado: no hay servidor ni base de datos.
   ============================================================================ */


/* ---------- 1. HERRAMIENTAS BASE ---------- */

// Atajo: $("#alerta") equivale a document.querySelector("#alerta").
function $(selector) {
  return document.querySelector(selector);
}

// "estado" guarda todo lo que el usuario cambia (alertas, familiares, umbral, etc.).
// Si el navegador ya tenía datos guardados (localStorage) los usa; si no, parte de los datos de ejemplo.
const CLAVE_GUARDADO = "tuku-demo";

function leerGuardado() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_GUARDADO));
  } catch (error) {
    return null; // el navegador no permite guardar: la demo funciona igual, sin recordar
  }
}

function guardar() {
  try {
    localStorage.setItem(CLAVE_GUARDADO, JSON.stringify(estado));
  } catch (error) {
    // sin almacenamiento disponible: no pasa nada
  }
}

// JSON.parse(JSON.stringify(...)) hace una copia, para no modificar los datos originales de data.js.
const datosIniciales = JSON.parse(JSON.stringify(DATOS.inicial));
let estado = leerGuardado() || datosIniciales;

// Si lo guardado viene de una versión anterior, se completan los datos nuevos que falten.
for (const clave in datosIniciales) {
  if (estado[clave] === undefined) {
    estado[clave] = datosIniciales[clave];
  }
}

// Aviso emergente (toast) que se oculta solo a los 4,5 segundos.
let temporizadorAviso;

function mostrarAviso(mensaje) {
  const aviso = $("#toast");
  aviso.textContent = mensaje;
  aviso.classList.add("on");
  clearTimeout(temporizadorAviso);
  temporizadorAviso = setTimeout(function () {
    aviso.classList.remove("on");
  }, 4500);
}

// HU-020: cada cambio de configuración avisa al familiar (aviso simulado).
function avisarCambio(cambio) {
  if (estado.fam.length > 0) {
    mostrarAviso(`Aviso simulado a ${estado.fam[0]}: ${cambio}.`);
  } else {
    mostrarAviso(`Cambio registrado: ${cambio}.`);
  }
}

// Muestra (o limpia) el mensaje de error de un campo. Devuelve true si hay error.
function marcarError(idCampo, mensaje) {
  const campo = $("#" + idCampo);
  $("#e-" + idCampo).textContent = mensaje;
  campo.setAttribute("aria-invalid", mensaje !== "" ? "true" : "false");
  campo.setAttribute("aria-describedby", "e-" + idCampo);
  return mensaje !== "";
}

// Acciones delicadas: el primer clic pide confirmación ("¿Confirmas?") y el segundo la ejecuta.
// Si no se confirma en 4 segundos, el botón recupera su texto.
function confirmarConDobleClic(boton, accion) {
  if (boton.dataset.esperando === "si") {
    // Segundo clic: confirmado
    boton.textContent = boton.dataset.textoOriginal;
    delete boton.dataset.esperando;
    accion();
    return;
  }
  // Primer clic: pedir confirmación
  boton.dataset.textoOriginal = boton.textContent;
  boton.dataset.esperando = "si";
  boton.textContent = "¿Confirmas?";
  setTimeout(function () {
    if (boton.dataset.esperando === "si") {
      delete boton.dataset.esperando;
      boton.textContent = boton.dataset.textoOriginal;
    }
  }, 4000);
}

// Íconos en SVG (dibujos en código). Se usan al crear botones nuevos desde JavaScript.
const ICONO_VOZ = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const ICONO_ALERTA = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 2 21h20L12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10v5M12 18v.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const ICONO_TELEFONO = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" fill="currentColor"/></svg>';

// Seguridad: antes de insertar en la página un texto escrito por el usuario, se neutralizan los símbolos de HTML.
function escapar(texto) {
  return texto
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}


/* ---------- 2. ACCESIBILIDAD (HU-045, HU-046) ---------- */

// Agregar la clase "big" o "hc" al <html> cambia las variables del CSS,
// y por eso toda la página cambia de tamaño o de contraste a la vez.
function aplicarAccesibilidad() {
  document.documentElement.classList.toggle("big", estado.big);
  document.documentElement.classList.toggle("hc", estado.hc);
  $("#bBig").setAttribute("aria-pressed", estado.big);
  $("#bHc").setAttribute("aria-pressed", estado.hc);
}

function alternarTextoGrande() {
  estado.big = !estado.big;
  guardar();
  aplicarAccesibilidad();
}

function alternarAltoContraste() {
  estado.hc = !estado.hc;
  guardar();
  aplicarAccesibilidad();
}

$("#bBig").onclick = alternarTextoGrande;
$("#bHc").onclick = alternarAltoContraste;

// Botón "Reiniciar demo": borra lo guardado y recarga la página.
$("#reset").onclick = function () {
  try {
    localStorage.removeItem(CLAVE_GUARDADO);
  } catch (error) {
    // nada que borrar
  }
  location.reload();
};

// HU-046: lectura en voz alta con la voz en español que tenga el dispositivo.
function leerEnVoz(idTexto) {
  if (!("speechSynthesis" in window)) {
    mostrarAviso("Tu navegador no tiene lectura en voz alta.");
    return;
  }
  speechSynthesis.cancel(); // si ya estaba leyendo, empieza de nuevo
  const lectura = new SpeechSynthesisUtterance($("#" + idTexto).textContent);
  lectura.lang = "es-PE";
  speechSynthesis.speak(lectura);
}

// Cada botón con data-leer="id" lee el texto de ese elemento.
// Se vuelve a llamar cuando aparecen botones nuevos (consejos y resultado del verificador).
function activarBotonesDeVoz() {
  const botones = document.querySelectorAll("[data-leer]");
  for (const boton of botones) {
    boton.onclick = function () {
      leerEnVoz(boton.dataset.leer);
    };
  }
}


/* ---------- 3. REGISTRO, IDENTIDAD, CONSENTIMIENTO Y SESIÓN (HU-001, 002, 003, 004, 006, 019) ---------- */

// Devuelve true si el texto tiene solo números (0 a 9).
function esSoloDigitos(texto) {
  if (texto === "") {
    return false;
  }
  for (const letra of texto) {
    if (!"0123456789".includes(letra)) {
      return false;
    }
  }
  return true;
}

// HU-001: validar el formulario de registro.
function validarRegistro(evento) {
  evento.preventDefault(); // evita que la página se recargue al enviar

  const nombre = $("#nom").value.trim();
  const celular = $("#cel").value.trim();
  const correo = $("#cor").value.trim();

  const celularValido = celular.length === 9 && celular[0] === "9" && esSoloDigitos(celular);
  // type="email" hace que el navegador revise el formato; además exigimos que tenga un punto.
  const correoValido = correo !== "" && $("#cor").checkValidity() && correo.includes(".");

  const errorNombre = marcarError("nom", nombre.length < 5 ? "Escribe tu nombre completo." : "");
  const errorCelular = marcarError("cel", celularValido ? "" : "Ingresa un celular de 9 dígitos que empiece con 9.");
  const errorCorreo = marcarError("cor", correoValido ? "" : "Ingresa un correo válido, por ejemplo nombre@correo.com.");

  if (errorNombre || errorCelular || errorCorreo) {
    $("#okReg").textContent = "Revisa los campos marcados.";
  } else {
    $("#okReg").textContent = "Listo. Tu registro de prueba fue creado.";
  }
}

$("#fReg").onsubmit = validarRegistro;

// HU-003: generar un código de invitación para un familiar.
function generarInvitacion() {
  const nombre = $("#fam").value.trim();
  if (nombre === "") {
    $("#inv").textContent = "Escribe el nombre del familiar.";
    return;
  }
  const numero = Math.floor(1000 + Math.random() * 9000); // número de 4 cifras
  $("#inv").textContent = "Código para " + nombre + ": TUKU-" + numero;
}

$("#bInv").onclick = generarInvitacion;

// HU-004: el botón "Aceptar rol" solo se habilita al marcar la casilla.
$("#rol").onchange = function () {
  $("#bRol").disabled = !$("#rol").checked;
};

$("#bRol").onclick = function () {
  estado.rol = true;
  guardar();
  mostrarAviso("Aceptaste el rol de acompañante.");
};

// HU-019: consentimiento (simulado) para compartir datos con el banco; se puede revocar.
function dibujarConsentimiento() {
  $("#bCons").textContent = estado.consent ? "Revocar autorización" : "Autorizar";
  $("#bCons").setAttribute("aria-pressed", estado.consent);
}

function alternarConsentimiento() {
  estado.consent = !estado.consent;
  guardar();
  dibujarConsentimiento();
  if (estado.consent) {
    mostrarAviso("Autorizaste compartir movimientos (simulado).");
  } else {
    mostrarAviso("Revocaste la autorización.");
  }
}

$("#bCons").onclick = alternarConsentimiento;

// HU-002: verificación de identidad simplificada.
// En la demo, el "código" aparece en pantalla; en un servicio real llegaría por SMS.
let codigoEnviado = "";

function dniEsValido(dni) {
  return dni.length === 8 && esSoloDigitos(dni);
}

function enviarCodigo() {
  const dni = $("#dni").value.trim();
  const hayError = marcarError("dni", dniEsValido(dni) ? "" : "Escribe un DNI de 8 dígitos.");
  if (hayError) {
    return;
  }
  codigoEnviado = String(Math.floor(1000 + Math.random() * 9000)); // número de 4 cifras
  $("#codMsg").textContent = "Código de ejemplo: " + codigoEnviado + " (en un servicio real llegaría por SMS).";
}

function verificarIdentidad(evento) {
  evento.preventDefault();
  const dni = $("#dni").value.trim();
  const codigo = $("#cod").value.trim();

  let mensajeCodigo = "";
  if (codigoEnviado === "") {
    mensajeCodigo = "Primero presiona «Enviar código».";
  } else if (codigo !== codigoEnviado) {
    mensajeCodigo = "El código no coincide. Revísalo e inténtalo de nuevo.";
  }

  const errorDni = marcarError("dni", dniEsValido(dni) ? "" : "Escribe un DNI de 8 dígitos.");
  const errorCodigo = marcarError("cod", mensajeCodigo);

  if (errorDni || errorCodigo) {
    $("#okVer").textContent = "Revisa los campos marcados.";
    return;
  }
  estado.verif = true;
  guardar();
  dibujarVerificacion();
}

function dibujarVerificacion() {
  $("#okVer").textContent = estado.verif ? "Identidad verificada." : "";
}

$("#bCod").onclick = enviarCodigo;
$("#fVer").onsubmit = verificarIdentidad;

$("#bAyuda").onclick = function () {
  $("#ayuda").textContent =
    "Llama a la línea de asistencia (número de ejemplo: 01 000 0000). Un agente te guiará paso a paso.";
};

// HU-006: cierre de sesión con confirmación. Al cerrar, se oculta el contenido y queda la portada.
let sesionAbierta = true;

function dibujarSesion() {
  $("#app").hidden = !sesionAbierta;
  $("#cerrada").hidden = sesionAbierta;
  $("#bSes").hidden = !sesionAbierta;
}

function cerrarSesion() {
  confirmarConDobleClic($("#bSes"), function () {
    sesionAbierta = false;
    dibujarSesion();
    mostrarAviso("Sesión cerrada.");
    window.scrollTo(0, 0);
    $("#bVolver").focus();
  });
}

$("#bSes").onclick = cerrarSesion;

$("#bVolver").onclick = function () {
  sesionAbierta = true;
  dibujarSesion();
};


/* ---------- 4. ALERTA E HISTORIAL (HU-007, 008, 009, 010, 011, 012) ---------- */

// Devuelve la primera alerta con estado "pendiente" (o undefined si no hay).
function buscarAlertaPendiente() {
  for (const alerta of estado.alertas) {
    if (alerta.estado === "pendiente") {
      return alerta;
    }
  }
  return undefined;
}

// HU-007: mostrar la alerta pendiente (o avisar que no hay).
function dibujarAlerta() {
  const alerta = buscarAlertaPendiente();
  const hayAlerta = alerta !== undefined;

  $("#bSi").hidden = !hayAlerta;
  $("#bNo").hidden = !hayAlerta;

  if (hayAlerta) {
    $("#aTxt").textContent =
      `Se intentó una operación de S/ ${alerta.monto} hacia «${alerta.destino}» el ${alerta.fecha}. ` +
      `Motivo: ${alerta.motivo}. ¿Fuiste tú?`;
  } else {
    $("#aTxt").textContent = "No tienes alertas pendientes.";
  }

  // Todo lo que depende de las alertas se vuelve a dibujar para que quede coherente.
  dibujarHistorial();
  dibujarResumen();
  dibujarAvisos();
  dibujarCola();
}

// HU-008 y HU-009: responder la alerta ("resuelta" = fui yo, "reportada" = no fui yo).
function responderAlerta(nuevoEstado) {
  const alerta = buscarAlertaPendiente();
  if (!alerta) {
    return;
  }
  alerta.estado = nuevoEstado;
  alerta.hora = new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });

  if (nuevoEstado === "resuelta") {
    $("#aEst").textContent = `Operación confirmada a las ${alerta.hora}. Gracias.`;
  } else {
    let mensaje = `Reportada como fraude a las ${alerta.hora}. `;
    if (estado.pausa !== "0") {
      mensaje += "El acompañamiento está en pausa: no se avisó a tu familiar.";
    } else {
      mensaje += "Se avisó a tu familiar (simulado).";
      // HU-011: el aviso también aparece en el panel del familiar (sin monto ni destino).
      estado.notifs.unshift({ texto: "Alerta de riesgo: operación no reconocida", hora: alerta.hora });
    }
    $("#aEst").textContent = mensaje;
  }

  guardar();
  dibujarAlerta();
}

$("#bSi").onclick = function () {
  responderAlerta("resuelta");
};

$("#bNo").onclick = function () {
  responderAlerta("reportada");
};

// HU-010: historial de alertas con filtro.
function dibujarHistorial() {
  const filtro = $("#fil").value;
  let html = "";
  for (const alerta of estado.alertas) {
    if (filtro === "todas" || alerta.estado === filtro) {
      html += `<li><b>S/ ${alerta.monto}</b> · ${alerta.destino} · ${alerta.fecha} ` +
        `<span class="tag ${alerta.estado}">${alerta.estado}</span></li>`;
    }
  }
  if (html === "") {
    html = "<li>No hay alertas con ese filtro.</li>";
  }
  $("#hist").innerHTML = html;
}

$("#fil").onchange = dibujarHistorial;

// HU-011: avisos de riesgo que ve el familiar, con botón para llamar.
function dibujarAvisos() {
  let html = "";
  for (const aviso of estado.notifs) {
    html += `<li><b>${aviso.texto}</b> <span class="hora">${aviso.hora}</span><br>` +
      `<a class="btn s" href="tel:+51999999999">${ICONO_TELEFONO} Llamar ahora</a></li>`;
  }
  if (html === "") {
    html = "<li>Sin avisos nuevos.</li>";
  }
  $("#lAvisos").innerHTML = html;
}

// HU-012: resumen para el familiar (sin montos ni detalle de gastos).
function dibujarResumen() {
  let pendientes = 0;
  for (const alerta of estado.alertas) {
    if (alerta.estado === "pendiente") {
      pendientes++;
    }
  }
  let texto = "Sin alertas críticas pendientes.";
  if (pendientes > 0) {
    texto = `${pendientes} alerta pendiente de respuesta.`;
  }
  if (estado.pausa !== "0") {
    texto += ` Acompañamiento en pausa por ${estado.pausa} h.`;
  }
  $("#resumen").textContent = texto;
}


/* ---------- 5. VISTA DEL ANALISTA (HU-039, 040, 041, 042) ---------- */

const NIVELES_RIESGO = ["", "Bajo", "Medio", "Alto"]; // la posición en la lista = el nivel (1, 2 o 3)

// Orden de la cola: primero el de mayor riesgo; si empatan, el que lleva más tiempo esperando.
function compararCasos(a, b) {
  if (a.riesgo !== b.riesgo) {
    return b.riesgo - a.riesgo;
  }
  return b.min - a.min;
}

// HU-039: dibujar la tabla de casos, ordenada.
function dibujarCola() {
  estado.cola.sort(compararCasos);

  let filas = "";
  for (const caso of estado.cola) {
    // Los casos de adultos mayores se resaltan con una etiqueta y un borde (no solo con color).
    const clase = caso.am ? ' class="am"' : "";
    const etiqueta = caso.am ? '<span class="tag am">Adulto mayor</span> ' : "";
    filas +=
      `<tr${clase}>` +
      `<td>${etiqueta}${caso.caso}</td>` +
      `<td>${NIVELES_RIESGO[caso.riesgo]}</td>` +
      `<td>${caso.min} min</td>` +
      `<td>${caso.estado}</td>` +
      `<td>` +
      `<button class="btn s" type="button" data-a="b" data-hu="040" data-i="${caso.id}">Bloquear</button>` +
      `<button class="btn s" type="button" data-a="e" data-hu="041" data-i="${caso.id}">Escalar</button>` +
      `<button class="btn s" type="button" data-a="f" data-hu="042" data-i="${caso.id}">Falso positivo</button>` +
      `</td></tr>`;
  }
  $("#cola").innerHTML = filas;

  // Los botones se acaban de crear: ahora se les asigna su clic.
  const botones = $("#cola").querySelectorAll("button");
  for (const boton of botones) {
    boton.onclick = function () {
      ejecutarAccionDeCola(boton);
    };
  }
}

// Busca el caso del botón y llama a la acción que corresponde.
function ejecutarAccionDeCola(boton) {
  const id = Number(boton.dataset.i);
  let caso = null;
  for (const c of estado.cola) {
    if (c.id === id) {
      caso = c;
    }
  }
  if (boton.dataset.a === "b") {
    bloquearCaso(boton, caso);
  }
  if (boton.dataset.a === "e") {
    escalarCaso(caso);
  }
  if (boton.dataset.a === "f") {
    marcarFalsoPositivo(caso);
  }
}

// HU-040: bloqueo (simulado) con doble confirmación.
function bloquearCaso(boton, caso) {
  confirmarConDobleClic(boton, function () {
    caso.estado = "bloqueado";
    mostrarAviso("Canal bloqueado (simulación del banco).");
    guardar();
    dibujarCola();
  });
}

// HU-041: avisar al familiar vinculado (si no hay ninguno, lo informa).
function escalarCaso(caso) {
  if (estado.fam.length === 0) {
    mostrarAviso("No hay familiar autorizado para recibir el aviso.");
    return;
  }
  caso.estado = "escalado";
  mostrarAviso(`Se avisó a ${estado.fam[0]} (simulado).`);
  guardar();
  dibujarCola();
}

// HU-042: marcar falso positivo; exige elegir antes una causa.
function marcarFalsoPositivo(caso) {
  const causa = $("#cau").value;
  if (causa === "") {
    mostrarAviso("Elige primero la causa del falso positivo.");
    return;
  }
  caso.estado = "falso positivo: " + causa;
  guardar();
  dibujarCola();
}


/* ---------- 6. MI FAMILIA (HU-022, 023, 024, 028) ---------- */

// HU-022: marcar seguimiento y guardar una nota.
function guardarSeguimiento() {
  estado.seg = $("#seg").checked;
  estado.nota = $("#nota").value.trim();
  guardar();
  mostrarAviso(estado.seg ? "Seguimiento registrado." : "Nota guardada.");
}

$("#bNota").onclick = guardarSeguimiento;

// HU-023: plantillas de mensaje (de data.js) que el familiar puede editar y copiar.
function cargarPlantillas() {
  let opciones = "";
  for (let i = 0; i < DATOS.plantillas.length; i++) {
    opciones += `<option value="${i}">${DATOS.plantillas[i].t}</option>`;
  }
  $("#plan").innerHTML = opciones;
  mostrarPlantilla();
}

function mostrarPlantilla() {
  $("#msg").value = DATOS.plantillas[$("#plan").value].m;
}

// "async/await": se espera a que el navegador termine de copiar al portapapeles.
async function copiarMensaje() {
  try {
    await navigator.clipboard.writeText($("#msg").value);
    mostrarAviso("Mensaje copiado.");
  } catch (error) {
    $("#msg").select();
    mostrarAviso("Selecciona el texto y cópialo.");
  }
}

$("#plan").onchange = mostrarPlantilla;
$("#bCopia").onclick = copiarMensaje;

// HU-024: solicitud de autorización de emergencia (simulada), con doble confirmación.
function solicitarEmergencia() {
  confirmarConDobleClic($("#bEmer"), function () {
    $("#emer").textContent = "Solicitud enviada. El titular debe autorizarla para que puedas actuar (simulación).";
    avisarCambio("solicitud de autorización de emergencia");
  });
}

// HU-028: salir del rol de acompañante, con doble confirmación.
function salirDelRol() {
  confirmarConDobleClic($("#bSalir"), function () {
    estado.rol = false;
    guardar();
    mostrarAviso("Saliste del rol de acompañante. Se avisó al titular (simulado).");
  });
}

$("#bEmer").onclick = solicitarEmergencia;
$("#bSalir").onclick = salirDelRol;


/* ---------- 7. CONFIGURACIÓN (HU-013, 015, 017, 020; la pausa apoya a HU-011) ---------- */

// HU-013: lista de familiares (máximo 2).
function dibujarFamiliares() {
  let html = "";
  for (let i = 0; i < estado.fam.length; i++) {
    const nombre = escapar(estado.fam[i]);
    html += `<li>${nombre} <button class="btn s" type="button" data-i="${i}" aria-label="Quitar a ${nombre}">Quitar</button></li>`;
  }
  if (html === "") {
    html = "<li>Sin familiares vinculados.</li>";
  }
  $("#lFam").innerHTML = html;

  // Los botones "Quitar" se acaban de crear: ahora se les asigna su clic.
  const botones = $("#lFam").querySelectorAll("button");
  for (const boton of botones) {
    boton.onclick = function () {
      quitarFamiliar(boton);
    };
  }
}

function agregarFamiliar() {
  const nombre = $("#nFam").value.trim();
  const mensajeError = $("#eFam");
  mensajeError.textContent = "";

  if (nombre === "") {
    mensajeError.textContent = "Escribe el nombre del familiar.";
    return;
  }
  if (estado.fam.length >= 2) {
    mensajeError.textContent = "Máximo 2 familiares. Quita uno antes de agregar otro.";
    return;
  }
  estado.fam.push(nombre);
  $("#nFam").value = "";
  guardar();
  dibujarFamiliares();
  avisarCambio("familiar agregado");
}

function quitarFamiliar(boton) {
  confirmarConDobleClic(boton, function () {
    const quitado = estado.fam.splice(Number(boton.dataset.i), 1)[0];
    guardar();
    dibujarFamiliares();
    mostrarAviso(`Se quitó a ${quitado} y se le avisó (simulado).`);
  });
}

$("#bAdd").onclick = agregarFamiliar;

// HU-015: umbral de monto. "oninput" actualiza el ejemplo mientras se arrastra;
// "onchange" guarda y avisa solo cuando se suelta el control.
function dibujarUmbral() {
  $("#oUmb").textContent = estado.umb;
  const monto = estado.alertas[0].monto;
  const resultado = monto >= estado.umb ? "sí" : "no";
  $("#exUmb").textContent = `Ejemplo: una operación de S/ ${monto} ${resultado} generaría alerta.`;
}

$("#umb").oninput = function () {
  estado.umb = Number($("#umb").value);
  dibujarUmbral();
};

$("#umb").onchange = function () {
  guardar();
  avisarCambio("umbral de alerta cambiado a S/ " + estado.umb);
};

// HU-017: nivel de visibilidad para el familiar.
$("#vis").onchange = function () {
  estado.vis = $("#vis").value;
  guardar();
  avisarCambio("nivel de visibilidad cambiado");
};

// HU-018: pausar el acompañamiento 24 o 72 horas.
function dibujarPausa() {
  if (estado.pausa === "0") {
    $("#ePau").textContent = "";
  } else {
    $("#ePau").textContent = `Acompañamiento en pausa por ${estado.pausa} horas.`;
  }
  dibujarResumen();
}

$("#pau").onchange = function () {
  estado.pausa = $("#pau").value;
  guardar();
  dibujarPausa();
  avisarCambio("pausa del acompañamiento");
};

// Al abrir la página, los controles muestran lo último que se guardó.
function cargarControles() {
  $("#umb").value = estado.umb;
  $("#vis").value = estado.vis;
  $("#pau").value = estado.pausa;
  $("#seg").checked = estado.seg;
  $("#nota").value = estado.nota;
}


/* ---------- 8. ¿ES REAL? Y REPORTE (HU-029, 030, 032) ---------- */

// HU-029 y HU-030: busca en el mensaje las palabras de cada patrón de fraude (lista en data.js).
function analizarMensaje() {
  const mensaje = $("#txt").value.trim();
  const resultado = $("#res");

  if (mensaje === "") {
    resultado.textContent = "Pega primero el mensaje.";
    return;
  }

  const texto = mensaje.toLowerCase(); // minúsculas, para no distinguir mayúsculas
  const detectadas = [];
  for (const patron of DATOS.patrones) {
    for (const palabra of patron.palabras) {
      if (texto.includes(palabra)) {
        detectadas.push(patron);
        break; // con una palabra basta para marcar este patrón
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
    `<div id="resTxt"><p><b>${ICONO_ALERTA} Posible fraude: ${detectadas.length} señal(es).</b></p><ul>${lista}</ul></div>` +
    `<button class="btn s" type="button" data-leer="resTxt">${ICONO_VOZ} Escuchar</button>`;
  activarBotonesDeVoz(); // el botón "Escuchar" es nuevo
}

$("#bAn").onclick = analizarMensaje;

// HU-032: reporte corto de un intento de fraude (aunque no haya pérdida de dinero).
function enviarReporte(evento) {
  evento.preventDefault();
  const falloTipo = marcarError("tip", $("#tip").value === "" ? "Elige el tipo de intento." : "");
  const falloDescripcion = marcarError("des", $("#des").value.trim().length < 10 ? "Cuéntanos un poco más (mínimo 10 letras)." : "");

  if (falloTipo || falloDescripcion) {
    $("#okRep").textContent = "Revisa los campos marcados.";
    return;
  }
  $("#okRep").textContent = "Reporte enviado. Gracias por avisar: no fue tu culpa.";
  avisarCambio("nuevo reporte de intento de fraude");
}

$("#fRep").onsubmit = enviarReporte;


/* ---------- 9. CONTENIDO EDUCATIVO (apoya a las HU-029 y HU-030) ---------- */

function dibujarConsejos() {
  // HU-035: tarjetas con consejos breves y botón de voz.
  let tarjetas = "";
  for (let i = 0; i < DATOS.tips.length; i++) {
    const consejo = DATOS.tips[i];
    tarjetas +=
      `<article class="card"><h3>${consejo.t}</h3><p id="tp${i}">${consejo.d}</p>` +
      `<button class="btn s" type="button" data-leer="tp${i}">${ICONO_VOZ} Escuchar</button></article>`;
  }
  $("#tips").innerHTML = tarjetas;

  // HU-037: pautas para que el familiar converse sin juzgar.
  let pautas = "";
  for (const frase of DATOS.tipsF) {
    pautas += `<li>${frase}</li>`;
  }
  $("#tipsF").innerHTML = pautas;
}


/* ---------- 10. PESTAÑAS POR ROL Y ARRANQUE ---------- */

const pestanas = document.querySelectorAll("[role=tab]"); // adulto mayor, familiar y analista

// Muestra el panel de la pestaña elegida y oculta los demás.
function mostrarPestana(pestanaElegida, enfocar) {
  for (const pestana of pestanas) {
    const activa = pestana === pestanaElegida;
    pestana.setAttribute("aria-selected", activa);
    pestana.tabIndex = activa ? 0 : -1;
    $("#" + pestana.getAttribute("aria-controls")).hidden = !activa;
  }
  if (enfocar) {
    pestanaElegida.focus();
  }
}

// Clic para elegir la pestaña; flechas izquierda y derecha para moverse entre ellas (teclado).
function configurarPestana(pestana, posicion) {
  pestana.onclick = function () {
    mostrarPestana(pestana, false);
  };
  pestana.onkeydown = function (evento) {
    if (evento.key === "ArrowRight") {
      evento.preventDefault();
      mostrarPestana(pestanas[(posicion + 1) % pestanas.length], true);
    }
    if (evento.key === "ArrowLeft") {
      evento.preventDefault();
      mostrarPestana(pestanas[(posicion - 1 + pestanas.length) % pestanas.length], true);
    }
  };
}

for (let i = 0; i < pestanas.length; i++) {
  configurarPestana(pestanas[i], i);
}

// Los enlaces del menú (y el botón de la portada) abren primero el rol que contiene la sección.
const enlaces = document.querySelectorAll(".top nav a, .hero a");
for (const enlace of enlaces) {
  enlace.onclick = function () {
    const seccion = $(enlace.getAttribute("href"));
    const panel = seccion ? seccion.closest("[role=tabpanel]") : null;
    if (panel) {
      mostrarPestana($("#" + panel.getAttribute("aria-labelledby")), false);
    }
  };
}

// Arranque: se dibuja todo con el estado actual.
cargarControles();
cargarPlantillas();
dibujarConsejos();
aplicarAccesibilidad();
dibujarConsentimiento();
dibujarVerificacion();
dibujarSesion();
dibujarAlerta();
dibujarFamiliares();
dibujarUmbral();
dibujarPausa();
mostrarPestana(pestanas[0], false);
activarBotonesDeVoz();
