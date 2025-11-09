const listaOriginal = document.querySelector('#listaOriginal')
const listaDescuento = document.querySelector('#listaDescuento')
const btnMostrar = document.querySelector('#btnMostrar')

const productos = [
  { nombre: "Remera", precio: 5000 },
  { nombre: "Pantalón", precio: 12000 },
  { nombre: "Zapatillas", precio: 25000 },
  { nombre: "Campera", precio: 18000 },
  { nombre: "Gorra", precio: 4000 }
]

function mostrarProductos() {
  listaOriginal.innerHTML = ""
  listaDescuento.innerHTML = ""

  productos.forEach(p => {
    const li = document.createElement('li')
    li.textContent = `${p.nombre} - $${p.precio}`
    listaOriginal.appendChild(li)
  })

  const productosCaros = productos.filter(p => p.precio > 10000)
  const productosConDescuento = productosCaros.map(p => {
    return {
      nombre: p.nombre,
      precioOriginal: p.precio,
      precioConDescuento: Math.round(p.precio * 0.9)
    }
  })

  productosConDescuento.forEach(p => {
    const li = document.createElement('li')
    li.textContent = `${p.nombre} - Antes: $${p.precioOriginal} | Ahora: $${p.precioConDescuento}`
    listaDescuento.appendChild(li)
  })

  console.log("Productos caros con descuento:", productosConDescuento)
}

btnMostrar.addEventListener('click', mostrarProductos)
