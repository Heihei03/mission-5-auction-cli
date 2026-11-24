import chalk from "chalk";
import sampleData from "../data/sampleData.js";
import { connectToDatabase, closeDatabase } from "../utils/database.js";

export async function seed() {
  try {
    const db = await connectToDatabase();
    const collection = db.collection("auctionItems");

    // clear existing data and insert sample data
    await collection.deleteMany({});
    await collection.insertMany(sampleData);

    console.log(chalk.green("Database seeded successfully!"));
  } catch (error) {
    console.error(chalk.red("Failed to seed database:"), error.message);
  } finally {
    await closeDatabase();
  }
}
