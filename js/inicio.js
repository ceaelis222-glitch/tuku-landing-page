// inicio.js — página de inicio: solo la guía de la primera visita.

$("#guia").hidden = estado.guia;

$("#bGuia").onclick = function () {
  estado.guia = true;
  guardar();
  $("#guia").hidden = true;
  $(".roles-g a").focus();
};
