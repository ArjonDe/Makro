import { withAuth } from "next-auth/middleware";

// Alle Seiten außer Login/Registrierung erfordern eine Anmeldung.
// API-Routen prüfen die Sitzung selbst (401 statt Weiterleitung).
export default withAuth({ pages: { signIn: "/login" } });

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|icon|robots.txt|login|register).*)"],
};
