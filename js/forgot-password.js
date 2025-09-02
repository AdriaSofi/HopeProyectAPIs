document.querySelector("form").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevenir que se recargue la página
    
    // Mostrar el mensaje de confirmación y los botones
    document.querySelector(".mensaje-confirmacion").style.display = "block";
    document.querySelector(".reenviar-email").style.display = "block";
});
