const URL_LIBROS = "https://6ab2551d5b9b60f39d348f42.mockapi.io/libros";

async function get(url) {
    const respuesta = await fetch(url);
    const datos = await respuesta.json();
    return (datos);
}

const formulario = document.getElementById("addLibro");

formulario.addEventListener("submit", async (event) => {
    event.preventDefault();

    const datosFormulario = new FormData(formulario);

    const nuevoLibro = {
        titulo: datosFormulario.get("name"),
        autor: datosFormulario.get("autor"),
        genero: datosFormulario.get("genero"),
        anioPublicacion: Number(datosFormulario.get("anio")),
        estado: datosFormulario.get("estado")
    }
    await crearLibro(nuevoLibro);
    formulario.reset();
    await mostrarLibros();
});

async function crearLibro(nuevoLibro) {
    const respuesta = await fetch(URL_LIBROS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nuevoLibro)
    });
}

async function actualizarLibro(id, modificarLibro) {
    const respuesta = await fetch(`${URL_LIBROS}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(modificarLibro)
    });
    return (respuesta);
}

async function eliminarLibro(id) {
    const respuesta = await fetch(`${URL_LIBROS}/${id}`, {
        method: "DELETE"
    });
    return (respuesta);
}

async function mostrarLibros() {
    const libros = await get(URL_LIBROS);
    console.log(libros);

    const catalogo = document.getElementById("catalogo");

    catalogo.innerHTML = "";

    for (let i = 0; i < libros.length; i++) {
        const tarjeta = document.createElement("div");
        catalogo.appendChild(tarjeta);
        tarjeta.className = "tarjeta";

        const titulo = document.createElement("h3");
        tarjeta.appendChild(titulo);
        titulo.className = "titulo";
        titulo.textContent = libros[i].titulo;

        const autor = document.createElement("h4");
        tarjeta.appendChild(autor);
        autor.className = "autor";
        autor.textContent = libros[i].autor;

        const genero = document.createElement("p");
        tarjeta.appendChild(genero);
        genero.className = "genero";
        genero.textContent = libros[i].genero;

        const anioPublicacion = document.createElement("p");
        tarjeta.appendChild(anioPublicacion);
        anioPublicacion.className = "anioPublicacion";
        anioPublicacion.textContent = libros[i].anioPublicacion;

        if (libros[i].estado === "disponible") {
            const estadoDisponible = document.createElement("p");
            tarjeta.appendChild(estadoDisponible);
            estadoDisponible.className = "estadoDisponible";
            estadoDisponible.textContent = libros[i].estado;
        }
        else {
            const estadoDestatalogado = document.createElement("p");
            tarjeta.appendChild(estadoDestatalogado);
            estadoDestatalogado.className = "estadoDestatalogado";
            estadoDestatalogado.textContent = libros[i].estado;
        }

        const contenedorBotones = document.createElement("div");
        contenedorBotones.className = "tarjeta-botones";
        tarjeta.appendChild(contenedorBotones);

        const buttonModificar = document.createElement("button");
        contenedorBotones.appendChild(buttonModificar);
        buttonModificar.className = "buttonModificar";
        buttonModificar.textContent = "Modificar";

        const buttonEliminar = document.createElement("button");
        contenedorBotones.appendChild(buttonEliminar);
        buttonEliminar.className = "buttonEliminar";
        buttonEliminar.textContent = "Eliminar";

        buttonModificar.addEventListener("click", () => {
            const modal = document.getElementById("modalModificar");

            document.getElementById("edit-id").value = libros[i].id;
            document.getElementById("edit-titulo").value = libros[i].titulo;
            document.getElementById("edit-autor").value = libros[i].autor;
            document.getElementById("edit-genero").value = libros[i].genero;
            document.getElementById("edit-anio").value = libros[i].anioPublicacion;
            document.getElementById("edit-estado").value = libros[i].estado;

            modal.showModal();
        });

        buttonEliminar.addEventListener("click", () => {
            eliminarLibro(libros[i].id);
            mostrarLibros();
        });
    }
}

function crearModal()
{
    const dialog = document.createElement("dialog");
    dialog.id = "modalModificar";
    dialog.innerHTML = `
        <form id="formModificar">
            <h2>Modificar libro</h2>
            <input type="hidden" id="edit-id">

            <label for="edit-titulo">Título:</label>
            <input type="text" id="edit-titulo" name="titulo" required>

            <label for="edit-autor">Autor:</label>
            <input type="text" id="edit-autor" name="autor">

            <label for="edit-genero">Género:</label>
            <select id="edit-genero" name="genero" required>
                <option value="Realismo mágico">Realismo mágico</option>
                <option value="Distopía">Distopía</option>
                <option value="Ciencia ficción">Ciencia ficción</option>
                <option value="Novela de aventuras">Novela de aventuras</option>
                <option value="Misterio histórico">Misterio histórico</option>
                <option value="Fábula">Fábula</option>
            </select>

            <label for="edit-anio">Año de publicación:</label>
            <input type="number" id="edit-anio" name="anioPublicacion">

            <label for="edit-estado">Estado:</label>
            <select id="edit-estado" name="estado" required>
                <option value="disponible">disponible</option>
                <option value="descatalogado">descatalogado</option>
            </select>

            <div class="modal-botones">
                <button type="submit" class="btn-guardar">Guardar cambios</button>
                <button type="button" id="btnCerrarModal" class="btn-cancelar">Cancelar</button>
            </div>
        </form>
    `;
    document.body.appendChild(dialog);

    document.getElementById("btnCerrarModal").addEventListener("click", () => {
        dialog.close();
    });

    const formModificar = document.getElementById("formModificar");
    formModificar.addEventListener("submit", async (e) => {
        e.preventDefault();

        const id = document.getElementById("edit-id").value;
        const libroActualizado = {
            titulo: document.getElementById("edit-titulo").value,
            autor: document.getElementById("edit-autor").value,
            genero: document.getElementById("edit-genero").value,
            anioPublicacion: Number(document.getElementById("edit-anio").value),
            estado: document.getElementById("edit-estado").value
        };

        await actualizarLibro(id, libroActualizado);
        dialog.close();
        await mostrarLibros();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    crearModal();
    mostrarLibros();
});
