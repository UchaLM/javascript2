const btnFecha = document.querySelector('#btnFecha')
const resultado = document.querySelector('#resultado')

function mostrarFecha() {
  const fecha = new Date()
  const dia = fecha.getDate()
  const mes = fecha.getMonth() + 1
  const anio = fecha.getFullYear()

  const fechaFormateada = `Hoy es ${dia.toString().padStart(2, '0')}/${mes.toString().padStart(2, '0')}/${anio}`
  resultado.textContent = fechaFormateada

  console.log("Día:", dia)
  console.log("Mes:", mes)
  console.log("Año:", anio)
  console.log(fechaFormateada)
}

btnFecha.addEventListener('click', mostrarFecha)
