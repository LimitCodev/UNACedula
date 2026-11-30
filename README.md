# UNACedula

Sistema de votación web para elecciones universitarias, con datos de demostración de las facultades de la UNAC.

**EN —** A web voting system for university elections. A Node.js API stores votes in MySQL, and a plain HTML/JS frontend serves voters, polling-station staff and live results.

Demo publicada: <https://unacedula.vercel.app> (datos ficticios; se reinicia cada día a las 05:00, hora de Lima).

## Cómo probar la demo

Todos los datos son ficticios.

1. **Abrir la mesa 4 (FIIS):** entra como miembro de mesa con DNI `12345678`, código `20230001` y token `MTK-A4F2`,
   y marca asistencia. Repite en otra pestaña con DNI `12345679`, código `20230002` y token `MTK-B7C1`.
   Con 2 presentes, pulsa «Iniciar mesa».
2. **Votar:** entra como votante con DNI `12345680`, código `20230003` y PIN `9012` (o `12345678` / `20230001` / `1234`).
3. **Resultados:** abre la página de estadísticas.

Cada elector vota una vez por día; el reinicio diario borra los votos y cierra las mesas.

## Seguridad de la demo pública

- El panel `/god/*` no tiene autenticación, así que en producción está apagado (solo responde con `GOD_ENABLED=1`).
- Al ingresar, el votante recibe una firma (`token_voto`, HMAC con `SESSION_SECRET`); sin ella no se puede votar.
- Un voto solo entra si las elecciones están activas, la mesa está abierta y es de la facultad del elector.
  El cambio de `ya_voto` es atómico: pedidos simultáneos no registran dos votos.
- Solo un miembro presente de la mesa, con su token, puede abrirla. La API no publica los tokens de los miembros.
- El reinicio diario (`GET /cron/reset-demo`) lo llama Vercel Cron con `Authorization: Bearer CRON_SECRET`.
- Los errores devuelven un mensaje genérico; el detalle solo va al log del servidor.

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

2. Copia `backend/.env.example` a `backend/.env` y completa `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`
   y `SESSION_SECRET` (por ejemplo, `openssl rand -hex 32`). En el hosting define además `CRON_SECRET`.
   El archivo `.env` no se sube al repo.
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

4. Abre `frontend/index.html` en el navegador.

## Estructura

```
backend/    API REST en Express (index.js) y Dockerfile
database/   schema.sql y seed.sql con datos ficticios
frontend/   páginas: inicio, votante, mesa, estadísticas y panel de desarrollador
```

## Contexto

Proyecto de 2026. Licencia MIT.
