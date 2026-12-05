#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";
import { createInterface } from "node:readline/promises";
import { planMacleProcess, runMacleComposition } from "./macle-runtime.mjs";

function option(name) {
  const index = process.argv.indexOf(name);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

async function main() {
  const modelPath = process.argv[2];
  const inputPath = option("--input");
  const outputPath = option("--output");
  const processId = option("--process");
  const planOnly = process.argv.includes("--plan");
  const routeText = option("--route");
  const approveFlag = process.argv.includes("--approve");
  const rejectFlag = process.argv.includes("--reject");
  if (!modelPath || (planOnly ? (!processId || inputPath || approveFlag || rejectFlag) : (!inputPath || (approveFlag && rejectFlag))) || (routeText && !planOnly)) {
    console.error("Usage: node tools/run-macle-composition.mjs <model.json> --plan --process <process-id> [--route '{\"step-id\":\"next-step-id\"}'] OR <model.json> --input <input.json> [--approve|--reject] [--output <report.md>]");
    process.exitCode = 2;
    return;
  }

  const model = JSON.parse(await readFile(modelPath, "utf8"));
  if (planOnly) {
    let route = {};
    try { route = routeText ? JSON.parse(routeText) : {}; }
    catch { console.error("--route must be a JSON object"); process.exitCode = 2; return; }
    const plan = planMacleProcess(model, processId, { route });
    console.log(JSON.stringify(plan, null, 2));
    if (plan.status === "invalid") process.exitCode = 1;
    return;
  }
  const input = JSON.parse(await readFile(inputPath, "utf8"));
  let approval = approveFlag ? true : rejectFlag ? false : undefined;
  let result = runMacleComposition(model, { input: { "case-store": { record: input } }, approval });

  if (result.status === "waiting-for-human" && process.stdin.isTTY) {
    console.log("\n" + result.pending.draft + "\n");
    const readline = createInterface({ input: process.stdin, output: process.stdout });
    const answer = (await readline.question("Valider cette synthèse et produire le rapport ? (oui/non) ")).trim().toLowerCase();
    readline.close();
    approval = ["oui", "o", "yes", "y"].includes(answer);
    result = runMacleComposition(model, { input: { "case-store": { record: input } }, approval });
  }

  if (result.status === "completed") {
    const report = result.outputs.report.report;
    if (outputPath) {
      await writeFile(outputPath, report + "\n", "utf8");
      console.log("Rapport écrit : " + outputPath);
    } else {
      console.log(report);
    }
    console.log("\nExécution terminée (" + result.trace.length + " composants).");
    return;
  }

  if (result.status === "waiting-for-human") {
    console.log("Validation humaine requise. Relancez avec --approve ou --reject après examen du brouillon.");
    console.log(result.pending.draft);
    return;
  }
  if (result.status === "rejected") {
    console.log("La synthèse a été refusée. Aucun rapport n'a été produit.");
    return;
  }

  console.error(JSON.stringify(result, null, 2));
  process.exitCode = 1;
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
