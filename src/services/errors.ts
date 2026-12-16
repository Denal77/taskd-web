// Traduction en français des codes d'erreur renvoyés par le backend
import { ApiError } from "./api";

const FR: Record<string, string> = {
  UNAUTHENTICATED: "Ta session a expiré. Reconnecte-toi.",
  FORBIDDEN_ROLE: "Cette action est réservée à un autre type de compte.",
  VALIDATION_FAILED: "Certains champs sont invalides.",
  NAME_REQUIRED: "Le nom est obligatoire.",
  NAME_TOO_SHORT: "Le nom doit contenir au moins 5 caractères.",
  NAME_TOO_LONG: "Le nom est trop long (120 caractères maximum).",
  DESCRIPTION_REQUIRED: "La description est obligatoire.",
  DESCRIPTION_TOO_SHORT: "La description doit contenir au moins 30 caractères.",
  DESCRIPTION_TOO_LONG: "La description est trop longue.",
  DEADLINE_REQUIRED: "La deadline est obligatoire.",
  DEADLINE_INVALID: "La deadline est invalide.",
  DEADLINE_TOO_SOON: "La deadline doit être postérieure à aujourd'hui.",
  BUDGET_MIN_REQUIRED: "Le budget minimum est obligatoire.",
  BUDGET_MAX_REQUIRED: "Le budget maximum est obligatoire.",
  BUDGET_MUST_BE_INTEGER: "Le budget doit être un nombre entier.",
  BUDGET_MUST_BE_POSITIVE: "Le budget doit être positif.",
  BUDGET_RANGE_INVALID: "Le budget minimum doit être inférieur au maximum.",
  CURRENCY_INVALID: "Devise invalide.",
  SKILLS_REQUIRED: "Choisis au moins une compétence.",
  SKILLS_TOO_MANY: "8 compétences maximum.",
  SKILLS_DUPLICATED: "Une compétence est en double.",
  REQUIRED_LEVEL_REQUIRED: "Choisis un niveau.",
  FILE_TYPE_NOT_ALLOWED: "Type de fichier refusé (jpg, png, pdf, docx, ppt, pptx).",
  FILE_TOO_LARGE: "Fichier trop lourd (30 Mo maximum).",
  FUNCTION_REQUIRED: "La fonction est obligatoire.",
  EXPERIENCES_REQUIRED: "Ajoute au moins une expérience.",
  EXPERIENCE_NAME_REQUIRED: "Chaque expérience doit avoir un nom.",
  START_REQUIRED: "La date de début est obligatoire.",
  MONTH_INVALID_FORMAT: "Date invalide.",
  DATE_IN_FUTURE: "Une date est dans le futur.",
  END_BEFORE_START: "La date de fin est avant la date de début.",
  SKILL_FUNCTION_REQUIRED: "Indique ta fonction pour chaque compétence.",
  SKILL_ID_INVALID: "Choisis la compétence dans la liste.",
  TITLE_TOO_SHORT: "Le titre doit contenir au moins 3 caractères.",
  TITLE_TOO_LONG: "Le titre est trop long (80 caractères maximum).",
  AGREED_AMOUNT_REQUIRED: "Indique le montant convenu.",
  AGREED_AMOUNT_OUT_OF_RANGE: "Montant convenu invalide.",
  AGREED_AMOUNT_MUST_BE_INTEGER: "Le montant doit être un nombre entier.",
};

export function getApiErrorMessage(error: unknown): string {
  if (!(error instanceof ApiError)) {
    return "Serveur injoignable. Vérifie que le backend est démarré.";
  }
  // Erreur de validation : on affiche le premier champ en faute
  if (Array.isArray(error.errors) && error.errors.length > 0) {
    const first = error.errors[0] as { code?: string };
    if (first?.code && FR[first.code]) return FR[first.code];
  }
  if (error.code && FR[error.code]) return FR[error.code];
  if (error.status === 401) return FR.UNAUTHENTICATED;
  return error.message || "Une erreur est survenue.";
}

export function isUnauthenticated(error: unknown): boolean {
  return error instanceof ApiError && error.status === 401;
}
