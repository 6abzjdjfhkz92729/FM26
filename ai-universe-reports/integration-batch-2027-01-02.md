# AI Universe — intégration et audit des candidats Cloudflare
Date : 2 janvier 2027

## État réel du registre

Le Worker contient 7 modèles initiaux et 6 identifiants supplémentaires déclarés routables pour une sélection individuelle, soit **13 identifiants de chat sélectionnables dans le registre**. Ce total ne correspond pas à 14 familles distinctes : GPT-OSS 120B est une variante de GPT-OSS 20B ; Llama 3.1 8B et 70B sont deux tailles de la même famille. Les familles nouvelles réellement représentées par les modèles routables sont Qwen2.5-Coder, Llama 4, SEA-LION, Llama 3.1 et PhoneLLM. Les modèles déjà présents et les variantes ne sont pas comptés deux fois.

### Six identifiants supplémentaires routables (non testés)

| Modèle | Identifiant Workers AI | Famille distincte par rapport aux 7 initiaux ? | Statut |
|---|---|---|---|
| Qwen2.5-Coder 32B | `@cf/qwen/qwen2.5-coder-32b-instruct` | Oui | Sélectionnable, appel réel requis |
| GPT-OSS 120B | `@cf/openai/gpt-oss-120b` | Non, famille GPT-OSS déjà représentée | Sélectionnable, appel réel requis |
| Llama 4 Scout | `@cf/meta/llama-4-scout-17b-16e-instruct` | Oui | Sélectionnable, appel réel requis |
| Gemma SEA-LION 27B | `@cf/aisingapore/gemma-sea-lion-v4-27b-it` | Oui | Sélectionnable, appel réel requis |
| Mistral 7B Instruct v0.2 LoRA | `@cf/mistral/mistral-7b-instruct-v0.2-lora` | Non, famille Mistral déjà représentée | Sélectionnable dans le registre, tarif à confirmer avant tout appel |
| PhoneLLM Mini Alpha 2 | `@cf/daily-co/phonellm-mini-alpha-2` | Oui | Entrée texte documentée ; sélectionnable, appel réel requis |

**Mistral 7B Instruct v0.2 LoRA n'est pas routable** : son prix exact n'est pas confirmé dans la documentation tarifaire consultée. Il reste dans le registre comme candidat bloqué par vérification de coût. Ne pas le compter parmi les 7 identifiants supplémentaires routables.

Les 7 identifiants ci-dessus ne sont pas encore validés par un appel réussi. Ils ne sont pas ajoutés au routage automatique ni au Conseil des 7.

## Modèles spécialisés ou bloqués

- PhoneLLM Mini Alpha 2 : modèle orienté agent vocal, mais la documentation fournit aussi une entrée texte. Il est donc listé comme chat texte en attente de test ; les fonctions audio temps réel ne sont pas intégrées.
- Llama 3.2 Vision 11B : candidat bloqué tant que le titulaire du compte n'a pas accepté explicitement la licence Meta et l'AUP.
- Mistral 7B Instruct v0.2 LoRA : coût exact non confirmé ; non routable.
- Clairic, Clairic Flash, Clef, Clef 2, Clef Flash et Clef Omni : modèles de décision/extraction structurée, à utiliser via des adaptateurs spécialisés ; ne pas les compter comme assistants de chat généralistes.
- Llama Guard 3 : classificateur de sécurité, pas un assistant généraliste.
- Whisper, Deepgram Nova/Flux : reconnaissance vocale ; adaptateur audio requis.
- Deepgram Aura : synthèse vocale ; sortie audio requise.
- BGE, EmbeddingGemma, PLaMo et Qwen Embedding : modèles de représentation/recherche, pas des chatbots.
- Moondream : compréhension d'images ; adaptateur image requis.
- M2M100 et IndicTrans2 : traduction ; adaptateur de traduction requis.
- FLUX.2 Klein : génération/édition d'images ; pas un chatbot.
- Smart Turn v2 : détection de fin de tour audio ; composant d'agent vocal.

## Exclusions vérifiées

