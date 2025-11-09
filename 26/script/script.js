const listaUsuarios = document.querySelector('#listaUsuarios')
const btnBuscar = document.querySelector('#btnBuscar')
const resultado = document.querySelector('#resultado')

const usuarios = [
  { id: 1, nombre: "Lucas Soto", email: "lucassoto@mail.com" },
  { id: 2, nombre: "Ariel Arriagada", email: "leirababy@mail.com" },
  { id: 3, nombre: "Erik Perez", email: "erikpo@mail.com" },
  { id: 4, nombre: "Valentino Michanie", email: "valenmichanie@mail.com" }
]

function mostrarUsuarios() {
  listaUsuarios.innerHTML = ""
  usuarios.forEach(u => {
    const li = document.createElement('li')
    li.textContent = `ID: ${u.id} - ${u.nombre} (${u.email})`
    listaUsuarios.appendChild(li)
  })
}

function buscarUsuario() {
  const usuario = usuarios.find(u => u.id === 3)
  if (usuario) {
    resultado.textContent = `Usuario encontrado: ${usuario.nombre} - ${usuario.email}`
  } else {
    resultado.textContent = "No se encontró el usuario con ID 3."
  }
  console.log("Resultado:", usuario)
}

btnBuscar.addEventListener('click', buscarUsuario)
mostrarUsuarios()
