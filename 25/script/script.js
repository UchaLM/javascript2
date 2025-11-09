const listaOriginal = document.querySelector('#listaOriginal');
const listaFiltrada = document.querySelector('#listaFiltrada');
const btnFiltrar = document.querySelector('#btnFiltrar');

const peliculas = [
  { titulo: "Toy Story", edadMinima: 0 },
  { titulo: "Avengers", edadMinima: 13 },
  { titulo: "Deadpool", edadMinima: 18 },
  { titulo: "Shrek", edadMinima: 7 },
  { titulo: "John Wick", edadMinima: 18 },
  { titulo: "Spider-Man", edadMinima: 13 }
];

function mostrarPeliculas() {
  listaOriginal.innerHTML = "";
  peliculas.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.titulo} (Edad mínima: ${p.edadMinima})`;
    listaOriginal.appendChild(li);
  });
}

function filtrarPeliculas() {
  const aptas = peliculas.filter(p => p.edadMinima <= 13);

  listaFiltrada.innerHTML = "";
  aptas.forEach(p => {
    const li = document.createElement('li');
    li.textContent = `${p.titulo} (Edad mínima: ${p.edadMinima})`;
    listaFiltrada.appendChild(li);
  });

  console.log("Películas aptas:", aptas);
}

btnFiltrar.addEventListener('click', filtrarPeliculas);

mostrarPeliculas();
