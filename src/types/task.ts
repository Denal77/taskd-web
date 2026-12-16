// Types alignés sur offer-service (/api/offer). Source : DTO du backend.
import type { Skill } from "./offer";

export type RequiredLevel = "beginner" | "intermediate" | "confirmed" | "expert";

export type TaskStatus =
  | "draft"
  | "published"
  | "selecting"
  | "assigned"
  | "in_progress"
  | "delivered"
  | "validated"
  | "closed"
  | "disputed"
  | "cancelled";

export type ApplicationStatus =
  | "sent"
  | "selected"
  | "rejected"
  | "declined"
  | "withdrawn"
  | "expired";

// Tâche vue par son délégueur (/me/offers/:offerId/tasks)
export interface Task {
  id: string;
  offerId: string;
  name: string;
  description: string;
  deadline: string;
  status: TaskStatus;
  requiredLevel: RequiredLevel;
  budget: { currency?: string; min: number; max: number };
  placesCount: number;
  skills: Skill[];
  createdAt: string;
  updatedAt: string;
  warnings?: string[];
}

export interface TaskStep1Input {
  name: string;
  description: string;
  deadline: string; // AAAA-MM-JJ
}

export interface CreateTaskInput extends TaskStep1Input {
  skillIds: string[];
  requiredLevel: RequiredLevel;
  budget: { min: number; max: number };
  placesCount?: number;
}

// Tâche publique vue par un collaborateur (/tasks)
export interface PublicTaskCard {
  id: string;
  name: string;
  imageUrl: string | null;
  description: string;
  skills: Skill[];
  budget: { currency: string; min: number; max: number };
  deadline: string;
  requiredLevel: RequiredLevel;
  placesLeft: number;
  offerId: string;
  offerName: string;
  delegator: {
    firstName: string;
    lastName: string;
    averageRating: number | null;
    reviewCount: number | null;
  } | null;
  myApplicationStatus: ApplicationStatus | null;
}

export interface PublicTaskDetail extends PublicTaskCard {
  files: { id: string; name: string; type: string; size: number }[];
  quiz: { hasQuiz: boolean; questionCount: number };
}

export interface TaskFile {
  id: string;
  name: string;
  type: string;
  size: number;
  createdAt: string;
}

export interface FileLink {
  url: string; // commence par /api/v1/files/...
  expiresAt: string;
}

// Candidature vue par le délégueur (/tasks/:taskId/applications)
export interface Candidate {
  collaboratorId: string;
  status: ApplicationStatus;
  motivationMessage: string | null;
  appliedAt: string;
  decidedAt: string | null;
  agreedAmount: number | null;
  rejectionReason: string | null;
  quizScore: number | null;
  candidate: {
    firstName: string;
    lastName: string;
    title: string | null;
    biographyExcerpt: string | null;
    averageRating: number | null;
    reviewCount: number | null;
  } | null;
}

// Candidature vue par le collaborateur (/me/applications)
export interface MyApplication {
  taskId: string;
  motivationMessage: string | null;
  status: ApplicationStatus;
  appliedAt: string;
  agreedAmount: number | null;
  respondBefore: string | null;
  task: {
    name: string;
    deadline: string;
    offerId: string;
    offerName: string;
    delegator: { firstName: string; lastName: string } | null;
  };
}

export interface Suggestion {
  userId: string;
  firstName: string;
  lastName: string;
  title: string | null;
  biographyExcerpt: string | null;
  skillIds: string[];
  matchingSkills: number;
}

export const LEVEL_LABELS: Record<RequiredLevel, string> = {
  beginner: "Débutant",
  intermediate: "Intermédiaire",
  confirmed: "Confirmé",
  expert: "Expert",
};
