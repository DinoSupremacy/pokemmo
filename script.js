// Lee estrategias.json y dibuja las tarjetas, la tabla y la página de detalle.

const NIVELES = { basico: "Básico", medio: "Medio", avanzado: "Avanzado" };

// Protege el texto para que no rompa el HTML
function e(texto) {
  const caja = document.createElement("div");
  caja.textContent = texto;
  return caja.innerHTML;
}

function enlaceDetalle(id) { return "estrategia.html?id=" + encodeURIComponent(id); }
function enlaceInicio() { return "index.html#estrategias"; }
function idActual() { return new URLSearchParams(location.search).get("id"); }

async function cargarEstrategias() {
  const respuesta = await fetch("estrategias.json");
  if (!respuesta.ok) throw new Error("No se pudo leer estrategias.json");
  return respuesta.json();
}

function etiquetaNivel(nivel) {
  return `<span class="tag tag-${e(nivel)}">${e(NIVELES[nivel] || nivel)}</span>`;
}

function crearTarjeta(est) {
  return `
    <article class="card" data-level="${e(est.nivel)}">
      ${etiquetaNivel(est.nivel)}
      <h3><a href="${enlaceDetalle(est.id)}">${e(est.titulo)}</a></h3>
      <p>${e(est.resumen)}</p>
      <ul>${est.pasos.slice(0, 3).map(function (p) { return `<li>${e(p)}</li>`; }).join("")}</ul>
    </article>`;
}

function crearFila(est) {
  return `<tr>
    <td><a href="${enlaceDetalle(est.id)}">${e(est.titulo)}</a></td>
    <td>${e(est.tiempo)}</td><td>${e(est.dificultad)}</td><td>${e(est.ganancia)}</td>
  </tr>`;
}

function activarFiltros() {
  const botones = document.querySelectorAll(".chip");
  const tarjetas = document.querySelectorAll(".card");
  botones.forEach(function (boton) {
    boton.addEventListener("click", function () {
      const nivel = boton.dataset.filter;
      botones.forEach(function (b) { b.classList.remove("active"); });
      boton.classList.add("active");
      tarjetas.forEach(function (t) {
        t.classList.toggle("oculta", !(nivel === "todas" || t.dataset.level === nivel));
      });
    });
  });
}

async function iniciarIndex() {
  const lista = document.getElementById("lista");
  if (!lista) return; // esta página no es el index
  try {
    const estrategias = await cargarEstrategias();
    lista.innerHTML = estrategias.map(crearTarjeta).join("");
    document.getElementById("tabla").innerHTML = estrategias.map(crearFila).join("");
    activarFiltros();
  } catch (error) {
    lista.innerHTML = `<p class="aviso">No se pudieron cargar las estrategias. Revisa que estrategias.json exista y no tenga errores de formato.</p>`;
  }
}

async function iniciarDetalle() {
  const contenedor = document.getElementById("detalle");
  if (!contenedor) return; // esta página no es la de detalle
  const volver = `<a class="volver" href="${enlaceInicio()}">← Volver a estrategias</a>`;
  try {
    const estrategias = await cargarEstrategias();
    const est = estrategias.find(function (x) { return x.id === idActual(); });
    if (!est) {
      contenedor.innerHTML = volver + `<p class="aviso">No encontré esa estrategia.</p>`;
      return;
    }
    document.title = est.titulo + " | Mi Guía";
    contenedor.innerHTML = `
      ${volver}
      ${etiquetaNivel(est.nivel)}
      <h1>${e(est.titulo)}</h1>
      <p>${e(est.resumen)}</p>
      <div class="meta">
        <span>Tiempo: ${e(est.tiempo)}</span>
        <span>Dificultad: ${e(est.dificultad)}</span>
        <span>Ganancia: ${e(est.ganancia)}</span>
      </div>
      <h2>Qué necesitas</h2>
      <ul>${est.necesitas.map(function (n) { return `<li>${e(n)}</li>`; }).join("")}</ul>
      <h2>Paso a paso</h2>
      <ol>${est.pasos.map(function (p) { return `<li>${e(p)}</li>`; }).join("")}</ol>
      <h2>Consejos</h2>
      <p>${e(est.consejos)}</p>`;
  } catch (error) {
    contenedor.innerHTML = volver + `<p class="aviso">No se pudo cargar el contenido.</p>`;
  }
}

iniciarIndex();
iniciarDetalle();
