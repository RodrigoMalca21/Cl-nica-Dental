// Botón hamburguesa
const botonMenu = document.querySelector(".nav-menu-toggle");

// Barra de menú
const menu = document.querySelector(".nav-menu");

// Interceptar el evento click del botón hamburguesa
botonMenu.addEventListener("click", function(){
    menu.classList.toggle("active");
});
// Botón scroll-up
const botonArriba = document.querySelector(".scroll-up");

// Función para controlar la visibilidad de botón 
function mostrarBotonArriba() {
    if(window.scrollY <= 400) {
        botonArriba.hidden = true; // Oculta el botón
    } else {
        botonArriba.hidden = false;  // Muestra botón
    }
}

// Ejecuta la función cada vez que desplaza el scroll vertical
window.addEventListener("scroll",mostrarBotonArriba);

// Ejecuta la funcion al cargar la página
mostrarBotonArriba();

// Cancelar envío de formularios conservando la validación HTML5
const formularios = document.querySelectorAll("form");
formularios.forEach(function (formulario) {
    formulario.addEventListener("submit", function (event) {
        event.preventDefault(); // Cancela el envío del formulario

        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }

        alert("¡Gracias! Tus datos han sido validados correctamente.");
        formulario.reset();
    });
});
