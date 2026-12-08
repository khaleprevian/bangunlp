import type { VercelRequest, VercelResponse } from "@vercel/node";
import { applyCors } from "./lib/http";

export default function handler(req: VercelRequest, res: VercelResponse): void {
  applyCors(req, res);

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method !== "GET") {
    res.setHeader("Allow", "GET, OPTIONS");
    res.status(405).json({ detail: "Method Not Allowed" });
    return;
  }

  res.status(200).json({ message: "Hello World" });
}
