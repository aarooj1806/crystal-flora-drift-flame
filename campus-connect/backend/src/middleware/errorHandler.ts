import type { NextFunction, Request, Response } from "express";
import type { ApiFailure } from "../types/api";

export function errorHandler(err: unknown, _req: Request, res: Response, _next: NextFunction): void {
  console.error("[campus-connect-api]", err instanceof Error ? err.message : "Unknown error");
  const body: ApiFailure = {
    ok: false,
    error: {
      code: "INTERNAL_ERROR",
      message: "Unexpected server error",
    },
  };
  if (res.headersSent) return;
  res.status(500).json(body);
}
