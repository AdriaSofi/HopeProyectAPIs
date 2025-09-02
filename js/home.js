// Escribir aqui el código Javascript
document.querySelectorAll('.nuevo-comentario button').forEach(button => {
    button.addEventListener('click', function() {
        const textarea = button.previousElementSibling;
        const commentText = textarea.value.trim();
        if (commentText !== "") {
            // Crear un nuevo comentario
            const comentarioContenedor = document.createElement('div');
            comentarioContenedor.classList.add('comentario');

            const comentarioUsuario = document.createElement('div');
            comentarioUsuario.classList.add('comentario-usuario');

            const img = document.createElement('img');
            img.src = 'https://img.freepik.com/fotos-premium/primer-mujer-feliz-que-coloca-brazos-abiertos-al-aire-libre-sonriendo-camara_109710-2487.jpg'; // Imagen de perfil (puedes cambiarla)
            img.alt = 'Usuario';
            img.classList.add('foto-perfil-publicacion');

            const p = document.createElement('p');
            p.innerHTML = `<strong>Anita García</strong>: ${commentText}`; // Aquí puedes añadir el nombre del usuario dinámicamente

            comentarioUsuario.appendChild(img);
            comentarioUsuario.appendChild(p);

            comentarioContenedor.appendChild(comentarioUsuario);
            // Agregar el nuevo comentario debajo de los comentarios existentes
            const comentarios = button.closest('.comentarios');
            comentarios.insertBefore(comentarioContenedor, comentarios.querySelector('.nuevo-comentario'));

            // Limpiar el campo de texto
            textarea.value = "";
        }
    });
});
