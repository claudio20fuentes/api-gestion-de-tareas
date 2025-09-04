import * as Tarea from '../models/task.js';
import { clients } from '../index.js';

// 📌 GET /tasks - Obtener todas las tareas
export async function obtenerTareas(req, res, next) {
  try {
    const tareas = await Tarea.listarTareas();
    res.json(tareas);
  } catch (err) {
    next(err);
  }
}

// 📌 POST /tasks - Crear una nueva tarea
export async function crearTarea(req, res, next) {
  try {
    const { titulo, descripcion } = req.body;

    if (!titulo || titulo.trim() === '') {
      return res.status(400).json({ error: 'El campo "titulo" es obligatorio' });
    }

    if (titulo.length > 100) {
      return res.status(400).json({ error: 'El campo "titulo" no puede superar los 100 caracteres' });
    }

    if (descripcion && descripcion.length > 500) {
      return res.status(400).json({ error: 'El campo "descripcion" no puede superar los 500 caracteres' });
    }

    const nuevaTarea = await Tarea.agregarTarea(titulo, descripcion);
    res.status(201).json(nuevaTarea);

    // Emitir evento WebSocket a todos los clientes
    clients.forEach(client => client.send(JSON.stringify({ event: 'newTask', payload: nuevaTarea })));

  } catch (err) {
    next(err);
  }
}

// 📌 PUT /tasks/:id - Actualizar el estado de una tarea
export async function actualizarEstadoTarea(req, res, next) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: 'El campo "status" es obligatorio' });
    }

    const tareaActualizada = await Tarea.actualizarTarea(id, { status });

    if (!tareaActualizada) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    res.json(tareaActualizada);

    // Emitir evento WebSocket
    clients.forEach(client => client.send(JSON.stringify({
      event: 'taskUpdated',
      payload: { id: tareaActualizada.id, status: tareaActualizada.status }
    })));

  } catch (err) {
    next(err);
  }
}

// 📌 DELETE /tasks/:id - Eliminar una tarea
export async function eliminarTarea(req, res, next) {
  try {
    const { id } = req.params;

    const tareaEliminada = await Tarea.eliminarTarea(id);

    if (!tareaEliminada) {
      return res.status(404).json({ error: 'Tarea no encontrada' });
    }

    res.json({ mensaje: 'Tarea eliminada correctamente', tarea: tareaEliminada });

    // Emitir evento WebSocket
    clients.forEach(client => client.send(JSON.stringify({
      event: 'taskDeleted',
      payload: { id: tareaEliminada.id }
    })));

  } catch (err) {
    next(err);
  }
}
