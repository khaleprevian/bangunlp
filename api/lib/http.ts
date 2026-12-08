import type { VercelRequest, VercelResponse } from "@vercel/node";

export function applyCors(req: VercelRequest, res: VercelResponse): void {
  const origin = req.headers.origin;
  const allowedOrigins = (process.env.CORS_ORIGINS || "*")
    .split(",")
    .map((value) => value.trim());

  if (origin && (allowedOrigins.includes("*") || allowedOrigins.includes(origin))) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Vary", "Origin");
  }

  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader(
    "Access-Control-Allow-Headers",
    req.headers["access-control-request-headers"] || "Content-Type, Authorization",
  );
}

export function handleError(res: VercelResponse, error: unknown): void {
  console.error("API request failed:", error);
  res.status(500).json({ detail: "Internal Server Error" });
}
