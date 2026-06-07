/**
 * lib/mongodb.js — Cached MongoDB connection for Vercel serverless functions
 *
 * Vercel keeps serverless function instances warm between invocations.
 * We cache the MongoClient promise so subsequent calls reuse the same
 * connection instead of opening a new one each time.
 *
 * Requires MONGODB_URI environment variable set in Vercel project settings.
 */

import { MongoClient } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "Missing MONGODB_URI environment variable. " +
    "Add it in your Vercel project settings → Environment Variables."
  );
}

const options = {};

/** @type {MongoClient} */
let client;
/** @type {Promise<MongoClient>} */
let clientPromise;

if (process.env.NODE_ENV === "development") {
  // In dev, use a global variable so the client is preserved across hot reloads
  if (!global._mongoClientPromise) {
    client = new MongoClient(MONGODB_URI, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production, create a new client for each cold start (cached in module scope)
  client = new MongoClient(MONGODB_URI, options);
  clientPromise = client.connect();
}

/**
 * Returns the "tasks" collection from the "taskmanager" database.
 * @returns {Promise<import("mongodb").Collection>}
 */
export async function getTasksCollection() {
  const client = await clientPromise;
  return client.db("taskmanager").collection("tasks");
}

export default clientPromise;
