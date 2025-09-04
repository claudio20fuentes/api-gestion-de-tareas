const lista = document.getElementById('tareas');
const tituloInput = document.getElementById('titulo');
const descripcionInput = document.getElementById('descripcion');
const agregarBtn = document.getElementById('agregarBtn');

// Función para obtener y renderizar tareas
async function cargarTareas() {
  const res = await fetch('/tasks');
  const tareas = await res.json();
  lista.innerHTML = '';

  tareas.forEach(t => {
    const tr = document.createElement('tr');

    const fechaCreacionLocal = new Date(t.fechaCreacion + 'Z').toLocaleString('es-CL', {
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
    });
    const fechaActualizacionLocal = new Date(t.fechaActualizacion + 'Z').toLocaleString('es-CL', {
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit'
    });

    tr.innerHTML = `
      <td>${t.id}</td>
      <td>${t.titulo}</td>
      <td>${t.descripcion}</td>
      <td class="${t.status === 'pendiente' ? 'pendiente' : 'completada'}">${t.status}</td>
      <td>${fechaCreacionLocal}</td>
      <td>${fechaActualizacionLocal}</td>
      <td>
        ${t.status === 'pendiente' ? `<button class="completarBtn">Completar</button>` : ''}
        <button class="eliminarBtn">Eliminar</button>
      </td>
    `;

    // Botón completar
    if (t.status === 'pendiente') {
      tr.querySelector('.completarBtn').onclick = async () => {
        await fetch(`/tasks/${t.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: 'completada' })
        });
      };
    }

    // Botón eliminar
    tr.querySelector('.eliminarBtn').onclick = async () => {
      await fetch(`/tasks/${t.id}`, { method: 'DELETE' });
    };

    lista.appendChild(tr);
  });
}

// Agregar nueva tarea
agregarBtn.onclick = async () => {
  const titulo = tituloInput.value.trim();
  const descripcion = descripcionInput.value.trim();
  if (!titulo) return alert('El título es obligatorio');

  await fetch('/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ titulo, descripcion })
  });

  tituloInput.value = '';
  descripcionInput.value = '';
};

// WebSocket para actualizar en tiempo real
const ws = new WebSocket(`ws://${location.host}`);
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  switch(data.event) {
    case 'newTask':
    case 'taskUpdated':
    case 'taskDeleted':
      cargarTareas();
      break;
  }
};

// Cargar tareas inicial
cargarTareas();
