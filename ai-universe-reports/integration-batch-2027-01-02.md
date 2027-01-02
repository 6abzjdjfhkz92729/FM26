# AI Universe — état d'intégration et audit des modèles
Date : 2 janvier 2027

## Compteur fiable

- **7 modèles initiaux configurés** dans le Worker.
- **5 identifiants supplémentaires sélectionnables** après contrôle du coût.
- **12 identifiants sélectionnables au total** (7 + 5).
- **0 nouveau modèle déclaré actif-vérifié** : les nouveaux candidats attendent un appel réel réussi.
- Les identifiants ne sont pas équivalents à des familles indépendantes. GPT-OSS 120B est une variante de GPT-OSS 20B ; les deux appartiennent à la même famille.

#

## Correction du compteur — objectif 100 familles distinctes

Après inspection du registre Worker actuel et de ses routes de sélection :

- **12 identifiants de chat sélectionnables** sont enregistrés.
- Ils représentent **11 familles distinctes** : Gemma, GLM, Qwen, GPT-OSS, Granite, Llama 3, Mistral Small, Qwen2.5-Coder, Llama 4, SEA-LION et PhoneLLM.
- GPT-OSS 120B et GPT-OSS 20B sont deux tailles de la même famille ; ils ne comptent qu'une fois pour l'objectif des 100 familles.
- **0/12 appels validés** dans le statut de registre actuel. Les 7 moteurs initiaux sont marqués `configured-not-recently-tested` et les 5 routes ajoutées sont marquées `selectable-awaiting-live-test`. « Sélectionnable » veut dire que le routage existe, pas que l'appel a réussi.
- Pour atteindre **100 familles distinctes**, il manque donc **89 familles** (100 − 11). Si l'on comptait seulement des identifiants de modèle sans dédupliquer les variantes, il manquerait 88 identifiants ; ce n'est pas le bon compteur pour l'objectif de familles indépendantes.
- Les spécialistes (Whisper, embeddings, vision, traduction, etc.) restent dans un compteur séparé et ne sont pas ajoutés aux familles de chat généralistes.

Le Worker expose maintenant `selectable_chat_families`, `pending_live_test`, `target_chat_families` et `missing_chat_families`. L'interface affiche les familles distinctes, les moteurs sans test validé et les appels validés séparément. Ces champs évitent de confondre les modèles répertoriés, sélectionnables et réellement testés.

**Important :** aucun appel d'inférence n'a été lancé pendant cette mise à jour ; le quota gratuit est préservé. Le compteur « actif vérifié » reste à zéro jusqu'à un appel réel réussi.


## Cinq identifiants supplémentaires sélectionnables (tests en attente)

| Modèle | Identifiant Workers AI | Note |
|---|---|---|
| Qwen2.5-Coder 32B | `@cf/qwen/qwen2.5-coder-32b-instruct` | Modèle spécialisé programmation ; appel réel non effectué |
| GPT-OSS 120B | `@cf/openai/gpt-oss-120b` | Variante de la famille GPT-OSS déjà représentée par le 20B |
| Llama 4 Scout | `@cf/meta/llama-4-scout-17b-16e-instruct` | Modèle généraliste multimodal ; interface actuelle principalement texte |
| Gemma SEA-LION 27B | `@cf/aisingapore/gemma-sea-lion-v4-27b-it` | Modèle multilingue orienté langues d'Asie du Sud-Est |
| PhoneLLM Mini Alpha 2 | `@cf/daily-co/phonellm-mini-alpha-2` | Modèle adapté aux agents vocaux ; entrée texte documentée, audio temps réel non intégré |

### Candidats bloqués pour respecter le budget 0 €

- **Mistral 7B Instruct v0.2 LoRA** (`@cf/mistral/mistral-7b-instruct-v0.2-lora`) : le modèle est documenté pour la génération de texte, mais son coût exact n'est pas établi par la page tarifaire consultée. Il a donc été retiré de la sélection routable jusqu'à confirmation officielle d'un accès gratuit.
- **DeepSeek V4.1 Flash 1017/1214**, **GLM-5.3** et **Inkling 2 Small** : accès payant ou crédits prépayés exigés ; exclus.
- **Apertus 1.5 8B** et **EuroLLM 9B** : demande d'accès requise ; pas de routage avant approbation.
- **Llama 3.2 Vision 11B** : acceptation explicite de la licence Meta et de l'AUP nécessaire ; non activé.

## Modèles spécialisés — ne pas compter comme chatbots généralistes

