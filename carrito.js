// Manejar el evento de clic en los botones de carrito
document.querySelectorAll('.carrito-btn').forEach(boton => {
    boton.addEventListener('click', () => {
        const producto = JSON.parse(boton.getAttribute('data-producto'));
        
        // Llama a la función agregarAlCarrito, pasando el producto como parámetro
        agregarAlCarrito(producto);
    });
});

// Función para agregar un producto al carrito
function agregarAlCarrito(producto) {

    let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    
    let existe = carrito.some(item => 
        item.nombre === producto.nombre &&
        item.descripcion === producto.descripcion &&
        item.precio === producto.precio
    );

    if (!existe) {
        carrito.push({...producto, cantidad: 1});
    } else {
        carrito = carrito.map(item => {
            if (
                item.nombre === producto.nombre &&
                item.descripcion === producto.descripcion &&
                item.precio === producto.precio
            ) {
                item.cantidad += 1;
            }
            return item;
        });
    }

    localStorage.setItem('carrito', JSON.stringify(carrito));
    
    alert('Producto agregado al carrito');
}

