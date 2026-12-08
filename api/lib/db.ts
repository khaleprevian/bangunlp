import { MongoClient, type Db } from "mongodb";

let clientPromise: Promise<MongoClient> | undefined;
let indexPromise: Promise<void> | undefined;

export async function getDatabase(): Promise<Db> {
  const uri = process.env.MONGO_URL;
  const databaseName = process.env.DB_NAME;

  if (!uri || !databaseName) {
    throw new Error("MONGO_URL and DB_NAME must be configured.");
  }

  if (!clientPromise) {
    const client = new MongoClient(uri);
    clientPromise = client.connect().catch((error: unknown) => {
      clientPromise = undefined;
      throw error;
    });
  }

  return (await clientPromise).db(databaseName);
}

export function ensureStatusIndexes(db: Db): Promise<void> {
  if (!indexPromise) {
    indexPromise = (async () => {
      const collection = db.collection("status_checks");
      await collection.createIndex({ id: 1 }, { name: "id", unique: true });
      await collection.createIndex({ timestamp: -1 }, { name: "timestamp_desc" });
    })().catch((error: unknown) => {
      indexPromise = undefined;
      throw error;
    });
  }

  return indexPromise;
}
