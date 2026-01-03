document.addEventListener('DOMContentLoaded', function () {
    const overlay = document.getElementById('menuOverlay');

    // Menús
    const menuCategoria = document.getElementById('menuCategoria');
    const menuMarca = document.getElementById('menuMarca');

    // Botones
    const btnCategoria = document.getElementById('menuToggleCategoria');
    const btnMarca = document.getElementById('menuToggleMarca');
    const cerrarCategoria = document.getElementById('cerrarCategoria');
    const cerrarMarca = document.getElementById('cerrarMarca');

    // Función para detectar si estamos en móvil
    const isMobile = window.innerWidth <= 768; // Esto asume que 768px es el límite para móvil

    // Mostrar menú de categorías
    btnCategoria.addEventListener('click', () => {
        menuCategoria.classList.add('abierto');
        overlay.classList.add('visible');
    });

    // Cerrar menú de categorías
    cerrarCategoria.addEventListener('click', () => {
        menuCategoria.classList.remove('abierto');
        overlay.classList.remove('visible');
    });

    // Mostrar menú de marcas manualmente
    btnMarca.addEventListener('click', () => {
        menuMarca.classList.add('abierto');
        overlay.classList.add('visible');
    });

    // Cerrar menú de marcas
    cerrarMarca.addEventListener('click', () => {
        menuMarca.classList.remove('abierto');
        overlay.classList.remove('visible');
    });

    // Cerrar todos los menús si se hace clic fuera
    overlay.addEventListener('click', () => {
        menuCategoria.classList.remove('abierto');
        menuMarca.classList.remove('abierto');
        overlay.classList.remove('visible');
    });

    // Obtener botones de categoría (para PC y móvil)
    const botonesCategoria = document.querySelectorAll(".categoria-boton, .categoria-opcion");

    botonesCategoria.forEach(boton => {
        // Detectar si es versión escritorio (botones de clase categoria-boton)
        if (!isMobile) {
            // Para escritorio, abrir submenú de marcas al pasar el ratón (mouseenter)
            boton.addEventListener("mouseenter", function () {
                const categoriaId = this.dataset.categoria;
                cargarMarcas(categoriaId, `submenu-${categoriaId}`);
            });

            // Para escritorio, mostrar los productos al hacer clic
            boton.addEventListener("click", function () {
                const categoriaId = this.dataset.categoria;
                    cargarProductosConPaginacion(categoriaId);

                cargarMarcas(categoriaId, "submenu-" + categoriaId);
                menuCategoria.classList.remove('abierto');
                overlay.classList.remove('visible');
            });
        } else {
            // Para móvil, abrir el submenú de marcas al hacer clic
            boton.addEventListener("click", function () {
                const categoriaId = this.dataset.categoria;
                    cargarProductosConPaginacion(categoriaId);

                cargarMarcas(categoriaId, "submenu-" + categoriaId);
                document.getElementById("menuToggleMarca").style.display = "block";

                // Cierra el menú de categoría después de seleccionar
                menuCategoria.classList.remove('abierto');
                overlay.classList.remove('visible');
            });
        }
    });
});


let categoriaSeleccionada = null; // Global

