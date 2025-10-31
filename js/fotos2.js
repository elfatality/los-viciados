// Seleccionamos imágenes y textos
const img10 = document.getElementById("img10");
const info10 = document.getElementById("info10");
const img20 = document.getElementById("img20");
const info20 = document.getElementById("info20");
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
img10.addEventListener("click", () => {
  mostrarInfo(img10, info10, "a la calva le gustan los penes 🕊️");
});

img20.addEventListener("click", () => {
  mostrarInfo(img20, info20, "a ramonda le gusta la moda y tambien es cachon🌈");
});
img3.addEventListener("click", () => {
  mostrarInfo(img3, info3, "la gordita bandida 🕊️");
});

img4.addEventListener("click", () => {
  mostrarInfo(img4, info4, "Canela siempre busca caricias y galletas 🦴");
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
