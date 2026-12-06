import { createFileRoute } from "@tanstack/react-router";

const health = {
  ok: true as const,
  data: {
    service: "swiggy-campus-connect-api",
    status: "running",
    phase: 1 as const,
  },
};

export const Route = createFileRoute("/api/health")({
  server: {
    handlers: {
      GET: async () => Response.json(health),
    },
  },
});
