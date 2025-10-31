// Seleccionamos imágenes y textos
const img3 = document.getElementById("img3");
const info3 = document.getElementById("info3");
const img4 = document.getElementById("img4");
const info4 = document.getElementById("info4");


// Mostrar información al hacer clic
function mostrarInfo(imagen, texto, mensaje) {
  texto.textContent = mensaje;
  imagen.classList.add("clickeada");
  setTimeout(() => imagen.classList.remove("clickeada"), 400);
}

// Eventos de clic
img3.addEventListener("click", () => {
  mostrarInfo(img3, info3, "la gordita bandida 🍺");
});

img4.addEventListener("click", () => {
  mostrarInfo(img4, info4, "los lesvianos💋");
});

// ---- Animación al cargar ---- //
window.addEventListener("load", () => {
  const imagenes = document.querySelectorAll(".animada");
  imagenes.forEach((img, i) => {
    setTimeout(() => {
      img.style.animation = "deslizar-izquierda 0.8s ease forwards";
    }, i * 300); // efecto en cascada
  });
});
