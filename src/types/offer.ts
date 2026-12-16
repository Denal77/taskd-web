// Types alignés sur offer-service (/api/offer). Source : DTO du backend.

export type OfferStatus = "draft" | "pending" | "in_progress" | "completed";

export interface Budget {
  currency: string;
  min: number;
  max: number;
}

export interface Offer {
  id: string;
  name: string;
  description: string | null;
  budget: Budget;
  status: OfferStatus;
  taskCount: number;
  applicationCount: number;
  nearestDeadline: string | null;
  skills: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Page<T> {
  items: T[];
  page: number;
  pageSize?: number;
  total: number;
  hasMore: boolean;
}

export interface CreateOfferInput {
  name: string;
  description?: string | null;
  budget: Budget;
}

export interface Skill {
  id: string;
  name: string;
}
