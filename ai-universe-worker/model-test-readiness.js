import { MODEL_CATALOG } from "./model-catalog.js";

const SAMPLE_TEXT = "Ceci est un exemple neutre pour vérifier le fonctionnement du modèle.";
const TASK_PROFILES = Object.freeze({
  chat: { input: ["messages"], fixture: { messages: [{ role: "user", content: "Réponds uniquement : OK." }] }, output: "texte non vide" },
  structured_reasoning: { input: ["prompt"], fixture: { prompt: "Retourne un objet JSON avec les clés status et summary." }, output: "réponse structurée valide" },
  code: { input: ["prompt"], fixture: { prompt: "Écris une fonction JavaScript qui additionne deux nombres." }, output: "code ou explication non vide" },
  vision: { input: ["image"], fixture: null, output: "description ou résultat visuel" },
  image_generation: { input: ["prompt"], fixture: { prompt: "Créer une image de test simple : un ballon sur une pelouse." }, output: "image ou référence de sortie" },
  image_classification: { input: ["image"], fixture: null, output: "étiquette(s) de classe" },
  classification: { input: ["text"], fixture: { text: SAMPLE_TEXT }, output: "étiquette(s) et score(s)" },
  safety_classification: { input: ["text"], fixture: { text: "Exemple neutre pour vérifier la classification de sécurité." }, output: "catégorie(s) de sécurité" },
  speech_generation: { input: ["text"], fixture: { text: "Bonjour. Ceci est un test audio." }, output: "audio ou référence audio" },
  transcription: { input: ["audio"], fixture: null, output: "texte transcrit" },
  audio_turn_detection: { input: ["audio"], fixture: null, output: "décision de fin de tour" },
  embeddings: { input: ["texts"], fixture: { texts: [SAMPLE_TEXT] }, output: "vecteur(s) numérique(s)" },
  reranking: { input: ["query", "documents"], fixture: { query: "football", documents: ["Un match de football", "Une recette de cuisine"] }, output: "documents classés avec scores" },
  translation: { input: ["text", "sourceLanguage", "targetLanguage"], fixture: { text: "Hello, football team.", sourceLanguage: "en", targetLanguage: "fr" }, output: "texte traduit" },
  document_parse: { input: ["document"], fixture: null, output: "texte ou champs extraits" },
  agentic_code: { input: ["messages", "tools"], fixture: { messages: [{ role: "user", content: "Explique ce petit extrait de code." }], tools: [] }, output: "réponse ou appel d'outil structuré" },
  specialist: { input: ["task", "input"], fixture: { task: "structured-analysis", input: SAMPLE_TEXT }, output: "résultat conforme au contrat de la tâche" }
});

const BLOCKED_ACCESS = new Set([
  "paid-required-excluded",
  "access-request-required",
  "deprecation-scheduled-2027-02-15"
]);