document.addEventListener("DOMContentLoaded", function () {
    const botonesCategoria = document.querySelectorAll(".categoria-boton, .categoria-opcion");

    botonesCategoria.forEach(boton => {
        boton.addEventListener("click", function () {
            const categoriaId = this.dataset.categoria;
            mostrarProductos(categoriaId);
            categoriaSeleccionada = categoriaId; // guardar la categoría

            fetch(`../view/get_marcas.php?categoria_id=${categoriaId}`)
                .then(response => response.json())
                .then(data => {
                    // Para menú escritorio
                    const listaEscritorio = document.getElementById(`submenu-${categoriaId}`);
                    if (listaEscritorio) {
                        listaEscritorio.innerHTML = "";
                        data.forEach(marca => {
                            const li = document.createElement("li");
                            li.innerHTML = `<button class="marca-boton" data-marca="${marca.id_marca}" data-categoria="${categoriaId}">${marca.name_marca}</button>`;
                            listaEscritorio.appendChild(li);
                        });
                    }

                    // Para menú móvil
                    const listaMovil = document.getElementById("listaMarcas");
                    if (listaMovil) {
                        listaMovil.innerHTML = "";
                        data.forEach(marca => {
                            const li = document.createElement("li");
                            li.innerHTML = `<button class="marca-boton" data-marca="${marca.id_marca}" data-categoria="${categoriaId}">${marca.name_marca}</button>`;
                            listaMovil.appendChild(li);
                        });
                        // Mostrar botón marcas solo si hay marcas
                        if (data.length > 0) {
                            document.getElementById("menuToggleMarca").style.display = "inline-block";
                        }
                    }
                });
        });
    });

    // Evento al abrir menú de marcas en móviles
    document.getElementById("menuToggleMarca").addEventListener("click", function () {
        document.getElementById("menuMarca").classList.add("activo");
        document.getElementById("menuOverlay").style.display = "block";
    });

    // Cerrar menú marcas
    document.getElementById("cerrarMarca").addEventListener("click", function () {
        document.getElementById("menuMarca").classList.remove("activo");
        document.getElementById("menuOverlay").style.display = "none";
    });
});

function cargarMarcas(categoriaId, listaId) {
    fetch(`../view/get_marcas.php?categoria_id=${categoriaId}`)
        .then(response => response.json())
        .then(data => {
            const lista = document.getElementById(listaId);
            if (!lista) return;
            lista.innerHTML = "";
            data.forEach(marca => {
                const li = document.createElement("li");
                li.innerHTML = `<button class="marca-boton" data-marca="${marca.id_marca}" data-categoria="${categoriaId}">${marca.name_marca}</button>`;
                lista.appendChild(li);
            });
        });
}

document.getElementById("listaMarcas").addEventListener("click", function (e) {
    if (e.target.classList.contains("marca-boton")) {
        const categoriaId = e.target.dataset.categoria;
        const marcaId = e.target.dataset.marca;

        // Filtrar productos por categoría y marca
        cargarProductosConPaginacion(categoriaId, marcaId);


        // Cerrar el menú y overlay
        const menuMarca = document.getElementById("menuMarca");
        const overlay = document.getElementById("menuOverlay");
        menuMarca.classList.remove('abierto');
        overlay.classList.remove('visible');
        overlay.style.display = "none";
    }
});

function mostrarProductos(categoriaId, marcaId = null) {
    let url = `../view/get_productos.php?categoria_id=${categoriaId}`;
    
    if (marcaId) {
        url += `&marca_id=${marcaId}`;
    }

    fetch(url)
        .then(response => response.text())
        .then(html => {
            document.getElementById("contenedor-productos").innerHTML = html;
        });
}

// Evento para cargar productos al hacer clic en una marca (escritorio)
document.addEventListener("click", function (e) {
    if (e.target.classList.contains("marca-boton")) {
        const marcaId = e.target.dataset.marca;
        const categoriaId = e.target.dataset.categoria;

        cargarProductosConPaginacion(categoriaId, marcaId);
    }
});


function cargarProductos(categoriaId, marcaId = "") {
    fetch(`../view/get_productos.php?categoria_id=${categoriaId}&marca_id=${marcaId}`)
        .then(response => response.text())
        .then(html => {
            document.getElementById("contenedor-productos").innerHTML = html;
        });
}
// Función para actualizar los productos y la paginación
function cargarProductosConPaginacion(categoriaId, marcaId = null, pagina = 1) {
    let url = `../view/get_productos.php?categoria_id=${categoriaId}&pagina=${pagina}`;
    if (marcaId) {
        url += `&marca_id=${marcaId}`;
    }

    fetch(url)
        .then(response => response.text())
        .then(html => {
            document.getElementById("contenedor-productos").innerHTML = html;
            actualizarPaginacion(categoriaId, marcaId, pagina);
             //Desplazar automáticamente al inicio del área de productos
            const contenedor = document.getElementById("contenedor-productos");
            const offset = contenedor.getBoundingClientRect().top + window.pageYOffset - 250; // 60px arriba del borde
            window.scrollTo({ top: offset, behavior: "smooth" });

        });
}


