import fs from "node:fs";

const accountId = process.env.CLOUDFLARE_ACCOUNT_ID || "";
const apiToken = process.env.CLOUDFLARE_API_TOKEN || "";
if (!accountId || !apiToken) {
  console.error("Cloudflare credentials unavailable; smoke tests were not run.");
  process.exitCode = 2;
} else {
  const candidates = [
    { id: "@cf/qwen/qwen2.5-coder-32b-instruct", name: "Qwen2.5-Coder 32B", role: "coding" },
    { id: "@cf/openai/gpt-oss-120b", name: "GPT-OSS 120B", role: "reasoning-and-code" },
    { id: "@cf/meta/llama-4-scout-17b-16e-instruct", name: "Llama 4 Scout", role: "general-multimodal" },
    { id: "@cf/aisingapore/gemma-sea-lion-v4-27b-it", name: "Gemma SEA-LION 27B", role: "multilingual" }
  ];
  const results = [];
  let stopReason = "";
  for (const model of candidates) {
    if (stopReason) {
      results.push({ ...model, status: "not-run", detail: stopReason });
      continue;
    }
    try {
      const url = "https://api.cloudflare.com/client/v4/accounts/" +
        encodeURIComponent(accountId) + "/ai/run/" + model.id;
      const response = await fetch(url, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + apiToken,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: [{ role: "user", content: "Réponds uniquement : OK." }],
          max_tokens: 8,
          temperature: 0
        }),
        signal: AbortSignal.timeout(60000)
      });
      const payload = await response.json().catch(() => ({}));
      const result = payload && payload.result;
      const answer = typeof result?.response === "string" ? result.response :
        typeof result?.output === "string" ? result.output :
        typeof result?.text === "string" ? result.text :
        typeof result?.choices?.[0]?.message?.content === "string" ? result.choices[0].message.content : "";
      const errors = Array.isArray(payload?.errors) ? payload.errors : [];
      const message = errors.map(item => item?.message || "").filter(Boolean).join("; ") ||
        payload?.error?.message || payload?.message || "";
      if (response.ok && payload?.success !== false && answer.trim()) {
        results.push({ ...model, status: "call-tested", http_status: response.status, answer: answer.trim().slice(0, 80) });
        console.log(model.id + " : réponse reçue.");
      } else {
        const lower = String(message).toLowerCase();
        const quota = /quota|neuron|limit exceeded|rate limit|billing allocation/.test(lower);
        const permission = response.status === 401 || response.status === 403;
        const status = quota ? "blocked-quota" : permission ? "blocked-permission" :
          response.status === 404 ? "model-unavailable" : "failed";
        results.push({ ...model, status, http_status: response.status, detail: String(message || "Réponse API sans texte exploitable").slice(0, 240) });
        console.log(model.id + " : " + status + " (HTTP " + response.status + ").");
        if (quota) stopReason = "Arrêt du lot : l'API signale une limite de quota.";
        if (permission) stopReason = "Arrêt du lot : le jeton du déploiement n'a pas la permission Workers AI requise.";
      }
    } catch (error) {
      results.push({ ...model, status: "failed", detail: String(error?.message || error).slice(0, 240) });
      console.log(model.id + " : erreur réseau ou délai dépassé.");
    }
  }

  const passed = results.filter(item => item.status === "call-tested").length;
  const lines = [
    "# AI Universe — tests courts de modèles candidats",
    "",
    "- Date UTC : " + new Date().toISOString(),
    "- Requêtes : une par modèle, prompt fixe très court, maximum 8 tokens en sortie.",
    "- Aucun basculement payant n'est configuré par ce script.",
    "- Réponses validées : " + passed + "/" + candidates.length,
    "",
    "| Modèle | Rôle | Statut | HTTP | Détail |",
    "|---|---|---|---:|---|",
    ...results.map(item => "| " + item.name + " | " + item.role + " | " + item.status + " | " +
      (item.http_status ?? "—") + " | " + String(item.detail || item.answer || "—").replace(/\|/g, "\\|") + " |"),
    "",
    "Un statut `call-tested` prouve uniquement qu'un appel court a réussi ; il ne signifie pas que le modèle est déjà routé dans l'application. L'activation en production doit être effectuée séparément après vérification de la compatibilité et du quota."
  ];
  fs.mkdirSync("ai-universe-reports", { recursive: true });
  fs.writeFileSync("ai-universe-reports/model-smoke-tests.md", lines.join("\n") + "\n", "utf8");
  if (passed !== candidates.length) process.exitCode = 1;
}
