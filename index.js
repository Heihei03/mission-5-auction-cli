#! /usr/bin/env node

import { program } from "commander";

program
  .command("seed")
  .description("Seed the database with initial data")
  .action(seed);
