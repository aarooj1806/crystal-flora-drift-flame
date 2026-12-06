import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/$")({
  server: {
    handlers: {
      GET: async ({ request }) => unknown(request),
      POST: async ({ request }) => unknown(request),
      PUT: async ({ request }) => unknown(request),
      PATCH: async ({ request }) => unknown(request),
      DELETE: async ({ request }) => unknown(request),
    },
  },
});

function unknown(request: Request): Response {
  const url = new URL(request.url);
  return Response.json(
    {
      ok: false,
      error: {
        code: "NOT_FOUND",
        message: `No API route for ${request.method} ${url.pathname}`,
      },
    },
    { status: 404 },
  );
}
