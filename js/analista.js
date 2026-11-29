// analista.js — cola de casos sospechosos del banco.

const NIVELES_RIESGO = ["", "Bajo", "Medio", "Alto"];

function compararCasos(a, b) {
  if (a.riesgo !== b.riesgo) {
    return b.riesgo - a.riesgo;
  }
  return b.min - a.min;
}

function dibujarCola() {
  estado.cola.sort(compararCasos);

  let filas = "";
  for (const caso of estado.cola) {

    const clase = caso.am ? ' class="am"' : "";
    const etiqueta = caso.am ? '<span class="tag am">Adulto mayor</span> ' : "";
    const nombre = caso.caso.split(":")[0];
    filas +=
      `<tr${clase}>` +
      `<td>${etiqueta}${caso.caso}</td>` +
      `<td>${NIVELES_RIESGO[caso.riesgo]}</td>` +
      `<td>${caso.min} min</td>` +
      `<td>${caso.estado}</td>` +
      `<td><div class="acciones">` +
      `<button class="btn s" type="button" data-a="b" data-hu="040" data-i="${caso.id}" aria-label="Bloquear ${nombre}">Bloquear</button>` +
      `<button class="btn s" type="button" data-a="e" data-hu="041" data-i="${caso.id}" aria-label="Escalar ${nombre}">Escalar</button>` +
      `<button class="btn s" type="button" data-a="f" data-hu="042" data-i="${caso.id}" aria-label="Falso positivo ${nombre}">Falso positivo</button>` +
      `</div></td></tr>`;
  }
  $("#cola").innerHTML = filas;

  const botones = $("#cola").querySelectorAll("button");
  for (const boton of botones) {
    boton.onclick = function () {
      ejecutarAccionDeCola(boton);
    };
  }
}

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

// La tabla se redibuja tras cada acción: devolver el foco al mismo botón.
function botonDeCola(accion, id) {
  return $(`#cola [data-a="${accion}"][data-i="${id}"]`);
}

function bloquearCaso(boton, caso) {
  confirmar(`¿Bloquear el canal del ${caso.caso.split(":")[0]}?`, "Sí, bloquear", function () {
    caso.estado = "bloqueado";
    mostrarAviso("Canal bloqueado (simulación del banco).");
    guardar();
    dibujarCola();
  }, function () {
    return botonDeCola("b", caso.id);
  });
}

function escalarCaso(caso) {
  $("#eCola").textContent = "";
  if (estado.fam.length === 0) {
    $("#eCola").textContent = "No hay familiar autorizado para recibir el aviso.";
    return;
  }
  caso.estado = "escalado";
  mostrarAviso(`Se avisó a ${estado.fam[0]} (simulado).`);
  guardar();
  dibujarCola();
  botonDeCola("e", caso.id).focus();
}

function marcarFalsoPositivo(caso) {
  const causa = $("#cau").value;
  if (marcarError("cau", causa === "" ? "Elige primero la causa del falso positivo." : "")) {
    $("#cau").focus();
    return;
  }
  caso.estado = "falso positivo: " + causa;
  guardar();
  dibujarCola();
  botonDeCola("f", caso.id).focus();
}

dibujarCola();
