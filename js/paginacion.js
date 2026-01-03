document.addEventListener('DOMContentLoaded', function () {
    let pagina_actual = 1; // Página inicial

    function cargarProductos(pagina) {
        // Llamada AJAX para obtener los productos y la paginación
        fetch(`../view/get_productos.php?pagina=${pagina}`)
            .then(response => response.json())
            .then(data => {
                console.log(data); // Verifica qué datos estás obteniendo de la API

                const productosContainer = document.querySelector('.productos-container');
                productosContainer.innerHTML = ''; // Limpia los productos previos

                // Muestra los productos
                data.productos.forEach(producto => {
                    productosContainer.innerHTML += `
                        <div class="producto-tarjeta">
                            <a href="detalle-producto.php?id=${producto.id_producto}" class="tarjeta-enlace">
                                <div class="producto-imagen">
                                    <img src="../assets/placeholder-producto.jpg" alt="Imagen del producto">
                                </div>
                                <div class="producto-detalle">
                                    <h4 class="producto-marca">${producto.name_marca}</h4>
                                    <h3 class="producto-nombre">${producto.name_product}</h3>
                                    <p class="producto-precio">$ ${producto.precio_product}</p>
                                    <ul class="producto-caracteristicas">
                                        <li><i class="bx bx-check"></i> ${producto.descripcion}</li>
                                    </ul>
                                </div>
                            </a>
                        </div>
                    `;
                });

                // Mostrar botones de paginación
                const total_paginas = data.total_paginas;
                const paginacionContainer = document.querySelector('.paginacion-container');
                console.log(paginacionContainer); // Verifica que esté disponible

                if (paginacionContainer) {
                    paginacionContainer.innerHTML = ''; // Limpia la paginación previa

                    for (let i = 1; i <= total_paginas; i++) {
                        paginacionContainer.innerHTML += `
                            <button class="pagina-btn" data-pagina="${i}">${i}</button>
                        `;
                    }

                    // Agregar eventos a los botones de paginación
                    const paginaBtns = document.querySelectorAll('.pagina-btn');
                    paginaBtns.forEach(btn => {
                        btn.addEventListener('click', function () {
                            pagina_actual = parseInt(this.getAttribute('data-pagina'));
                            cargarProductos(pagina_actual);
                        });
                    });
                } else {
                    console.log('Contenedor de paginación no encontrado');
                }
            });
    }

    // Cargar productos iniciales
    cargarProductos(pagina_actual);
});
