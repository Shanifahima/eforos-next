// src/lib/mongodb.js
import { MongoClient, GridFSBucket, ServerApiVersion } from 'mongodb';

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error('⚠️  Missing MONGODB_URI in env vars');

const dbName = process.env.MONGODB_DB || 'eforos';   // ← ברירת-מחדל אחת

let client;   // חיבור בודד שממוחזר
let bucket;   // GridFSBucket ממוחזר

/** מחזיר את אותו MongoClient לכול הפונקציות */
export async function getClient() {
  if (!client || !client.topology?.isConnected()) {
    client = new MongoClient(uri, { serverApi: ServerApiVersion.v1 });
    await client.connect();
  }
  return client;
}

/** מחזיר מופע Db רגיל לשאילתות JSON */
export async function db() {
  return (await getClient()).db(dbName);
}

/** מחזיר GridFSBucket לשמירת קבצים */
export async function getBucket() {
  if (!bucket) {
    const database = await db();
    bucket = new GridFSBucket(database, { bucketName: 'uploads' });
  }
  return bucket;
}
