// familia.js — la persona acompañante: rol, estado del familiar, seguimiento y emergencia.

$("#bRol").onclick = function () {
  if (!$("#rol").checked) {
    $("#rolEst").textContent = "Primero marca la casilla para confirmar que lo entiendes.";
    $("#rol").focus();
    return;
  }
  estado.rol = true;
  guardar();
  $("#rolEst").textContent = "Aceptaste el rol de acompañante.";
};

function salirDelRol() {
  confirmar("¿Salir del rol de acompañante? Dejarás de recibir alertas y se avisará al titular.", "Sí, salir del rol", function () {
    estado.rol = false;
    $("#rol").checked = false;
    guardar();
    $("#rolEst").textContent = "Saliste del rol de acompañante. Se avisó al titular (simulado).";
  });
}

$("#bSalir").onclick = salirDelRol;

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

function guardarSeguimiento() {
  estado.seg = $("#seg").checked;
  estado.nota = $("#nota").value.trim();
  guardar();
  $("#okNota").textContent = estado.seg ? "Seguimiento registrado." : "Nota guardada.";
}

$("#bNota").onclick = guardarSeguimiento;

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

async function copiarMensaje() {
  try {
    await navigator.clipboard.writeText($("#msg").value);
    $("#okCopia").textContent = "Mensaje copiado. Ya puedes pegarlo donde quieras.";
  } catch (error) {
    $("#msg").select();
    $("#okCopia").textContent = "No se pudo copiar solo. El texto quedó seleccionado: cópialo con Ctrl + C.";
  }
}

$("#plan").onchange = mostrarPlantilla;
$("#bCopia").onclick = copiarMensaje;

function solicitarEmergencia() {
  confirmar("¿Pedir al titular autorización de emergencia para actuar en su nombre?", "Sí, pedir autorización", function () {
    $("#emer").textContent = "Solicitud enviada. El titular debe autorizarla para que puedas actuar (simulación).";
    avisarCambio("solicitud de autorización de emergencia");
  });
}

$("#bEmer").onclick = solicitarEmergencia;

function dibujarPautas() {
  let pautas = "";
  for (const frase of DATOS.tipsF) {
    pautas += `<li>${frase}</li>`;
  }
  $("#tipsF").innerHTML = pautas;
}

$("#seg").checked = estado.seg;
$("#rol").checked = estado.rol;
$("#nota").value = estado.nota;
cargarPlantillas();
dibujarResumen();
dibujarPautas();
