# Mini red social

Publicaciones, likes y comentarios. Backend en Express + TypeScript, frontend en Vite + TypeScript + Tailwind.

## Requisitos

- Node.js 20 o superior (incluye npm)
- Git (opcional, para clonar)
- VS Code (recomendado) con la extensión *Tailwind CSS IntelliSense*

## Instalación y ejecución

Abrí dos terminales en VS Code (Terminal → New Terminal, o `` Ctrl+` ``).

**Terminal 1: servidor (puerto 3001)**
```bash
cd server
npm install
npm run dev
```

**Terminal 2: frontend (puerto 5173)**
```bash
cd client
npm install
npm run dev
```

Abrí http://localhost:5173. El frontend redirige `/api` al servidor (ver `client/vite.config.ts`).

## Endpoints

| Método | Ruta | Body | Respuesta |
|---|---|---|---|
| GET | /api/posts | — | 200 + posts con `commentCount` |
| POST | /api/posts | `{ author, content }` | 201 + post |
| DELETE | /api/posts/:id | — | 204 |
| POST | /api/posts/:id/like | `{ author }` | 200 + post (toggle) |
| GET | /api/posts/:id/comments | — | 200 + comentarios |
| POST | /api/posts/:id/comments | `{ author, content }` | 201 + comentario |

Errores: `{ "error": "mensaje" }` con 400 (validación) o 404 (no existe).

## Estado del proyecto

Hecho:
- [x] API de publicaciones (listar, crear, borrar, like toggle) con validaciones
- [x] Feed con tarjetas, contador de caracteres, estado "Cargando…" y errores
- [x] Autor guardado en localStorage

Pendiente:
- [ ] **Comentarios en el frontend**: expandir la tarjeta al tocar "Comentarios" (ver `TODO` en `main.ts`), listar con `getComments`, agregar con `createComment` y actualizar el contador
- [ ] Contador de caracteres (200) en el campo de comentario
- [ ] Mostrar el like correcto al cambiar el nombre de autor (hoy se actualiza al recargar o al publicar)
- [ ] Fecha de publicacion (hoy se actualiza al recargar o al dar like)
- [ ] Probar todos los códigos de error de la API
- [ ] Extras: persistir en JSON o SQLite, editar publicaciones, "Cargar más", modo oscuro (`dark:`), React
