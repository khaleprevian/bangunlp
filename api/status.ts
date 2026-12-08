import { randomUUID } from "node:crypto";
import type { VercelRequest, VercelResponse } from "@vercel/node";
import { ensureStatusIndexes, getDatabase } from "./lib/db";
import { applyCors, handleError } from "./lib/http";

interface StatusCheck {
  id: string;
  client_name: string;
  timestamp: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
): Promise<void> {
  applyCors(req, res);

  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST, OPTIONS");
    res.status(405).json({ detail: "Method Not Allowed" });
    return;
  }

  try {
    const db = await getDatabase();
    void ensureStatusIndexes(db).catch((error: unknown) => {
      console.error("Failed to ensure status_checks indexes:", error);
    });
    const collection = db.collection<StatusCheck>("status_checks");

    if (req.method === "POST") {
      const body: unknown = req.body;
      if (!isRecord(body) || typeof body.client_name !== "string") {
        res.status(422).json({
          detail: "client_name must be a string.",
        });
        return;
      }

      const statusCheck: StatusCheck = {
        id: randomUUID(),
        client_name: body.client_name,
        timestamp: new Date().toISOString(),
      };

      await collection.insertOne(statusCheck);
      res.status(200).json(statusCheck);
      return;
    }

    const rawLimit = req.query.limit;
    const limitText = Array.isArray(rawLimit) ? rawLimit[0] : rawLimit;
    const limit = limitText === undefined ? 20 : Number(limitText);
    if (
      (limitText !== undefined && !/^\d+$/.test(limitText)) ||
      !Number.isInteger(limit) ||
      limit < 1 ||
      limit > 100
    ) {
      res.status(422).json({ detail: "limit must be an integer between 1 and 100." });
      return;
    }

    const documents = await collection
      .find({}, { projection: { _id: 0 } })
      .sort({ timestamp: -1 })
      .limit(limit)
      .toArray();
    const statusChecks = documents.map((document) => ({
      id: document.id,
      client_name: document.client_name,
      timestamp: new Date(document.timestamp).toISOString(),
    }));

    res.status(200).json(statusChecks);
  } catch (error) {
    handleError(res, error);
  }
}
