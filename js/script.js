const tabs = document.querySelectorAll('.tab');
    const contenidos = {
        publicaciones: document.getElementById('contenido-publicaciones'),
        archivos: document.getElementById('contenido-archivos'),
        publicar: document.getElementById('contenido-publicar')
    };

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Quitar clase 'active' de todas las pestañas
            tabs.forEach(t => t.classList.remove('active'));
            // Activar la pestaña clickeada
            tab.classList.add('active');

            // Ocultar todos los contenidos
            Object.values(contenidos).forEach(c => c.style.display = 'none');

            // Mostrar el contenido correspondiente
            const tipo = tab.getAttribute('data-tab');
            contenidos[tipo].style.display = 'block';
        });
    });