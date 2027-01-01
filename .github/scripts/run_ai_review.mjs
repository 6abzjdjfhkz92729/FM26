import fs from "node:fs";
import path from "node:path";

const endpoint = "https://fm26-ai-universe.credonpourleboulot.workers.dev/dev-review";
const origin = "https://6abzjdjfhkz92729.github.io";

function read(name) {
  return fs.readFileSync(name, "utf8");
}

function around(source, marker, before, after) {
  const index = source.indexOf(marker);
  if (index < 0) return "[Section non trouvée : " + marker + "]";
  return source.slice(Math.max(0, index - before), Math.min(source.length, index + after));
}

const indexHtml = read("index.html");
const experience = read("fm26-experience.js");
const proCareer = read("fm26-pro-career.js");

const files = [
  {
    name: "index.html — rendu, messagerie et saison",
    content: [
      around(indexHtml, "function render()", 180, 1050),
      around(indexHtml, "function ans(", 100, 430),
      around(indexHtml, "function newSeason()", 100, 720),
      around(indexHtml, "V.inbox=()=>", 100, 900)
    ].join("\n\n---\n\n").slice(0, 4400)
  },
  {
    name: "fm26-experience.js — composition et remplacements",
    content: [
      around(experience, "function substitute", 260, 1200),
      around(experience, "function subFromForm", 100, 430),
      around(experience, "function lineupIds()", 100, 650),
      around(experience, "function assign(", 120, 650),
      around(experience, "function swap(", 80, 380),
      around(experience, "function formation(", 80, 350)
    ].join("\n\n---\n\n").slice(0, 4400)
  },
  {
    name: "fm26-pro-career.js — onze actif et notes individuelles",
    content: [
      around(proCareer, "function xiNow()", 120, 520),
      around(proCareer, "function roleForSlot(", 80, 500),
      around(proCareer, "function roleGrade(", 100, 650),
      around(proCareer, "function calculatePlayerRatings()", 180, 2100)
    ].join("\n\n---\n\n").slice(0, 4400)
  }
];

const taskPath = "ai-universe-requests/current-task.md";
const task = fs.existsSync(taskPath)
  ? read(taskPath).trim().slice(0, 2500)
  : "Réalise une revue indépendante de FM26. Vérifie les bugs avec le code exact, classe les priorités, propose des corrections minimales et des tests de non-régression. Ne modifie aucun fichier et ne prétends pas avoir exécuté les tests.";

const payload = { task, files };

const response = await fetch(endpoint, {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Origin": origin
  },
  body: JSON.stringify(payload),
  signal: AbortSignal.timeout(180000)
});
const data = await response.json().catch(() => ({}));
if (!response.ok || !data.ok) {
  throw new Error("AI Universe review failed (" + response.status + "): " + (data.error || "No details"));
}

const stamp = new Date().toISOString();
const optionalReviews = Array.isArray(data.optional_reviews) ? data.optional_reviews : [];
const optionalWarnings = Array.isArray(data.optional_warnings) ? data.optional_warnings : [];
const externalSection = optionalReviews.length
  ? optionalReviews.map(item => "### " + item.speaker + "\n\n" + item.text).join("\n\n")
  : "Aucun fournisseur externe supplémentaire n’est activé.";
const report = [
  "# FM26 — Débat IA sur l’audit Gemini",
  "",
  "- Date : " + stamp,
  "- Mission demandée : " + task.replace(/\\s+/g, " "),
  "- Modèles appelés : " + (data.models || []).join(", "),
  "- Fichiers examinés : " + (data.files_reviewed || []).join(", "),
  "- Statut : " + (data.partial ? "partiel" : "revue terminée"),
  "",
  "## Proposition de Gemma 4",
  "",
  data.gemma_proposal || "Aucune proposition reçue.",
  "",
  "## Contestation et synthèse de GLM-4.7-Flash",
  "",
  data.glm_review || data.warning || "Aucune relecture reçue.",
  "",
  "## Avis des autres IA activées",
  "",
  externalSection,
  "",
  optionalWarnings.length ? "## Avertissements fournisseurs\n\n" + optionalWarnings.join("\n") : "",
  "",
  "## À retenir",
  "",
  data.note || "Les recommandations doivent être vérifiées et testées avant toute modification du jeu.",
  "",
  "Aucun fichier du jeu n’est modifié par cette revue. Elle ne prouve pas que les tests ont été exécutés."
].filter(Boolean).join("\n");

fs.mkdirSync("ai-universe-reports", { recursive: true });
fs.writeFileSync(path.join("ai-universe-reports", "last-review.md"), report, "utf8");
console.log("Débat IA terminé. Modèles :", (data.models || []).join(", "));
