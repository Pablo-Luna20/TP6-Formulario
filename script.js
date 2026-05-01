const boton = document.getElementById("btnRegistrar");

boton.addEventListener("click", function() {
    const apellido = document.getElementById("apellido").value;
    const nombre = document.getElementById("nombre").value;
    const dni = document.getElementById("dni").value;
    const email = document.getElementById("email").value;

    if (!validarSoloLetras(apellido) || !validarSoloLetras(nombre)) {
        alert("Error: El nombre y apellido solo deben contener letras.");
    } else if (!validarSoloNumeros(dni)) {
        alert("Error: El DNI solo debe contener números.");
    } else if (email === "") {
        alert("Error: El correo es obligatorio.");
    } else {
        alert("¡Se registro correctamente: " + nombre + " " + apellido + "!");
    }
});

function validarSoloLetras(texto) {
    const regex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    return regex.test(texto);
}

function validarSoloNumeros(texto) {
    const regex = /^[0-9]+$/;
    return regex.test(texto);
}