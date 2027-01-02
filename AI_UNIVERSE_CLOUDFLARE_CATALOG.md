# Inventaire Cloudflare Workers AI — 55 entrées catalogue

Source officielle consultée le 2 janvier 2027 : https://developers.cloudflare.com/workers-ai/models/
La page officielle indique **55 modèles**. Cet inventaire recopie les identifiants visibles dans le catalogue et les regroupe par tâche. Il ne prouve ni disponibilité dans le compte, ni gratuité individuelle, ni intégration dans AI Universe.

## Statuts de contrôle

- `catalogue-a-verifier` : présent dans le catalogue, mais accès et format d'appel pas encore validés ici.
- `paid-required-excluded` : la page officielle de tarification indique qu'un moyen de paiement Workers Paid ou des crédits prépayés sont requis ; ne pas appeler avec le budget 0 €.
- `access-request-required` : le catalogue demande une demande d'accès.
- `preview-check-required` : modèle en aperçu ; ne pas considérer l'accès comme garanti.
- Aucun modèle de cette liste n'est déclaré testé ou actif par ce document.

## Génération de texte et assistants

| # | Fournisseur | Slug catalogue | Tâche | Statut initial |
|---:|---|---|---|---|
| 1 | Swiss AI | `apertus-v1.5-8b` | texte multilingue | access-request-required |
| 2 | Cloudflare | `clairic` | extraction / calcul / décision typée | preview-check-required |
| 3 | Cloudflare | `clairic-flash` | extraction / calcul / décision typée | preview-check-required |
| 4 | Cloudflare | `clef` | décision structurée multimodale | catalogue-a-verifier |
| 5 | Cloudflare | `clef-2` | décision structurée multimodale | catalogue-a-verifier |
| 6 | Cloudflare | `clef-flash` | décision structurée multimodale | catalogue-a-verifier |
| 7 | Cloudflare | `clef-omni` | décision structurée multimodale | catalogue-a-verifier |
| 8 | DeepSeek | `deepseek-v4.1-flash-1017` | texte / vision / raisonnement | paid-required-excluded |
| 9 | DeepSeek | `deepseek-v4.1-flash-1214` | texte / vision / raisonnement | paid-required-excluded |
| 10 | Hugging Face | `distilbert-sst-2-int8` | classification de texte | catalogue-a-verifier |
| 11 | utter-project | `eurollm-9b-it` | texte multilingue | access-request-required |
| 12 | Google | `gemma-4-26b-a4b-it` | texte | catalogue-a-verifier |
| 13 | AI Singapore | `gemma-sea-lion-v4-27b-it` | texte multilingue | catalogue-a-verifier |
| 14 | Z.ai | `glm-4.7-flash` | texte / outils | catalogue-a-verifier |
| 15 | Z.ai | `glm-5.3` | programmation agentique | paid-required-excluded |
| 16 | OpenAI | `gpt-oss-120b` | texte / raisonnement / code | catalogue-a-verifier |
| 17 | OpenAI | `gpt-oss-20b` | texte / raisonnement / code | catalogue-a-verifier |
| 18 | IBM | `granite-4.0-h-micro` | texte / outils | catalogue-a-verifier |
| 19 | Thinking Machines | `inkling-2-small` | texte / vision / raisonnement | paid-required-excluded |
| 20 | Meta | `llama-3.2-11b-vision-instruct` | vision / texte | catalogue-a-verifier |
| 21 | Meta | `llama-3.3-70b-instruct-fp8-fast` | texte | catalogue-a-verifier |
| 22 | Meta | `llama-4-scout-17b-16e-instruct` | texte / vision | catalogue-a-verifier |
| 23 | Meta | `llama-guard-3-8b` | classification de sécurité | catalogue-a-verifier |
| 24 | Mistral | `mistral-7b-instruct-v0.2-lora` | texte via LoRA | catalogue-a-verifier |
| 25 | Mistral | `mistral-small-3.1-24b-instruct` | texte / vision | catalogue-a-verifier |
| 26 | Daily | `phonellm-mini-alpha-2` | assistant vocal / texte | catalogue-a-verifier |
| 27 | Qwen | `qwen2.5-coder-32b-instruct` | programmation | catalogue-a-verifier |
| 28 | Qwen | `qwen3.8-27b` | texte / vision / agent | catalogue-a-verifier |

## Vision, images et génération d'images

