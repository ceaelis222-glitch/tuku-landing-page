// configuracion.js — familiares, monto de aviso, qué ve la familia y pausa.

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
  const indice = Number(boton.dataset.i);
  confirmar(`¿Quitar a ${estado.fam[indice]}? Dejará de recibir tus alertas.`, "Sí, quitar", function () {
    const quitado = estado.fam.splice(indice, 1)[0];
    guardar();
    dibujarFamiliares();
    mostrarAviso(`Se quitó a ${quitado} y se le avisó (simulado).`);
  }, $("#nFam"));
}

$("#bAdd").onclick = agregarFamiliar;

function dibujarUmbral() {
  const monto = estado.alertas[0].monto;
  const resultado = monto >= estado.umb ? "sí" : "no";
  $("#exUmb").textContent = `Ejemplo: una operación de ${soles(monto)} ${resultado} generaría alerta.`;
}

$("#umb").onchange = function () {
  estado.umb = Number($("#umb").value);
  dibujarUmbral();
  guardar();
  avisarCambio("ahora te avisaremos desde " + soles(estado.umb));
};

// Vista previa de lo que recibe el familiar según lo que el titular decidió compartir.
function dibujarPrevia() {
  let html = `<p class="prev-h">${icono("i-alerta")} <b>Aviso de TUKU</b></p>` +
    "<p>Hay una alerta crítica que necesita atención. Llámale con calma.</p>";
  if (estado.vis === "2") {
    const cuenta = { pendiente: 0, resuelta: 0, reportada: 0 };
    for (const alerta of estado.alertas) {
      cuenta[alerta.estado]++;
    }
    html += `<p><b>Resumen semanal:</b> ${estado.alertas.length} alertas (${cuenta.pendiente} pendiente, ` +
      `${cuenta.resuelta} resuelta, ${cuenta.reportada} reportada).</p>`;
  }
  html += '<p class="prev-nota">Tu familiar no ve montos ni destinos.</p>';
  $("#prevFam").innerHTML = html;
}

$("#vis").onchange = function () {
  estado.vis = $("#vis").value;
  guardar();
  dibujarPrevia();
  avisarCambio("cambiaste lo que puede ver tu familiar");
};

function dibujarPausa() {
  if (estado.pausa === "0") {
    $("#ePau").textContent = "";
  } else {
    $("#ePau").textContent = `Acompañamiento en pausa por ${estado.pausa} horas.`;
  }
}

function aplicarPausa() {
  estado.pausa = $("#pau").value;
  guardar();
  dibujarPausa();
  avisarCambio("pausa del acompañamiento");
}

$("#pau").onchange = function () {
  const horas = $("#pau").value;
  if (horas === "0") {
    aplicarPausa();
    return;
  }
  confirmar(`¿Pausar el acompañamiento por ${horas} horas? Tu familiar no recibirá alertas en ese tiempo.`, "Sí, pausar", aplicarPausa, $("#pau"), function () {
    $("#pau").value = estado.pausa;
  });
};

function cargarControles() {
  $("#umb").value = estado.umb;
  // Un monto guardado con el control anterior puede no estar entre las opciones.
  if ($("#umb").value === "") {
    estado.umb = 800;
    $("#umb").value = estado.umb;
  }
  $("#vis").value = estado.vis;
  $("#pau").value = estado.pausa;
}

cargarControles();
dibujarFamiliares();
dibujarUmbral();
dibujarPrevia();
dibujarPausa();
