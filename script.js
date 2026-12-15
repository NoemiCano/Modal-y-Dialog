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
    return (respuesta.json());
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
    }
}

mostrarLibros();

const botonAbrirDialogoModal = document.getElementById("btnAddLibro");
const botonCerrarDialogo = document.getElementById("btnCerrarDialogo");
const botonRegistrarLibro = document.getElementById("btnRegistrarLibro");
const botonCancelar = document.getElementById("btnCancelar");
const dialogo = document.getElementById("dialogoModal");
const mensajeModal = document.getElementById("msgModal");

botonAbrirDialogoModal.addEventListener("click", () => {
    dialogo.showModal();
})

botonCerrarDialogo.addEventListener("click", () => {
    dialogo.close("BtnCerrar");
})

botonRegistrarLibro.addEventListener("click", async () => {
    if (formulario.checkValidity()) {
        dialogo.close("BtnAñadir");
    } else {
        console.log("Formulario no válido");
    }
})

botonCancelar.addEventListener("click", () => {
    dialogo.close("BtnCancelar");
})

dialogo.addEventListener("cancel", (e) => {
    if (!confirm("¿Seguro que deseas abandonar el modal?")) {
        e.preventDefault();
    }
});

dialogo.addEventListener("click", (e) => {
    if (e.target === dialogo) dialogo.close("Backdrop");
});

dialogo.addEventListener("close", () => {
    if (dialogo.returnValue === "BtnAñadir") {
        mensajeModal.textContent = "Libro añadido correctamente";
        mensajeModal.classList.add("msgModal");
    } else if (dialogo.returnValue === "BtnCancelar") {
        mensajeModal.textContent = "Has cancelado la operación";
        mensajeModal.classList.add("msgModal");
    } else if (dialogo.returnValue === "BtnCerrar") {
        mensajeModal.textContent = "Has cerrado el modal";
        mensajeModal.classList.add("msgModal");
    } else if (dialogo.returnValue === "Backdrop") {
        mensajeModal.textContent = "Has cerrado el modal al hacer click fuera de él";
        mensajeModal.classList.add("msgModal");
    } else {
        mensajeModal.textContent = "";
    }
});