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
const matchday = read("fm26-matchday.js");
const phase23 = read("fm26-phase2-3.js");
const proCareer = read("fm26-pro-career.js");

const files = [
  {
    name: "fm26-experience.js + fm26-matchday.js — composition et remplacements",
    content: [
      "EXPERIENCE / LINEUP:",
      around(experience, "function lineupIds()", 100, 780),
      around(experience, "function swap(", 80, 460),
      "MATCHDAY / XI AND SUBSTITUTION:",
      around(matchday, "const currentXI", 80, 260),
      around(matchday, "const baseXI = xi;", 100, 420),
      around(matchday, "else if (action === 'sub-player')", 180, 850)
    ].join("\n\n---\n\n").slice(0, 4400)
  },
  {
    name: "fm26-phase2-3.js — moteur de match et liste M.lu",
    content: [
      around(phase23, "function TM(s)", 100, 750),
      around(phase23, "const who=", 80, 500),
      around(phase23, "const sm2=startMatch", 100, 520),
      around(phase23, "window.XE={", 100, 950)
    ].join("\n\n---\n\n").slice(0, 4400)
  },
  {
    name: "fm26-pro-career.js — onze actif et notes de match",
    content: [
      around(proCareer, "function xiNow()", 120, 420),
      around(proCareer, "M.proXIIds = lineup.map", 100, 350),
      around(proCareer, "function calculatePlayerRatings()", 180, 1900)
    ].join("\n\n---\n\n").slice(0, 4400)
  }
];

const taskPath = "ai-universe-requests/current-task.md";
const task = fs.existsSync(taskPath)
  ? read(taskPath).trim().slice(0, 2500)
  : "Vérifie la source de vérité de la composition de FM26, les remplacements et leurs effets sur le moteur et les notes. Ne modifie aucun fichier. Réponds en français.";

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
  "# FM26 — Débat IA sur la synchronisation des remplacements",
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
