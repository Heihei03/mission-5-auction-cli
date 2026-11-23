import Conf from "conf";
import chalk from "chalk";
import sampleData from "../data/sampleData.js";

const conf = new Conf();

export default function seed() {
  conf.set("auctionItems", sampleData);
}
