import { randomUUID } from "node:crypto";
import type { Comment, Post, PostWithCount } from "../../shared/types";

// Datos en memoria. Se pierden al reiniciar el servidor (extra: persistir en JSON o SQLite).
const posts: Post[] = [];
let comments: Comment[] = [];

function withCount(post: Post): PostWithCount {
  return {
    ...post,
    commentCount: comments.filter((c) => c.postId === post.id).length,
  };
}

// Los posts se insertan con unshift, así que ya están del más nuevo al más viejo.
export function listPosts(): PostWithCount[] {
  return posts.map(withCount);
}

export function findPost(id: string): Post | undefined {
  return posts.find((p) => p.id === id);
}

export function createPost(author: string, content: string): Post {
  const post: Post = {
    id: randomUUID(),
    author,
    content,
    createdAt: new Date().toISOString(),
    likes: [],
  };
  posts.unshift(post);
  return post;
}

// Devuelve false si el post no existe. Borra también sus comentarios.
export function deletePost(id: string): boolean {
  const index = posts.findIndex((p) => p.id === id);
  if (index === -1) return false;
  posts.splice(index, 1);
  comments = comments.filter((c) => c.postId !== id);
  return true;
}

// Toggle: si el autor ya dio like, lo quita; si no, lo agrega.
export function toggleLike(id: string, author: string): PostWithCount | undefined {
  const post = findPost(id);
  if (!post) return undefined;
  post.likes = post.likes.includes(author)
    ? post.likes.filter((a) => a !== author)
    : [...post.likes, author];
  return withCount(post);
}

// Orden cronológico: del más viejo al más nuevo (así se guardan).
export function listComments(postId: string): Comment[] {
  return comments.filter((c) => c.postId === postId);
}

export function createComment(postId: string, author: string, content: string): Comment {
  const comment: Comment = {
    id: randomUUID(),
    postId,
    author,
    content,
    createdAt: new Date().toISOString(),
  };
  comments.push(comment);
  return comment;
}
