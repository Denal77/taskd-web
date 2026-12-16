import { apiDelete, apiGet, apiPost } from "./api";

export type UserRole = "delegator" | "collaborator";

export interface RegisterData {
  lastName: string;
  firstName: string;
  phoneNumber: string;
  email: string;
  profession: string;
  password: string;
  acceptCgu: true;
  role: UserRole;
}

export interface LoginData {
  identifier: string;
  password: string;
}

export interface UserProfile {
  id: string;
  lastName: string;
  firstName: string;
  profession: string;
  phoneNumber: string;
  email: string;
  roles: UserRole[];
  createdAt: string;
}

export async function register(data: RegisterData): Promise<UserProfile> {
  return apiPost<UserProfile>("/api/identity/users", data);
}

export async function login(data: LoginData): Promise<UserProfile> {
  return apiPost<UserProfile>("/api/identity/sessions", data);
}

export async function logout(): Promise<void> {
  return apiDelete<void>("/api/identity/sessions/current");
}

export async function getCurrentUser(): Promise<UserProfile> {
  return apiGet<UserProfile>("/api/identity/sessions/current");
}

export function getAuthErrorMessage(error: unknown): string {
  if (!(error instanceof Error)) {
    return "Une erreur est survenue.";
  }

  const data =
    "data" in error && typeof error.data === "object" && error.data !== null
      ? (error.data as Record<string, unknown>)
      : {};

  // Erreur de validation : le détail par champ est dans data.errors[] ({ field, code })
  const details = Array.isArray(data.errors) ? (data.errors as { code?: string }[]) : [];
  const fieldCode = details.find((e) => typeof e?.code === "string")?.code ?? "";
  const code = typeof data.code === "string" ? data.code : "";

  const messages: Record<string, string> = {
    INVALID_CREDENTIALS: "Identifiant ou mot de passe incorrect.",
    EMAIL_ALREADY_USED: "Cette adresse email est déjà utilisée.",
    LAST_NAME_REQUIRED: "Le nom est obligatoire.",
    LAST_NAME_TOO_LONG: "Le nom est trop long (100 caractères maximum).",
    FIRST_NAME_REQUIRED: "Les prénoms sont obligatoires.",
    FIRST_NAME_TOO_LONG: "Les prénoms sont trop longs (100 caractères maximum).",
    PROFESSION_REQUIRED: "La profession est obligatoire.",
    PROFESSION_TOO_LONG: "La profession est trop longue (100 caractères maximum).",
    PHONE_NUMBER_REQUIRED: "Le téléphone est obligatoire.",
    PHONE_NUMBER_INVALID_FORMAT: "Le téléphone doit être au format international, sans espace, par exemple +2290197000000.",
    EMAIL_REQUIRED: "L'email est obligatoire.",
    EMAIL_TOO_LONG: "L'email est trop long.",
    EMAIL_INVALID_FORMAT: "L'email n'est pas valide.",
    PASSWORD_REQUIRED: "Le mot de passe est obligatoire.",
    PASSWORD_TOO_SHORT: "Le mot de passe doit contenir au moins 8 caractères.",
    PASSWORD_TOO_LONG: "Le mot de passe est trop long (128 caractères maximum).",
    PASSWORD_LETTER_REQUIRED: "Le mot de passe doit contenir au moins une lettre.",
    PASSWORD_DIGIT_REQUIRED: "Le mot de passe doit contenir au moins un chiffre.",
    CGU_MUST_BE_ACCEPTED: "Tu dois accepter les conditions générales d'utilisation.",
    ROLE_REQUIRED: "Choisis Délégueur ou Collaborateur.",
    ROLE_INVALID: "Rôle invalide.",
    ACCOUNT_LOCKED: "Trop de tentatives. Réessaie dans 15 minutes.",
    ACCOUNT_SUSPENDED: "Ce compte est suspendu.",
    VALIDATION_FAILED: "Certains champs sont invalides.",
  };

  return messages[fieldCode] || messages[code] || error.message || "Une erreur est survenue.";
}