- DeepSeek V4.1 Flash 1017 et sa version actuelle 1214 : Workers Paid ou crédits AI Gateway prépayés requis. Exclusion du budget 0 €.
- GLM-5.3 : Workers Paid ou crédits prépayés requis. Exclusion du budget 0 €.
- Inkling 2 Small : Workers Paid ou crédits prépayés requis. Exclusion du budget 0 €.
- Apertus 1.5 8B et EuroLLM 9B : demande d'accès requise ; pas de routage avant autorisation.
- Qwen3 30B A3B, NVIDIA Nemotron 3 120B, DeepSeek R1 Distill Qwen 32B, QwQ 32B, DeepSeek V4 Flash 0731/Pro 0813, Kimi K2.6/K2.7 Code, GLM-5.2 et GLM-5.3 Flash : modèles annoncés dépréciés à compter du 20 novembre 2026 ; ne pas les router.
- Gemma 3 12B : déprécié par Cloudflare le 30 mai 2026 ; non routable.

## Budget et quota

Workers AI Free fournit une allocation partagée de 10 000 Neurons par jour, réinitialisée à 00:00 UTC. Au-delà, les requêtes échouent sur Free ; aucun dépassement payant ne doit être activé. Certains modèles exigent un plan Paid ou des crédits prépayés, même si d'autres modèles du catalogue restent utilisables dans la limite gratuite.

Aucun plan payant, moyen de paiement, crédit prépayé ou fournisseur externe n'a été activé. Aucun secret ou clé API n'est requis pour les modèles hébergés par Cloudflare.

## Validation et déploiement

- Le Worker contient les 7 identifiants supplémentaires routables et sépare les spécialistes non conversationnels.
- Déploiement Worker précédent terminé avec succès (workflow `53293369118`).
- GitHub Pages précédent déployé avec succès (workflow `53293369084`).
- Le smoke test précédent a été ignoré volontairement pour préserver le quota.
- Le présent commit ajoute l'identifiant DeepSeek V4.1 Flash 1214 dans la liste des modèles payants exclus ; cela ne l'active pas et ne lance aucun appel.
- Le nouveau déploiement déclenché par ce commit doit être vérifié avant de le déclarer terminé.
- Aucun nouveau modèle n'est déclaré actif-vérifié.

## Références officielles

- https://developers.cloudflare.com/workers-ai/models/qwen2.5-coder-32b-instruct/
- https://developers.cloudflare.com/workers-ai/models/gpt-oss-120b/
- https://developers.cloudflare.com/workers-ai/models/llama-4-scout-17b-16e-instruct/
- https://developers.cloudflare.com/workers-ai/models/gemma-sea-lion-v4-27b-it/
- https://developers.cloudflare.com/workers-ai/models/phonellm-mini-alpha-2/
- https://developers.cloudflare.com/workers-ai/models/mistral-7b-instruct-v0.2-lora/
- https://developers.cloudflare.com/workers-ai/models/deepseek-v4.1-flash-1214/
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://developers.cloudflare.com/changelog/post/2026-11-05-planned-model-deprecations/


## Rectification de l'audit de cycle de vie

Une tentative d'ajout de nouvelles entrées dépréciées a été annulée après détection d'une erreur de syntaxe par les contrôles. Le Worker a été restauré à la dernière version validée ; les exclusions déjà présentes dans cette version sont conservées. Les entrées supplémentaires mentionnées dans la précédente note ne sont donc pas toutes ajoutées au registre et ne doivent pas être considérées comme telles.

Le compteur réel reste de 13 identifiants sélectionnables (7 initiaux + 6 candidats routables), avec 0 nouveau moteur confirmé actif par un appel réussi. Le coût de Mistral 7B reste à confirmer avant tout test.

## État de correction et publication

- Contrôle qualité du Worker restauré : réussi (workflow `53293810352`).
- Étape de déploiement du Worker : réussie (workflow `53293810427`), propagation terminée ; smoke test ignoré volontairement pour préserver le quota.
- Déploiement GitHub Pages de la version courante : en attente de confirmation.
- Aucun nouvel appel de modèle n'a été lancé.

## Correction de cohérence du registre

Une tentative précédente d'ajout de lignes de dépréciation a introduit une erreur de syntaxe dans le Worker. Le contrôle qualité l'a détectée ; le fichier source a été restauré à la dernière version validée dans le commit `7f4ab90c2afe9c9f034a4400b2505aecbe2c263d`. La liste de candidats dépréciés déjà présente dans le registre est conservée. Le nouveau déploiement doit réussir avant que la correction soit considérée publiée. Aucun test de modèle n'a été lancé.
