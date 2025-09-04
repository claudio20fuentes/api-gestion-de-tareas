import express from 'express';
import {
  obtenerTareas,
  crearTarea,
  actualizarEstadoTarea,
  eliminarTarea
} from '../controllers/taskControllers.js';

const router = express.Router();

// 📌 GET /tasks → Listar todas las tareas
router.get('/', obtenerTareas);

// 📌 POST /tasks → Crear nueva tarea
router.post('/', crearTarea);

// 📌 PUT /tasks/:id → Actualizar estado de una tarea
router.put('/:id', actualizarEstadoTarea);

// 📌 DELETE /tasks/:id → Eliminar una tarea
router.delete('/:id', eliminarTarea);

export default router;
