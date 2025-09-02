//Permitir insertar una imagen
function mostrarImagen(event) {
    const archivo = event.target.files[0];
    const reader = new FileReader();

    reader.onload = function (e) {
        const imagenPreview = document.getElementById('foto-preview');
        imagenPreview.style.display = 'block'; 
        imagenPreview.src = e.target.result; 
    };

    if (archivo) {
        reader.readAsDataURL(archivo);
    }
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector(".formulario-registro");

  form.addEventListener("submit", async (e) => {
    e.preventDefault(); // evita que se recargue la página

    const data = {
      nombre: document.getElementById("nombre").value,
      apellidos: document.getElementById("apellidos").value,
      usuario: document.getElementById("nombre-usuario").value,
      email: document.getElementById("correo").value,
      password: document.getElementById("contrasena").value,
      biografia: document.getElementById("biografia").value,
      pais: document.getElementById("pais").value,
      fechaNacimiento: document.getElementById("fecha-nacimiento").value,
    };

    try {
      const res = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        alert("Registro exitoso");
        window.location.href = "registro-exitoso.html";
      } else {
        alert("Error: " + result.error);
      }
    } catch (err) {
      console.error(err);
      alert("No se pudo conectar con el servidor");
    }
  });
});