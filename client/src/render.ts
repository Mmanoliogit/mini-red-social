import type { PostWithCount } from "../../shared/types";

const rtf = new Intl.RelativeTimeFormat("es", { numeric: "auto" });

const ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

// Evita inyección de HTML al insertar texto de usuarios
export function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) => ESCAPES[c] ?? c);
}

// "hace 5 minutos", "hace 2 días", etc.
export function timeAgo(iso: string, now = Date.now()): string {
  const diffSec = Math.round((new Date(iso).getTime() - now) / 1000);
  const units: [Intl.RelativeTimeFormatUnit, number][] = [
    ["year", 31536000],
    ["month", 2592000],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
    ["second", 1],
  ];
  for (const [unit, secs] of units) {
    if (Math.abs(diffSec) >= secs || unit === "second") {
      return rtf.format(Math.round(diffSec / secs), unit);
    }
  }
  return "";
}

export function renderPostCard(post: PostWithCount, currentAuthor: string): string {
  const liked = currentAuthor !== "" && post.likes.includes(currentAuthor);
  const likeClass = liked
    ? "text-rose-600 font-semibold"
    : "text-gray-500 hover:text-rose-600";

  return `
    <article class="w-full rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <header class="flex items-baseline justify-between gap-2">
        <h2 class="truncate font-semibold text-gray-900">${escapeHtml(post.author)}</h2>
        <time datetime="${post.createdAt}" class="shrink-0 text-xs text-gray-500">
          ${timeAgo(post.createdAt)}
        </time>
      </header>

      <p class="mt-2 whitespace-pre-wrap break-words text-gray-800">${escapeHtml(post.content)}</p>

      <footer class="mt-3 flex items-center gap-4 text-sm">
        <button type="button" data-action="like" data-id="${post.id}"
          aria-pressed="${liked}"
          class="flex items-center gap-1 ${likeClass}">
          <span>${liked ? "♥" : "♡"}</span>
          <span>${post.likes.length}</span>
        </button>

        <button type="button" data-action="comments" data-id="${post.id}"
          class="text-gray-500 hover:text-indigo-600">
          💬 ${post.commentCount}
        </button>

        <button type="button" data-action="delete" data-id="${post.id}"
          class="ml-auto text-xs text-gray-400 hover:text-red-600">
          Borrar
        </button>
      </footer>

      <!-- TODO: aquí va la sección de comentarios (ver README) -->
      <section data-comments-for="${post.id}" class="mt-3 hidden border-t border-gray-100 pt-3"></section>
    </article>`;
}

export function renderEmpty(): string {
  return `<p class="py-10 text-center text-gray-500">Todavía no hay publicaciones. ¡Sé el primero!</p>`;
}
