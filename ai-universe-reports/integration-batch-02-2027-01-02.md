# AI Universe — integration batch 02 (2027-01-02)

## Source of truth

- Worker source change: `8731de0cd4b6809f8d80488ef3d6770ad4cb2ab2`
- Chat UI change: `8ce843ab06e3caddb07523d6071e808f1f155c62`
- The Worker registry currently exposes 12 selectable model IDs: seven existing configured endpoints and five additional manual-test endpoints.
- `active_verified` remains 0. No new model is counted as active without a successful live inference call.

## Existing configured endpoints (7)

1. Google Gemma 4 26B A4B — `@cf/google/gemma-4-26b-a4b-it`
2. Z.AI GLM-4.7-Flash — `@cf/zai-org/glm-4.7-flash`
3. Alibaba Qwen 3.8 27B — `@cf/qwen/qwen3.8-27b`
4. OpenAI GPT-OSS 20B — `@cf/openai/gpt-oss-20b`
5. IBM Granite 4.0 H Micro — `@cf/ibm-granite/granite-4.0-h-micro`
6. Meta Llama 3.3 70B — `@cf/meta/llama-3.3-70b-instruct-fp8-fast`
7. Mistral Small 3.1 24B — `@cf/mistralai/mistral-small-3.1-24b-instruct`

## Added to individual manual testing (5)

1. Qwen2.5-Coder 32B — `@cf/qwen/qwen2.5-coder-32b-instruct` — dedicated code model.
2. GPT-OSS 120B — `@cf/openai/gpt-oss-120b` — reasoning and developer use; same GPT-OSS family as 20B, so do not double-count as a new family.
3. Llama 4 Scout — `@cf/meta/llama-4-scout-17b-16e-instruct` — multimodal general model.
4. Gemma SEA-LION 27B — `@cf/aisingapore/gemma-sea-lion-v4-27b-it` — Southeast Asian language focus.
5. PhoneLLM Mini Alpha 2 — `@cf/daily-co/phonellm-mini-alpha-2` — voice-agent-tuned model; currently exposed as text chat only, not as an audio interface.

These five models are selectable for explicit individual tests only. They are excluded from automatic collaborative routing and remain `selectable-awaiting-live-test`.

## Gated / excluded from chat routing

- Llama 3.2 Vision 11B — `@cf/meta/llama-3.2-11b-vision-instruct` remains a catalogue candidate only. Cloudflare says the user must explicitly agree to Meta's license and acceptable-use policy before the model can be used. No agreement has been sent on the user's behalf.
- Mistral 7B Instruct v0.2 LoRA remains a candidate because a clear current unit price has not been confirmed.
- Models documented as requiring paid billing (including certain GLM-5.x, Kimi and DeepSeek V4 releases) are excluded from this €0-only integration.
- Deprecated Cloudflare models are not added as new routable engines.

## Free-tier limits and verification

Cloudflare documents 10,000 Neurons per day on Workers Free. The allocation is shared across Workers AI model calls and resets at 00:00 UTC. On the Free plan, requests beyond the free allocation fail rather than silently switching to paid use. Model-specific unit pricing still applies against that pool; this is not unlimited free inference.

The previous short smoke-test batch returned 0/4 successful calls: Qwen2.5-Coder 32B was blocked by the shared quota or temporary unavailability, and GPT-OSS 120B, Llama 4 Scout and Gemma SEA-LION were not run after the quota failure. The later Worker workflow successfully deployed the Worker but the overall job remained failed because the smoke-test step failed. No inference success is claimed.

## UI and routing

- The GitHub Pages chat reads `/models` to populate the selector dynamically.
- Existing models and newly added manual-test models are marked as not verified until an actual successful test is recorded.
- Requests from the chat page include `app: "ai-universe"`, so the assistant prompt is general-purpose rather than the FM26 in-game character prompt.
- If the primary Gemma call fails for a non-quota reason, the Worker can try only the established fallback engines. It stops retrying when the error indicates a shared quota or rate limit.
- No external paid provider, billing plan, or paid fallback was enabled.

## Official references

- Cloudflare Workers AI pricing and Free allocation: https://developers.cloudflare.com/workers-ai/platform/pricing/
- Qwen2.5-Coder model page: https://developers.cloudflare.com/workers-ai/models/qwen2.5-coder-32b-instruct/
- Llama 4 Scout model page: https://developers.cloudflare.com/workers-ai/models/llama-4-scout-17b-16e-instruct/
- Llama 3.2 Vision license requirement: https://developers.cloudflare.com/workers-ai/models/llama-3.2-11b-vision-instruct/
- PhoneLLM model page: https://developers.cloudflare.com/workers-ai/models/phonellm-mini-alpha-2/
