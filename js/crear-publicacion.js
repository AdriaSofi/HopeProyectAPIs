function execCmd(command, value = null) {
  document.execCommand(command, false, value);
}

document.getElementById("imagen").addEventListener("change", function () {
  const file = this.files[0];
  if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onload = function (e) {
          const img = `<img src="${e.target.result}" style="max-width:100%; height:auto;">`;
          execCmd("insertHTML", img);
      };
      reader.readAsDataURL(file);
  }
});

document.getElementById("formPublicacion").addEventListener("submit", function (e) {
  const content = document.getElementById("editor").innerHTML;
  document.getElementById("contenido").value = content;
  // Puedes validar o enviar por AJAX si lo deseas
});
