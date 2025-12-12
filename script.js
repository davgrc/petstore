const form = document.getElementById('petForm');
const lista = document.getElementById('listaRegistros');
const estadisticas = document.getElementById('estadisticas');

let mascotas = [];
let atendidas = { Baño: 0, Corte: 0, Consulta: 0 };

form.addEventListener('submit', function(e) {
  e.preventDefault();

  let nombre = document.getElementById('nombre').value.trim().toUpperCase();
  let servicio = document.getElementById('servicio').value;

  mascotas.push({ nombre, servicio, estado: "En espera" });
  actualizarLista();
  form.reset();
});

function actualizarLista() {
  lista.innerHTML = '';
  mascotas.forEach((mascota, index) => {
    const div = document.createElement('div');
    div.classList.add('registro');
    if (index === 0 && mascota.estado === "Atendiendo") {
      div.classList.add('atendiendo');
    }

    const info = document.createElement('span');
    info.textContent = `Mascota: ${mascota.nombre} | Servicio: ${mascota.servicio} | Estado: ${mascota.estado}`;

    const acciones = document.createElement('div');
    acciones.classList.add('acciones');

    if (mascota.estado === "En espera") {
      acciones.innerHTML = `
        <button onclick="atender(${index})">Atender</button>
        <button onclick="editar(${index})">Editar</button>
        <button onclick="eliminar(${index})">Eliminar</button>
        <button onclick="moverCola(${index})">Cola</button>
      `;
    } else if (index === 0 && mascota.estado === "Atendiendo") {
      acciones.innerHTML = `<button onclick="marcarAtendido(${index})">Atendido</button>`;
    }

    div.appendChild(info);
    div.appendChild(acciones);
    lista.appendChild(div);
  });
}

function atender(index) {
  mascotas[index].estado = "Atendiendo";
  const atendiendo = mascotas.splice(index, 1)[0];
  mascotas.unshift(atendiendo);
  actualizarLista();
}

function marcarAtendido(index) {
  const tipo = mascotas[index].servicio;
  atendidas[tipo]++;
  mascotas.splice(index, 1);
  actualizarLista();
  actualizarEstadisticas();
}

function editar(index) {
  const nuevoNombre = prompt("Nuevo nombre:", mascotas[index].nombre);
  if (nuevoNombre) mascotas[index].nombre = nuevoNombre.trim().toUpperCase();
  actualizarLista();
}

function eliminar(index) {
  mascotas.splice(index, 1);
  actualizarLista();
}

function moverCola(index) {
  const movido = mascotas.splice(index, 1)[0];
  mascotas.push(movido);
  actualizarLista();
}

function actualizarEstadisticas() {
  estadisticas.innerHTML = `
    <h3>Mascotas atendidas</h3>
    <p>Baño: ${atendidas.Baño}</p>
    <p>Corte: ${atendidas.Corte}</p>
    <p>Consulta: ${atendidas.Consulta}</p>
  `;
}

function toggleEstadisticas() {
  estadisticas.style.display = estadisticas.style.display === 'none' ? 'block' : 'none';
}

function mostrarLista() {
  actualizarLista();
}