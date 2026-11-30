import type { ApiError, Comment, Post, PostWithCount } from "../../shared/types";

const BASE = "/api/posts";

function isApiError(data: unknown): data is ApiError {
  return typeof data === "object" && data !== null && "error" in data && typeof data.error === "string";
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...init,
  });

  if (!res.ok) {
    const data: unknown = await res.json().catch(() => null);
    throw new Error(isApiError(data) ? data.error : `Error ${res.status}`);
  }

  if (res.status === 204) return undefined as T;
  return (await res.json()) as T;
}

export const getPosts = () => request<PostWithCount[]>(BASE);

export const createPost = (author: string, content: string) =>
  request<Post>(BASE, { method: "POST", body: JSON.stringify({ author, content }) });

export const deletePost = (id: string) =>
  request<void>(`${BASE}/${id}`, { method: "DELETE" });

export const toggleLike = (id: string, author: string) =>
  request<PostWithCount>(`${BASE}/${id}/like`, { method: "POST", body: JSON.stringify({ author }) });

export const getComments = (id: string) =>
  request<Comment[]>(`${BASE}/${id}/comments`);

export const createComment = (id: string, author: string, content: string) =>
  request<Comment>(`${BASE}/${id}/comments`, { method: "POST", body: JSON.stringify({ author, content }) });
