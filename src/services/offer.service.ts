// Offres du délégueur : offer-service, /api/offer/me/offers
import { apiDelete, apiGet, apiPatch, apiPost } from "./api";
import type { CreateOfferInput, Offer, OfferStatus, Page, Skill } from "../types/offer";

const BASE = "/api/offer/me/offers";

export function createOffer(data: CreateOfferInput): Promise<Offer> {
  return apiPost<Offer>(BASE, data);
}

export function getMyOffers(
  params: { page?: number; search?: string; status?: OfferStatus } = {}
): Promise<Page<Offer>> {
  const q = new URLSearchParams();
  if (params.page) q.set("page", String(params.page));
  // Le backend refuse une recherche de moins de 2 caractères
  if (params.search && params.search.trim().length >= 2) q.set("search", params.search.trim());
  if (params.status) q.set("status", params.status);
  const qs = q.toString();
  return apiGet<Page<Offer>>(qs ? `${BASE}?${qs}` : BASE);
}

export function getOffer(offerId: string): Promise<Offer> {
  return apiGet<Offer>(`${BASE}/${encodeURIComponent(offerId)}`);
}

export function updateOffer(offerId: string, data: Partial<CreateOfferInput>): Promise<Offer> {
  return apiPatch<Offer>(`${BASE}/${encodeURIComponent(offerId)}`, data);
}

export function deleteOffer(offerId: string): Promise<void> {
  return apiDelete<void>(`${BASE}/${encodeURIComponent(offerId)}`);
}

// Référentiel des compétences (tout utilisateur connecté)
export function getSkills(): Promise<Skill[]> {
  return apiGet<Skill[]>("/api/offer/skills");
}
