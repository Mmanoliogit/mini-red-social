import express, { type NextFunction, type Request, type Response } from "express";
import { commentsRouter } from "./routes/comments";
import { postsRouter } from "./routes/posts";
import { sendError } from "./helpers";

const PORT = 3001;
const app = express();

app.use(express.json());

app.use("/api/posts", postsRouter);
app.use("/api/posts/:id/comments", commentsRouter);

// Ruta inexistente
app.use((_req, res) => sendError(res, 404, "Ruta no encontrada"));

// JSON mal formado en el body
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  sendError(res, 400, "El cuerpo de la petición no es JSON válido");
});

app.listen(PORT, () => {
  console.log(`API escuchando en http://localhost:${PORT}`);
});
