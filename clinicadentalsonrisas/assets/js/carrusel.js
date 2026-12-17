// Objeto carrusel
const diapositivas = document.querySelectorAll("#carrusel .diapositiva");

// Objetos dentro del carrusel
const puntos = document.querySelectorAll("#carrusel .carrusel-punto");
const botonAnterior = document.querySelector("#carrusel-anterior");
const botonSiguiente = document.querySelector("#carrusel-siguiente");

// Primera diapositiva
let indiceActual = 0;

// Función que muestra una diapositiva según su indice
function mostrarDiapositiva(indiceNuevo) {
    // Volver al extremo opuesto al salir del rango.
    if (indiceNuevo < 0) {
        indiceNuevo = diapositivas.length - 1;
    }
    if (indiceNuevo >= diapositivas.length) {
        indiceNuevo = 0;
    }
    diapositivas[indiceActual].classList.remove("activa");
    puntos[indiceActual].classList.remove("activo");
    indiceActual = indiceNuevo;
    diapositivas[indiceActual].classList.add("activa");
    puntos[indiceActual].classList.add("activo");
}

// Interceptar el evento click del botón anterior
botonAnterior.addEventListener("click", function () {
    mostrarDiapositiva(indiceActual - 1);
});

// Interceptar el evento click del botón siguiente
botonSiguiente.addEventListener("click", function () {
    mostrarDiapositiva(indiceActual + 1);
});


// Interceptar el evento click del indicador de página.
puntos.forEach(function (punto, indice) {
    punto.addEventListener("click", function () {
        mostrarDiapositiva(indice);
    });
});

// Intervalo de tiempo para presentar las diapositivas
// 5000 = 5000ms = 5 segundos normales
setInterval(function () {
    mostrarDiapositiva(indiceActual + 1);
}, 5000);

