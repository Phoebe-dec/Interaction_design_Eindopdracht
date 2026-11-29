import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "react-router";

import type { Route } from "./+types/root";
import "./styles/main.css";

export const links: Route.LinksFunction = () => [
  // SVG-favicon met eigen kleuren voor het donkere thema (prefers-color-scheme)
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  // Sama Latin (400, 500, 600, 700) via het Adobe Fonts web project
  { rel: "preconnect", href: "https://use.typekit.net", crossOrigin: "anonymous" },
  { rel: "stylesheet", href: "https://use.typekit.net/ldt4jtf.css" },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="color-scheme" content="light dark" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oeps!";
  let details = "Er ging iets onverwachts mis.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Fout";
    details =
      error.status === 404
        ? "Deze pagina bestaat niet."
        : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main style={{ padding: "var(--space-300)" }}>
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre style={{ overflowX: "auto", padding: "var(--space-200)" }}>
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
