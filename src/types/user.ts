// Types alignés sur identity-service (/api/identity). Source : DTO du backend.
export type UserRole = "delegator" | "collaborator";

export interface User {
  id: string;
  lastName: string;
  firstName: string;
  profession: string;
  phoneNumber: string;
  email: string;
  roles: UserRole[];
  createdAt: string;
}

export interface CvExperience {
  id?: string;
  name: string;
  start: string; // AAAA-MM
  end: string | null; // null = en cours
  ongoing?: boolean;
  activity: string | null;
}

export interface CvSkill {
  skillId: string;
  function: string;
}

export interface Cv {
  function: string;
  biography: string | null;
  experiences: CvExperience[];
  skills: CvSkill[];
  updatedAt?: string;
}

export interface JobProfile {
  id: string;
  title: string;
  rank: number;
  createdAt: string;
}

export interface ProfileCompletion {
  hasJobProfile: boolean;
  hasCv: boolean;
  complete: boolean;
}

export interface CollaboratorCard {
  userId: string;
  firstName: string;
  lastName: string;
  title: string | null;
  biographyExcerpt: string | null;
  skillIds: string[];
  matchingSkills: number;
  averageRating: number | null;
  reviewCount: number | null;
  completedTasks: number | null;
}
