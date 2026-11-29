// panel.js — "Mi panel": la alerta pendiente y el historial.

function buscarAlertaPendiente() {
  for (const alerta of estado.alertas) {
    if (alerta.estado === "pendiente") {
      return alerta;
    }
  }
  return undefined;
}

function dibujarAlerta() {
  const alerta = buscarAlertaPendiente();
  const hayAlerta = alerta !== undefined;

  $("#bSi").hidden = !hayAlerta;
  $("#bNo").hidden = !hayAlerta;

  // Estado de la tarjeta: rojo con monto destacado, o verde y tranquilo si no hay nada pendiente.
  $("#alerta").classList.toggle("ok", !hayAlerta);
  $("#alerta .alerta-ico use").setAttribute("href", hayAlerta ? "#i-alerta" : "#i-ok");
  $("#aTit").textContent = hayAlerta ? "Movimiento inusual" : "Todo en orden";
  $("#aMonto").hidden = !hayAlerta;

  if (hayAlerta) {
    $("#aMonto").textContent = soles(alerta.monto);
    $("#aDet").textContent =
      `Se intentó una operación hacia «${alerta.destino}» el ${alerta.fecha}. ` +
      `Motivo: ${alerta.motivo}. ¿Fuiste tú?`;
  } else {
    $("#aDet").textContent = "No tienes alertas pendientes.";
  }

  dibujarHistorial();
}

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
    }
    $("#aEst").textContent = mensaje;
  }

  guardar();
  dibujarAlerta();
  // Pasos a seguir: solo tras reportar un fraude.
  $("#pasos").hidden = nuevoEstado !== "reportada";
  if (nuevoEstado === "reportada") {
    $("#paso3").textContent = estado.pausa !== "0"
      ? "El acompañamiento está en pausa: tu familiar no recibió el aviso. Puedes contárselo tú."
      : "Tu familiar ya fue avisado (simulado).";
  }
  // Los botones Sí/No se ocultan: llevar el foco al resultado para no perderlo.
  $("#aEst").focus();
}

$("#bSi").onclick = function () {
  responderAlerta("resuelta");
};

$("#bNo").onclick = function () {
  responderAlerta("reportada");
};

function dibujarHistorial() {
  const filtro = $("#fil").value;
  let html = "";
  for (const alerta of estado.alertas) {
    if (filtro === "todas" || alerta.estado === filtro) {
      html += `<li class="mov"><div><b class="mov-monto">${soles(alerta.monto)}</b>` +
        `<span class="mov-det">${alerta.destino} · ${alerta.fecha}</span></div>` +
        `<span class="tag ${alerta.estado}">${alerta.estado}</span></li>`;
    }
  }
  if (html === "") {
    html = "<li>No hay alertas con ese filtro.</li>";
  }
  $("#hist").innerHTML = html;
}

$("#fil").onchange = dibujarHistorial;

dibujarAlerta();
