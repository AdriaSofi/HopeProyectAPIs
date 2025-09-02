document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const emailOrUser = document.getElementById("emailOrUser").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("http://localhost:3000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ emailOrUser, password })
    });

    const data = await res.json();

    if (res.ok) {
      alert("Inicio de sesión exitoso");
      // Guardar token si quieres:
      localStorage.setItem("token", data.token);
      // Redirigir al index
      window.location.href = "index.html";
    } else {
      alert(data.error);
    }
  } catch (err) {
    console.error(err);
    alert("Error al conectar con el servidor");
  }
});

localStorage.setItem("usuario", JSON.stringify(data.usuario));
