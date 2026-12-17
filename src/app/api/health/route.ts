// Route de santé du front : répond 200 sans authentification.
// Utilisée par Docker (healthcheck) et par la pipeline de déploiement (HEALTH_PATH=/api/health).
export function GET() {
  return Response.json({ status: "ok" });
}
