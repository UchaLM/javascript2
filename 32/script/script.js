const btnCalcular = document.querySelector('#btnCalcular')
const resultado = document.querySelector('#resultado')

function calcularDias() {
  const hoy = new Date()
  const concierto = new Date('2025-12-20')
  const diferenciaMs = concierto - hoy
  const diasFaltantes = Math.ceil(diferenciaMs / (1000 * 60 * 60 * 24))

  resultado.textContent = `Faltan ${diasFaltantes} días para el concierto`
  console.log(`Faltan ${diasFaltantes} días para el concierto`)
}

btnCalcular.addEventListener('click', calcularDias)
