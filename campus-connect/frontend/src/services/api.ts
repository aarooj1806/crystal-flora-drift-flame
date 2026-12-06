export type HealthResponse = {
  ok: true;
  data: {
    service: string;
    status: string;
    phase: number;
  };
};

export type HealthCheck =
  | { state: "loading" }
  | { state: "up"; service: string }
  | { state: "down"; message: string };

export async function fetchHealth(): Promise<HealthCheck> {
  try {
    const response = await fetch("/api/health");
    if (!response.ok) {
      return { state: "down", message: `API responded with HTTP ${response.status}` };
    }
    const body = (await response.json()) as Partial<HealthResponse>;
    if (!body || body.ok !== true || !body.data?.service) {
      return { state: "down", message: "API returned an unexpected payload" };
    }
    return { state: "up", service: body.data.service };
  } catch {
    return { state: "down", message: "Backend unavailable" };
  }
}
