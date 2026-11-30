import { Router } from "express";
import { LIMITS } from "../../../shared/types";
import { cleanText, readBody, sendError } from "../helpers";
import { createPost, deletePost, listPosts, toggleLike } from "../store";

export const postsRouter = Router();

// GET /api/posts
postsRouter.get("/", (_req, res) => {
  res.json(listPosts());
});

// POST /api/posts  { author, content }
postsRouter.post("/", (req, res) => {
  const body = readBody(req.body);

  const author = cleanText(body.author, "El autor", LIMITS.AUTHOR);
  if (!author.ok) return sendError(res, 400, author.error);

  const content = cleanText(body.content, "El texto", LIMITS.POST);
  if (!content.ok) return sendError(res, 400, content.error);

  res.status(201).json(createPost(author.value, content.value));
});

// DELETE /api/posts/:id
postsRouter.delete("/:id", (req, res) => {
  if (!deletePost(req.params.id)) {
    return sendError(res, 404, "Publicación no encontrada");
  }
  res.status(204).end();
});

// POST /api/posts/:id/like  { author }   (toggle)
postsRouter.post("/:id/like", (req, res) => {
  const author = cleanText(readBody(req.body).author, "El autor", LIMITS.AUTHOR);
  if (!author.ok) return sendError(res, 400, author.error);

  const updated = toggleLike(req.params.id, author.value);
  if (!updated) return sendError(res, 404, "Publicación no encontrada");

  res.json(updated);
});
