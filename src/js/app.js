// Espera a que el contenido del DOM se haya cargado completamente
document.addEventListener('DOMContentLoaded', function () {
    crearGaleria(); // Crea la galería de imágenes
    asignarEventosKit(); // Asigna eventos a las imágenes de los kits
});

/* Crea una galería dinámica de imágenes
function crearGaleria() {
    const cantidad_imagenes = 8; // Número de imágenes en la galería
    const galeria = document.querySelector('.galeria-imagenes'); // Selecciona el contenedor de la galería

    // Recorre cada imagen y la agrega al contenedor
    for (let i = 1; i <= cantidad_imagenes; i++) {
        const imagen = document.createElement('IMG'); // Crea una etiqueta <img>
        imagen.src = `src/img/gallery/full/${i}.jpg`; // Establece la fuente de la imagen
        imagen.alt = `Imagen Galería`; // Define el texto alternativo

        // Asigna un evento para mostrar la imagen al hacer clic
        imagen.onclick = function () {
            mostrarImagen(i); // Llama a mostrarImagen con el índice actual
        };

        galeria.appendChild(imagen); // Agrega la imagen al contenedor
    }
}

// Muestra una imagen en un modal
function mostrarImagen(i) {
    const imagen = document.createElement('IMG'); // Crea un elemento <img>
    imagen.src = `src/img/gallery/full/${i}.jpg`; // Establece la fuente de la imagen
    imagen.alt = `Imagen Galería`; // Define el texto alternativo

    const modal = document.createElement('DIV'); // Crea un <div> para el modal
    modal.classList.add('modal'); // Asigna la clase 'modal'
    modal.onclick = cerrarModal; // Agrega un evento para cerrar el modal al hacer clic

    modal.appendChild(imagen); // Agrega la imagen al modal

    const body = document.querySelector('body'); // Selecciona el <body>
    body.appendChild(modal); // Agrega el modal al cuerpo del documento
}*/
/* Asigna eventos a las imágenes de los kits utilizando un bucle for
function asignarEventosKit() {
    const imagenesKits = document.querySelectorAll('.kit-imagen'); // Selecciona todas las imágenes de kits

    // Recorre las imágenes y asigna eventos de clic a cada una
    for (let i = 0; i < imagenesKits.length; i++) {
        imagenesKits[i].onclick = function () {
            mostrarKit(i + 1); // Llama a mostrarKit con el índice correspondiente
        };
    }
}

// Muestra el contenido del kit en un modal
function mostrarKit(i) {
    const imagen = document.createElement('IMG'); // Crea una etiqueta <img>
    imagen.src = `src/img/gallery/full/${i}.jpg`; // Establece la fuente de la imagen del kit
    imagen.alt = `Imagen Kit ${i}`; // Define el texto alternativo

    const modal = document.createElement('DIV'); // Crea un <div> para el modal
    modal.classList.add('modal'); // Asigna la clase 'modal'
    modal.onclick = cerrarModal; // Agrega un evento para cerrar el modal al hacer clic

    modal.appendChild(imagen); // Agrega la imagen al modal

    const body = document.querySelector('body'); // Selecciona el <body>
    body.appendChild(modal); // Agrega el modal al cuerpo del documento
}*/

//HERO
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    let currentSlide = 0;

    function changeSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }
    setInterval(changeSlide, 3000);
});

// Cierra el modal al hacer clic fuera de la imagen
function cerrarModal() {
    const modal = document.querySelector('.modal'); // Selecciona el modal
    modal?.remove(); // Elimina el modal si existe
}

// Asigna eventos a las imágenes con la clase que se agrego utilizando un bucle for
function asignarEventosTarjeta() {
    const imagenTarjeta = document.querySelectorAll('.tarjeta'); // Selecciona todas las imágenes de kits

    // Recorre las imágenes y asigna eventos de clic a cada una
    for (let i = 0; i < imagenTarjeta.length; i++) {
        imagenTarjeta[i].onclick = function () {
            mostrarTarjeta(i + 1); // Llama a mostrarKit con el índice correspondiente
        };
    }
}

function mostrarTarjeta(i) {
    const imagen = document.createElement('IMG'); // Crea una etiqueta <img>
    imagen.src = `../src/img/gallery/full/${i}.jpg`; // Establece la fuente de la imagen 
    imagen.alt = `Imagen Producto ${i}`; // Define el texto alternativo

    const modal = document.createElement('DIV'); // Crea un <div> para el modal
    modal.classList.add('modal'); // Asigna la clase 'modal'
    modal.onclick = cerrarModal; // Agrega un evento para cerrar el modal al hacer clic

    modal.appendChild(imagen); // Agrega la imagen al modal

    const body = document.querySelector('body'); // Selecciona el <body>
    body.appendChild(modal); // Agrega el modal al cuerpo del documento
}

//MENU DE HAMBURGUESA
document.addEventListener('DOMContentLoaded', function () {
    const menuBtn = document.querySelector('.menu-hamburguesa');
    const enlacesHeader = document.querySelector('.enlaces-header');

    menuBtn.addEventListener('click', () => {
        enlacesHeader.classList.toggle('activo');
    });
});

