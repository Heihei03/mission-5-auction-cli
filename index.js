#! /usr/bin/env node

import { program } from "commander";
import { seed } from "./commands/seed.js";
import { deleteData } from "./commands/deleteData.js";

program
  .command("seed")
  .description("Seed the database with initial data")
  .action(seed);

program
  .command("delete")
  .description("Delete all data from the database")
  .action(deleteData);

program.parse();
