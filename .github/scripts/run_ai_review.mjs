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

const experience = read("fm26-experience.js");
const proCareer = read("fm26-pro-career.js");
const aiConnect = read("fm26-ai-connect.js");

const files = [
  {
    name: "fm26-experience.js — conversations",
    content: [
      around(experience, "function substitute", 350, 2200),
      around(experience, "function subFromForm", 120, 650)
    ].join("\n\n---\n\n").slice(0, 4400)
  },
  {
    name: "fm26-pro-career.js — profils et notes de match",
    content: [
      around(proCareer, "function xiNow", 250, 900),
      around(proCareer, "function calculatePlayerRatings", 700, 3300)
    ].join("\n\n---\n\n").slice(0, 4400)
  },
  {
    name: "fm26-ai-connect.js — connexion Workers AI",
    content: around(aiConnect, "async function checkServer", 500, 4000).slice(0, 4400)
  }
];

const taskPath = "ai-universe-requests/current-task.md";
const task = fs.existsSync(taskPath)
  ? read(taskPath).trim().slice(0, 2500)
  : "Réalise une revue de développement de FM26. Cherche les bugs concrets, les problèmes de fiabilité des conversations entre joueur et manager, la cohérence des données de carrière et les améliorations de gameplay à fort impact. Propose des changements prudents, testables et compatibles avec le moteur existant. Ne réécris pas tout le jeu.";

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
  "# FM26 — Revue collaborative AI Universe",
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
  "## Relecture critique de GLM-4.7-Flash",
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
  "Ce rapport est une aide à la revue. Il ne prouve pas que les tests du jeu ont été exécutés."
].filter(Boolean).join("\n");

fs.mkdirSync("ai-universe-reports", { recursive: true });
fs.writeFileSync(path.join("ai-universe-reports", "last-review.md"), report, "utf8");
console.log("Revue terminée. Modèles :", (data.models || []).join(", "));
