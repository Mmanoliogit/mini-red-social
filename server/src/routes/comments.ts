import { Router } from "express";
import { LIMITS } from "../../../shared/types";
import { cleanText, readBody, sendError } from "../helpers";
import { createComment, findPost, listComments } from "../store";

// mergeParams permite leer :id de la ruta padre (/api/posts/:id/comments)
export const commentsRouter = Router({ mergeParams: true });

// GET /api/posts/:id/comments
commentsRouter.get("/", (req, res) => {
  if (!findPost(req.params.id)) return sendError(res, 404, "Publicación no encontrada");
  res.json(listComments(req.params.id));
});

// POST /api/posts/:id/comments  { author, content }
commentsRouter.post("/", (req, res) => {
  if (!findPost(req.params.id)) return sendError(res, 404, "Publicación no encontrada");

  const body = readBody(req.body);
  const author = cleanText(body.author, "El autor", LIMITS.AUTHOR);
  if (!author.ok) return sendError(res, 400, author.error);

  const content = cleanText(body.content, "El comentario", LIMITS.COMMENT);
  if (!content.ok) return sendError(res, 400, content.error);

  res.status(201).json(createComment(req.params.id, author.value, content.value));
});
