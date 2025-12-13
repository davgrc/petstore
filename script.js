// --- LOGIN ---
loginForm.addEventListener('submit', function(e) {
  e.preventDefault();
  const usuario = document.getElementById('usuario').value.trim().toLowerCase();
  const clave = document.getElementById('clave').value.trim();

  if (usuario === "admin" && clave === "1234") {
    alert("Bienvenido " + usuario);
    loginContainer.style.display = 'none';
    dashboard.style.display = 'block';

    // Mostrar nombre debajo de cerrar sesión
    document.getElementById('userNameDisplay').textContent = "Usuario: " + usuario;
  } else {
    alert("Usuario o contraseña incorrectos");
  }
});

// --- LOGOUT ---
logoutBtn.addEventListener('click', () => {
  dashboard.style.display = 'none';
  loginContainer.style.display = 'block';

  // Limpiar campos y nombre
  document.getElementById('usuario').value = '';
  document.getElementById('clave').value = '';
  document.getElementById('userNameDisplay').textContent = '';
});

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
    div.setAttribute("data-servicio", mascota.servicio); // <<< NUEVO

    if (index === 0 && mascota.estado === "Atendiendo") {
      div.classList.add('atendiendo');
    }

    const info = document.createElement('div');
    info.classList.add('info');

    const nombre = document.createElement('div');
    nombre.classList.add('nombre');
    nombre.textContent = mascota.nombre;

    const servicio = document.createElement('div');
    servicio.classList.add('servicio');
    servicio.textContent = mascota.servicio;

    const estado = document.createElement('div');
    estado.classList.add('estado');
    estado.textContent = mascota.estado;

    info.appendChild(nombre);
    info.appendChild(servicio);
    info.appendChild(estado);

    const acciones = document.createElement('div');
    acciones.classList.add('acciones');

    if (mascota.estado === "En espera") {
      acciones.innerHTML = `
        <button onclick="atender(${index})">Atender</button>
        <button onclick="editar(${index})">Editar</button>
        <button onclick="eliminar(${index})">Eliminar</button>
      `;
    } else if (mascota.estado === "Atendiendo") {
      acciones.innerHTML = `
        <button onclick="marcarAtendido(${index})">Atendido</button>
        <button onclick="moverCola(${index})">Cola</button>
      `;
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
  movido.estado = "En espera"; // <<< NUEVO: vuelve al estado original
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