import fs from "node:fs";

const endpoint = "https://fm26-ai-universe.credonpourleboulot.workers.dev/internal/smoke-test";
const token = process.env.AI_SMOKE_TEST_TOKEN || "";
const candidates = [
  { name: "Qwen2.5-Coder 32B", role: "code" },
  { name: "GPT-OSS 120B", role: "reasoning-code" },
  { name: "Llama 4 Scout", role: "general-multimodal" },
  { name: "Gemma SEA-LION 27B", role: "multilingual" }
];
const results = [];
let endpointError = "";

if (!token) {
  endpointError = "Jeton temporaire de test absent.";
} else {
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "X-AI-Smoke-Test-Token": token,
        "Origin": "https://6abzjdjfhkz92729.github.io",
        "Content-Type": "application/json"
      },
      body: "{}",
      signal: AbortSignal.timeout(180000)
    });
    const data = await response.json().catch(() => ({}));
    if (Array.isArray(data.results)) results.push(...data.results);
    console.log("Worker smoke-test HTTP " + response.status + ".");
    if (!response.ok) endpointError = "Le Worker a répondu HTTP " + response.status + " — " + String(data.error || "erreur inconnue") + (data.diagnostics ? " (" + JSON.stringify(data.diagnostics) + ")" : "") + ".";
    else if (!Array.isArray(data.results)) endpointError = String(data.error || "Réponse de test invalide.");
  } catch (error) {
    endpointError = String(error?.message || error).slice(0, 220);
  }
}

const passed = results.filter(item => item.status === "call-tested").length;
const byName = new Map(results.map(item => [item.name, item]));
const lines = [
  "# AI Universe — tests courts de modèles candidats",
  "",
  "- Date UTC : " + new Date().toISOString(),
  "- Transport : binding Workers AI du Worker, sans appel API REST direct.",
  "- Requêtes : une requête séquentielle par modèle, réponse limitée à 8 tokens.",
  "- Aucun service payant ni basculement payant n'est utilisé.",
  "- Réponses validées : " + passed + "/" + candidates.length,
  endpointError ? "- Erreur de lancement : " + endpointError : "",
  "",
  "| Modèle | Rôle | Statut | Détail |",
  "|---|---|---|---|",
  ...candidates.map(model => {
    const result = byName.get(model.name);
    const status = result?.status || "not-run";
    const detail = String(result?.detail || result?.answer || endpointError || "Aucun résultat reçu.").replace(/\|/g, "\\|");
    return "| " + model.name + " | " + model.role + " | " + status + " | " + detail + " |";
  }),
  "",
  "Un statut `call-tested` prouve uniquement qu'un appel court a réussi ; il ne signifie pas que le modèle est déjà activé dans le routage normal d'AI Universe."
].filter(Boolean);
fs.mkdirSync("ai-universe-reports", { recursive: true });
fs.writeFileSync("ai-universe-reports/model-smoke-tests.md", lines.join("\n") + "\n", "utf8");

if (passed !== candidates.length) process.exitCode = 1;
