const botonesEditar = document.querySelectorAll("button");
const toast = document.getElementById("toast");

function mostrarToast(mensaje) {
    toast.textContent = mensaje;
    toast.style.opacity = "1";

    setTimeout(() => {
        toast.style.opacity = "0";
    }, 3000);
}

botonesEditar.forEach((boton) => {
    boton.addEventListener("click", () => {

        const tarjeta = boton.closest(".reserva");
        const nombre = tarjeta.querySelector("h2");

        const nuevoNombre = prompt(
            "Editar nombre del producto:",
            nombre.textContent
        );

        if (nuevoNombre) {
            nombre.textContent = nuevoNombre;
            mostrarToast("Reserva actualizada correctamente");
        }
    });
});