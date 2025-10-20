document.getElementById('register-form').addEventListener('submit', async (event) => {
    event.preventDefault();

    const nombre = document.querySelector('input[placeholder="Ingresa tu nombres"]').value;
    const apellido = document.querySelector('input[placeholder="Ingresa tus apellidos"]').value;
    const email = document.querySelector('input[placeholder="Ingresa tu correo electronico"]').value;
    const password = document.querySelector('input[placeholder="Ingresa tu contraseña"]').value;

    const response = await fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ nombre, apellido, email, password })
    });

    const data = await response.json();
    if (response.ok) {
        alert('Usuario registrado con éxito');
    } else {
        alert('Error: ' + data.message);
    }
});
document.getElementById('login-form').addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.querySelector('input[placeholder="Ingresa tu correo electronico"]').value;
    const password = document.querySelector('input[placeholder="Ingres tu contrasena"]').value;

    const response = await fetch('http://localhost:3000/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
    });

    const data = await response.json();
    if (response.ok) {
        alert('Inicio de sesión exitoso');
        localStorage.setItem('token', data.token); // Guardamos el token en el localStorage
    } else {
        alert('Error: ' + data.message);
    }
});
document.getElementById('finalizar-compra').addEventListener('click', async () => {
    const carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    const total = carrito.reduce((acc, producto) => acc + (producto.precio * producto.cantidad), 0);
    const usuarioId = 1; // Aquí deberías obtener el id del usuario, por ejemplo desde el localStorage o el token

    const response = await fetch('http://localhost:3000/compras', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ usuario_id: usuarioId, productos: carrito, total })
    });

    const data = await response.json();
    if (response.ok) {
        alert('Compra realizada con éxito');
        localStorage.removeItem('carrito'); // Limpiar el carrito después de la compra
    } else {
        alert('Error: ' + data.message);
    }
});
function verificarAutenticacion() {
    const token = localStorage.getItem('token');
    if (!token) {
        alert('Debes iniciar sesión para realizar esta acción');
        window.location.href = '/login'; // Redirigir al usuario a la página de login
    }
}
