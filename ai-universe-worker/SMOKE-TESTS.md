# Workers AI smoke tests

The deployment workflow performs a bounded smoke-test pass after deploying the Worker.

- Candidate models are tested sequentially through the Cloudflare Workers AI REST API.
- Candidates run sequentially. The two programming-priority models receive a short JavaScript function task with a 64-token cap; the other five receive an 8-token availability check.
- Tests use the existing Cloudflare Actions token and account ID secrets; no secrets are written to the repository or logs.
- The script records only status, HTTP code and a short response/error excerpt.
- The script stops after a quota or permission error.
- For the two programming-priority models, success also requires a minimal check that the answer contains the requested `isEven` function. A successful smoke test still does not automatically mark a model active or recently tested in the live registry.
- Nothing in this workflow enables paid billing or paid fallback.

Current candidate set (programming priority first): Qwen2.5-Coder 32B, GPT-OSS 120B, Llama 4 Scout, Gemma SEA-LION 27B, Google Gemma 3 12B, Llama 3.2 Vision 11B (text adapter), and PhoneLLM Mini Alpha 2.


## CI execution path

The CI smoke-test job deploys this Worker, sets a random temporary `AI_SMOKE_TEST_TOKEN` secret, invokes the protected `/internal/smoke-test` endpoint through the Worker's built-in `env.AI` binding, writes the result report, then deletes the temporary secret. The API token used by Wrangler is not reused as a Workers AI inference credential.