// Función para actualizar los botones de paginación
function actualizarPaginacion(categoriaId, marcaId = null, paginaActual = 1) {
    let url = `../view/get_productos.php?categoria_id=${categoriaId}&json=1`;
    if (marcaId) {
        url += `&marca_id=${marcaId}`;
    }

    fetch(url)
        .then(response => response.json())
        .then(data => {
            const totalPaginas = data.total_paginas;
            const paginacionContainer = document.querySelector(".paginacion-container");

            // Si solo hay una página o ninguna, no mostrar la paginación
            if (totalPaginas <= 1) {
                paginacionContainer.innerHTML = "";
                return;
            }

            let paginacionHtml = "";

            for (let i = 1; i <= totalPaginas; i++) {
                paginacionHtml += `
                    <button 
                        class="paginacion-btn ${i === paginaActual ? 'activo' : ''}" 
                        onclick="cargarProductosConPaginacion(${categoriaId}, ${marcaId !== null ? marcaId : 'null'}, ${i})"

                    >
                        ${i}
                    </button>
                `;
            }

            paginacionContainer.innerHTML = paginacionHtml;
        });
}

// Cargar automáticamente la primera categoría al iniciar la página
document.addEventListener("DOMContentLoaded", function () {
    // Buscar el primer botón de categoría visible
    const primerBotonCategoria = document.querySelector(".categoria-boton, .categoria-opcion");
    if (primerBotonCategoria) {
        const categoriaId = primerBotonCategoria.dataset.categoria;
        cargarProductosConPaginacion(categoriaId);
    }
});

// ================= BUSCADOR DE PRODUCTOS ====================
// Función común para manejar la búsqueda
function manejarBusqueda(formId, inputId) {
    document.getElementById(formId).addEventListener("submit", function (e) {
        e.preventDefault();
        const termino = document.getElementById(inputId).value.trim();

        if (termino === "") return;

        // Cargar productos filtrados por búsqueda
        fetch(`../view/get_productos.php?search=${encodeURIComponent(termino)}&pagina=1`)
            .then(response => response.text())
            .then(html => {
                document.getElementById("contenedor-productos").innerHTML = html;
                actualizarPaginacionBusqueda(termino, 1);

                // Subir scroll al top de productos
                const contenedor = document.getElementById("contenedor-productos");
                const offset = contenedor.getBoundingClientRect().top + window.pageYOffset - 250;
                window.scrollTo({ top: offset, behavior: "smooth" });
            });
    });
}

// Llamar la función para cada formulario
manejarBusqueda("form-busqueda-movil", "input-busqueda-movil");
manejarBusqueda("form-busqueda-escritorio", "input-busqueda-escritorio");


// Paginar resultados de búsqueda
function actualizarPaginacionBusqueda(termino, paginaActual = 1) {
    fetch(`../view/get_productos.php?search=${encodeURIComponent(termino)}&json=1`)
        .then(response => response.json())
        .then(data => {
            const totalPaginas = data.total_paginas;
            const paginacionContainer = document.querySelector(".paginacion-container");

            if (totalPaginas <= 1) {
                paginacionContainer.innerHTML = "";
                return;
            }

            let paginacionHtml = "";
            for (let i = 1; i <= totalPaginas; i++) {
                paginacionHtml += `
                    <button 
                        class="paginacion-btn ${i === paginaActual ? 'activo' : ''}" 
                        onclick="buscarProductosPaginado('${termino}', ${i})"
                    >
                        ${i}
                    </button>
                `;
            }

            paginacionContainer.innerHTML = paginacionHtml;
        });
}

function buscarProductosPaginado(termino, pagina) {
    fetch(`../view/get_productos.php?search=${encodeURIComponent(termino)}&pagina=${pagina}`)
        .then(response => response.text())
        .then(html => {
            document.getElementById("contenedor-productos").innerHTML = html;
            actualizarPaginacionBusqueda(termino, pagina);

            const contenedor = document.getElementById("contenedor-productos");
            const offset = contenedor.getBoundingClientRect().top + window.pageYOffset - 250;
            window.scrollTo({ top: offset, behavior: "smooth" });
        });
}
