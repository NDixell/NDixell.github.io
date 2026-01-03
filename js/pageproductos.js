// Datos simulados de las categorías
const categorias = [
    { id: 1, nombre: 'Computadoras' },
    { id: 2, nombre: 'Accesorios' },
    { id: 3, nombre: 'Telefonía' },
    { id: 4, nombre: 'Laptops' },
    { id: 5, nombre: 'Monitores' },
    { id: 6, nombre: 'Periféricos' },
    { id: 7, nombre: 'Cámaras' },
    { id: 8, nombre: 'Audio' },
    { id: 9, nombre: 'Smartphones' },
    { id: 10, nombre: 'Componentes' },
];

// Datos simulados de las marcas
const marcas = [
    { id: 1, nombre: 'Marca 1' },
    { id: 2, nombre: 'Marca 2' },
    { id: 3, nombre: 'Marca 3' },
    { id: 4, nombre: 'Marca 4' },
    { id: 5, nombre: 'Marca 5' },
    { id: 6, nombre: 'Marca 6' },
    { id: 7, nombre: 'Marca 7' },
    { id: 8, nombre: 'Marca 8' },
    { id: 9, nombre: 'Marca 9' },
    { id: 10, nombre: 'Marca 10' },
];

// Datos simulados de los productos
const productos = [
    { id: 1, nombre: 'Producto 1', categoria_id: 1, marca_id: 1, precio: 100, img: 'producto1.jpg' },
    { id: 2, nombre: 'Producto 2', categoria_id: 2, marca_id: 2, precio: 150, img: 'producto1.jpg' },
    { id: 3, nombre: 'Producto 3', categoria_id: 3, marca_id: 3, precio: 200, img: 'producto1.jpg' },
    { id: 4, nombre: 'Producto 4', categoria_id: 4, marca_id: 4, precio: 250, img: 'producto1.jpg' },
    { id: 5, nombre: 'Producto 5', categoria_id: 5, marca_id: 5, precio: 300, img: 'producto1.jpg' },
    { id: 6, nombre: 'Producto 6', categoria_id: 6, marca_id: 6, precio: 350, img: 'producto1.jpg' },
    { id: 7, nombre: 'Producto 7', categoria_id: 7, marca_id: 7, precio: 400, img: 'producto1.jpg' },
    { id: 8, nombre: 'Producto 8', categoria_id: 8, marca_id: 8, precio: 450, img: 'producto1.jpg' },
    { id: 9, nombre: 'Producto 9', categoria_id: 9, marca_id: 9, precio: 500, img: 'producto1.jpg' },
    { id: 10, nombre: 'Producto 10', categoria_id: 10, marca_id: 10, precio: 550, img: 'producto1.jpg' },
    { id: 11, nombre: 'Producto 11', categoria_id: 1, marca_id: 1, precio: 110, img: 'producto1.jpg' },
    { id: 12, nombre: 'Producto 12', categoria_id: 2, marca_id: 2, precio: 160, img: 'producto1.jpg' },
    { id: 13, nombre: 'Producto 13', categoria_id: 3, marca_id: 3, precio: 210, img: 'producto1.jpg' },
    { id: 14, nombre: 'Producto 14', categoria_id: 4, marca_id: 4, precio: 260, img: 'producto1.jpg' },
    { id: 15, nombre: 'Producto 15', categoria_id: 5, marca_id: 5, precio: 310, img: 'producto1.jpg' },
    { id: 16, nombre: 'Producto 16', categoria_id: 6, marca_id: 6, precio: 360, img: 'producto1.jpg' },
    { id: 17, nombre: 'Producto 17', categoria_id: 7, marca_id: 7, precio: 410, img: 'producto1.jpg' },
    { id: 18, nombre: 'Producto 18', categoria_id: 8, marca_id: 8, precio: 460, img: 'producto1.jpg' },
    { id: 19, nombre: 'Producto 19', categoria_id: 9, marca_id: 9, precio: 510, img: 'producto1.jpg' },
    { id: 20, nombre: 'Producto 20', categoria_id: 10, marca_id: 10, precio: 560, img: 'producto1.jpg' },
    { id: 21, nombre: 'Producto 21', categoria_id: 1, marca_id: 1, precio: 120, img: 'producto1.jpg' },
    { id: 22, nombre: 'Producto 22', categoria_id: 2, marca_id: 2, precio: 170, img: 'producto1.jpg' },
    { id: 23, nombre: 'Producto 23', categoria_id: 3, marca_id: 3, precio: 220, img: 'producto1.jpg' },
    { id: 24, nombre: 'Producto 24', categoria_id: 4, marca_id: 4, precio: 270, img: 'producto1.jpg' },
    { id: 25, nombre: 'Producto 25', categoria_id: 5, marca_id: 5, precio: 320, img: 'producto1.jpg' },
    { id: 26, nombre: 'Producto 26', categoria_id: 6, marca_id: 6, precio: 370, img: 'producto1.jpg' },
    { id: 27, nombre: 'Producto 27', categoria_id: 7, marca_id: 7, precio: 420, img: 'producto1.jpg' },
    { id: 28, nombre: 'Producto 28', categoria_id: 8, marca_id: 8, precio: 470, img: 'producto1.jpg' },
    { id: 29, nombre: 'Producto 29', categoria_id: 9, marca_id: 9, precio: 520, img: 'producto1.jpg' },
    { id: 30, nombre: 'Producto 30', categoria_id: 10, marca_id: 10, precio: 570, img: 'producto1.jpg' },
    { id: 31, nombre: 'Producto 31', categoria_id: 1, marca_id: 1, precio: 130, img: 'producto1.jpg' },
    { id: 32, nombre: 'Producto 32', categoria_id: 2, marca_id: 2, precio: 180, img: 'producto1.jpg' },
    { id: 33, nombre: 'Producto 33', categoria_id: 3, marca_id: 3, precio: 230, img: 'producto1.jpg' },
    { id: 34, nombre: 'Producto 34', categoria_id: 4, marca_id: 4, precio: 280, img: 'producto1.jpg' },
    { id: 35, nombre: 'Producto 35', categoria_id: 5, marca_id: 5, precio: 330, img: 'producto1.jpg' },
    { id: 36, nombre: 'Producto 36', categoria_id: 6, marca_id: 6, precio: 380, img: 'producto1.jpg' },
    { id: 37, nombre: 'Producto 37', categoria_id: 7, marca_id: 7, precio: 430, img: 'producto1.jpg' },
    { id: 38, nombre: 'Producto 38', categoria_id: 8, marca_id: 8, precio: 480, img: 'producto1.jpg' },
    { id: 39, nombre: 'Producto 39', categoria_id: 9, marca_id: 9, precio: 530, img: 'producto1.jpg' },
    { id: 40, nombre: 'Producto 40', categoria_id: 10, marca_id: 10, precio: 580, img: 'producto1.jpg' },
];

