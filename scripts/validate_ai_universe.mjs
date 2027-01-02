import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const worker = readFileSync("ai-universe-worker/src/index.js", "utf8");
const chat = readFileSync("ai-universe-chat.html", "utf8");

assert.match(worker, /id:\s*"@cf\/qwen\/qwen2\.5-coder-32b-instruct"[^}]*status:\s*"selectable-awaiting-live-test"[^}]*routable:\s*true/s,
  "Qwen2.5-Coder must remain selectable and explicitly unverified");
assert.match(worker, /threadRole\s*===\s*"Développeur logiciel"/,
  "the developer role must be the explicit coding-mode trigger");
assert.match(worker, /DIRECT_CHAT_MODELS\.find\(model\s*=>\s*model\.id\s*===\s*"@cf\/qwen\/qwen2\.5-coder-32b-instruct"\)/,
  "the developer role must route to Qwen2.5-Coder");
assert.match(worker, /codingMode\s*\?\s*1600\s*:\s*500/,
  "the developer role must receive the larger response budget");
assert.match(worker, /models:\s*\[selectedModel\.id\]/,
  "single-model responses must report the model that actually answered");
assert.match(chat, /<option value="Développeur logiciel">/,
  "the developer role must be available in the chat interface");
assert.match(chat, /role:\s*document\.getElementById\("role"\)\.value/,
  "the selected role must be sent to the Worker");

const smokeHandler = worker.slice(worker.indexOf('const smokeModels = ['), worker.indexOf('const results = [];', worker.indexOf('const smokeModels = [')));
for (const id of [
  "@cf/qwen/qwen2.5-coder-32b-instruct",
  "@cf/openai/gpt-oss-120b",
  "@cf/meta/llama-4-scout-17b-16e-instruct",
  "@cf/aisingapore/gemma-sea-lion-v4-27b-it",
  "@cf/daily-co/phonellm-mini-alpha-2"
]) assert.ok(smokeHandler.includes(id), "manual smoke-test batch must include " + id);

for (const [route, modelId, status] of [
  ['/specialists/embeddings', '@cf/baai/bge-m3', 'specialist-adapter-ready-awaiting-live-test'],
  ['/specialists/safety', '@cf/meta/llama-guard-3-8b', 'specialist-adapter-ready-awaiting-live-test']
]) {
  const start = worker.indexOf('url.pathname === "' + route + '"');
  const end = worker.indexOf('if (request.method === "GET" && url.pathname === "/health")', start);
  const handler = worker.slice(start, end);
  assert.ok(start >= 0 && handler.includes(modelId), route + ' must call its exact model ID');
  assert.ok(handler.includes('checkRateLimit(request)'), route + ' must use rate limiting');
  assert.ok(worker.includes('status: "' + status + '"'), modelId + ' must remain unverified');
}
assert.ok(worker.includes('texts.slice(0, 20)'), 'embedding adapter must cap batch size');
assert.ok(worker.includes('expectedRole'), 'safety adapter must validate alternating message roles');

console.log("AI Universe coding, embeddings and safety adapter contracts OK (static checks only; no model inference performed).");
