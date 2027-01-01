# AI Universe — recherche de 100 moteurs IA distincts

Dernière vérification documentaire : 1er janvier 2027.

## Objectif
Identifier 93 moteurs IA supplémentaires, distincts des 7 déjà configurés, en privilégiant la programmation. Cible souhaitée : au moins 50 modèles adaptés au code.

Règles de comptage :
- Un modèle sous-jacent ne compte qu'une fois, même s'il est proposé par plusieurs hébergeurs.
- Un profil d'agent, un prompt spécialisé ou un alias n'est pas un moteur supplémentaire.
- Un modèle n'est « actif » qu'après un appel réel réussi depuis le Worker.
- Un modèle n'est « gratuit vérifié » que si son usage est couvert par une allocation gratuite sans paiement obligatoire ni bascule payante.

## État connu d'AI Universe
7 identifiants sont configurés dans le Worker :
- `@cf/google/gemma-4-26b-a4b-it`
- `@cf/zai-org/glm-4.7-flash`
- `@cf/qwen/qwen3.8-27b`
- `@cf/openai/gpt-oss-20b`
- `@cf/ibm-granite/granite-4.0-h-micro`
- `@cf/meta/llama-3.3-70b-instruct-fp8-fast`
- `@cf/mistralai/mistral-small-3.1-24b-instruct`

Les 193 profils du registre sont des rôles spécialisés répartis entre ces moteurs ; ils ne constituent pas 193 moteurs indépendants.

## Résultat principal : Cloudflare Workers AI

Le catalogue officiel Workers AI consulté affiche 55 modèles toutes tâches confondues. Il regroupe génération de texte, embeddings, classification, audio, image et autres tâches. Le chiffre 55 ne signifie donc pas 55 assistants conversationnels ou modèles de programmation.

Le plan Workers Free comprend une allocation commune de 10 000 Neurons par jour. Elle est partagée entre les modèles et les appels du compte ; au-delà, les requêtes échouent sur le plan gratuit. Certains modèles exigent une méthode de paiement et doivent être exclus de notre configuration à 0 €.

Sources officielles :
- https://developers.cloudflare.com/workers-ai/models/
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://developers.cloudflare.com/workers-ai/platform/limits/

## Nouveaux modèles Cloudflare à examiner

Ces modèles sont distincts des sept identifiants actuellement configurés. Leur présence au catalogue ne prouve pas qu'ils sont gratuits pour notre compte : le coût par modèle et les conditions du compte doivent être contrôlés avant tout appel. Aucun n'est déclaré actif.

| Modèle | Identifiant exact | Intérêt | Statut |
|---|---|---|---|
| Qwen2.5-Coder 32B | `@cf/qwen/qwen2.5-coder-32b-instruct` | Modèle spécialisé en programmation | Candidat prioritaire ; tarif unitaire affiché, quota Free à vérifier |
| GPT-OSS 120B | `@cf/openai/gpt-oss-120b` | Raisonnement, tâches agentiques et développement | Candidat ; quota Free à vérifier |
| Llama 4 Scout | `@cf/meta/llama-4-scout-17b-16e-instruct` | Texte, vision et function calling | Candidat ; quota Free à vérifier |
| Llama 3.2 Vision 11B | `@cf/meta/llama-3.2-11b-vision-instruct` | Analyse d'images et d'interfaces | Candidat ; quota Free à vérifier |
| Llama 3.1 8B | `@cf/meta/llama-3.1-8b-instruct-fp8` | Assistant texte généraliste | Candidat ; quota Free à vérifier |
| Mistral 7B Instruct | `@cf/mistral/mistral-7b-instruct-v0.2-lora` | Assistant texte léger | Candidat ; quota Free à vérifier |
| Gemma SEA-LION 27B | `@cf/aisingapore/gemma-sea-lion-v4-27b-it` | Multilingue, spécialisé langues d'Asie du Sud-Est | Candidat ; quota Free à vérifier |
| Llama Guard 3 8B | `@cf/meta/llama-guard-3-8b` | Classification de sécurité des prompts et réponses | Moteur spécialisé, pas un assistant de code |
| Clairic | Identifiant à confirmer dans le catalogue | Extraction, calcul, estimation et prévision structurés | Aperçu ; disponibilité et quota à vérifier |
| Clairic Flash | Identifiant à confirmer dans le catalogue | Décisions et sorties structurées rapides | Aperçu ; disponibilité et quota à vérifier |
| Clef / Clef 2 / Clef Flash / Clef Omni | Identifiants à confirmer dans le catalogue | Modèles de décision multimodaux | Moteurs spécialisés ; ne pas les compter comme assistants de code |
| PhoneLLM Mini Alpha 2 | Identifiant à confirmer dans le catalogue | Tâches d'agents vocaux | Spécialisé audio/voix |
| EuroLLM 9B Instruct | Identifiant à confirmer ; accès sur formulaire | Texte multilingue européen | Accès soumis à demande ; ne pas compter avant validation |
| Apertus 1.5 8B | Identifiant à confirmer ; accès sur formulaire | Texte multilingue et ouvert | Accès soumis à demande ; ne pas compter avant validation |

