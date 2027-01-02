# Workers AI smoke tests

The deployment workflow performs a bounded smoke-test pass after deploying the Worker.

- Candidate models are tested sequentially through the Cloudflare Workers AI REST API.
- Each candidate receives one fixed, short prompt with `max_tokens: 8`.
- Tests use the existing Cloudflare Actions token and account ID secrets; no secrets are written to the repository or logs.
- The script records only status, HTTP code and a short response/error excerpt.
- The script stops after a quota or permission error.
- A successful smoke test means only that one short inference call worked. It does not automatically add the model to normal chat routing.
- Nothing in this workflow enables paid billing or paid fallback.

Current candidate set: Qwen2.5-Coder 32B, GPT-OSS 120B, Llama 4 Scout and Gemma SEA-LION 27B.
