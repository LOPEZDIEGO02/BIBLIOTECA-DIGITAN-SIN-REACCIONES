document.addEventListener('DOMContentLoaded', () => {
    const book = document.querySelector('.book');
    const pages = document.querySelectorAll('.page');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    let currentPage = 1;

    // Función para pasar la página
    function turnPage(page) {
        if (page < 1 || page > pages.length) return;
        const angle = (page - 1) * -180;
        book.style.transform = `rotateY(${angle}deg)`;
        currentPage = page;
    }

    // Eventos para los botones
    prevBtn.addEventListener('click', () => turnPage(currentPage - 1));
    nextBtn.addEventListener('click', () => turnPage(currentPage + 1));

    // Evento para hacer clic en los bordes del libro
    book.addEventListener('click', (e) => {
        const rect = book.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        if (clickX < rect.width / 2) {
            turnPage(currentPage - 1);
        } else {
            turnPage(currentPage + 1);
        }
    });

    // Inicializar
    turnPage(1);
});
