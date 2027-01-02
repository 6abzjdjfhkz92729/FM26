# AI Universe — external chat adapters

## This branch only

This change adds provider adapters for 12 external chat model IDs. The code is committed to this feature branch only; it is not merged into `main` and is not deployed.

## Added routes

### Groq (3)

- `groq:openai/gpt-oss-120b`
- `groq:openai/gpt-oss-20b`
- `groq:qwen/qwen3.8-27b`

Groq uses its OpenAI-compatible Chat Completions endpoint. The Free plan has per-model limits; some listed models are preview models and can change. No automatic upgrade or paid fallback is implemented.

Official docs: https://console.groq.com/docs/models and https://console.groq.com/docs/rate-limits

### Cohere (9)

- `cohere:command-a-plus-05-2026`
- `cohere:command-a-reasoning-08-2025`
- `cohere:command-a-translate-08-2025`
- `cohere:command-a-vision-07-2025`
- `cohere:command-a-03-2025`
- `cohere:command-r-plus-08-2024`
- `cohere:command-r-08-2024`
- `cohere:command-r7b-12-2024`
- `cohere:north-mini-code-1.0`

Cohere uses its v2 Chat endpoint. Trial keys are free but limited; production usage can be billed. The adapter does not upgrade keys or switch to paid usage.

Official docs: https://docs.cohere.com/v2/docs/rate-limits and https://docs.cohere.com/docs/north-mini-code-1.0

## Private configuration requirements

The Worker reads only these server-side environment secrets:

- `GROQ_API_KEY`
- `COHERE_API_KEY`

No key is included in source, HTML, logs, or this document. Do not paste credentials into chat or commit them to the repository. If a key is not configured, selecting that provider route returns a clear missing-key error. The public registry and health endpoints expose only a boolean indicating whether a key is configured.

## Status and counting

- Existing Cloudflare selectable routes in the current Worker: 12.
- New external selectable routes added in this branch: 12.
- Total selectable routes represented in this branch: 24.
- New external routes are labelled `integrated-awaiting-test`.
- All external routes are excluded from automatic fallback and the Council of 7.
- No model API call has been made by this change; no route is claimed as tested or active.
- The current Worker registry hard-codes `configured_recently_tested: 0` and `active_verified: 0`. Any previous test result should be reconciled with the repository's current test report before marking a model tested.

The repository workflow deploys the Worker only on pushes to `main`. Its model smoke tests are opt-in through manual workflow dispatch. This draft change does not merge, deploy, or launch model tests.
