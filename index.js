#! /usr/bin/env node

import { program } from "commander";
import { seed } from "./commands/seed.js";

program
  .command("seed")
  .description("Seed the database with initial data")
  .action(seed);
