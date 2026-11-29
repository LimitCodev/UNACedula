# UNACedula

Sistema de votación web para elecciones universitarias, con datos de demostración de las facultades de la UNAC.

**EN —** A web voting system for university elections. A Node.js API stores votes in MySQL, and a plain HTML/JS frontend serves voters, polling-station staff and live results.

Demo publicada: <https://statuesque-rolypoly-32e54c.netlify.app/>

## Funciones principales

- Acceso separado para votantes (DNI, código de alumno y PIN) y para miembros de mesa (DNI, código y token de mesa).
- Solo vota quien tiene al menos 12 créditos matriculados, y cada elector vota una sola vez. Se admite el voto en blanco.
- Panel de mesa: marcar asistencia, abrir la mesa con al menos 2 miembros presentes y ver conteo y avance.
- Estadísticas globales y por facultad con gráficas de Chart.js.
- Panel de desarrollador para la demo: activar elecciones, habilitar suplentes, forzar apertura, extender horario, simular votos y reiniciar datos.
- Registro de auditoría de cada acción en la tabla `auditoria_electoral`.

## Stack

- Backend: Node.js 20, Express 5 y `mysql2`. Imagen Docker en `backend/Dockerfile`.
- Base de datos: MySQL (el esquema indica que es compatible con TiDB Serverless).
- Frontend: HTML, CSS y JavaScript vanilla, sin build.

## Cómo ejecutarlo en local

1. Crea la base de datos y carga los datos ficticios de demo:

   ```bash
   mysql -u root -p < database/schema.sql
   mysql -u root -p < database/seed.sql
   ```

2. Copia `backend/.env.example` a `backend/.env` y completa `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` y `DB_NAME`.
   El archivo `.env` no se sube al repo. En el hosting, define esas mismas variables.
3. Instala y arranca el backend. Escucha en el puerto 8080.

   ```bash
   cd backend
   pnpm install
   node index.js
   ```

   También puedes usar Docker:

   ```bash
   docker build -t unacedula-backend backend
   docker run --rm --env-file backend/.env -p 8080:8080 unacedula-backend
   ```

4. En `frontend/js/api.js`, cambia `BASE_URL` a `http://localhost:8080`.
5. Abre `frontend/index.html` en el navegador.

## Estructura

```
backend/    API REST en Express (index.js) y Dockerfile
database/   schema.sql y seed.sql con datos ficticios
frontend/   páginas: inicio, votante, mesa, estadísticas y panel de desarrollador
```

## Contexto

Proyecto de 2026. Licencia MIT.
