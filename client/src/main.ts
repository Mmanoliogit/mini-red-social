import "./style.css";
import type { Post, PostWithCount } from "../../shared/types";
import { LIMITS } from "../../shared/types";
import { createPost, deletePost, getPosts, toggleLike } from "./api";
import { renderEmpty, renderPostCard } from "./render";

const AUTHOR_KEY = "mrs-author";

// Busca un elemento por id y falla con un mensaje claro si no existe
function el<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Falta #${id} en index.html`);
  return node as T;
}

const form = el<HTMLFormElement>("post-form");
const authorInput = el<HTMLInputElement>("author");
const contentInput = el<HTMLTextAreaElement>("content");
const authorCount = el<HTMLSpanElement>("author-count");
const contentCount = el<HTMLSpanElement>("content-count");
const formError = el<HTMLParagraphElement>("form-error");
const status = el<HTMLDivElement>("status");
const feed = el<HTMLElement>("feed");

let posts: PostWithCount[] = [];

function messageOf(err: unknown): string {
  return err instanceof Error ? err.message : "Ocurrió un error inesperado";
}

function showError(message: string): void {
  status.textContent = message;
  status.classList.remove("hidden");
}

function clearError(): void {
  status.textContent = "";
  status.classList.add("hidden");
}

function currentAuthor(): string {
  return authorInput.value.trim();
}

// Contador de caracteres restantes
function bindCounter(input: HTMLInputElement | HTMLTextAreaElement, counter: HTMLElement, max: number): void {
  const update = (): void => {
    counter.textContent = `${max - input.value.length} restantes`;
  };
  input.addEventListener("input", update);
  update();
}

function renderFeed(): void {
  feed.innerHTML =
    posts.length === 0
      ? renderEmpty()
      : posts.map((p) => renderPostCard(p, currentAuthor())).join("");
}

async function loadPosts(): Promise<void> {
  feed.innerHTML = `<p class="py-10 text-center text-gray-500">Cargando…</p>`;
  try {
    posts = await getPosts();
    renderFeed();
  } catch (err) {
    feed.innerHTML = "";
    showError(messageOf(err));
  }
}

// Publicar
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  formError.textContent = "";
  clearError();

  const author = currentAuthor();
  const content = contentInput.value.trim();

  if (!author) return (formError.textContent = "El autor no puede estar vacío");
  if (!content) return (formError.textContent = "El texto no puede estar vacío");
  if (content.length > LIMITS.POST) {
    return (formError.textContent = `El texto supera ${LIMITS.POST} caracteres`);
  }

  try {
    const created: Post = await createPost(author, content);
    localStorage.setItem(AUTHOR_KEY, author);
    posts = [{ ...created, commentCount: 0 }, ...posts];
    contentInput.value = "";
    bindCounter(contentInput, contentCount, LIMITS.POST); // refresca el contador
    renderFeed();
  } catch (err) {
    formError.textContent = messageOf(err);
  }
});

// Delegación de eventos para los botones de cada tarjeta
feed.addEventListener("click", async (e) => {
  if (!(e.target instanceof HTMLElement)) return;
  const button = e.target.closest<HTMLButtonElement>("button[data-action]");
  if (!button?.dataset.id) return;

  const id = button.dataset.id;
  const action = button.dataset.action;
  const author = currentAuthor();

  try {
    if (action === "like") {
      if (!author) return showError("Escribí tu nombre de autor arriba para dar like");
      const updated = await toggleLike(id, author);
      posts = posts.map((p) => (p.id === id ? { ...updated } : p));
      renderFeed();
    }

    if (action === "delete") {
      if (!confirm("¿Borrar esta publicación y sus comentarios?")) return;
      await deletePost(id);
      posts = posts.filter((p) => p.id !== id);
      renderFeed();
    }

    if (action === "comments") {
      // TODO(continuar): expandir la tarjeta, cargar con getComments(id),
      // listar del más viejo al más nuevo y agregar un formulario con createComment.
    }
  } catch (err) {
    showError(messageOf(err));
  }
});

// Inicialización
authorInput.value = localStorage.getItem(AUTHOR_KEY) ?? "";
bindCounter(authorInput, authorCount, LIMITS.AUTHOR);
bindCounter(contentInput, contentCount, LIMITS.POST);
loadPosts();
