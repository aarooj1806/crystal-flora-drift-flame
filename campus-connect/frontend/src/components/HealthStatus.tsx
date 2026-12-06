import { useEffect, useState } from "react";
import { fetchHealth, type HealthCheck } from "../services/api";

export function HealthStatus() {
  const [health, setHealth] = useState<HealthCheck>({ state: "loading" });

  useEffect(() => {
    let active = true;
    fetchHealth()
      .then((result) => {
        if (active) setHealth(result);
      })
      .catch(() => {
        if (active) setHealth({ state: "down", message: "Backend unavailable" });
      });
    return () => {
      active = false;
    };
  }, []);

  const label =
    health.state === "loading"
      ? "Checking API"
      : health.state === "up"
        ? "API connected"
        : "API unavailable";

  return (
    <p className="health" data-state={health.state} title={health.state === "down" ? health.message : "Phase 1 health check"}>
      <i aria-hidden="true" />
      <span>{label}</span>
    </p>
  );
}
