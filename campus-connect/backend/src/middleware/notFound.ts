import type { Request, Response } from "express";
import type { ApiFailure } from "../types/api";

export function notFoundHandler(req: Request, res: Response): void {
  const path = req.originalUrl.split("?")[0] ?? req.path;
  const body: ApiFailure = {
    ok: false,
    error: {
      code: "NOT_FOUND",
      message: `No API route for ${req.method} ${path}`,
    },
  };
  res.status(404).json(body);
}
