function animarYRedirigir(url) {
    // Seleccionar el libro clickeado
    const libro = event.currentTarget;
    const portada = libro.querySelector('.portada');

    // Activar animación
    portada.style.transform = 'rotateY(-180deg)';

    // Redirigir después de la animación
    setTimeout(() => {
        window.location.href = url;
    }, 1000);
}
animarYRedirigir('../libro/libro.html');