export class ApiError extends Error {
  status: number;
  data: unknown;
  code?: string;
  errors?: unknown;

  constructor(
    message: string,
    status: number,
    data?: unknown,
    code?: string,
    errors?: unknown
  ) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
    this.code = code;
    this.errors = errors;
  }
}

type ApiOptions = RequestInit;

export async function apiRequest<T>(
  endpoint: string,
  options: ApiOptions = {}
): Promise<T> {
  const path = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  if (
    !path.startsWith("/api/identity/") &&
    !path.startsWith("/api/offer/")
  ) {
    throw new Error(
      "Route API invalide : utilisez /api/identity ou /api/offer."
    );
  }

  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");

  const isFormData =
    typeof FormData !== "undefined" && options.body instanceof FormData;

  if (
    options.body !== undefined &&
    options.body !== null &&
    !isFormData &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(path, {
    ...options,
    credentials: "include",
    headers,
  });

  if (response.status === 204) {
    return undefined as T;
  }

  const responseText = await response.text();
  let data: unknown = null;

  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      data = responseText;
    }
  }

  if (!response.ok) {
    const problem =
      typeof data === "object" && data !== null
        ? (data as Record<string, unknown>)
        : {};

    const message =
      (typeof problem.detail === "string" && problem.detail) ||
      (typeof problem.title === "string" && problem.title) ||
      (typeof problem.message === "string" && problem.message) ||
      `Erreur API : ${response.status}`;

    throw new ApiError(
      message,
      response.status,
      data,
      typeof problem.code === "string" ? problem.code : undefined,
      problem.errors
    );
  }

  return data as T;
}

export function apiGet<T>(endpoint: string): Promise<T> {
  return apiRequest<T>(endpoint, { method: "GET" });
}

export function apiPost<T>(
  endpoint: string,
  body?: unknown
): Promise<T> {
  const isFormData =
    typeof FormData !== "undefined" && body instanceof FormData;

  return apiRequest<T>(endpoint, {
    method: "POST",
    body: isFormData
      ? body
      : body !== undefined
        ? JSON.stringify(body)
        : undefined,
  });
}

export function apiPut<T>(
  endpoint: string,
  body?: unknown
): Promise<T> {
  return apiRequest<T>(endpoint, {
    method: "PUT",
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
}

export function apiPatch<T>(
  endpoint: string,
  body?: unknown
): Promise<T> {
  return apiRequest<T>(endpoint, {
    method: "PATCH",
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
}

export function apiDelete<T>(endpoint: string): Promise<T> {
  return apiRequest<T>(endpoint, { method: "DELETE" });
}
