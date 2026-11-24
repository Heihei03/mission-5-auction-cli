import Conf from "conf";
import chalk from "chalk";

const conf = new Conf();

export default function deleteData() {
  conf.set("auctionItems", []);
  console.log(chalk.red("All data deleted from the database."));
}
