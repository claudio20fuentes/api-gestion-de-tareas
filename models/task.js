import { openDb } from '../config/db.js';

export async function crearTabla() {
  const db = await openDb();
  await db.exec(`
    CREATE TABLE IF NOT EXISTS tareas (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titulo TEXT NOT NULL CHECK(length(titulo) <= 100),
      descripcion TEXT CHECK(length(descripcion) <= 500),
      status TEXT DEFAULT 'pendiente',
      fechaCreacion DATETIME DEFAULT CURRENT_TIMESTAMP,
      fechaActualizacion DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Trigger para actualizar fechaActualizacion automáticamente en updates
  await db.exec(`
    CREATE TRIGGER IF NOT EXISTS update_fechaActualizacion
    AFTER UPDATE ON tareas
    FOR EACH ROW
    BEGIN
      UPDATE tareas
      SET fechaActualizacion = CURRENT_TIMESTAMP
      WHERE id = OLD.id;
    END;
  `);
}

export async function listarTareas() {
  const db = await openDb();
  return db.all('SELECT * FROM tareas');
}

export async function agregarTarea(titulo, descripcion = null) {
  if (!titulo || titulo.trim() === '') {
    throw new Error('El título es obligatorio');
  }
  const db = await openDb();
  const result = await db.run(
    'INSERT INTO tareas (titulo, descripcion) VALUES (?, ?)',
    [titulo, descripcion]
  );
  return {
    id: result.lastID,
    titulo,
    descripcion,
    status: 'pendiente'
  };
}

export async function actualizarTarea(id, { status }) {
  const db = await openDb();
  const tarea = await db.get('SELECT * FROM tareas WHERE id = ?', [id]);
  if (!tarea) return null;

  await db.run(
    `UPDATE tareas
     SET status = ?
     WHERE id = ?`,
    [status ?? tarea.status, id]
  );

  return db.get('SELECT * FROM tareas WHERE id = ?', [id]);
}


export async function eliminarTarea(id) {
  const db = await openDb();
  const tarea = await db.get('SELECT * FROM tareas WHERE id = ?', [id]);
  if (!tarea) return null;

  await db.run('DELETE FROM tareas WHERE id = ?', [id]);
  return tarea;
}
