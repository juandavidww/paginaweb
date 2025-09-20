// Imagen predeterminada (asegúrate de tener el archivo "loto.jpg" en la misma carpeta)
const DEFAULT_IMAGE = "image.png";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registro-form");
  const registroContainer = document.getElementById("registro-container");
  const editorContainer = document.getElementById("editor-container");
  const imagen = document.getElementById("imagen");

  // Campos de controles
  const brillo = document.getElementById("brillo");
  const contraste = document.getElementById("contraste");
  const saturacion = document.getElementById("saturacion");
  const rotacion = document.getElementById("rotacion");

  // Registro
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Guardar datos del usuario
    const datos = {
      nombre: document.getElementById("nombre").value,
      correo: document.getElementById("correo").value,
      edad: document.getElementById("edad").value,
      color: document.getElementById("color").value,
      comentario: document.getElementById("comentario").value,
    };
    console.log("Usuario registrado:", datos);

    // Mostrar editor
    registroContainer.classList.add("hidden");
    editorContainer.classList.remove("hidden");

    // Cargar imagen por defecto
    imagen.src = DEFAULT_IMAGE;
  });

  // Función para actualizar filtros
  function aplicarFiltros() {
    imagen.style.filter = `
      brightness(${brillo.value}%)
      contrast(${contraste.value}%)
      saturate(${saturacion.value}%)
    `;
    imagen.style.transform = `rotate(${rotacion.value}deg)`;
  }

  [brillo, contraste, saturacion, rotacion].forEach(control => {
    control.addEventListener("input", aplicarFiltros);
  });
});