Fiches officielles détaillées :
- Qwen2.5-Coder : https://developers.cloudflare.com/workers-ai/models/qwen2.5-coder-32b-instruct/
- GPT-OSS 120B : https://developers.cloudflare.com/workers-ai/models/gpt-oss-120b/
- Llama 4 Scout : https://developers.cloudflare.com/workers-ai/models/llama-4-scout-17b-16e-instruct/
- Mistral 7B : https://developers.cloudflare.com/workers-ai/models/mistral-7b-instruct-v0.2-lora/
- Gemma SEA-LION : https://developers.cloudflare.com/workers-ai/models/gemma-sea-lion-v4-27b-it/

## Modèles à exclure du plan gratuit

La page de prix Cloudflare indique explicitement que plusieurs modèles nécessitent une méthode de paiement ou un plan payant, notamment :
- `@cf/moonshotai/kimi-k2.6`
- `@cf/moonshotai/kimi-k2.7-code`
- `@cf/zai-org/glm-5.2`
- `@cf/zai-org/glm-5.3`
- `@cf/zai-org/glm-5.3-flash`
- `@cf/deepseek-ai/deepseek-v4-flash-0731`
- `@cf/deepseek-ai/deepseek-v4.1-flash-1017`
- `@cf/deepseek-ai/deepseek-v4-pro-0813`
- `@cf/thinkingmachines/inkling-2-small`

Ils ne doivent pas être activés dans AI Universe tant que la règle du projet reste « 0 € et aucun moyen de paiement ».

## Vérification des fournisseurs externes

Certains services API étudiés dans les recherches précédentes imposent contractuellement un âge minimum de 18 ans. Ils ne seront donc pas proposés pour l'accès ou l'intégration dans ce projet. Une offre affichée à 0 $ ne suffit pas à rendre un service utilisable si ses conditions d'éligibilité ne sont pas remplies.

Les fournisseurs dont les conditions d'âge ou d'usage ne sont pas clairement établies restent en attente et ne sont ni comptés ni intégrés. Aucun contournement de limite d'âge, de vérification ou de paiement n'est envisagé.

## Conclusion honnête

- Moteurs configurés : 7.
- Profils spécialisés : 193, mais ils ne sont pas des moteurs supplémentaires.
- Catalogue Cloudflare officiel : 55 modèles toutes tâches confondues.
- Candidats supplémentaires repérés dans le catalogue Cloudflare : plusieurs, dont Qwen2.5-Coder 32B et GPT-OSS 120B.
- Nouveaux modèles testés depuis le Worker dans cette recherche : 0.
- Objectif de 100 moteurs actifs gratuits : non atteint et non démontré.

Avec le catalogue Cloudflare seul, atteindre 100 moteurs distincts actifs est impossible : son catalogue actuel compte 55 modèles au total, toutes tâches confondues. Les quotas gratuits sont en outre partagés. Il faut donc distinguer un objectif de 100 modèles répertoriés d'un objectif de 100 modèles réellement actifs.

## Étapes suivantes
1. Examiner chaque candidat Cloudflare dans le tableau de bord du compte existant, sans activer de facturation.
2. Tester un seul modèle à la fois, avec une requête courte et un contrôle du compteur de Neurons.
3. Ajouter uniquement les modèles dont le test fonctionne et dont le coût reste couvert par l'allocation gratuite.
4. Mettre à jour le registre avec quatre états séparés : `catalogue`, `gratuit vérifié`, `appel réussi`, `actif dans AI Universe`.
5. Continuer la recherche de modèles ouverts pouvant être exécutés localement, si le matériel disponible le permet, sans prétendre qu'ils sont hébergés ou actifs dans le Worker.

Aucune clé API, aucun secret et aucun moyen de paiement ne doivent être ajoutés au dépôt GitHub.
