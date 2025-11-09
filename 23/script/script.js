let carrito = [];

const lista = document.querySelector('#lista');
const btnAgregar = document.querySelector('#btnAgregar');
const btnQuitar = document.querySelector('#btnQuitar');

function mostrarCarrito() {
  lista.innerHTML = "";
  carrito.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.id} - ${p.nombre} ($${p.precio})`;
    lista.appendChild(li);
  });
  console.log("🛒 Carrito:", carrito);
}

function agregarProducto() {
  const id = carrito.length + 1;
  const productos = [
    { id, nombre: "Remera", precio: 5000 },
    { id, nombre: "Pantalón", precio: 8500 },
    { id, nombre: "Zapatillas", precio: 15000 },
    { id, nombre: "Campera", precio: 20000 }
  ];
  const producto = productos[Math.floor(Math.random() * productos.length)];
  carrito.push(producto);
  mostrarCarrito();
}

function quitarUltimo() {
  carrito.pop();
  mostrarCarrito();
}

btnAgregar.addEventListener('click', agregarProducto);
btnQuitar.addEventListener('click', quitarUltimo);
