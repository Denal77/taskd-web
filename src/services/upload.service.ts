// Pièces jointes d'une tâche : offer-service (/api/offer)
// Règles backend : champ "file", 1 fichier par envoi, 30 Mo max, 10 fichiers et 100 Mo par tâche,
// types jpg, png, pdf, docx, ppt, pptx.
import { apiDelete, apiGet, apiPost } from "./api";
import type { FileLink, TaskFile } from "../types/task";

const files = (offerId: string, taskId: string) =>
  `/api/offer/me/offers/${encodeURIComponent(offerId)}/tasks/${encodeURIComponent(taskId)}/files`;

export const MAX_FILE_SIZE = 30 * 1024 * 1024;
export const ACCEPTED_FILES = ".jpg,.jpeg,.png,.pdf,.docx,.ppt,.pptx";

export function uploadTaskFile(offerId: string, taskId: string, file: File): Promise<TaskFile> {
  const form = new FormData();
  form.append("file", file);
  return apiPost<TaskFile>(files(offerId, taskId), form);
}

export function getTaskFiles(offerId: string, taskId: string): Promise<TaskFile[]> {
  return apiGet<TaskFile[]>(files(offerId, taskId));
}

export function deleteTaskFile(offerId: string, taskId: string, fileId: string): Promise<void> {
  return apiDelete<void>(`${files(offerId, taskId)}/${encodeURIComponent(fileId)}`);
}

// Lien signé (délégueur)
export function getTaskFileLink(offerId: string, taskId: string, fileId: string): Promise<FileLink> {
  return apiGet<FileLink>(`${files(offerId, taskId)}/${encodeURIComponent(fileId)}/link`);
}

// Lien signé (collaborateur, tâche publiée)
export function getPublicFileLink(taskId: string, fileId: string): Promise<FileLink> {
  return apiGet<FileLink>(
    `/api/offer/tasks/${encodeURIComponent(taskId)}/files/${encodeURIComponent(fileId)}/link`
  );
}

// Le backend renvoie /api/v1/files/... : on le fait passer par le proxy Next
export function toProxyUrl(url: string): string {
  return url.replace(/^\/api\/v1\//, "/api/offer/");
}
