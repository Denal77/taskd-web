// Brouillon du parcours « Poster une offre » partagé entre les pages :
// create-offer > ajout-tache > pieces-jointes > competences > tests.
// Les identifiants et l'étape 1 sont gardés dans sessionStorage (survivent à un rechargement).
// Les fichiers (objets File) ne peuvent pas y être stockés : ils restent en mémoire
// tant que l'on navigue dans l'application sans recharger la page.
import type { TaskStep1Input } from "../types/task";

const KEY = "taskd-offer-draft";

export interface OfferDraft {
  offerId?: string;
  offerName?: string;
  currency?: string;
  step1?: TaskStep1Input;
  taskId?: string;
}

let pendingFiles: File[] = [];

export function readDraft(): OfferDraft {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(sessionStorage.getItem(KEY) || "{}") as OfferDraft;
  } catch {
    return {};
  }
}

export function writeDraft(patch: Partial<OfferDraft>): OfferDraft {
  const next = { ...readDraft(), ...patch };
  sessionStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function clearDraft(): void {
  sessionStorage.removeItem(KEY);
  pendingFiles = [];
}

export function getPendingFiles(): File[] {
  return pendingFiles;
}

export function setPendingFiles(files: File[]): void {
  pendingFiles = files;
}
