// Definimos los productos en un array de objetos
const productos = [
    { nombre: "Producto 1", precio: "$100", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto 2", precio: "$120", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto 3", precio: "$80", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto 4", precio: "$200", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto 5", precio: "$150", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto 6", precio: "$90", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto 7", precio: "$110", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto 8", precio: "$130", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto 9", precio: "$160", imagen: "assets/producto1.jpg", enlace: "" },
    { nombre: "Producto 10", precio: "$140", imagen: "assets/producto1.jpg", enlace: "" }
];

// Seleccionamos el contenedor donde se agregarán los productos
const contenedor = document.querySelector("#carousel");

// Generamos los productos dinámicamente
productos.forEach(producto => {
    const article = document.createElement("article");
    article.classList.add("card");

    article.innerHTML = `
        <div class="card__img">
            <img src="${producto.imagen}" alt="${producto.nombre}">
        </div>
        <div class="card__name">
            <p>${producto.nombre}</p>
        </div>
        <div class="card__precis">
            <a target="_self" href="#" class="card__icon">
                <ion-icon name="add-circle-outline"></ion-icon>
            </a>
            <div>
                <span class="card__preci card__preci--now">${producto.precio}</span>
            </div>
            <a href="${producto.enlace}" target="_blank" class="card__icon">
                <ion-icon name="logo-whatsapp"></ion-icon>
            </a>
        </div>
    `;

    // Agregamos el artículo generado al contenedor
    contenedor.appendChild(article);
});
