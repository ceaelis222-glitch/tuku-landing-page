// aprender.js — consejos para reconocer un engaño (con lectura en voz e impresión).

function dibujarConsejos() {
  let tarjetas = "";
  for (let i = 0; i < DATOS.tips.length; i++) {
    const consejo = DATOS.tips[i];
    tarjetas +=
      `<article class="card"><h2 class="h3">${consejo.t}</h2><p id="tp${i}">${consejo.d}</p>` +
      `<button class="btn s" type="button" data-leer="tp${i}" aria-label="Escuchar: ${consejo.t}">${icono("i-voz")} Escuchar</button></article>`;
  }
  $("#tips").innerHTML = tarjetas;
  activarBotonesDeVoz();
}

$("#bImp").onclick = function () {
  window.print();
};

dibujarConsejos();
