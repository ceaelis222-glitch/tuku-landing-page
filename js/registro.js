// registro.js — crear cuenta, invitar a un familiar y dar consentimiento.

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

function validarRegistro(evento) {
  evento.preventDefault();

  const nombre = $("#nom").value.trim();
  const celular = $("#cel").value.trim();
  const correo = $("#cor").value.trim();

  const celularValido = celular.length === 9 && celular[0] === "9" && esSoloDigitos(celular);

  const correoValido = correo !== "" && $("#cor").checkValidity() && correo.includes(".");

  const errorNombre = marcarError("nom", nombre.length < 5 ? "Escribe tu nombre completo." : "");
  const errorCelular = marcarError("cel", celularValido ? "" : "Ingresa un celular de 9 dígitos que empiece con 9.");
  const errorCorreo = marcarError("cor", correoValido ? "" : "Ingresa un correo válido, por ejemplo nombre@correo.com.");

  if (errorNombre || errorCelular || errorCorreo) {
    $("#okReg").textContent = "Revisa los campos marcados.";
    enfocarPrimerError($("#fReg"));
  } else {
    $("#okReg").textContent = "Listo. Tu registro de prueba fue creado.";
  }
}

$("#fReg").onsubmit = validarRegistro;

function generarInvitacion() {
  const nombre = $("#fam").value.trim();
  if (nombre === "") {
    $("#inv").textContent = "Escribe el nombre del familiar.";
    return;
  }
  const numero = Math.floor(1000 + Math.random() * 9000);
  $("#inv").textContent = "Código para " + nombre + ": TUKU-" + numero;
}

$("#bInv").onclick = generarInvitacion;

function dibujarConsentimiento() {
  $("#bCons").textContent = estado.consent ? "Revocar autorización" : "Autorizar";
}

function alternarConsentimiento() {
  estado.consent = !estado.consent;
  guardar();
  dibujarConsentimiento();
  if (estado.consent) {
    $("#cEst").textContent = "Autorizado: el banco puede revisar tus movimientos (simulado).";
  } else {
    $("#cEst").textContent = "Revocaste la autorización.";
  }
}

$("#bCons").onclick = alternarConsentimiento;

dibujarConsentimiento();