- Clairic / Clairic Flash : extraction, calcul et prévision à sortie typée.
- Clef / Clef 2 / Clef Flash / Clef Omni : décisions structurées multimodales.
- Llama Guard 3 : classification de sécurité.
- Whisper et Deepgram Nova/Flux : reconnaissance vocale.
- Deepgram Aura et MeloTTS : synthèse vocale.
- BGE, EmbeddingGemma, PLaMo et Qwen Embedding : embeddings et recherche sémantique.
- Moondream : compréhension d'images.
- M2M100 et IndicTrans2 : traduction.
- FLUX.2 Klein : génération et édition d'images.
- Smart Turn v2 : détection de fin de tour audio.
- ResNet 50 : classification d'images.

Ces entrées demandent des adaptateurs spécialisés ; elles ne sont pas des moteurs de chat texte interchangeables.

## Modèles dépréciés — exclus

Le registre conserve des entrées explicitement exclues pour empêcher leur réintroduction accidentelle : Qwen3 30B A3B, NVIDIA Nemotron 3 120B, DeepSeek R1 Distill Qwen 32B, QwQ 32B, DeepSeek V4 Flash 0731, DeepSeek V4 Pro 0813, Kimi K2.6, Kimi K2.7 Code, GLM-5.2, GLM-5.3 Flash, Llama 2 7B Chat LoRA, Gemma 2B/7B LoRA, Llama 3.1 8B FP8 et Llama 3.2 1B/3B. Cloudflare annonce leur dépréciation au 20 novembre 2026 ; les appels concernés renvoient une erreur 410 après retrait.

Gemma 3 12B est également déprécié depuis le 30 mai 2026.

## Budget et limites

Workers AI Free fournit une allocation partagée de **10 000 Neurons par jour**, réinitialisée à 00:00 UTC. Une fois la limite atteinte, les opérations échouent sur le plan gratuit. Aucun dépassement payant ne doit être activé. Certains modèles exigent un plan Paid ou des crédits AI Gateway prépayés même si d'autres modèles du catalogue restent accessibles dans le quota gratuit.

Aucun plan payant, moyen de paiement, crédit prépayé ou fournisseur externe n'a été activé. Aucune clé API ne doit être demandée ou copiée dans le chat.

## Validation et déploiement

- Registre Worker actuel : commit `1b0e64c3fe1810bf26d7686816f40dc528bc069f`.
- Déploiement Worker : réussi, run `53293961989`; étape de propagation réussie.
- Smoke tests des quatre candidats : volontairement ignorés (`skipped`) pour préserver le quota gratuit ; aucun nouvel appel d'inférence n'est revendiqué.
- Contrôles qualité sur le code Worker : réussis, run `53293962049` pour le commit `1b0e64c3fe1810bf26d7686816f40dc528bc069f`. Les contrôles incluent la syntaxe du Worker et le contrat de la route de programmation.
- Déploiement GitHub Pages : réussi, run `53293963533`, commit `7defc0fcea129cf03d73302a489305f8b007409b`. La mise à jour documentaire actuelle ne change pas le code du site.
- Dernière mise à jour du rapport de recherche : commit `ec10d20f7289858ee25dce95048d22a98adedd22`.
- Aucun nouveau candidat n'est déclaré actif-vérifié. Le quota gratuit est préservé.
- Aucun paiement, crédit prépayé, abonnement ou fournisseur externe n'a été activé.

## Sources officielles

- Catalogue Workers AI : https://developers.cloudflare.com/workers-ai/models/
- Tarification et allocation gratuite : https://developers.cloudflare.com/workers-ai/platform/pricing/
- Dépréciations du 20 novembre 2026 : https://developers.cloudflare.com/changelog/post/2026-11-05-planned-model-deprecations/
- Modèles exigeant le plan Paid : https://developers.cloudflare.com/changelog/post/2026-07-28-models-require-workers-paid/
- Qwen2.5-Coder : https://developers.cloudflare.com/workers-ai/models/qwen2.5-coder-32b-instruct/
- GPT-OSS 120B : https://developers.cloudflare.com/workers-ai/models/gpt-oss-120b/
- Llama 4 Scout : https://developers.cloudflare.com/workers-ai/models/llama-4-scout-17b-16e-instruct/
- Gemma SEA-LION : https://developers.cloudflare.com/workers-ai/models/gemma-sea-lion-v4-27b-it/
- PhoneLLM : https://developers.cloudflare.com/workers-ai/models/phonellm-mini-alpha-2/
