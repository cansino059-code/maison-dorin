// Desplazamiento suave al hacer clic en los enlaces del menú
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Alerta de compra (simula el carrito)
const btnComprar = document.querySelector('.btn');
if (btnComprar) {
    btnComprar.addEventListener('click', () => {
        alert('¡Gracias por elegir Maison d\'Orin! En la próxima versión, este botón va a agregar el producto al carrito de compras.');
    });
}
