import express from 'express';
import taskRoutes from './routes/taskRoutes.js';
import { errorHandler } from './utils/errorHandler.js';
import { crearTabla } from './models/task.js';
import { WebSocketServer } from 'ws';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Servir archivos estáticos desde la carpeta "public"
app.use(express.static(path.join(__dirname, 'public')));

// Inicializar tabla
crearTabla();

// Array de clientes WebSocket
export const clients = [];

// Rutas
app.use('/tasks', taskRoutes);

// Manejo de errores
app.use(errorHandler);

// Servidor HTTP
const server = app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

// Servidor WebSocket
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  console.log('Cliente WebSocket conectado');
  clients.push(ws);

  ws.on('close', () => {
    const index = clients.indexOf(ws);
    if (index > -1) clients.splice(index, 1);
  });
});