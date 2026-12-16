// Tâches : offer-service (/api/offer)
import { apiDelete, apiGet, apiPatch, apiPost } from "./api";
import type { Page } from "../types/offer";
import type {
  CreateTaskInput,
  PublicTaskCard,
  PublicTaskDetail,
  Task,
  TaskStep1Input,
} from "../types/task";

const mine = (offerId: string) =>
  `/api/offer/me/offers/${encodeURIComponent(offerId)}/tasks`;

// ----- Délégueur -----

// Étape 1 : vérifie nom, description et deadline sans rien créer (204 si OK)
export function validateStep1(offerId: string, data: TaskStep1Input): Promise<void> {
  return apiPost<void>(`${mine(offerId)}/validate-step1`, data);
}

export function createTask(offerId: string, data: CreateTaskInput): Promise<Task> {
  return apiPost<Task>(mine(offerId), data);
}

export function getOfferTasks(offerId: string): Promise<Task[]> {
  return apiGet<Task[]>(mine(offerId));
}

export function getTask(offerId: string, taskId: string): Promise<Task> {
  return apiGet<Task>(`${mine(offerId)}/${encodeURIComponent(taskId)}`);
}

export function updateTask(
  offerId: string,
  taskId: string,
  data: Partial<CreateTaskInput>
): Promise<Task> {
  return apiPatch<Task>(`${mine(offerId)}/${encodeURIComponent(taskId)}`, data);
}

export function deleteTask(offerId: string, taskId: string): Promise<void> {
  return apiDelete<void>(`${mine(offerId)}/${encodeURIComponent(taskId)}`);
}

export function publishTask(offerId: string, taskId: string): Promise<Task> {
  return apiPost<Task>(`${mine(offerId)}/${encodeURIComponent(taskId)}/publish`);
}

// ----- Collaborateur -----

export function browseTasks(
  params: { page?: number; search?: string; skillIds?: string[] } = {}
): Promise<Page<PublicTaskCard>> {
  const q = new URLSearchParams();
  if (params.page) q.set("page", String(params.page));
  if (params.search && params.search.trim().length >= 2) q.set("search", params.search.trim());
  if (params.skillIds?.length) q.set("skillIds", params.skillIds.join(","));
  const qs = q.toString();
  return apiGet<Page<PublicTaskCard>>(qs ? `/api/offer/tasks?${qs}` : "/api/offer/tasks");
}

export function getPublicTask(taskId: string): Promise<PublicTaskDetail> {
  return apiGet<PublicTaskDetail>(`/api/offer/tasks/${encodeURIComponent(taskId)}`);
}
