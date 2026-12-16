// Candidatures : offer-service (/api/offer)
import { apiGet, apiPost } from "./api";
import type { Candidate, MyApplication, Suggestion } from "../types/task";

const t = (taskId: string) => `/api/offer/tasks/${encodeURIComponent(taskId)}`;

// ----- Collaborateur -----

export function applyToTask(taskId: string, motivationMessage: string | null = null): Promise<MyApplication> {
  return apiPost<MyApplication>(`${t(taskId)}/applications`, { motivationMessage });
}

export function getMyApplications(): Promise<MyApplication[]> {
  return apiGet<MyApplication[]>("/api/offer/me/applications");
}

export function withdrawApplication(taskId: string): Promise<MyApplication> {
  return apiPost<MyApplication>(`/api/offer/me/applications/${encodeURIComponent(taskId)}/withdraw`);
}

export function acceptSelection(taskId: string): Promise<MyApplication> {
  return apiPost<MyApplication>(`/api/offer/me/applications/${encodeURIComponent(taskId)}/accept-selection`);
}

export function declineSelection(taskId: string): Promise<MyApplication> {
  return apiPost<MyApplication>(`/api/offer/me/applications/${encodeURIComponent(taskId)}/decline-selection`);
}

// ----- Délégueur -----

export function getCandidates(taskId: string, includeRejected = false): Promise<Candidate[]> {
  return apiGet<Candidate[]>(
    `${t(taskId)}/applications${includeRejected ? "?includeRejected=true" : ""}`
  );
}

// agreedAmount : montant convenu, entier > 0, obligatoire
export function acceptCandidate(taskId: string, collaboratorId: string, agreedAmount: number): Promise<Candidate> {
  return apiPost<Candidate>(
    `${t(taskId)}/applications/${encodeURIComponent(collaboratorId)}/accept`,
    { agreedAmount }
  );
}

export function rejectCandidate(taskId: string, collaboratorId: string, reason: string | null = null): Promise<Candidate> {
  return apiPost<Candidate>(
    `${t(taskId)}/applications/${encodeURIComponent(collaboratorId)}/reject`,
    { reason }
  );
}

export function cancelSelection(taskId: string, collaboratorId: string): Promise<Candidate> {
  return apiPost<Candidate>(
    `${t(taskId)}/applications/${encodeURIComponent(collaboratorId)}/cancel-selection`
  );
}

export function getSuggestions(taskId: string): Promise<Suggestion[]> {
  return apiGet<Suggestion[]>(`${t(taskId)}/suggestions`);
}