//Mostrar Tarjeta 
document.addEventListener('DOMContentLoaded', function() {
    asignarEventosTarjeta();
});

function asignarEventosTarjeta() {
    const imagenTarjeta = document.querySelectorAll('.tarjeta');

    for (let i = 0; i < imagenTarjeta.length; i++) {
        imagenTarjeta[i].onclick = function () {
            mostrarTarjeta(i + 1); // Asegúrate de que el índice se ajuste a tus imágenes
        };
    }
}

function mostrarTarjeta(i) {
    const imagen = document.createElement('IMG');
    imagen.src = `../src/img/gallery/full/${i}.jpg`; // Asegúrate de que la ruta sea correcta
    imagen.alt = `Imagen Producto ${i}`;

    const modal = document.createElement('DIV');
    modal.classList.add('modal');
    modal.onclick = cerrarModal;

    modal.appendChild(imagen);

    const body = document.querySelector('body');
    body.appendChild(modal);
}
//FILTROS
document.addEventListener('DOMContentLoaded', () => {
    const marcaSelect = document.getElementById('marca');
    const precioSelect = document.getElementById('precio');
    const tarjetas = document.querySelectorAll('.producto');

    const filtrarTarjetas = () => {
        const marca = marcaSelect.value;
        const precio = precioSelect.value;

        tarjetas.forEach(tarjeta => {
            const tarjetaMarca = tarjeta.getAttribute('data-marca');
            const tarjetaPrecio = parseInt(tarjeta.getAttribute('data-precio'));

            let marcaVisible = (marca === 'todas' || tarjetaMarca === marca);
            let precioVisible = true;

            if (precio === 'bajo') {
                precioVisible = tarjetaPrecio <100;
            } else if (precio === 'medio') {
                precioVisible = tarjetaPrecio >= 100 && tarjetaPrecio <= 200;
            } else if (precio === 'alto') {
                precioVisible = tarjetaPrecio > 200;
            }

            if (marcaVisible && precioVisible) {
                tarjeta.style.display = 'block';
            } else {
                tarjeta.style.display = 'none';
            }
        });
    };

    marcaSelect.addEventListener('change', filtrarTarjetas);
    precioSelect.addEventListener('change', filtrarTarjetas);
});

//SLIDER
document.addEventListener('DOMContentLoaded', () => {
    // Selecciona los botones dentro de cada contenedor específico
    const compuLeftButton = document.querySelector('.btn-compu__masvendidos .cta-btn__left');
    const compuRightButton = document.querySelector('.btn-compu__masvendidos .cta-btn__right');
    const telefonoLeftButton = document.querySelector('.btn-telefono__masvendidos .cta-btn__left');
    const telefonoRightButton = document.querySelector('.btn-telefono__masvendidos .cta-btn__right');
    
    const productCards = document.querySelectorAll('.product-card');
    let currentStartIndex = 0;
    const visibleCards = 4; // Número de tarjetas visibles a la vez
    const transitionDuration = 800; // 1 segundo (en milisegundos)

    const updateProductGrid = () => {
        productCards.forEach((card, index) => {
            if (index < currentStartIndex || index >= currentStartIndex + visibleCards) {
                card.classList.remove('visible');
                setTimeout(() => {
                    card.style.display = 'none';
                }, transitionDuration);
            } else {
                card.style.display = 'block';
                setTimeout(() => {
                    card.classList.add('visible');
                }, 50);
            }
        });

        // Deshabilita los botones según el índice actual
        compuLeftButton.disabled = telefonoLeftButton.disabled = currentStartIndex === 0;
        compuRightButton.disabled = telefonoRightButton.disabled = currentStartIndex >= productCards.length - visibleCards;
    };

    const handleRightButtonClick = () => {
        if (currentStartIndex < productCards.length - visibleCards) {
            currentStartIndex++;
            updateProductGrid();
        }
    };

    const handleLeftButtonClick = () => {
        if (currentStartIndex > 0) {
            currentStartIndex--;
            updateProductGrid();
        }
    };

    // Agrega los eventos a los botones de ambas secciones
    compuRightButton.addEventListener('click', handleRightButtonClick);
    telefonoRightButton.addEventListener('click', handleRightButtonClick);
    compuLeftButton.addEventListener('click', handleLeftButtonClick);
    telefonoLeftButton.addEventListener('click', handleLeftButtonClick);

    updateProductGrid();
});

//LOGIN
// Alternar entre furmalarios
const loginBtn = document.getElementById('login-btn');
const registerBtn = document.getElementById('registrar-btn');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const contenedorLogin = document.querySelector('.contenedor-login');

//Agrega un evento al boton de inicio de sesion
loginBtn.addEventListener('click', () => {
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
})
//Agrega un evento al boton de registro
registerBtn.addEventListener('click', () => {
    registerForm.classList.add('active');
    loginForm.classList.remove('active');
})
