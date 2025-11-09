const btnBuscar = document.querySelector('#btnBuscar')
const mensaje = document.querySelector('#mensaje')

function buscarPalabra() {
  const texto = prompt("Escribe una palabra:")
  if (!texto) {
    mensaje.textContent = "No escribiste nada."
    mensaje.style.color = "gray"
    return
  }

  const palabra = texto.toLowerCase()
  if (palabra === "javascript") {
    mensaje.textContent = "¡Encontrado!"
    mensaje.style.color = "green"
  } else {
    mensaje.textContent = "No se encontró coincidencia."
    mensaje.style.color = "red"
  }

  console.log(`Texto ingresado: ${texto} | Normalizado: ${palabra}`)
}

btnBuscar.addEventListener('click', buscarPalabra)