function taskAdapter(model) {
  const task = String(model.task || "").toLowerCase();
  if (/synthèse vocale/.test(task)) return "speech_generation";
  if (/transcription/.test(task)) return "transcription";
  if (/fin de tour/.test(task)) return "audio_turn_detection";
  if (/embeddings/.test(task)) return "embeddings";
  if (/reranking|classement sémantique|classe les documents/.test(task)) return "reranking";
  if (/traduction/.test(task)) return "translation";
  if (/classification d'images/.test(task)) return "image_classification";
  if (/génération.*images|édition d'images/.test(task)) return "image_generation";
  if (/vision|ocr|compréhension d'images/.test(task)) return "vision";
  if (/classification de sécurité/.test(task)) return "safety_classification";
  if (/classification/.test(task)) return "classification";
  if (/extraction structurée de documents/.test(task)) return "document_parse";
  if (/programmation agentique/.test(task)) return "agentic_code";
  if (/programmation/.test(task)) return "code";
  if (/décision structurée|extraction \/ calcul/.test(task)) return "structured_reasoning";
  if (/assistant vocal|chat|assistant|raisonnement/.test(task)) return "chat";
  return model.modelType === "chat-or-language" ? "chat" : "specialist";
}

function providerAdapter(platform, task) {
  if (platform === "Cloudflare Workers AI") return "workers-ai/" + task;
  if (platform === "GroqCloud") return "groq/" + task;
  if (platform === "Cohere") return "cohere/" + task;
  return "unsupported-provider/" + task;
}

function providerBindingAvailable(env, platform) {
  if (platform === "GroqCloud") return Boolean(env.GROQ_API_KEY);
  if (platform === "Cohere") return Boolean(env.COHERE_API_KEY);
  if (platform === "Cloudflare Workers AI") return Boolean(env.AI && typeof env.AI.run === "function");
  return false;
}

function zeroCostConfirmed(env, platform) {
  if (platform === "GroqCloud") return env.GROQ_ZERO_COST_CONFIRMED === "true";
  if (platform === "Cohere") return env.COHERE_ZERO_COST_CONFIRMED === "true";
  if (platform === "Cloudflare Workers AI") return env.CLOUDFLARE_ZERO_COST_CONFIRMED === "true";
  return false;
}

function canonicalConfiguredId(model, configuredModels) {
  const suffix = "/" + model.modelId.toLowerCase();
  const match = configuredModels.find(item =>
    String(item.id || "").toLowerCase().endsWith(suffix) ||
    String(item.id || "").toLowerCase() === model.modelId.toLowerCase()
  );
  return match ? match.id : null;
}

function buildPlan(model, env, configuredModels) {
  const task = taskAdapter(model);
  const profile = TASK_PROFILES[task] || TASK_PROFILES.specialist;
  const canonicalId = model.platform === "Cloudflare Workers AI"
    ? canonicalConfiguredId(model, configuredModels)
    : model.modelId;
  const blockedAccess = BLOCKED_ACCESS.has(model.accessStatus);
  const deprecated = String(model.accessStatus || "").startsWith("deprecated");
  const providerReady = providerBindingAvailable(env, model.platform);
  const freeReady = zeroCostConfirmed(env, model.platform);
  const configured = model.integrationStatus === "worker-configured-awaiting-live-test" || Boolean(canonicalId);
  const blockers = [];

  if (blockedAccess) blockers.push("Accès payant ou autorisation préalable : exclu du lot sans changement de conditions.");
  if (deprecated) blockers.push("Version dépréciée : remplacer par une version maintenue.");
  if (model.platform === "Cloudflare Workers AI" && !canonicalId) blockers.push("Identifiant runtime Cloudflare canonique non confirmé dans le registre d'exécution.");
  if (!providerReady) blockers.push("Binding fournisseur absent dans le Worker.");
  if (!freeReady) blockers.push("Plafond de coût nul non confirmé pour ce fournisseur.");
  if (!configured) blockers.push("Modèle pas encore raccordé au registre d'exécution.");
  if (!profile.fixture) blockers.push("Fixture média/document à fournir au lancement du test.");
  if (model.accessStatus === "preview-check-required") blockers.push("Disponibilité de l'aperçu à confirmer avant l'appel.");

  const eligible = !blockedAccess && !deprecated && model.accessStatus !== "preview-check-required";
  const testPlanPrepared = Boolean(TASK_PROFILES[task]);
  const executable = eligible && configured && providerReady && freeReady && Boolean(canonicalId);

  return {
    number: model.number,
    provider: model.platform,
    publisher: model.publisher,
    id: model.modelId,
    runtimeModelId: canonicalId,
    task: model.task,
    modelType: model.modelType,
    adapter: providerAdapter(model.platform, task),
    testPlanPrepared,
    requiredInput: profile.input,
    sampleInput: profile.fixture,
    expectedOutput: profile.output,
    testSequence: [
      "Vérifier l'identifiant et l'accès fournisseur.",
      "Vérifier le binding serveur et le plafond de coût nul.",
      "Envoyer une seule entrée de test adaptée à la modalité.",
      "Valider le format de sortie, le délai et les erreurs.",
      "Enregistrer le résultat sans activer le modèle en production."
    ],
    accessStatus: model.accessStatus,
    integrationStatus: model.integrationStatus,
    testStatus: model.testStatus,
    readiness: !eligible ? "excluded-pending-replacement-or-access" : executable ? "ready-to-run-test" : "test-plan-prepared-blocked-by-preflight",
    executable,
    blockers
  };
}

export function getModelTestReadiness(env = {}, configuredModels = []) {
  return MODEL_CATALOG.map(model => buildPlan(model, env, configuredModels));
}

export function getModelTestReadinessSummary(env = {}, configuredModels = []) {
  const entries = getModelTestReadiness(env, configuredModels);
  return {
    total: entries.length,
    testPlansPrepared: entries.filter(item => item.testPlanPrepared).length,
    readyToRunTest: entries.filter(item => item.readiness === "ready-to-run-test").length,
    blockedByPreflight: entries.filter(item => item.readiness === "test-plan-prepared-blocked-by-preflight").length,
    excludedPendingReplacementOrAccess: entries.filter(item => item.readiness === "excluded-pending-replacement-or-access").length,
    testExecuted: false,
    entries
  };
}
