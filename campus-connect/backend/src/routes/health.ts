import { Router } from "express";
import type { ApiSuccess, HealthData } from "../types/api";

export const healthRouter = Router();

healthRouter.get("/health", (_req, res) => {
  const body: ApiSuccess<HealthData> = {
    ok: true,
    data: {
      service: "swiggy-campus-connect-api",
      status: "running",
      phase: 1,
    },
  };
  res.json(body);
});
