// utility for reading and writing json files
// this is how we store data before we set up mongodb in phase 2
// each json file acts like a database collection
//
// this module exposes simple async helpers that other layers can use
// to load and persist data without repeating boilerplate everywhere.
// after we switch to mongodb, this file probably wont be needed anymore

import { promises as fs } from "fs";

export async function readData(filePath) {
  const raw = await fs.readFile(filePath, "utf8");
  // guard against empty file
  return JSON.parse(raw || "[]");
}

export async function writeData(filePath, data) {
  const json = JSON.stringify(data, null, 2);
  await fs.writeFile(filePath, json, "utf8");
}
