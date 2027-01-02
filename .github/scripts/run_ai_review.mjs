import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const endpoint = "https://fm26-ai-universe.credonpourleboulot.workers.dev/dev-review";
const origin = "https://6abzjdjfhkz92729.github.io";
const ROOT = process.cwd();
const CHUNK_SIZE = 4400;
const FILES_PER_BATCH = 3;
const REQUEST_DELAY_MS = 10_500;

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

function readOptional(name, fallback = "") {
  const full = path.join(ROOT, name);
  return fs.existsSync(full) ? fs.readFileSync(full, "utf8").trim() : fallback;
}

function trackedSourceFiles() {
  const tracked = execFileSync("git", ["ls-files", "-z"], { encoding: "utf8" })
    .split("\0").filter(Boolean);
  const allowed = /\.(?:js|mjs|cjs|html|css|json|jsonc|ya?ml|py|md)$/i;
  return tracked.filter(name =>
    allowed.test(name) &&
    !name.startsWith("backups/") &&
    !name.startsWith("ai-universe-reports/") &&
    !name.startsWith("node_modules/") &&
    !name.startsWith(".git/") &&
    !name.startsWith("ai-universe-requests/")
  ).sort();
}

function redactSecrets(source) {
  return source
    .replace(/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g, "[SECRET REDACTED]")
    .replace(/((?:api[_-]?key|access[_-]?token|client[_-]?secret|password)\s*[:=]\s*["']?)[^\s"'\x60,;]+/gi, "$1[SECRET REDACTED]")
    .replace(/\b(?:sk-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{20,})\b/g, "[SECRET REDACTED]");
}

function splitIntoChunks(name, content) {
  const safe = redactSecrets(content);
  const chunks = [];
  for (let offset = 0; offset < safe.length; offset += CHUNK_SIZE) {
    chunks.push({
      name: name + " — partie " + (chunks.length + 1),
      content: safe.slice(offset, offset + CHUNK_SIZE)
    });
  }
  if (!chunks.length) chunks.push({ name, content: "[Fichier vide]" });
  return chunks;
}

function saveReport(sections, totalBatches, status, extra = "") {
  fs.mkdirSync("ai-universe-reports", { recursive: true });
  const report = [
    "# FM26 — Débat complet AI Universe",
    "",
    "- Conseil AI Universe : 193 profils d'agents spécialisés répartis en sept cellules de modèles.",
    "- Les 193 profils sont des rôles spécialisés portés collectivement par sept moteurs ; ils ne constituent pas 193 fournisseurs ou processus IA indépendants.",
    "- Lots prévus : " + totalBatches,
    "- Lots traités : " + sections.length,
    "- État : " + status,
    "- Remarque : chaque IA reçoit les morceaux successivement ; elle ne conserve pas automatiquement tout le dépôt dans une seule fenêtre de contexte.",
    "",
    "## Débat par lots",
    "",
    ...sections.flatMap((item, index) => [
      "### Lot " + (index + 1) + " — " + item.files.join(", "),
      "",
      "#### Gemma 4",
      "",
      item.gemma || "Aucune réponse.",
      "",
      "#### GLM-4.7-Flash — critique de Gemma",
      "",
      item.glm || item.warning || "Aucune réponse.",
      "",
      "#### Contributions des agents spécialistes",
      "",
      ...(item.agents || []).flatMap(agent => [
        "##### " + agent.speaker + " — " + (agent.agentIds || []).join(", "),
        "",
        agent.text || agent.warning || "Aucune réponse.",
        ""
      ]),
      item.agentWarnings && item.agentWarnings.length
        ? "**Sièges non répondus :** " + item.agentWarnings.join(" ; ")
        : "",
      "",
      "---",
      ""
    ]),
    extra ? "## Information\n\n" + extra : ""
  ].filter(Boolean).join("\n");
  fs.writeFileSync("ai-universe-reports/last-review.md", report, "utf8");
}

const baseTask = readOptional(
  "ai-universe-requests/current-task.md",
  "Audite l'ensemble du code actif de FM26. Repère les bugs, incohérences entre modules, problèmes de simulation, UX et tests manquants."
);
const userMessage = readOptional("ai-universe-requests/user-message.md");
const userSection = userMessage
  ? "\n\nREMARQUES DU MANAGER À PRENDRE EN COMPTE :\n" + userMessage.slice(0, 420)
  : "\n\nAucune remarque supplémentaire du manager pour ce tour.";

const fileNames = trackedSourceFiles();
const chunks = [];
for (const name of fileNames) {
  const content = fs.readFileSync(path.join(ROOT, name), "utf8");
  chunks.push(...splitIntoChunks(name, content));
}
const batches = [];
for (let i = 0; i < chunks.length; i += FILES_PER_BATCH) {
  batches.push(chunks.slice(i, i + FILES_PER_BATCH));
}

console.log("Fichiers actifs : " + fileNames.length);
console.log("Morceaux de code : " + chunks.length);
console.log("Lots à analyser : " + batches.length);

const sections = [];
let lastError = "";
for (let i = 0; i < batches.length; i++) {
  if (i > 0) await sleep(REQUEST_DELAY_MS);
  const task = [
    baseTask.slice(0, 260),
    userMessage ? "REMARQUES DU MANAGER : " + userMessage.slice(0, 220) : "Aucune remarque supplémentaire du manager.",
    "LOT " + (i + 1) + "/" + batches.length + ". Analyse ces extraits précisément. Ne conclus pas sur les parties absentes. Note les fonctions et dépendances à recouper."
  ].join("\n\n").slice(0, 690);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Origin": origin },
      body: JSON.stringify({ task, files: batches[i] }),
      signal: AbortSignal.timeout(180000)
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.ok) {
      lastError = "Lot " + (i + 1) + " : HTTP " + response.status + " — " + (data.error || "réponse invalide");
      console.error(lastError);
      break;
    }
    sections.push({
      files: batches[i].map(file => file.name),
      gemma: data.gemma_proposal || "Aucune proposition reçue.",
      glm: data.glm_review || "",
      warning: data.warning || "",
      agents: data.agent_contributions || [],
      agentWarnings: data.agent_warnings || []
    });
    saveReport(sections, batches.length, i + 1 === batches.length ? "terminé" : "en cours");
    console.log("Lot " + (i + 1) + "/" + batches.length + " terminé.");
  } catch (error) {
    lastError = "Lot " + (i + 1) + " : " + String(error && error.message || error);
    console.error(lastError);
    break;
  }
}

if (lastError) {
  saveReport(
    sections,
    batches.length,
    "partiel — arrêt pour protéger le quota ou après une erreur",
    lastError + ". Relance l'analyse pour reprendre un nouveau tour complet."
  );
} else {
  saveReport(
    sections,
    batches.length,
    "terminé",
    "Tous les morceaux des fichiers actifs sélectionnés ont été transmis. Les conclusions doivent être vérifiées et les tests exécutés séparément."
  );
}
console.log("Rapport écrit : ai-universe-reports/last-review.md");
if (lastError) process.exitCode = 1;
