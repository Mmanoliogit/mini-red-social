export interface Post {
  id: string;
  author: string;
  content: string;
  createdAt: string; // ISO
  likes: string[];   // autores que dieron like
}

export interface Comment {
  id: string;
  postId: string;
  author: string;
  content: string;
  createdAt: string; // ISO
}

// Lo que devuelve GET /api/posts (y el toggle de like)
export interface PostWithCount extends Post {
  commentCount: number;
}

export interface ApiError {
  error: string;
}

export const LIMITS = {
  AUTHOR: 50,
  POST: 280,
  COMMENT: 200,
} as const;
