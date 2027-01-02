# AI Universe — fournisseurs externes et candidats supplémentaires

Vérification documentaire : 2 janvier 2027. Ce fichier complète `AI_UNIVERSE_CLOUDFLARE_CATALOG.md`.

## Règles de comptage

Une entrée est distincte par couple fournisseur + identifiant de modèle. Le même modèle hébergé par deux fournisseurs peut compter comme deux intégrations fournisseur distinctes, mais il faut le signaler comme doublon de poids/famille. Les rôles d'agents ne comptent pas.

Tous les candidats de ce document restent **non intégrés et non testés**. Aucun appel n'a été effectué. L'accès gratuit dépend des conditions du compte, des limites, des conditions d'utilisation et des règles d'éligibilité du fournisseur. Aucun compte ni moyen de paiement n'est à créer pour ce travail de documentation.

## Fournisseur A — GroqCloud

Les documents officiels exposent un niveau Free avec des limites de requêtes et de tokens par modèle. Ces limites peuvent changer et sont propres à l'organisation. Le tableau des limites gratuites contient les dix identifiants ci-dessous. Le catalogue distingue également des modèles de production, de prévisualisation et des modèles facturés au token : ne pas confondre « limite Free documentée » et disponibilité garantie dans un compte donné.

Source officielle :
- Modèles : https://console.groq.com/docs/models
- Limites : https://console.groq.com/docs/rate-limits

| # | Identifiant Groq | Fonction | Statut |
|---:|---|---|---|
| 56 | `canopylabs/orpheus-arabic-saudi` | synthèse vocale arabe | free-limit-listed-awaiting-account-check |
| 57 | `canopylabs/orpheus-v1-english` | synthèse vocale anglaise | free-limit-listed-awaiting-account-check |
| 58 | `meta-llama/llama-prompt-guard-2-22m` | classification de sécurité | free-limit-listed-awaiting-account-check |
| 59 | `meta-llama/llama-prompt-guard-2-86m` | classification de sécurité | free-limit-listed-awaiting-account-check |
| 60 | `openai/gpt-oss-120b` | chat / raisonnement / code | free-limit-listed-awaiting-account-check |
| 61 | `openai/gpt-oss-20b` | chat / raisonnement / code | free-limit-listed-awaiting-account-check |
| 62 | `openai/gpt-oss-safeguard-20b` | génération avec garde-fous | free-limit-listed-awaiting-account-check |
| 63 | `qwen/qwen3.8-27b` | chat / raisonnement | free-limit-listed-awaiting-account-check |
| 64 | `whisper-large-v3` | transcription audio | free-limit-listed-awaiting-account-check |
| 65 | `whisper-large-v3-turbo` | transcription audio | free-limit-listed-awaiting-account-check |

Remarque : certains modèles ci-dessus existent également chez d'autres hébergeurs. Ils sont comptés ici comme des entrées d'intégration distinctes uniquement parce que l'API, l'identifiant et le quota du fournisseur diffèrent. Ils ne représentent pas dix familles de poids différentes.

## Fournisseur B — Cohere

Cohere documente des clés d'essai gratuites limitées. Les limites officielles indiquent notamment 1 000 appels par mois pour les clés d'essai, avec des plafonds propres aux endpoints (par exemple Chat 20 requêtes/minute et Rerank 10 requêtes/minute). L'accès à l'ensemble des modèles et endpoints est indiqué pour les clés d'essai, mais les limites et l'éligibilité doivent être vérifiées avant toute utilisation. Ne jamais passer automatiquement à une clé payante.

Sources officielles :
- Catalogue des modèles : https://docs.cohere.com/docs/models
- FAQ : https://docs.cohere.com/docs/cohere-faqs
- Clés et limites : https://docs.cohere.com/v2/docs/rate-limits

### Génération, traduction et code

| # | Identifiant Cohere | Fonction | Statut |
|---:|---|---|---|
| 66 | `command-a-plus-05-2026` | assistant multimodal / agent | trial-free-limited-awaiting-eligibility |
| 67 | `command-a-03-2025` | assistant / outils / RAG | trial-free-limited-awaiting-eligibility |
| 68 | `command-r7b-12-2024` | assistant léger / RAG | trial-free-limited-awaiting-eligibility |
| 69 | `command-a-translate-08-2025` | traduction multilingue | trial-free-limited-awaiting-eligibility |
| 70 | `command-a-reasoning-08-2025` | raisonnement / agents | trial-free-limited-awaiting-eligibility |
| 71 | `command-a-vision-07-2025` | vision / OCR / documents | trial-free-limited-awaiting-eligibility |
| 72 | `command-r-08-2024` | assistant / RAG | trial-free-limited-awaiting-eligibility |
| 73 | `command-r-plus-08-2024` | assistant / RAG complexe | trial-free-limited-awaiting-eligibility |
| 74 | `north-small-translate-1.0` | traduction de plus de 50 langues | trial-free-limited-awaiting-eligibility |
| 75 | `north-mini-code-1.0` | programmation agentique | trial-free-limited-awaiting-eligibility |

### Embeddings et recherche sémantique

