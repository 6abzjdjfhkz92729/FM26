import fs from "node:fs";

const endpoint = "https://fm26-ai-universe.credonpourleboulot.workers.dev/internal/smoke-test";
const oidcRequestUrl = process.env.ACTIONS_ID_TOKEN_REQUEST_URL || "";
const oidcRequestToken = process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN || "";
const oidcAudience = "fm26-ai-universe-smoke-test";
const candidates = [
  { name: "Qwen2.5-Coder 32B", role: "spécialiste code" },
  { name: "GPT-OSS 120B", role: "généraliste raisonnement, testé en code" },
  { name: "Qwen 3.8 27B", role: "généraliste agentique, testé en code" },
  { name: "GPT-OSS 20B", role: "généraliste, testé en code" },
  { name: "GLM-4.7-Flash", role: "généraliste, testé en code" },
  { name: "IBM Granite 4.0 H Micro", role: "agentique généraliste, testé en code" },
  { name: "Llama 3.3 70B", role: "généraliste, testé en code" },
  { name: "Mistral Small 3.1 24B", role: "généraliste, testé en code" }
];
const results = [];
let endpointError = "";
let registrySummary = "Non vérifié.";

try {
  const registryResponse = await fetch(endpoint.replace("/internal/smoke-test", "/models"), {
    headers: { "Origin": "https://6abzjdjfhkz92729.github.io" },
    signal: AbortSignal.timeout(30000)
  });
  const registryData = await registryResponse.json().catch(() => ({}));
  if (!registryResponse.ok || !Array.isArray(registryData.selectable_chat_models)) {
    throw new Error("Prévol /models impossible (HTTP " + registryResponse.status + ").");
  }
  const availableIds = new Set(registryData.selectable_chat_models.map(model => model.id));
  const expectedIds = [
    "@cf/qwen/qwen2.5-coder-32b-instruct",
    "@cf/openai/gpt-oss-120b",
    "@cf/qwen/qwen3.8-27b",
    "@cf/openai/gpt-oss-20b",
    "@cf/zai-org/glm-4.7-flash",
    "@cf/ibm-granite/granite-4.0-h-micro",
    "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
    "@cf/mistralai/mistral-small-3.1-24b-instruct"
  ];
  const missing = expectedIds.filter(id => !availableIds.has(id));
  if (missing.length) throw new Error("Modèles manquants dans /models : " + missing.join(", "));
  registrySummary = registryData.selectable_chat_models.length + " moteurs sélectionnables ; les 8 moteurs du contrôle code sont présents.";
  console.log("Worker registry preflight OK: " + registrySummary);
} catch (error) {
  registrySummary = "Échec : " + String(error?.message || error).slice(0, 180);
  endpointError = registrySummary;
  console.error("Worker registry preflight failed: " + registrySummary);
}

if (!oidcRequestUrl || !oidcRequestToken) {
  endpointError = "L'identité OpenID Connect de GitHub Actions n'est pas disponible.";
} else {
  try {
    const oidcUrl = new URL(oidcRequestUrl);
    oidcUrl.searchParams.set("audience", oidcAudience);
    const oidcResponse = await fetch(oidcUrl, {
      headers: {
        "Authorization": "Bearer " + oidcRequestToken,
        "Accept": "application/json"
      },
      signal: AbortSignal.timeout(30000)
    });
    const oidcData = await oidcResponse.json().catch(() => ({}));
    const token = typeof oidcData.value === "string" ? oidcData.value : "";
    if (!oidcResponse.ok || !token) {
      throw new Error("Impossible d'obtenir le jeton OIDC de GitHub Actions (HTTP " + oidcResponse.status + ").");
    }
    let response;
    let data = {};
    for (let attempt = 0; attempt < 6; attempt++) {
      response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + token,
          "Origin": "https://6abzjdjfhkz92729.github.io",
          "Content-Type": "application/json"
        },
        body: "{}",
        signal: AbortSignal.timeout(180000)
      });
      data = await response.json().catch(() => ({}));
      // A just-deployed Worker can take a moment to reach every edge location.
      if (response.status !== 404 || attempt === 5) break;
      await new Promise(resolve => setTimeout(resolve, 1800));
    }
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
  "- Transport : identité OIDC signée de GitHub Actions, vérifiée par le Worker.",
  "- Requêtes : une requête séquentielle par modèle, fonction JavaScript ; 120 tokens maximum par modèle, avec arrêt sur quota ou erreur d'accès.",
  "- Prévol du registre /models : " + registrySummary,
  "- Aucun service payant ni basculement payant n'est utilisé.",
  "- Réponses avec signature JavaScript détectée : " + passed + "/" + candidates.length,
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
