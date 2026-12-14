const usuarios = document.getElementById("usuarios");
const servidores = document.getElementById("servidores");
let n = 100;

function actualizar() {
  usuarios.textContent = n;
  // Escalado automático: 1 servidor cada 500 usuarios
  servidores.textContent = Math.max(1, Math.ceil(n / 500));
}

document.getElementById("btn-subir").addEventListener("click", () => { n *= 10; actualizar(); });
document.getElementById("btn-bajar").addEventListener("click", () => { n = 100; actualizar(); });
