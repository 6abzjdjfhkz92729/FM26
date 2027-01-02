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

assert.match(worker, /const smokeModels = DIRECT_CHAT_MODELS\.filter\(model => model\.fallbackAllowed === false \|\| model\.id === MODEL_ONE \|\| model\.id === MODEL_TWO\)/,
  "manual smoke-test batch must be built dynamically from the live direct-chat registry");
for (const id of [
  "@cf/qwen/qwen2.5-coder-32b-instruct",
  "@cf/openai/gpt-oss-120b",
  "@cf/meta/llama-4-scout-17b-16e-instruct",
  "@cf/aisingapore/gemma-sea-lion-v4-27b-it",
  "@cf/daily-co/phonellm-mini-alpha-2"
]) assert.ok(worker.includes(id), "staged chat registry must retain " + id);
assert.match(worker, /const selectableChatModels = DIRECT_CHAT_MODELS\.map\(/,
  "the published chat registry must be generated from direct chat models");

console.log("AI Universe coding-route contract OK (static checks only; no model inference performed).");
