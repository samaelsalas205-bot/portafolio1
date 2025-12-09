/* ============================
   MODO OSCURO
============================ */
const modoToggle = document.getElementById("modoToggle");
modoToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("modo", document.body.classList.contains("dark"));
});

window.onload = () => {
  if (localStorage.getItem("modo") === "true") {
    document.body.classList.add("dark");
  }
};

/* ============================
   FORMULARIO
============================ */
const formulario = document.getElementById("formulario");
const respuesta = document.getElementById("respuesta");

formulario.addEventListener("submit", (e) => {
  e.preventDefault();

  const nombre = formulario.nombre.value.trim();
  const email = formulario.email.value.trim();
  const mensaje = formulario.mensaje.value.trim();

  if (!nombre || !email || !mensaje) {
    respuesta.textContent = "⚠️ Completa todos los campos";
    respuesta.style.color = "#ff7675";
    return;
  }

  respuesta.textContent = `✔ Gracias ${nombre}, tu mensaje ha sido enviado (simulado).`;
  respuesta.style.color = "#55efc4";

  formulario.reset();
});
