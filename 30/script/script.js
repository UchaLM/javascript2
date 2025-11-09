const btnCensurar = document.querySelector('#btnCensurar')
const resultado = document.querySelector('#resultado')

function censurarComentario() {
  const comentario = prompt("Escribe tu comentario:")
  if (!comentario) {
    resultado.textContent = "No escribiste ningún comentario."
    resultado.style.color = "gray"
    return
  }

  const censurado = comentario.replaceAll("tonto", "****")
  resultado.textContent = censurado
  resultado.style.color = "black"
  console.log("Comentario original:", comentario)
  console.log("Comentario censurado:", censurado)
}

btnCensurar.addEventListener('click', censurarComentario)
