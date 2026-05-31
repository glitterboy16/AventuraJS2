/**
 * Lógica del formulario de creación de objetos (index2.html).
 * Guarda cada objeto creado en el LocalStorage del navegador bajo la clave "productos_angel",
 * sin perder los que ya estaban guardados.
 */

const CLAVE_PRODUCTOS = "productos_angel";

const formulario = document.getElementById("formularioProducto");

formulario.addEventListener("submit", (evento) => {
    // 1. Evitar que la página se recargue.
    evento.preventDefault();

    // 2. Capturar los valores introducidos por el usuario.
    const nombre = document.getElementById("nombre").value;
    const precio = document.getElementById("precio").value;
    const rareza = document.getElementById("rareza").value;
    const tipo = document.getElementById("tipo").value;
    const bonus = document.getElementById("bonus").value;
    const imagen = document.getElementById("imagen");

    // De la imagen solo guardamos el nombre del archivo.
    const nombreImagen = imagen.files.length > 0 ? imagen.files[0].name : "";

    // 3. Crear el objeto con la información.
    const producto = {
        nombre: nombre,
        precio: precio,
        rareza: rareza,
        tipo: tipo,
        bonus: bonus,
        imagen: nombreImagen
    };

    // 4. Recuperar lo que ya hubiera guardado para no perderlo y añadir el nuevo.
    const guardado = localStorage.getItem(CLAVE_PRODUCTOS);
    const productos = guardado ? JSON.parse(guardado) : [];
    productos.push(producto);

    // Guardar de nuevo el array completo.
    localStorage.setItem(CLAVE_PRODUCTOS, JSON.stringify(productos));

    // 5. Reiniciar el formulario.
    formulario.reset();

    // 6. Avisar al usuario.
    alert("Objeto guardado correctamente.");
});
