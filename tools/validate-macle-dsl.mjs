#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { validateMacleDsl } from "../dsl/validate.mjs";

export { validateMacleDsl };

if (process.argv[1] && import.meta.url === new URL("file://" + process.argv[1]).href) {
  try {
    const model = JSON.parse(await readFile(process.argv[2], "utf8"));
    const errors = validateMacleDsl(model);
    if (errors.length) {
      console.error(errors.map(x => "- " + x).join("\n"));
      process.exitCode = 1;
    } else {
      console.log("MACLE DSL structure and semantic references: OK");
      console.log("This does not establish runtime availability or behavioral compatibility.");
    }
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
