import { MODEL_CATALOG } from "./model-catalog.js";

const ADAPTER_PROFILES = Object.freeze({
  "chat-or-language": {
    adapter: "chat",
    required: ["prompt"],
    sample: { prompt: "Réponds uniquement : OK." }
  },
  specialist: {
    adapter: "specialist-task",
    required: ["task", "input"],
    sample: null
  },
  "vision-or-image": {
    adapter: "vision-or-image",
    required: ["image"],
    sample: null
  },
  classification: {
    adapter: "text-classification",
    required: ["text"],
    sample: { text: "Ce texte est un exemple neutre pour le test." }
  },
  "text-to-speech": {
    adapter: "text-to-speech",
    required: ["text"],
    sample: { text: "Bonjour. Ceci est un test de synthèse vocale." }
  },
  transcription: {
    adapter: "audio-transcription",
    required: ["audio"],
    sample: null
  },
  embeddings: {
    adapter: "embeddings",
    required: ["text"],
    sample: { text: "Exemple de phrase pour vérifier les embeddings." }
  },
  reranking: {
    adapter: "reranking",
    required: ["query", "documents"],
    sample: { query: "football management", documents: ["Simulation de football", "Cuisine italienne"] }
  },
  translation: {
    adapter: "translation",
    required: ["text", "sourceLanguage", "targetLanguage"],
    sample: { text: "Hello, football team.", sourceLanguage: "en", targetLanguage: "fr" }
  }
});

const BLOCKED_ACCESS = new Set([
  "paid-required-excluded",
  "access-request-required",
  "deprecation-scheduled-2027-02-15"
]);

function providerKeyAvailable(env, platform) {
  if (platform === "GroqCloud") return Boolean(env.GROQ_API_KEY);
  if (platform === "Cohere") return Boolean(env.COHERE_API_KEY);
  return Boolean(env.AI && typeof env.AI.run === "function");
}

function providerFreeGate(env, platform) {
  if (platform === "GroqCloud") return env.GROQ_ZERO_COST_CONFIRMED === "true";
  if (platform === "Cohere") return env.COHERE_ZERO_COST_CONFIRMED === "true";
  return env.CLOUDFLARE_ZERO_COST_CONFIRMED === "true";
}

export function getModelTestReadiness(env = {}) {
  return MODEL_CATALOG.map(model => {
    const profile = ADAPTER_PROFILES[model.modelType] || ADAPTER_PROFILES.specialist;
    const blockers = [];
    const accessBlocked = BLOCKED_ACCESS.has(model.accessStatus);
    const deprecated = String(model.accessStatus || "").startsWith("deprecated");
    const configured = model.integrationStatus === "worker-configured-awaiting-live-test";
    const keyAvailable = providerKeyAvailable(env, model.platform);
    const zeroCostConfirmed = providerFreeGate(env, model.platform);

    if (accessBlocked) blockers.push("Accès payant, autorisation préalable ou dépréciation : modèle exclu du lot de test.");
    else if (deprecated) blockers.push("Modèle déprécié : remplacer par une version maintenue.");
    if (!keyAvailable) blockers.push("Binding fournisseur absent dans le Worker.");
    if (!zeroCostConfirmed) blockers.push("Absence de confirmation technique du plafond de coût à 0 €.");
    if (!configured) blockers.push("Route d'exécution propre au modèle non encore intégrée au Worker.");
    if (!profile.sample) blockers.push("Un échantillon conforme à la modalité est nécessaire (image, audio ou tâche spécialisée).");

    const eligible = !accessBlocked && !deprecated;
    const runnable = eligible && configured && keyAvailable && zeroCostConfirmed;
    return {
      number: model.number,
      id: model.modelId,
      platform: model.platform,
      task: model.task,
      modelType: model.modelType,
      adapter: profile.adapter,
      requiredInput: profile.required,
      sampleInput: profile.sample,
      integrationStatus: model.integrationStatus,
      accessStatus: model.accessStatus,
      testStatus: model.testStatus,
      readiness: !eligible ? "excluded" : runnable ? "ready-to-run-test" : configured ? "configured-awaiting-preflight" : "adapter-integration-pending",
      runnable,
      blockers
    };
  });
}

export function getModelTestReadinessSummary(env = {}) {
  const entries = getModelTestReadiness(env);
  return {
    total: entries.length,
    readyToRunTest: entries.filter(item => item.readiness === "ready-to-run-test").length,
    configuredAwaitingPreflight: entries.filter(item => item.readiness === "configured-awaiting-preflight").length,
    adapterIntegrationPending: entries.filter(item => item.readiness === "adapter-integration-pending").length,
    excluded: entries.filter(item => item.readiness === "excluded").length,
    testExecuted: false,
    entries
  };
}
