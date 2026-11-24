import { MongoClient } from "mongodb";

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);

export async function connectToDatabase() {
  await client.connect();

  const database = client.db("auction");
  return database;
}

export async function closeDatabase() {
  await client.close();
}
