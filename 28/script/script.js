const btnValidar = document.querySelector('#btnValidar')
const mensaje = document.querySelector('#mensaje')

function validarNombre() {
  const nombre = prompt("Ingresa tu nombre:")
  if (!nombre) {
    mensaje.textContent = "No ingresaste ningún nombre."
    mensaje.style.color = "gray"
    return
  }

  if (nombre.length >= 3) {
    mensaje.textContent = "Nombre válido"
    mensaje.style.color = "green"
  } else {
    mensaje.textContent = "El nombre es demasiado corto"
    mensaje.style.color = "red"
  }

  console.log(`Nombre ingresado: ${nombre} (${nombre.length} caracteres)`)
}

btnValidar.addEventListener('click', validarNombre)
