// Esperar a que cargue toda la página
document.addEventListener("DOMContentLoaded", function () {

    // Obtener elementos
    const figura = document.getElementById("miFigura");
    const btnTransformar = document.getElementById("btnTransformar");
    const btnRecolor = document.getElementById("btnRecolor");

    // Transformar figura
    btnTransformar.addEventListener("click", function () {
        figura.classList.toggle("circulo");
    });

    // Cambiar color
    btnRecolor.addEventListener("click", function () {

        if (figura.classList.contains("color-azul")) {

            figura.classList.remove("color-azul");
            figura.classList.add("color-verde");

        } else if (figura.classList.contains("color-verde")) {

            figura.classList.remove("color-verde");
            figura.classList.add("color-rojo");

        } else {

            figura.classList.remove("color-rojo");
            figura.classList.add("color-azul");

        }

    });

});