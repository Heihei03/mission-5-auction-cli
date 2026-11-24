import chalk from "chalk";
import { connectToDatabase, closeDatabase } from "../utils/database.js";

export async function deleteData() {
  try {
    const db = await connectToDatabase();
    const collection = db.collection("auctionItems");

    await collection.deleteMany({});

    console.log(chalk.red("All data deleted from the database."));
  } catch (error) {
    console.error(
      chalk.red("Failed to delete data from database:"),
      error.message,
    );
  } finally {
    await closeDatabase();
  }
}
