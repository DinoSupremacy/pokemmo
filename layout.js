// ==========================================================
// PARTES FIJAS DE LA PÁGINA (barra superior y pie de página)
// Se editan AQUÍ, una sola vez, y cambian en todas las páginas.
// ==========================================================

const cabecera = `
<header class="topbar">
  <a class="brand" href="index.html">Mi Guía</a>
  <nav aria-label="Secciones">
    <a href="index.html#estrategias">Estrategias</a>
    <a href="index.html#comparar">Comparar</a>
    <a href="index.html#faq">Preguntas</a>
  </nav>
</header>`;

const pie = `
<footer class="footer">
  <p>Hecho por <strong>tu nombre</strong>. Proyecto personal, sin fines comerciales.</p>
</footer>`;

// Coloca cada parte en su lugar (los <div id="cabecera"> y <div id="pie"> de cada página)
const lugarCabecera = document.getElementById("cabecera");
const lugarPie = document.getElementById("pie");

if (lugarCabecera) lugarCabecera.outerHTML = cabecera;
if (lugarPie) lugarPie.outerHTML = pie;
