// Definimos los productos en liquidación en un array de objetos
const productosLiquidacion = [
    { nombre: "Producto Liquidación 1", precio: "$50", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto Liquidación 2", precio: "$80", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto Liquidación 3", precio: "$30", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto Liquidación 4", precio: "$120", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto Liquidación 5", precio: "$90", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto Liquidación 6", precio: "$70", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto Liquidación 7", precio: "$110", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto Liquidación 8", precio: "$95", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto Liquidación 9", precio: "$140", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto Liquidación 10", precio: "$160", imagen: "assets/producto1.jpg", enlace: "" }
];

// Seleccionamos el contenedor donde se agregarán los productos de liquidación
const contenedorLiquidacion = document.querySelector("#carousel1");

// Generamos los productos de liquidación dinámicamente
productosLiquidacion.forEach(producto => {
    const article = document.createElement("article");
    article.classList.add("featured__card");

    article.innerHTML = `
        <span class="featured__tag">Oferta</span>
        <img src="${producto.imagen}" alt="${producto.nombre}" class="featured__img">
        <div class="featured__data">
            <h3 class="featured__title">${producto.nombre}</h3>
            <span class="featured__price">${producto.precio}</span>
        </div>
        <a href="${producto.enlace}" target="_blank">
            <button class="button1 featured__button">
                OFERTA ESPECIAL
            </button>
        </a>
    `;

    // Agregamos el artículo generado al contenedor de liquidación
    contenedorLiquidacion.appendChild(article);
});
