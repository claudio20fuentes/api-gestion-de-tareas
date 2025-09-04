API de Gestión de Tareas

**Descripción**

API REST en Node.js y Express para gestionar tareas pendientes en tiempo real.
Incluye WebSockets para notificar a todos los clientes cuando se crean, actualizan o eliminan tareas.

**Requisitos**

Node.js ≥ 18

npm

**Instalación**

1. Clona el repositorio:
git clone https://github.com/claudio20fuentes/api-gestion-de-tareas.git
cd api-gestion-de-tareas

2. Instala dependencias:
npm install

**Ejecución**

npm start
El servidor correrá en http://localhost:3000.
WebSockets disponibles en la misma URL.

**Frontend**

Se incluye un frontend básico en public/index.html que permite:

Listar tareas en una tabla.

Agregar nuevas tareas.

Completar tareas pendientes.

Eliminar tareas.

El frontend se conecta automáticamente a la API y a los WebSockets para actualizar la lista de tareas en tiempo real. Solo abre en tu navegador:
http://localhost:3000

**Endpoints**

GET /tasks → Listar tareas

POST /tasks → Crear tarea { titulo, descripcion }

PUT /tasks/:id → Actualizar estado { status }

DELETE /tasks/:id → Eliminar tarea

**Decisiones de diseño**

SQLite para simplificar la base de datos.

Validación de longitud y obligatoriedad de campos en el controlador.

WebSockets (ws) para notificaciones en tiempo real.

Separación de responsabilidades: modelos, controladores, rutas y servidor.

**Pruebas unitarias**

Se usó Jest para pruebas de modelo (agregar, listar, actualizar, eliminar).

Para ejecutar tests:
npm test

**Prueba de WebSockets**

puedes usar wscat
 para conectarte:
wscat -c ws://localhost:3000