| # | Identifiant Cohere | Fonction | Statut |
|---:|---|---|---|
| 76 | `embed-v5.0-pro` | embeddings texte / image | trial-free-limited-awaiting-eligibility |
| 77 | `embed-v5.0-fast` | embeddings rapides texte / image | trial-free-limited-awaiting-eligibility |
| 78 | `embed-v4.0` | embeddings texte / image | trial-free-limited-awaiting-eligibility |
| 79 | `embed-english-v3.0` | embeddings anglais | trial-free-limited-awaiting-eligibility |
| 80 | `embed-english-light-v3.0` | embeddings anglais légers | trial-free-limited-awaiting-eligibility |
| 81 | `embed-multilingual-v3.0` | embeddings multilingues | trial-free-limited-awaiting-eligibility |

### Classement et reranking

| # | Identifiant Cohere | Fonction | Statut |
|---:|---|---|---|
| 82 | `rerank-v5.0-pro` | classement sémantique multilingue | trial-free-limited-awaiting-eligibility |
| 83 | `rerank-v5.0-fast` | classement sémantique rapide | trial-free-limited-awaiting-eligibility |
| 84 | `rerank-v4.0-pro` | classement sémantique | trial-free-limited-awaiting-eligibility |
| 85 | `rerank-v4.0-fast` | classement sémantique rapide | trial-free-limited-awaiting-eligibility |
| 86 | `rerank-v3.5` | classement multilingue | trial-free-limited-awaiting-eligibility |
| 87 | `rerank-english-v3.0` | classement anglais | trial-free-limited-awaiting-eligibility |
| 88 | `rerank-multilingual-v3.0` | classement multilingue | trial-free-limited-awaiting-eligibility |

### Extraction de documents et audio

| # | Identifiant Cohere | Fonction | Statut |
|---:|---|---|---|
| 89 | `parse-v5.1` | extraction structurée de documents | trial-free-limited-awaiting-eligibility |
| 100 | `parse-v5.0` | extraction structurée de documents (ancienne version) | deprecation-scheduled-2027-02-15 |
| 90 | `cohere-transcribe-2.0` | transcription multilingue | trial-free-limited-awaiting-eligibility |
| 91 | `cohere-transcribe-2.0-nano` | transcription légère | trial-free-limited-awaiting-eligibility |
| 92 | `cohere-transcribe-03-2026` | transcription multilingue | trial-free-limited-awaiting-eligibility |
| 93 | `cohere-transcribe-arabic-07-2026` | transcription arabe | trial-free-limited-awaiting-eligibility |

### Modèles multilingues Aya

| # | Identifiant Cohere | Fonction | Statut |
|---:|---|---|---|
| 94 | `tiny-aya-global` | assistant multilingue | trial-free-limited-awaiting-eligibility |
| 95 | `tiny-aya-earth` | assistant multilingue régional | trial-free-limited-awaiting-eligibility |
| 96 | `tiny-aya-fire` | assistant multilingue régional | trial-free-limited-awaiting-eligibility |
| 97 | `tiny-aya-water` | assistant multilingue régional | trial-free-limited-awaiting-eligibility |
| 98 | `c4ai-aya-expanse-32b` | assistant multilingue | trial-free-limited-awaiting-eligibility |
| 99 | `c4ai-aya-vision-32b` | assistant vision multilingue | trial-free-limited-awaiting-eligibility |

## Fournisseurs étudiés mais non retenus comme accès gratuit API durable

| Fournisseur | Constat documentaire | Décision |
|---|---|---|
| Cerebras | Crédit de démarrage de 5 $ conditionné à l'ajout d'un moyen de paiement vérifié ; crédit limité dans le temps, puis service payant. | exclu du socle 0 € durable |
| Hugging Face Inference Providers | Documentation actuelle : les comptes Free ne disposent d'aucun crédit mensuel pour ces appels. | catalogue seulement, pas accès API gratuit confirmé |
| Mistral API | Le mode Free inclut Vibe/Studio mais pas l'utilisation API ; appels API refusés sans plan incluant l'API ou crédits prépayés. | exclu du socle API gratuit |
| Together AI | L'inférence API nécessite un achat initial de crédits ; les crédits promotionnels ne remplacent pas cet achat. | exclu du socle 0 € |

Sources officielles :
- Cerebras : https://www.cerebras.ai/pricing et https://inference-docs.cerebras.ai/support/rate-limits
- Hugging Face : https://huggingface.co/docs/inference-providers/pricing
- Mistral : https://docs.mistral.ai/admin/billing-usage/usage-limits
- Together AI : https://docs.together.ai/docs/administration/billing

## Bilan de l'inventaire documentaire

- Cloudflare : 55 entrées catalogue.
- GroqCloud : 10 entrées avec limites Free documentées.
- Cohere : 34 entrées de modèles exposés dans la documentation avec clés d'essai gratuites limitées.
- **Total recensé : 100 entrées fournisseur + modèle.**
- Une entrée Cohere (`parse-v5.0`) est annoncée en dépréciation au 15 février 2027 : elle est documentée pour traçabilité, mais ne doit pas être choisie pour une nouvelle intégration.
- Modèles réellement testés dans le cadre de ce travail : 0.
- Modèles déclarés actifs par ce document : 0.
- Intégrations externes déployées par ce document : 0.

Le nombre 99 est un total de références fournisseur-modèle, pas 99 modèles gratuits garantis, ni 99 appels opérationnels. Les statuts d'accès doivent être revalidés au moment où le propriétaire du projet autorise les tests. Les conditions d'âge et d'utilisation des comptes doivent être respectées ; aucune procédure de contournement n'est prévue.
