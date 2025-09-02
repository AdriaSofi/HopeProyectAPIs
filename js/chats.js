const tabs = document.querySelectorAll('.tab');
const chatItems = document.querySelectorAll('.chat-item');
const searchInput = document.querySelector('.search-bar input');

function filtrarChats(filtro) {
    chatItems.forEach(item => {
        const texto = item.textContent.toLowerCase();
        let visible = false;

        switch (filtro) {
            case 'todos':
                visible = true;
                break;
            case 'noleidos':
                visible = item.querySelector('.icon-noread') !== null;
                break;
            case 'amigos':
            case 'siguiendo':
            case 'seguidor':
                visible = texto.includes(filtro);
                break;
            case 'verificados':
                visible = texto.includes('✔') || texto.includes('usuario verificado');
                break;
            default:
                visible = texto.includes(filtro);
        }

        item.style.display = visible ? 'flex' : 'none';
    });
}

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const filtro = tab.getAttribute('data-tab');
        filtrarChats(filtro);
    });
});

searchInput.addEventListener('input', () => {
    const termino = searchInput.value.trim().toLowerCase();
    filtrarChats(termino);
});
