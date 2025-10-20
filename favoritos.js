// Manejar el evento de clic en los botones de favoritos
document.querySelectorAll('.favorito-btn').forEach(boton => { // Selecciona todos los elementos con la clase 'favorito-btn' y los recorre uno por uno
    boton.addEventListener('click', () => { // Agrega un evento de clic a cada botón encontrado
        const producto = JSON.parse(boton.getAttribute('data-producto')); // Obtiene el valor del atributo 'data-producto', que contiene un JSON, y lo convierte a un objeto
        agregarAFavoritos(producto); // Llama a la función agregarAFavoritos, pasando el objeto producto como argumento
    });
});

function agregarAFavoritos(producto) { // Define la función agregarAFavoritos, que recibe un objeto producto
    let favoritos = JSON.parse(localStorage.getItem('favoritos')) || []; // Intenta obtener el array 'favoritos' del localStorage; si no existe, inicializa un array vacío

    // Verifica si el producto ya existe en favoritos comparando nombre, descripción y precio
    const existe = favoritos.some(favorito => 
        favorito.nombre === producto.nombre && // Compara el nombre del favorito con el del producto
        favorito.descripcion === producto.descripcion && // Compara la descripción del favorito con la del producto
        favorito.precio === producto.precio // Compara el precio del favorito con el del producto
    );

    if (!existe) { // Si el producto no está en favoritos, ejecuta el siguiente bloque
        favoritos.push(producto); // Agrega el producto al array favoritos
        localStorage.setItem('favoritos', JSON.stringify(favoritos)); // Convierte el array favoritos a JSON y lo guarda en el localStorage
        alert('Producto agregado a favoritos'); // Muestra una alerta indicando que el producto fue agregado
    } else { // Si el producto ya está en favoritos
        alert('Este producto ya está en tus favoritos'); // Muestra una alerta indicando que el producto ya existe en favoritos
    }
}