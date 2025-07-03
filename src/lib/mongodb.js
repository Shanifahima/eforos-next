// src/lib/mongodb.js
import { MongoClient, ServerApiVersion } from 'mongodb';

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error('⚠️  Missing MONGODB_URI in .env.local');

let client;
export async function db() {
  if (!client || !client.topology?.isConnected()) {
    client = new MongoClient(uri, { serverApi: ServerApiVersion.v1 });
    await client.connect();
  }
  return client.db('eforosDB');           // ← שם-ה-DB שלך
}
