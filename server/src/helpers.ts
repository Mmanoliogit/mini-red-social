import type { Response } from "express";

// Valida un texto: no vacío (tras trim) y con largo máximo.
export type TextResult = { ok: true; value: string } | { ok: false; error: string };

export function cleanText(value: unknown, label: string, max: number): TextResult {
  if (typeof value !== "string") {
    return { ok: false, error: `${label} es obligatorio` };
  }
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return { ok: false, error: `${label} no puede estar vacío` };
  }
  if (trimmed.length > max) {
    return { ok: false, error: `${label} supera el límite de ${max} caracteres` };
  }
  return { ok: true, value: trimmed };
}

// Convierte req.body (unknown) en un objeto manejable sin usar `any`.
export function readBody(body: unknown): Record<string, unknown> {
  return typeof body === "object" && body !== null
    ? (body as Record<string, unknown>)
    : {};
}

export function sendError(res: Response, status: number, message: string): void {
  res.status(status).json({ error: message });
}
