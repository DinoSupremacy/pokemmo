// Este archivo hace que los botones "Básico / Medio / Avanzado" funcionen.
// No necesitas tocarlo para empezar.

const botones = document.querySelectorAll(".chip");
const tarjetas = document.querySelectorAll(".card");

botones.forEach(function (boton) {
  boton.addEventListener("click", function () {
    const nivel = boton.dataset.filter; // "todas", "basico", "medio" o "avanzado"

    // Marca como activo solo el botón que se pulsó
    botones.forEach(function (b) { b.classList.remove("active"); });
    boton.classList.add("active");

    // Muestra u oculta cada tarjeta según su nivel
    tarjetas.forEach(function (tarjeta) {
      const coincide = nivel === "todas" || tarjeta.dataset.level === nivel;
      tarjeta.classList.toggle("oculta", !coincide);
    });
  });
});
