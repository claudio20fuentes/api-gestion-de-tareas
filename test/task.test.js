import { agregarTarea, listarTareas, actualizarTarea, eliminarTarea } from '../models/task.js';

describe('Pruebas completas de Tareas', () => {

  let tareaId;

  // ✅ Test positivo: agregar tarea válida
  test('Agregar tarea con título válido', async () => {
    const tarea = await agregarTarea('Prueba', 'Descripción de prueba');
    tareaId = tarea.id;
    expect(tarea).toHaveProperty('id');
    expect(tarea.titulo).toBe('Prueba');
    expect(tarea.descripcion).toBe('Descripción de prueba');
    expect(tarea.status).toBe('pendiente');
  });

  // ✅ Listar tareas incluye la creada
  test('Listar tareas incluye la recién creada', async () => {
    const tareas = await listarTareas();
    const encontrada = tareas.find(t => t.id === tareaId);
    expect(encontrada).toBeDefined();
    expect(encontrada.titulo).toBe('Prueba');
  });

  // ✅ Actualizar tarea a completada
  test('Actualizar tarea a completada', async () => {
    const tareaActualizada = await actualizarTarea(tareaId, { status: 'completada' });
    expect(tareaActualizada.status).toBe('completada');
    expect(new Date(tareaActualizada.fechaActualizacion)).toBeInstanceOf(Date);
  });

  // ✅ Eliminar tarea
  test('Eliminar tarea', async () => {
    const tareaEliminada = await eliminarTarea(tareaId);
    expect(tareaEliminada.id).toBe(tareaId);

    // Verificar que ya no existe
    const tareas = await listarTareas();
    const encontrada = tareas.find(t => t.id === tareaId);
    expect(encontrada).toBeUndefined();
  });

  // ❌ Tests negativos
  test('Actualizar tarea inexistente devuelve null', async () => {
    const tarea = await actualizarTarea(9999, { status: 'completada' });
    expect(tarea).toBeNull();
  });

  test('Eliminar tarea inexistente devuelve null', async () => {
    const tarea = await eliminarTarea(9999);
    expect(tarea).toBeNull();
  });

  test('Agregar tarea con título vacío lanza error', async () => {
    await expect(agregarTarea('', 'Descripción')).rejects.toThrow();
  });

  test('Agregar tarea con título > 100 caracteres lanza error', async () => {
    const tituloLargo = 'a'.repeat(101);
    await expect(agregarTarea(tituloLargo, 'Descripción')).rejects.toThrow();
  });

  test('Agregar tarea con descripción > 500 caracteres lanza error', async () => {
    const descripcionLarga = 'a'.repeat(501);
    await expect(agregarTarea('Título válido', descripcionLarga)).rejects.toThrow();
  });

});
