const listaOriginal = document.querySelector('#listaOriginal');
const listaIVA = document.querySelector('#listaIVA');
const btnMostrar = document.querySelector('#btnMostrar');

const productos = [
  { nombre: "Remera", precio: 5000 },
  { nombre: "Pantalón", precio: 8500 },
  { nombre: "Zapatillas", precio: 15000 }
];

function mostrarProductos() {
  listaOriginal.innerHTML = "";
  listaIVA.innerHTML = "";

  productos.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.nombre} - $${p.precio}`;
    listaOriginal.appendChild(li);
  });

  const productosConIVA = productos.map(p => {
    return { 
      nombre: p.nombre, 
      precio: p.precio, 
      precioConIVA: Math.round(p.precio * 1.21)
    };
  });

  productosConIVA.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.nombre} - $${p.precioConIVA} (con IVA)`;
    listaIVA.appendChild(li);
  });

  console.log("Array original:", productos);
  console.log("Array con IVA:", productosConIVA);
}

btnMostrar.addEventListener('click', mostrarProductos);
