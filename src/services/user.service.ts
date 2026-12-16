// Profil du collaborateur et recherche : identity-service (/api/identity)
import { apiDelete, apiGet, apiPatch, apiPost, apiPut } from "./api";
import type { Page } from "../types/offer";
import type { CollaboratorCard, Cv, JobProfile, ProfileCompletion } from "../types/user";

// ----- CV (collaborateur) -----
export function getMyCv(): Promise<Cv> {
  return apiGet<Cv>("/api/identity/me/cv");
}

export function saveMyCv(cv: Cv): Promise<Cv> {
  return apiPut<Cv>("/api/identity/me/cv", cv);
}

export function getProfileCompletion(): Promise<ProfileCompletion> {
  return apiGet<ProfileCompletion>("/api/identity/me/profile-completion");
}

// ----- Profils métier (collaborateur) -----
export function getJobProfiles(): Promise<JobProfile[]> {
  return apiGet<JobProfile[]>("/api/identity/me/job-profiles");
}

export function addJobProfile(title: string): Promise<JobProfile> {
  return apiPost<JobProfile>("/api/identity/me/job-profiles", { title });
}

export function renameJobProfile(id: string, title: string): Promise<JobProfile> {
  return apiPatch<JobProfile>(`/api/identity/me/job-profiles/${encodeURIComponent(id)}`, { title });
}

export function deleteJobProfile(id: string): Promise<void> {
  return apiDelete<void>(`/api/identity/me/job-profiles/${encodeURIComponent(id)}`);
}

// ----- Recherche de collaborateurs (délégueur) -----
export function searchCollaborators(
  params: { page?: number; search?: string; skillIds?: string[] } = {}
): Promise<Page<CollaboratorCard>> {
  const q = new URLSearchParams();
  if (params.page) q.set("page", String(params.page));
  if (params.search && params.search.trim().length >= 2) q.set("search", params.search.trim());
  if (params.skillIds?.length) q.set("skillIds", params.skillIds.join(","));
  const qs = q.toString();
  return apiGet<Page<CollaboratorCard>>(qs ? `/api/identity/collaborators?${qs}` : "/api/identity/collaborators");
}