// Función para cargar categorías en el menú
function cargarCategorias() {
    const categoriaLista = document.getElementById('categoria-lista');
    categorias.forEach(categoria => {
        const categoriaItem = document.createElement('li');
        categoriaItem.classList.add('categoria-item');
        categoriaItem.innerHTML = `<button class="categoria-boton" data-categoria="${categoria.id}">${categoria.nombre}</button>`;
        categoriaLista.appendChild(categoriaItem);
    });
}

// Función para cargar productos en la sección principal
function cargarProductos() {
    const contenedorProductos = document.getElementById('contenedor-productos');
    productos.forEach(producto => {
        const productoElemento = document.createElement('div');
        productoElemento.classList.add('producto-tarjeta');
        productoElemento.innerHTML = `
            <a href="pagina_productos.html?id=${producto.id}" class="tarjeta-enlace">
                <div class="producto-imagen">
                    <img src="../assets/${producto.img}" alt="${producto.nombre}">
                </div>
                <div class="producto-detalle">
                    <h4 class="producto-marca">${marcas[producto.marca_id - 1].nombre}</h4>
                    <h3 class="producto-nombre">${producto.nombre}</h3>
                    <p class="producto-precio">$${producto.precio}</p>
                </div>
            </a>
        `;
        contenedorProductos.appendChild(productoElemento);
    });
}

// Inicializar la página cargando categorías y productos
document.addEventListener('DOMContentLoaded', () => {
    cargarCategorias();
    cargarProductos();
});