| # | Fournisseur | Slug catalogue | Tâche | Statut initial |
|---:|---|---|---|---|
| 29 | Moondream | `moondream3.1-9B-A2B` | compréhension d'images / OCR | catalogue-a-verifier |
| 30 | Microsoft | `resnet-50` | classification d'images | catalogue-a-verifier |
| 31 | Leonardo | `lucid-origin` | génération d'images | catalogue-a-verifier |
| 32 | Leonardo | `phoenix-1.0` | génération d'images | catalogue-a-verifier |
| 33 | Black Forest Labs | `flux-1-schnell` | génération d'images | catalogue-a-verifier |
| 34 | Black Forest Labs | `flux-2-dev` | génération / édition d'images | catalogue-a-verifier |
| 35 | Black Forest Labs | `flux-2-klein-4b` | génération / édition d'images | catalogue-a-verifier |
| 36 | Black Forest Labs | `flux-2-klein-9b` | génération / édition d'images | catalogue-a-verifier |

## Audio, transcription et synthèse vocale

| # | Fournisseur | Slug catalogue | Tâche | Statut initial |
|---:|---|---|---|---|
| 37 | Deepgram | `aura-1` | synthèse vocale | catalogue-a-verifier |
| 38 | Deepgram | `aura-2-en` | synthèse vocale anglaise | catalogue-a-verifier |
| 39 | Deepgram | `aura-2-es` | synthèse vocale espagnole | catalogue-a-verifier |
| 40 | Deepgram | `flux` | reconnaissance vocale conversationnelle | catalogue-a-verifier |
| 41 | Deepgram | `nova-3` | transcription audio | catalogue-a-verifier |
| 42 | Pipecat | `smart-turn-v2` | détection de fin de tour audio | catalogue-a-verifier |
| 43 | OpenAI | `whisper` | transcription / traduction audio | catalogue-a-verifier |
| 44 | OpenAI | `whisper-large-v3-turbo` | transcription / traduction audio | catalogue-a-verifier |

## Embeddings, classement, traduction et classification

| # | Fournisseur | Slug catalogue | Tâche | Statut initial |
|---:|---|---|---|---|
| 45 | BAAI | `bge-base-en-v1.5` | embeddings anglais | catalogue-a-verifier |
| 46 | BAAI | `bge-large-en-v1.5` | embeddings anglais | catalogue-a-verifier |
| 47 | BAAI | `bge-m3` | embeddings multilingues | catalogue-a-verifier |
| 48 | BAAI | `bge-reranker-base` | reranking / pertinence | catalogue-a-verifier |
| 49 | BAAI | `bge-reranker-base-v2` | reranking / pertinence | catalogue-a-verifier |
| 50 | BAAI | `bge-small-en-v1.5` | embeddings anglais | catalogue-a-verifier |
| 51 | Google | `embeddinggemma-2` | embeddings multimodaux | catalogue-a-verifier |
| 52 | AI4Bharat | `indictrans2-en-indic-1B` | traduction anglais vers langues indiennes | catalogue-a-verifier |
| 53 | Meta | `m2m100-1.2b` | traduction multilingue | catalogue-a-verifier |
| 54 | Preferred Networks | `plamo-embedding-1b` | embeddings japonais | catalogue-a-verifier |
| 55 | Qwen | `qwen3-embedding-0.6b` | embeddings / classement | catalogue-a-verifier |

## Contrôle tarifaire — points confirmés

La page officielle de tarification indique une allocation de 10 000 Neurons par jour sur Workers Free. Les opérations dépassant l'allocation échouent sur l'offre Free ; elles ne doivent pas être basculées automatiquement vers une facturation payante.

La même page indique qu'un moyen de paiement Workers Paid ou des crédits prépayés sont requis pour :
- `@cf/zai-org/glm-5.3`
- `@cf/deepseek-ai/deepseek-v4.1-flash-1017`
- `@cf/deepseek-ai/deepseek-v4.1-flash-1214`
- `@cf/thinkingmachines/inkling-2-small`

Ces quatre entrées restent documentées mais exclues du routage à 0 €.

Sources :
- Catalogue : https://developers.cloudflare.com/workers-ai/models/
- Tarification : https://developers.cloudflare.com/workers-ai/platform/pricing/

## Suite de travail

1. Vérifier les identifiants API complets et les formats d'entrée/sortie pour chaque entrée.
2. Confirmer le statut d'accès et les conditions de licence.
3. Vérifier les Neurons par opération pour estimer ce qui peut tenir dans l'allocation gratuite.
4. Écrire un adaptateur uniquement après ces vérifications.
5. Garder les appels réels pour la session de tests autorisée.

**Bilan de ce fichier : 55 entrées de catalogue recensées ; 0 ajoutée au compteur des modèles testés ou actifs par ce seul inventaire.**
