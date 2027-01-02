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

## Cloudflare Workers AI : catalogue et quota

La page officielle consultée directement indique **55 modèles au total**, toutes tâches confondues. Une recherche filtrée avait renvoyé un chiffre différent ; le chiffre à retenir est celui de la page catalogue ouverte, soit 55. Les tâches comprennent texte, embeddings, classification, audio, image et autres catégories. Les 55 ne sont donc pas 55 assistants conversationnels.

Le plan Workers Free comprend une allocation commune de **10 000 Neurons par jour**, partagée entre les modèles et les appels du compte. Au-delà, les requêtes échouent sur le plan gratuit ; elles ne basculent pas automatiquement en facturation. La page tarifaire donne un coût en Neurons par modèle : un modèle peut donc être utilisable gratuitement dans la limite quotidienne, mais cela ne signifie pas qu'il est illimité ou qu'il ne consomme aucun quota.

Certains modèles exigent un moyen de paiement / un plan payant. Ils sont exclus de notre configuration à 0 €.

Sources officielles :
- https://developers.cloudflare.com/workers-ai/models/
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://developers.cloudflare.com/workers-ai/platform/limits/

## Candidats Cloudflare supplémentaires à étudier

Les modèles ci-dessous sont listés au catalogue actuel et sont distincts des sept identifiants configurés. Le statut « candidat sous quota gratuit » signifie que la tarification est publiée et que le modèle ne figure pas dans la liste des modèles nécessitant un paiement obligatoire ; cela ne signifie pas qu'un appel a été testé depuis notre Worker.

| Modèle | Identifiant | Utilité potentielle | Statut |
|---|---|---|---|
| Qwen2.5-Coder 32B | `@cf/qwen/qwen2.5-coder-32b-instruct` | Programmation spécialisée, candidat prioritaire | Candidat sous quota gratuit ; non testé |
| GPT-OSS 120B | `@cf/openai/gpt-oss-120b` | Raisonnement, développement, tâches agentiques | Candidat sous quota gratuit ; non testé |
| Llama 4 Scout | `@cf/meta/llama-4-scout-17b-16e-instruct` | Assistant multimodal, compréhension de texte et images | Candidat sous quota gratuit ; non testé |
| Llama 3.2 Vision 11B | `@cf/meta/llama-3.2-11b-vision-instruct` | Analyse visuelle et captures d'écran | Candidat sous quota gratuit ; non testé |
| Gemma SEA-LION 27B | `@cf/aisingapore/gemma-sea-lion-v4-27b-it` | Langues d'Asie du Sud-Est et tâches multilingues | Candidat sous quota gratuit ; non testé |
| Llama Guard 3 8B | `@cf/meta/llama-guard-3-8b` | Classification de sécurité des prompts et réponses | Spécialisé sécurité, non destiné au codage ; non testé |
| Clairic | `@cf/cloudflare/clairic` | Extraction, calcul, estimation et prévision structurés | Aperçu spécialisé ; non testé |
| Clairic Flash | `@cf/cloudflare/clairic-flash` | Décisions structurées rapides | Aperçu spécialisé ; non testé |
| Clef | `@cf/cloudflare/clef` | Décisions multimodales structurées | Spécialisé ; non testé |
| Clef 2 | `@cf/cloudflare/clef-2` | Décisions multimodales, plusieurs images | Spécialisé ; non testé |
| Clef Flash | `@cf/cloudflare/clef-flash` | Décisions multimodales rapides | Spécialisé ; non testé |
| Clef Omni | `@cf/cloudflare/clef-omni` | Décisions multimodales texte/image/audio/vidéo | Spécialisé ; non testé |
| PhoneLLM Mini Alpha 2 | `@cf/daily-co/phonellm-mini-alpha-2` | Agents conversationnels vocaux | Spécialisé voix ; non testé |
| Mistral 7B Instruct v0.2 LoRA | `@cf/mistral/mistral-7b-instruct-v0.2-lora` | Assistant texte léger | Catalogue confirmé ; tarif exact non retrouvé dans la table tarifaire, à vérifier avant test |

Ces modèles ont des identifiants distincts des sept modèles actuels. Les modèles Clairic/Clef sont des moteurs de décision spécialisés, pas des développeurs de code. PhoneLLM est orienté voix. Llama Guard est un classificateur de sécurité. Il faudra garder des catégories séparées dans le compteur AI Universe.

Fiches officielles :
- Qwen2.5-Coder : https://developers.cloudflare.com/workers-ai/models/qwen2.5-coder-32b-instruct/
- GPT-OSS 120B : https://developers.cloudflare.com/workers-ai/models/gpt-oss-120b/
- Llama 4 Scout : https://developers.cloudflare.com/workers-ai/models/llama-4-scout-17b-16e-instruct/
- Mistral 7B v0.2 LoRA : https://developers.cloudflare.com/workers-ai/models/mistral-7b-instruct-v0.2-lora/

## Accès soumis à demande

Le catalogue liste également :
- Apertus 1.5 8B : `@cf/swiss-ai/apertus-1.5-8b` (accès par formulaire)
- EuroLLM 9B Instruct : `@cf/utter-project/eurollm-9b-it` (accès par formulaire)

Ils ne seront pas comptés comme disponibles tant que l'accès n'est pas officiellement accordé. Aucune démarche de contournement n'est prévue.

## Modèles à exclure du plan gratuit ou à surveiller

La page de prix Cloudflare indique explicitement que plusieurs modèles nécessitent une méthode de paiement ou un plan payant, notamment :
- `@cf/moonshotai/kimi-k2.6`
- `@cf/moonshotai/kimi-k2.7-code`
- `@cf/zai-org/glm-5.2`
- `@cf/zai-org/glm-5.3`
- `@cf/zai-org/glm-5.3-flash`
- `@cf/deepseek-ai/deepseek-v4-flash-0731`
- `@cf/deepseek-ai/deepseek-v4.1-flash-1017`
- `@cf/deepseek-ai/deepseek-v4.1-flash-1214`
- `@cf/deepseek-ai/deepseek-v4-pro-0813`
- `@cf/thinkingmachines/inkling-2-small`

Ils ne doivent pas être activés dans AI Universe tant que la règle du projet reste « 0 € et aucun moyen de paiement ».

Cloudflare a également publié une liste de dépréciations prévues au 20 novembre 2026. Les anciens identifiants suivants ne doivent pas être ajoutés au registre actif : DeepSeek R1 Distill Qwen 32B, Nemotron 3 120B, DeepSeek V4 Flash 0731, DeepSeek V4 Pro 0813, QwQ 32B, Qwen3 30B A3B FP8, et plusieurs anciens modèles Llama/Gemma. Vérifier toujours le catalogue courant plutôt que reprendre d'anciens tutoriels.

Sources :
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://developers.cloudflare.com/changelog/post/2026-11-05-planned-model-deprecations/

## Fournisseurs externes et conditions d'âge

Les services externes dont les conditions d'âge minimum ne permettent pas l'utilisation par un mineur ne seront pas proposés pour l'accès ou l'intégration. Les services dont les conditions ne sont pas claires restent en attente. Aucun contournement de limite d'âge, de vérification ou de paiement n'est envisagé.

## Conclusion honnête

- Moteurs configurés : 7.
- Profils spécialisés : 193, mais ils ne sont pas des moteurs supplémentaires.
- Catalogue Cloudflare officiel : 55 modèles toutes tâches confondues.
- Candidats Cloudflare supplémentaires listés ci-dessus : 14, dont plusieurs spécialisés et un modèle dont le tarif exact reste à vérifier.
- Candidats supplémentaires testés depuis le Worker dans cette recherche : 0.
- Objectif de 100 moteurs actifs gratuits : non atteint et non démontré.

Le catalogue Cloudflare seul ne permet pas d'atteindre 100 moteurs distincts actifs : il contient 55 modèles au total, toutes tâches confondues. Le quota gratuit de 10 000 Neurons/jour est partagé. Il faut donc distinguer un objectif de 100 modèles répertoriés d'un objectif de 100 modèles réellement actifs.

## Étapes suivantes
1. Examiner chaque candidat dans le compte Cloudflare existant, sans activer de facturation.
2. Prioriser Qwen2.5-Coder 32B et GPT-OSS 120B pour un test de développement, puis les autres modèles généralistes.
3. Tester un seul modèle à la fois, avec une requête courte et un contrôle du compteur de Neurons.
4. Mettre à jour le registre avec quatre états séparés : `catalogue`, `gratuit vérifié`, `appel réussi`, `actif dans AI Universe`.
5. Continuer la recherche de modèles ouverts pouvant être exécutés localement, si le matériel disponible le permet, sans prétendre qu'ils sont hébergés ou actifs dans le Worker.

Aucune clé API, aucun secret et aucun moyen de paiement ne doivent être ajoutés au dépôt GitHub.


## Deuxième piste : modèles à poids ouverts pour hébergement local

La recherche confirme qu'il existe des familles de modèles spécialisés en code dont les poids peuvent être téléchargés et exécutés sur une machine compatible. C'est une piste distincte des API Cloudflare : **ces modèles ne peuvent pas être ajoutés au Worker comme de simples identifiants**. Il faut un ordinateur/serveur avec suffisamment de mémoire et de puissance, puis héberger le modèle soi-même. Le téléchargement des poids peut être gratuit, mais l'inférence locale dépend du matériel et de son coût d'utilisation.

### Candidats dont l'existence et les caractéristiques sont documentées

| Famille | Checkpoints distincts repérés | Licence / réserve | Statut AI Universe |
|---|---|---|---|
| Qwen2.5-Coder | 0.5B, 1.5B, 3B, 7B, 14B, 32B Instruct | Apache 2.0 ; cartes des modèles et tailles publiées | Poids ouverts ; exécution locale à étudier |
| Qwen3-Coder | 30B-A3B-Instruct | Apache 2.0 confirmé sur cette fiche | Poids ouverts ; exécution locale à étudier |
| Granite 4.2 | 3B, 8B, 30B | Apache 2.0 confirmé sur les fiches consultées | Modèles généralistes avec compétences code/raisonnement |
| StarCoder2 | 3B, 7B, 15B | BigCode OpenRAIL-M ; licence avec conditions d'utilisation à examiner | Modèles code ; pas une licence Apache permissive |
| DeepSeek-Coder-V2 | Lite 16B Base/Instruct et 236B Base/Instruct | Licence DeepSeek dédiée ; lire les conditions d'usage du modèle | Poids ouverts ; ressources matérielles importantes |
| Devstral | Devstral 2 123B et Devstral Small 2 24B | Licence modifiée MIT pour Devstral 2 ; Apache 2.0 pour Small 2 | Modèles d'ingénierie logicielle ; vérifier le déploiement local |

Sources officielles :
- Qwen2.5-Coder : https://huggingface.co/Qwen/Qwen2.5-Coder-32B-Instruct et https://huggingface.co/Qwen/Qwen2.5-Coder-7B-Instruct
- Qwen3-Coder : https://github.com/QwenLM/Qwen3-Coder et https://huggingface.co/Qwen/Qwen3-Coder-30B-A3B-Instruct
- Granite 4.2 : https://huggingface.co/ibm-granite/granite-4.2-3b ; https://huggingface.co/ibm-granite/granite-4.2-8b ; https://huggingface.co/ibm-granite/granite-4.2-30b
- StarCoder2 : https://huggingface.co/bigcode/starcoder2-3b ; https://huggingface.co/bigcode/starcoder2-7b ; https://huggingface.co/bigcode/starcoder2-15b
- DeepSeek-Coder-V2 : https://github.com/deepseek-ai/DeepSeek-Coder-V2
- Devstral : https://mistral.ai/news/devstral-2-vibe-cli/

### Décompte local prudent

Cette première liste représente 19 checkpoints distincts repérés (en comptant les tailles et variantes Base/Instruct séparément). Ce sont des candidats de modèles à poids ouverts, pas 19 services API gratuits, pas 19 moteurs installés, et pas 19 réponses testées. Les variantes d'une même famille sont différentes en poids mais partagent une même lignée ; AI Universe devra afficher à la fois le nombre de checkpoints et le nombre de familles pour éviter de gonfler artificiellement la diversité.

Les modèles 30B, 123B et 236B nécessitent des ressources importantes. Même les petits modèles doivent être mesurés sur le matériel réel avant de promettre une utilisation fluide. Aucun de ces poids n'est actuellement hébergé dans notre Worker.

### Ce que cette piste change

- Elle permet d'élargir la liste des modèles de programmation sans dépendre d'une API facturée à la requête.
- Elle ne rend pas les modèles gratuits à exécuter dans le cloud : le calcul doit être fourni par une machine disponible.
- Elle ne permet pas de lancer 100 modèles simultanément sur un petit serveur ou dans Cloudflare Workers.
- Il faut connaître les capacités de la machine d'hébergement avant de décider quels modèles sont réellement exploitables.

## Mise à jour du décompte

- 7 moteurs déjà configurés dans le Worker.
- 14 candidats Cloudflare supplémentaires identifiés au catalogue (non testés).
- 19 checkpoints à poids ouverts identifiés pour une éventuelle exécution locale (non installés, non testés).
- Les deux listes peuvent se recouper sur certains modèles sous-jacents ; il faudra dédupliquer avant de produire un total global.
- Aucun nouveau moteur déclaré actif.


## Mise à jour de vérification — 1er janvier 2027

### Comptage du catalogue Cloudflare : correction de méthode

La page officielle ouverte pendant cette vérification affiche 55 modèles dans le catalogue complet (toutes tâches confondues), lignes 27 à 39 et liste de modèles jusqu'à la ligne 323. Une recherche filtrée peut afficher un total différent selon le filtre ou l'indexation ; pour ce rapport, le chiffre retenu est celui de la page catalogue complète effectivement ouverte : 55. Source : https://developers.cloudflare.com/workers-ai/models/

Le catalogue mélange plusieurs types de moteurs : génération de texte, embeddings, classement, classification, traduction, transcription audio, synthèse vocale et génération d'images. Ces moteurs ne sont pas tous interchangeables avec nos sept modèles de conversation. Un moteur de transcription ou d'image peut enrichir AI Universe comme outil spécialisé, mais ne doit pas être présenté comme un modèle conversationnel capable de relire le code.

### Candidats supplémentaires prioritaires, à vérifier avant activation

| Identifiant Cloudflare | Rôle | Décision |
|---|---|---|
| `@cf/qwen/qwen2.5-coder-32b-instruct` | LLM spécialisé programmation | Priorité de test ; distinct des 7 configurés |
| `@cf/openai/gpt-oss-120b` | Raisonnement et développement | Priorité de test ; distinct de GPT-OSS 20B |
| `@cf/meta/llama-4-scout-17b-16e-instruct` | LLM multimodal généraliste | Candidat, non testé |
| `@cf/meta/llama-3.2-11b-vision-instruct` | Vision et analyse de captures | Outil visuel, pas spécialiste code |
| `@cf/aisingapore/gemma-sea-lion-v4-27b-it` | Multilingue régional | Candidat généraliste spécialisé |
| `@cf/meta/llama-guard-3-8b` | Classification de sécurité | Outil de contrôle, pas agent développeur |
| `@cf/cloudflare/clairic` et `@cf/cloudflare/clairic-flash` | Extraction, calcul et prévision structurés | Outils de décision en aperçu |
| `@cf/cloudflare/clef`, `clef-2`, `clef-flash`, `clef-omni` | Décision multimodale structurée | Outils de décision, non interchangeables avec un chat LLM |
| `@cf/mistral/mistral-7b-instruct-v0.2-lora` | LLM généraliste léger | Tarif exact à confirmer avant tout appel |
| `@cf/daily-co/phonellm-mini-alpha-2` | Agent vocal | Spécialiste voix |

La page du catalogue confirme ces entrées et leurs descriptions : https://developers.cloudflare.com/workers-ai/models/

### Limite mathématique du plan Cloudflare seul

Le catalogue complet affiché compte 55 modèles au total, toutes tâches confondues. Sept identifiants sont déjà configurés dans notre Worker. Il est donc impossible d'obtenir 60 nouveaux moteurs distincts en restant exclusivement dans ce catalogue, même en comptant les modèles non conversationnels. Pour atteindre 60 ajouts, il faut nécessairement d'autres fournisseurs autorisés ou des modèles auto-hébergés sur une infrastructure distincte.

### Fournisseurs externes : restriction d'éligibilité

OpenRouter indique dans ses conditions officielles que son service est réservé aux personnes âgées d'au moins 18 ans : https://openrouter.ai/terms . Ce fournisseur est donc exclu de notre plan d'intégration pour cet utilisateur ; aucune procédure de contournement ne doit être proposée.

La page gratuite OpenRouter indique par ailleurs que les variantes gratuites sont limitées et que les quotas les plus élevés dépendent d'un achat de crédits : https://openrouter.ai/collections/free-models/ . Cela ne change pas la décision d'exclusion.

### Statut corrigé

- 7 moteurs déjà configurés dans AI Universe.
- 14 identifiants Cloudflare candidats listés ci-dessus comme pistes additionnelles ou outils spécialisés ; ils ne sont pas tous des agents conversationnels, et chacun doit être validé par son endpoint avant d'être intégré.
- 0 nouveau moteur activé ou testé pendant cette vérification.
- 60 nouveaux moteurs ne peuvent pas être fournis par Cloudflare seul.
- L'intégration doit rester désactivée par défaut tant que le modèle, son tarif, son endpoint et son quota gratuit ne sont pas confirmés.


## Nouvelle recherche — modèles de programmation à poids ouverts (1er janvier 2027)

Cette recherche distingue explicitement le téléchargement de poids (qui peut être gratuit) de l'hébergement et de l'inférence (qui nécessitent du matériel ou un service de calcul). Aucun des modèles ci-dessous n'est déclaré connecté à AI Universe.

### Candidats supplémentaires vérifiés sur leurs fiches de modèle

| Modèle / checkpoint | Famille | Usage | Licence affichée / réserve | Déploiement |
|---|---|---|---|---|
| Qwen3-Coder-Next | Qwen | Agents de programmation, modifications multi-étapes | Apache 2.0 | Auto-hébergement requis ; non testé |
| Devstral Small 2 24B Instruct 2512 | Devstral | Exploration de codebases, édition multi-fichiers, agents SWE | Apache 2.0 | Auto-hébergement requis ; fiche indique aucun fournisseur d'inférence déployé |
| CodeGemma 2B | CodeGemma | Complétion de code légère | Licence Gemma, conditions à accepter | Auto-hébergement ou fournisseur autorisé ; non testé |
| CodeGemma 7B | CodeGemma | Génération et complétion de code | Licence Gemma, conditions à accepter | Auto-hébergement ou fournisseur autorisé ; non testé |
| CodeGemma 7B IT | CodeGemma | Chat de programmation et suivi d'instructions | Licence Gemma, conditions à accepter | Auto-hébergement ou fournisseur autorisé ; non testé |
| StarCoder2 3B | StarCoder2 | Complétion de code | BigCode OpenRAIL-M v1 ; obligations à lire | Auto-hébergement ; non testé |
| StarCoder2 7B | StarCoder2 | Complétion de code | BigCode OpenRAIL-M v1 ; obligations à lire | Auto-hébergement ; non testé |
| StarCoder2 15B | StarCoder2 | Complétion de code | BigCode OpenRAIL-M v1 ; obligations à lire | Auto-hébergement ; non testé |
| Granite 4.2 3B | Granite | Raisonnement, génération de code et outils | Apache 2.0 | Auto-hébergement ; non testé |
| DeepSeek-Coder-V2-Lite Base 16B | DeepSeek Coder | Modèle de base code | Licence DeepSeek dédiée ; examiner le texte complet | Auto-hébergement ; non testé |
| DeepSeek-Coder-V2-Lite Instruct 16B | DeepSeek Coder | Assistant de programmation | Licence DeepSeek dédiée ; examiner le texte complet | Auto-hébergement ; non testé |

Sources des fiches officielles :
- Qwen3-Coder-Next : https://huggingface.co/Qwen/Qwen3-Coder-Next
- Devstral Small 2 : https://huggingface.co/mistralai/Devstral-Small-2-24B-Instruct-2512
- CodeGemma 2B : https://huggingface.co/google/codegemma-2b
- CodeGemma 7B : https://huggingface.co/google/codegemma-7b
- StarCoder2 3B : https://huggingface.co/bigcode/starcoder2-3b
- StarCoder2 organization / variantes : https://huggingface.co/bigcode
- Granite 4.2 3B : https://huggingface.co/ibm-granite/granite-4.2-3b
- DeepSeek-Coder-V2 : https://huggingface.co/deepseek-ai/DeepSeek-Coder-V2-Instruct

### Ce que ces résultats signifient

- Ces fiches prouvent l'existence des checkpoints et documentent leur licence et leur usage prévu.
- Elles ne fournissent pas automatiquement un endpoint API gratuit.
- Hugging Face Inference Providers ne donne aucun crédit mensuel aux comptes Free ; l'inférence hébergée nécessite des crédits achetés ou un abonnement éligible. Source officielle : https://huggingface.co/docs/inference-providers/pricing
- Le rapport technique Qwen3-Coder-Next décrit un modèle de 80B paramètres au total avec 3B actifs par étape, spécifiquement conçu pour les agents de programmation. Source : https://model-cards.github.io/cards/qwen/qwen3-coder-next-tech-report.pdf
- Devstral Small 2 est présenté par sa fiche comme un modèle agentique d'ingénierie logicielle, mais sa fiche indique qu'il n'est pas déployé sur les Inference Providers au moment de la vérification.
- StarCoder2 3B est principalement un modèle de complétion de code pré-entraîné, pas un assistant conversationnel d'instructions prêt à remplacer un agent généraliste.
- Les variantes d'une même famille sont des checkpoints différents mais ne doivent pas être présentées comme des familles indépendantes. Le tableau de bord devra compter séparément « checkpoints » et « familles ».

### Décompte prudent après cette recherche

- 7 moteurs déjà configurés dans le Worker.
- 14 candidats Cloudflare listés dans la section précédente, toujours non testés.
- 11 checkpoints de programmation supplémentaires repérés dans cette section, destinés à l'auto-hébergement ; ils ne sont ni hébergés ni actifs.
- 0 nouvel appel réussi depuis le Worker.
- Les checkpoints locaux ne sont pas inclus dans le total des moteurs actifs.
- Les candidats sont à dédupliquer au niveau de l'identifiant exact du modèle, et non au simple nom de famille.

### Conséquence technique

Il ne faut pas injecter ces modèles dans `EXTRA_CLOUDFLARE_MODELS` : leurs identifiants Hugging Face ne sont pas des identifiants Cloudflare Workers AI. Une intégration correcte nécessiterait un serveur d'inférence séparé compatible avec une API documentée, puis un connecteur protégé côté Worker. Sans machine/serveur disponible et sans endpoint gratuit autorisé, ils restent au stade de candidats documentés.


## Nouvelle recherche — agents de programmation Ai2 et variantes Qwen (1er janvier 2027)

### Famille Ai2 SERA : cinq checkpoints d'agents de code

Les fiches officielles Ai2 documentent cinq checkpoints spécialisés, conçus pour résoudre des tâches d'ingénierie logicielle dans des dépôts existants :

| Checkpoint | Base | Score SWE-bench Verified publié par Ai2 | Licence / contraintes |
|---|---|---:|---|
| `allenai/SERA-8B` | Qwen 3-8B | 31,7 % | Apache 2.0 ; environ 8B |
| `allenai/SERA-8B-GA` | Qwen 3-8B | 31,7 % | Apache 2.0 ; environ 8B |
| `allenai/SERA-14B` | Qwen 3-14B | 41,7 % | Apache 2.0 ; environ 14B |
| `allenai/SERA-32B-GA` | Qwen 3-32B | 46,6 % | Apache 2.0 ; environ 32B |
| `allenai/SERA-32B` | Qwen 3-32B | 49,5 % à 32K ; 54 % à 64K dans la documentation Ai2 | Apache 2.0 ; environ 32B |

Sources officielles :
- Documentation Ai2 SERA et tableau des variantes : https://docs.allenai.org/models/sera
- Fiche SERA-14B et résultats détaillés : https://huggingface.co/allenai/SERA-14B
- Collection officielle Open Coding Agents : https://huggingface.co/collections/allenai/open-coding-agents
- Présentation Ai2 : https://allenai.org/blog/open-coding-agents

Réserve : ces variantes sont cinq checkpoints spécialisés d'une seule famille de modèles, pas cinq fournisseurs indépendants. Les fiches de modèles indiquent qu'ils ne sont pas déployés automatiquement par un fournisseur d'inférence gratuit. La documentation Ai2 recommande une infrastructure GPU pour les servir ; les ressources de calcul ne sont donc pas gratuites par défaut.

### Autres variantes Qwen3-Coder

Le dépôt officiel Qwen documente notamment :
- `Qwen3-Coder-30B-A3B-Instruct`
- `Qwen3-Coder-480B-A35B-Instruct`
- `Qwen3-Coder-Next-Base`

Source : https://github.com/QwenLM/Qwen3-Coder

Ces modèles sont bien des checkpoints distincts, mais ils appartiennent à la famille Qwen3-Coder. Les versions FP8/GGUF d'un même checkpoint sont des formats de quantification ou de stockage, et ne seront pas comptées comme de nouveaux moteurs indépendants.

### Modèles documentés mais non retenus comme moteurs gratuits

- Amazon Ergo : modèle ouvert en poids orienté ingénierie logicielle et agents. Les poids sont téléchargeables, mais la version compacte publiée est d'environ 626 Go et l'inférence Bedrock est payante. Il ne peut donc pas être considéré comme un moteur gratuit prêt à intégrer. Sources : https://aws.amazon.com/products/ergo/ et https://huggingface.co/Amazon-FMR/Ergo
- Command A+ de Cohere : modèle ouvert en poids pour agents, raisonnement et tâches multimodales, mais la configuration complète est très lourde (plusieurs GPU haut de gamme). Pas de service d'inférence gratuit vérifié. Source : https://huggingface.co/CohereLabs/command-a-plus-05-2026-bf16
- Kolibri 1.1 : modèle de raisonnement avec tool calling, surtout allemand/anglais ; ce n'est pas un spécialiste de code confirmé et le checkpoint MoE de 75B requiert une mémoire importante. Source : https://huggingface.co/ArchiveStudio/Kolibri-1.1

### Vérification de l'éligibilité des fournisseurs

- Google Gemini API : une synthèse de la documentation et des conditions d'accès indique un âge minimal de 18 ans pour le compte développeur. À exclure de toute configuration de compte ou d'API proposée à cet utilisateur mineur ; ne pas chercher à contourner cette restriction.
- OpenRouter : les conditions officielles précédemment examinées fixent également une limite de 18 ans ; à exclure.
- Hugging Face Inference Providers : aucun crédit d'inférence mensuel pour les comptes gratuits selon leur tarification officielle ; télécharger un modèle ne rend pas son exécution hébergée gratuite.
- Cloudflare Workers AI : rester strictement sur les modèles explicitement accessibles au plan Workers Free. Les modèles qui exigent Workers Paid ou des crédits prépayés sont exclus. Le catalogue et les conditions peuvent évoluer ; vérifier chaque ID avant activation.

### Bilan prudent de cette vague

- 5 checkpoints SERA documentés.
- 3 checkpoints Qwen3-Coder supplémentaires documentés.
- 3 modèles complémentaires documentés comme références, mais non retenus comme moteurs gratuits immédiatement utilisables.
- Aucun de ces nouveaux checkpoints n'est déployé ni testé depuis le Worker.
- Les variantes d'une même famille restent séparées dans le registre des checkpoints, mais regroupées dans le décompte des familles indépendantes.


## Nouvelle vague — endpoints gratuits NVIDIA et Z.AI (1er janvier 2027)

### NVIDIA NIM : catalogue officiel des endpoints gratuits

Le catalogue officiel NVIDIA affiche 28 modèles marqués « Free Endpoint » parmi 91 entrées au moment de la vérification. Il faut filtrer les modèles de langage utilisables en chat : le nombre 28 inclut aussi des outils spécialisés (classification, protéine, tabulaire, etc.), qui ne sont pas des moteurs conversationnels généralistes.

Candidats textuels / agentiques affichés comme Free Endpoint :
- `minimax-m3.1-flash` — code, workflows agentiques et computer-use.
- `nemotron-3.5-super-vl-120b-a12b` — raisonnement, code, outils et multimodal.
- `glm-5-3-flash` — modèle multimodal avec raisonnement et tool calling.
- `step-5-preview` — modèle de raisonnement et tool calling.
- `nemotron-3.5-bolt-e4b` — modèle compact, chat agentique et tool calling.
- `inkling-2-mini` et `inkling-2-small` — modèles multimodaux généralistes.
- `kimi-k3.1-pro` — affiché « Free Endpoint » et décrit comme orienté agentic coding, mais la page indique aussi « Downloadable » ; vérifier le statut exact de l'endpoint avant toute intégration.

Autres entrées « Free Endpoint » visibles dans le catalogue, mais non retenues comme moteurs conversationnels : Nemotron 3.5 Decision 8B, Perplexity Decider v1.3, Fastino GLiNER2 PII, Kumo Tabular et Kumo Relational. Ce sont des modèles de décision, d'extraction ou de prédiction spécialisés.

Source officielle : https://build.nvidia.com/models

Réserve importante : « Free Endpoint » signifie endpoint marqué gratuit dans le catalogue au moment de la consultation, pas garantie d'un quota illimité ni d'une disponibilité permanente. Les conditions d'âge, de compte et de données doivent être vérifiées avant tout usage. Aucun compte n'a été créé et aucun endpoint n'a été appelé.

### Z.AI : deux candidats gratuits additionnels

La grille tarifaire officielle de Z.AI indique :
- `GLM-4.5-Flash` : entrée et sortie affichées gratuites.
- `GLM-4.6V-Flash` : modèle vision affiché gratuit.
- `GLM-4.7-Flash` : affiché gratuit, mais même famille / même modèle déjà présent dans notre configuration Cloudflare ; ne pas le compter comme un nouveau modèle indépendant.

Source officielle : https://docs.z.ai/guides/overview/pricing

Réserve : l'API Z.AI est un fournisseur séparé de Cloudflare, mais un même modèle hébergé par deux fournisseurs reste un seul modèle IA dans notre décompte. Les quotas, les conditions d'âge et les conditions de données doivent être confirmés avant intégration.

### Groq : ne pas compter les modèles payants comme gratuits

La page officielle Groq liste actuellement GPT-OSS 120B, GPT-OSS 20B et Qwen3.8-27B avec des prix par million de tokens. Ils ne constituent donc pas de nouveaux moteurs gratuits permanents sur Groq au tarif affiché. Les modèles Whisper sont des modèles audio spécialisés, pas des moteurs de chat/code. Source : https://console.groq.com/docs/models

### Alibaba Cloud Model Studio : exclusion pour l'objectif permanent zéro euro

La documentation officielle indique que la nouvelle allocation gratuite est limitée à la région Chine (Beijing), soumise à une vérification d'identité, valable 90 jours, puis l'utilisation passe en facturation à l'usage sauf configuration de blocage. Cette offre n'est pas adaptée à notre critère « gratuit durable et sans risque de frais » et n'est pas comptée. Source : https://help.aliyun.com/en/model-studio/new-free-quota

### Bilan de cette vague

- 7 à 8 candidats textuels/agentiques NVIDIA à évaluer, sans les confondre avec les 28 endpoints de toutes catégories.
- 2 candidats Z.AI supplémentaires (GLM-4.5-Flash et GLM-4.6V-Flash), GLM-4.7-Flash dédupliqué car déjà représenté dans le parc existant.
- Groq : aucun nouveau candidat gratuit confirmé dans la liste de modèles de production tarifés.
- Alibaba : exclu du décompte gratuit durable.
- Aucun nouveau moteur connecté ou testé dans AI Universe.

### Comptage global — règles inchangées

Les compteurs « moteur opérationnel », « candidat distinct repéré », « checkpoint local » et « fournisseur/API » restent séparés. Un modèle identique hébergé par deux fournisseurs n'est compté qu'une fois ; les variantes de taille et les checkpoints d'une même famille sont signalés séparément. Les endpoints gratuits temporaires restent des candidats, jamais des moteurs opérationnels avant un test réel.


## Nouvelle vague — 4 candidats distincts supplémentaires (1er janvier 2027)

Cette vague ajoute quatre candidats de modèles/familles qui n'étaient pas dans les listes précédentes. Ils restent au stade de candidats : aucun appel API n'a été exécuté et aucun n'est déclaré opérationnel.

### Trois modèles NVIDIA à évaluer

Le catalogue officiel NVIDIA présente les modèles suivants :
1. `nemotron-3.5-lightning-30b-a3b` — modèle MoE compact orienté tâches agentiques spécialisées.
2. `deepseek-v4.1-flash` — modèle MoE multimodal, 552B paramètres totaux / 8B actifs selon la fiche NVIDIA.
3. `nemotron-3-ultra-550b-a55b` — modèle ouvert orienté raisonnement agentique, programmation, planification et tool calling.

Sources officielles : https://build.nvidia.com/explore (catalogue et fiches des modèles) ; https://docs.api.nvidia.com/nim/docs/run-anywhere (accès développeur gratuit pour prototypage et développement).

Réserve : NVIDIA précise que l'accès gratuit NIM est destiné au prototypage, à la recherche et au développement. Le déploiement en production peut nécessiter NVIDIA AI Enterprise, dont la licence est payante. Ces candidats ne sont donc pas validés comme moteurs gratuits permanents pour la production.

### Une famille SEA-LION v5 à évaluer

4. `aisingapore/Qwen-SEA-LION-v5` — famille de modèles Qwen adaptée aux langues et contextes d'Asie du Sud-Est. La documentation répertorie notamment des versions 397B, 27B et 9B. Elles sont regroupées comme une seule famille dans le décompte afin de ne pas gonfler artificiellement le total.

Sources officielles :
- https://sea-lion.ai/blog/announcing-sea-lion-v5-our-largest-model-frontier-level-performance-and-open/
- https://sea-lion.ai/models/
- https://github.com/aisingapore/sealion/blob/main/overview/faq.md

La FAQ officielle indique une API gratuite de preuve de concept limitée à 10 requêtes/minute et non conçue pour la production. La disponibilité des IDs exacts doit être vérifiée pour chaque clé d'évaluation. Les conditions d'âge et d'accès doivent être vérifiées avant toute utilisation ; aucun compte n'est créé ici.

### Décompte de cette vague

- 3 nouveaux modèles NVIDIA repérés, gratuits uniquement pour prototypage sous conditions.
- 1 nouvelle famille SEA-LION repérée, API gratuite limitée au POC.
- Total : 4 nouveaux candidats distincts à évaluer.
- Moteurs nouvellement activés : 0.
- Aucun de ces candidats n'est encore intégré au Worker.

Ne pas confondre accès d'évaluation temporaire et service gratuit garanti pour une application en production.


## Nouvelle vague — modèles ouverts 2026 vérifiés sur sources officielles (1er janvier 2027)

Cette vague ajoute des candidats qui n'étaient pas dans les listes précédentes. Les poids sont téléchargeables, mais aucun de ces modèles n'est actuellement hébergé dans notre Worker. « Open-weight » ne veut pas dire « API gratuite » : l'exécution nécessite du matériel compatible ou un fournisseur d'inférence autorisé.

| Modèle / checkpoint | Famille | Intérêt pour AI Universe | Réserve / statut |
|---|---|---|---|
| Beam | Reflection | Programmation, raisonnement, tâches agentiques longues | Poids Apache 2.0 annoncés ; modèle massif, infrastructure locale coûteuse ; non testé |
| Amazon Ergo | Amazon Frontier Model Research | Ingénierie logicielle et workflows agentiques | Poids ouverts ; taille très importante ; non testé |
| Command A+ (command-a-plus-05-2026) | Cohere | Raisonnement, agents, vision et multilingue | Apache 2.0 ; configuration matérielle lourde ; non intégré |
| Nemotron 3.5 Super VL 120B-A12B | NVIDIA Nemotron | Agents spécialisés, raisonnement et multimodal | Poids ouverts ; matériel/serveur requis ; non testé |
| Nemotron 3.5 Bolt 74B-A9B 24GB | NVIDIA Nemotron | Agent local compact pour tâches générales et tool use | Variante quantifiée optimisée pour 24 Go ; non testée |
| Nemotron 3.5 Bolt E4B 4GB | NVIDIA Nemotron | Petit agent conversationnel local, interface vocale/embarquée | Variante compacte ; modèle dérivé de Gemma 4 avec post-entraînement NVIDIA ; non testé |

Sources officielles :
- Beam, annonce de Reflection (16 octobre 2026) : https://reflection.ai/blog/beam-is-available
- Amazon Ergo, annonce Amazon (1er décembre 2026) : https://www.aboutamazon.com/amazon-ergo
- Command A+, annonce Cohere : https://cohere.com/blog/command-a-plus
- Command A+, fiche API et identifiant exact : https://docs.cohere.com/docs/command-a-plus
- NVIDIA Nemotron 3.5 Super VL et Bolt : https://blogs.nvidia.com/blog/nemotron-3-5-super-vl/
- Nemotron 3.5 Bolt 74B-A9B : https://research.nvidia.com/labs/nemotron/Nemotron-3.5-Bolt-24GB/
- Nemotron 3.5 Bolt E4B : https://research.nvidia.com/labs/nemotron/NVIDIA-Nemotron-3.5-Bolt-E4B-4GB/

### Modèle découvert mais non retenu comme candidat actif

Mistral Medium 3.5 128B possède des capacités de raisonnement, de codage et d'outils, mais la documentation officielle indique qu'il est déprécié depuis le 31 octobre 2026 et recommande Mistral Large 4 pour les nouvelles intégrations. Il n'est donc pas retenu pour une nouvelle intégration. Source : https://docs.mistral.ai/models/model-cards/mistral-medium-3-5-26-04

### Bilan de cette vague

- 6 checkpoints/modèles documentés.
- 4 familles supplémentaires représentées : Reflection, Amazon, Cohere et NVIDIA Nemotron.
- 1 modèle Mistral identifié mais écarté car déprécié.
- 0 moteur activé ou testé depuis le Worker.
- Aucun de ces modèles ne doit être compté comme « gratuit hébergé » : les poids ouverts nécessitent un environnement de calcul, et les services gérés ont leurs propres conditions, quotas et tarifs.

Le compteur de modèles candidats doit continuer à distinguer les checkpoints, les familles indépendantes, les fournisseurs d'hébergement et les moteurs réellement actifs. Les six modèles ci-dessus ne sont pas six fournisseurs indépendants et ne doivent pas être présentés comme six agents opérationnels.


## Nouvelle vague — cinq familles de modèles ouvertes vérifiées (1er janvier 2027)

Cette vague s'appuie sur les fiches officielles des équipes ou des dépôts de modèles. Elle ajoute cinq familles distinctes. Les modèles sont documentés et téléchargeables, mais aucun appel hébergé gratuit n'a été vérifié et aucun n'a été activé dans AI Universe.

| Famille | Checkpoints / variantes vérifiés | Spécialité | Statut |
|---|---|---|---|
| Amazon LAR | LAR-9B, LAR-27B | Agents de programmation entraînés avec récompense de processus et tâches Lean 4 | Poids ouverts Apache 2.0 ; installation locale requise ; non testé |
| JetBrains Mellum 2.1 | 12B-A2.5B Thinking, 12B-A2.5B Instruct | Agent de code qui explore un dépôt, modifie des fichiers, lance des commandes et vérifie les changements | Apache 2.0 ; auto-hébergement ; non testé |
| Microsoft AesCode | AesCode-8B, AesCode-32B | Génération d'interfaces visuelles structurées en HTML/CSS : tableaux de bord, affiches, présentations | Apache 2.0 ; spécialisé design/code, pas un assistant généraliste ; non testé |
| InternScience Sage-A1.5 | Sage-A1.5, Sage-A1.5-FP8 | Agent de recherche scientifique à long horizon, orchestration, vérification et usage d'outils | Apache 2.0 ; le dépôt précise qu'aucun fournisseur d'inférence n'est actuellement déployé ; non testé |
| Xiaomi MiMo | MiMo-V2.6-Distill-Qwen-9B | Agent 9B pour programmation, tâches générales, vision et usage d'outils | Licence MIT indiquée sur la fiche ; checkpoint de recherche SFT ; non testé |

### Résultats et limites documentés

- Amazon indique pour LAR-27B un score publié de 84,2 % sur SWE-Bench Verified ; sa fiche précise que le checkpoint est post-entraîné depuis Qwen3.8-27B et fournit des instructions de service local avec GPU NVIDIA. Il s'agit du score annoncé par l'équipe, pas d'un test indépendant réalisé par nous.
- Mellum 2.1 est un MoE de 12B paramètres au total avec 2,5B actifs et 131 072 tokens de contexte. JetBrains le décrit comme conçu pour les tâches agentiques dans des dépôts de code. Les versions Thinking et Instruct sont deux variantes du même modèle/famille, pas deux fournisseurs indépendants.
- AesCode-32B part de Qwen3-VL-32B-Instruct et génère des documents visuels éditables en HTML/CSS. Sa fiche indique environ 65 Go de mémoire accélérateur pour les poids BF16 seuls ; ce n'est pas un modèle à déployer sur un petit serveur gratuit.
- Sage-A1.5 est un modèle MoE de 35B orienté recherche scientifique et orchestration d'agents, pas un spécialiste de programmation logicielle. La fiche du checkpoint FP8 signale explicitement qu'il n'est pas déployé par un fournisseur d'inférence.
- MiMo-V2.6-Distill-Qwen-9B est un checkpoint de distillation SFT de 9B. Xiaomi publie des résultats sur des benchmarks de code et d'agents, mais ce sont les résultats rapportés par l'équipe et non des tests d'AI Universe.

### Sources primaires

- Amazon LAR-27B : https://huggingface.co/amazon/LAR-27B
- JetBrains Mellum 2.1 Thinking : https://huggingface.co/JetBrains/Mellum2.1-12B-A2.5B-Thinking
- JetBrains Mellum 2.1 Instruct : https://huggingface.co/JetBrains/Mellum2.1-12B-A2.5B-Instruct-MTP
- Présentation officielle JetBrains : https://blog.jetbrains.com/ai/2026/10/mellum2-1-gets-to-work-a-fast-open-model-for-coding-agents/
- Microsoft AesCode-32B : https://huggingface.co/microsoft/AesCode-32B
- Projet Microsoft AesCode : https://github.com/microsoft/AesCode
- InternScience Sage-A1.5-FP8 : https://huggingface.co/InternScience/Sage-A1.5-FP8
- Xiaomi MiMo-V2.6-Distill-Qwen-9B : https://huggingface.co/XiaomiMiMo/MiMo-V2.6-Distill-Qwen-9B

### Décompte de cette vague

- 5 nouvelles familles documentées.
- 9 variantes/checkpoints cités dans les fiches et dépôts (les variantes d'une même famille ne doivent pas être comptées comme des fournisseurs indépendants).
- 4 familles ont un lien direct avec le code ou la création d'interfaces par code ; Sage-A1.5 est un agent scientifique généraliste.
- 0 moteur activé dans le Worker ; 0 nouvel appel API gratuit vérifié.

Ces candidats enrichissent le catalogue de recherche, mais ne permettent pas d'augmenter le compteur des moteurs opérationnels. Les exigences de matériel, de licence, de disponibilité et d'âge du fournisseur doivent être vérifiées séparément avant toute intégration.


## Nouvelle vague — six familles supplémentaires vérifiées (1er janvier 2027)

**Important :** cette section est ajoutée à la suite du rapport existant. Elle ne remplace ni les listes antérieures, ni les sept moteurs déjà configurés. Les familles et checkpoints sont dédupliqués autant que possible ; les poids ouverts ne signifient pas que l'inférence hébergée est gratuite.

| Famille / modèle | Organisation | Usage principal | Licence / contraintes | Statut AI Universe |
|---|---|---|---|---|
| IQuest-Q1 | IQuest | Codage agentique, raisonnement, usage d'outils en plusieurs étapes | Licence spécifique IQuest-Q1 ; MoE 320B total / 15B actifs ; serveur multi-GPU requis | Nouveau candidat, non testé |
| North Mini Code | Cohere Labs | Génération de code, ingénierie logicielle agentique et tâches terminal | Apache 2.0 ; MoE 30B-A3B ; poids ouverts | Nouveau candidat code prioritaire, non testé |
| Ornith 1.0 | Ornith AI | Agents de programmation et amélioration itérative des solutions | MIT ; famille comprenant 9B dense, 31B dense, 35B MoE et 397B MoE ; variantes regroupées en une famille | Nouveau candidat code, non testé |
| Recursive Flint 1.1 | Recursive | Comprendre des bases de code, corriger des bugs, développer des fonctions et écrire des tests | Poids ouverts ; MoE 39,8B total / environ 2,5B actifs ; serveur local requis | Nouveau candidat code, non testé |
| Nex-N2.5 | Nex AGI | Agents multimodaux, navigation web, utilisation d'ordinateur et exécution/vérification de programmes | Famille mini/Pro/Max ; Pro sous licence Apache 2.0 ; checkpoints très volumineux | Nouveau candidat agentique, non testé |
| Tencent Hy4 Preview | Tencent Hunyuan | Productivité, programmation, recherche scientifique, raisonnement et workflows avec outils | Apache 2.0 ; MoE 770B total / 49B actifs ; infrastructure serveur importante | Nouveau candidat généraliste/code, non testé |

### Vérifications techniques

- **IQuest-Q1** : sa fiche officielle décrit un modèle textuel sans entrée native image/audio/vidéo et précise que l'intégration des appels d'outils demande un parseur et un environnement compatibles. Le modèle reste en développement ; ses sorties et modifications doivent être vérifiées. Source : https://huggingface.co/IQuestLab/IQuest-Q1
- **North Mini Code** : la fiche Cohere Labs confirme 30B paramètres au total, 3B actifs, 256K de contexte et une optimisation pour les tâches de terminal et d'ingénierie logicielle agentique. Source : https://huggingface.co/CohereLabs/North-Mini-Code-1.0
- **Ornith 1.0** : la fiche officielle présente quatre tailles et la licence MIT. Les résultats de benchmark sont ceux rapportés par l'équipe Ornith et ne constituent pas des tests indépendants réalisés ici. Source : https://huggingface.co/ornith-ai/Ornith-1.0-397B
- **Recursive Flint 1.1** : le dépôt du checkpoint décrit l'usage de plusieurs tours d'outils pour explorer, réparer et tester du code. Les chiffres de benchmark présents dans le dépôt sont des résultats publiés par le projet. Source : https://huggingface.co/Xylolabs/flint-v1.1-GGUF
- **Nex-N2.5** : la fiche officielle décrit les tailles mini, Pro et Max et les tâches de navigation, computer-use et exécution de programmes. Les variantes sont regroupées sous une seule famille. Source : https://huggingface.co/nex-agi/Nex-N2.5-mini ; fiche Pro : https://huggingface.co/nex-agi/Nex-N2.5-Pro
- **Tencent Hy4 Preview** : sa fiche officielle indique 770B paramètres totaux, 49B actifs, un contexte d'un million de tokens et une licence Apache 2.0. Ce n'est pas un modèle léger à héberger gratuitement sur un petit Worker. Source : https://huggingface.co/tencent/Hy4-preview

### Décompte de cette vague

- 6 familles nouvelles documentées.
- 4 familles directement utiles au développement logiciel ou à l'ingénierie de code : IQuest-Q1, North Mini Code, Ornith 1.0 et Recursive Flint 1.1.
- 2 familles généralistes/agentiques avec usages de code : Nex-N2.5 et Tencent Hy4.
- 0 moteur activé dans le Worker ; 0 appel API gratuit vérifié.

### Contrôle anti-doublons et conservation du registre

Les modèles déjà documentés dans les sections précédentes — notamment Qwen3-Coder-Next, Mellum 2.1, Beam, Amazon Ergo, Command A+, Nemotron, LAR, AesCode, Sage-A1.5 et MiMo — ne sont pas ajoutés une deuxième fois dans cette vague. Les différentes tailles d'Ornith et de Nex-N2.5 restent des variantes de famille, pas des fournisseurs indépendants. Les noms de rôles du registre de 193 profils ne sont pas des moteurs supplémentaires.

Le rapport complet conserve toutes les sections et sources précédentes. Aucun modèle n'est déclaré opérationnel sans test réel depuis le Worker, et aucune intégration ne doit déclencher de facturation ou contourner une condition d'âge.


## Nouvelle vague — modèles généralistes et agents polyvalents (1er janvier 2027)

Cette vague élargit volontairement la sélection au-delà du football. Le projet a besoin de moteurs capables de programmer, raisonner, faire de la recherche, utiliser des outils, analyser des images et mener des tâches complexes dans plusieurs domaines.

| Famille | Organisation | Capacités documentées | Limites pratiques | Statut |
|---|---|---|---|---|
| Muse Glimmer | Meta | Agent polyvalent multimodal : raisonnement multi-étapes, appels d'outils, récupération après erreur, analyse d'images et tâches de code | Modèle local d'environ 30B ; quantification et mémoire matérielle à prévoir ; les variantes 1.0/1.5 restent une même famille | Candidat généraliste prioritaire, non testé |
| K2-Horizon | Institute of Foundation Models | Raisonnement, mathématiques, recherche approfondie, ingénierie logicielle, manipulation de fichiers et appels d'outils | Six tailles de 0,9B à 375B ; les tailles sont des variantes d'une famille ; disponibilité d'API chez des partenaires ne signifie pas gratuité | Candidat polyvalent prioritaire, non testé |
| LFM2.5 | Liquid AI | Agents locaux rapides, raisonnement, programmation, outils et tâches multi-étapes | Famille de tailles et spécialisations ; l'API Liquid Console est payante après crédit de démarrage, donc ne pas la connecter pour notre objectif à 0 € | Candidat local léger, non testé |

### Sources et vérifications

- Meta présente Muse Glimmer 1.5 comme un modèle ouvert multimodal de 30B avec entrée texte/image/vidéo, contexte d'un million de tokens, appels d'outils parallèles et versions quantifiées. La fiche du modèle 1.0 détaille aussi les tâches agentiques, le code, la recherche d'erreurs et les besoins matériels. Les versions 1.0 et 1.5 sont regroupées dans une seule famille afin de ne pas gonfler le compteur. Sources : https://dev.meta.ai/docs/muse-glimmer ; https://huggingface.co/meta-models/Muse-Glimmer-30B ; https://ai.meta.com/research/publications/muse-glimmer-30b-an-on-device-agentic-model/
- K2-Horizon est une famille de six modèles sous Apache 2.0, de 0,9B à 375B, publiée avec poids, données et code d'entraînement. La fiche du modèle 375B annonce un contexte de 512K et des tâches agentiques ; les scores restent ceux publiés par le laboratoire. Les six tailles comptent comme une famille, pas six fournisseurs. Sources : https://ifm.ai/k2/press-release/ ; https://huggingface.co/IFM/K2-Horizon-375B-A23B ; https://huggingface.co/IFM/K2-Horizon-32B
- Liquid AI décrit LFM2.5-24B-A2B comme un modèle de raisonnement et d'agents, avec 24B paramètres totaux et environ 2B actifs, optimisé pour l'exécution locale et les appels d'outils. La société propose aussi une API facturée ; le crédit d'essai ne doit pas être considéré comme un service gratuit permanent. Sources : https://www.liquid.ai/blog/lfm2-5-24b-a2b ; https://huggingface.co/LiquidAI/LFM2.5-24B-A2B

### Décompte de cette vague

- 3 nouvelles familles généralistes documentées.
- 3 familles utiles hors du football : programmation, recherche, raisonnement, multimodal et agents.
- 0 moteur activé dans le Worker ; 0 nouvel appel API gratuit vérifié.

### Règles de sélection conservées

AI Universe ne sera pas limité au football : le football est le domaine du jeu, mais les moteurs recherchés doivent être performants de manière générale. Priorité aux modèles de qualité en raisonnement, code, recherche et usage d'outils. Les modèles ouverts à télécharger ne sont pas automatiquement gratuits à exécuter : matériel, hébergement et consommation doivent rester à 0 € pour toute intégration. Les crédits d'essai temporaires ne sont pas comptés comme gratuité durable. Aucun fournisseur réservé aux adultes ne doit être utilisé ni faire l'objet d'un contournement d'âge.


## Inventaire consolidé et dédoublonné — 1er janvier 2027

Cette section corrige les anciens chiffres approximatifs. Le code du Worker a été relu : il contient exactement 7 identifiants de modèles configurés. Le registre de recherche permet d'identifier 47 familles/candidats supplémentaires listés ci-dessous, mais ils ne sont ni tous gratuits, ni tous accessibles, ni tous testés. Cinq modèles spécialisés supplémentaires du catalogue NVIDIA sont aussi répertoriés à part car ils ne sont pas des assistants conversationnels généralistes.

### A. Les 7 moteurs actuellement configurés dans le Worker

1. Google Gemma 4 26B A4B — `@cf/google/gemma-4-26b-a4b-it`
2. Z.AI GLM-4.7-Flash — `@cf/zai-org/glm-4.7-flash`
3. Alibaba Qwen3.8-27B — `@cf/qwen/qwen3.8-27b`
4. OpenAI GPT-OSS 20B — `@cf/openai/gpt-oss-20b`
5. IBM Granite 4.0 H Micro — `@cf/ibm-granite/granite-4.0-h-micro`
6. Meta Llama 3.3 70B — `@cf/meta/llama-3.3-70b-instruct-fp8-fast`
7. Mistral Small 3.1 24B — `@cf/mistralai/mistral-small-3.1-24b-instruct`

« Configuré » signifie que l'identifiant est présent dans le Worker, pas que les sept modèles ont tous passé un test de réponse récent dans cette consolidation.

### B. Les 47 familles/candidats supplémentaires consignés

**Cloudflare, vision, sécurité, voix et modèles à accès restreint**
1. Qwen2.5-Coder 32B.
2. Meta Llama 4 Scout.
3. Meta Llama 3.2 Vision 11B.
4. Gemma SEA-LION v4 27B.
5. Meta Llama Guard 3 8B.
6. Clairic (incluant Clairic Flash).
7. Clef (incluant Clef 2, Clef Flash et Clef Omni).
8. Daily.co PhoneLLM Mini Alpha 2.
9. Mistral 7B Instruct v0.2 LoRA.
10. Swiss AI Apertus 1.5 8B — accès sur demande, non disponible tant qu'il n'est pas accordé.
11. EuroLLM 9B Instruct — accès sur demande, non disponible tant qu'il n'est pas accordé.

**Modèles ouverts orientés code et checkpoints regroupés par famille**
12. Qwen3-Coder (30B-A3B, 480B-A35B, Coder-Next et variantes Base/Instruct documentées).
13. IBM Granite 4.2 (3B, 8B, 30B).
14. StarCoder2 (3B, 7B, 15B).
15. DeepSeek-Coder-V2 (Lite 16B et 236B, Base/Instruct).
16. Devstral (Small 2 24B et Devstral 2 123B).
17. Google CodeGemma (2B, 7B, 7B IT).
18. Ai2 SERA (8B, 14B, 32B et variantes GA).

**Modèles généralistes/agentiques repérés dans les catalogues NVIDIA et Z.AI**
19. MiniMax M3.1 Flash.
20. NVIDIA Nemotron 3.5 (Super VL 120B-A12B, Bolt 74B-A9B, Bolt E4B, Lightning 30B-A3B — regroupés en une famille).
21. Z.AI GLM-5.3 Flash.
22. Step-5 Preview.
23. Inkling 2 (Mini et Small).
24. Kimi K3.1 Pro — endpoint affiché comme gratuit lors de la recherche, disponibilité et conditions à revalider.
25. Z.AI GLM-4.5 Flash.
26. Z.AI GLM-4.6V Flash.
27. DeepSeek V4.1 Flash.
28. NVIDIA Nemotron 3 Ultra 550B-A55B.
29. AI Singapore Qwen-SEA-LION v5.

**Autres familles ouvertes et agents polyvalents**
30. Reflection Beam.
31. Amazon Ergo.
32. Cohere Command A+.
33. Amazon LAR (9B et 27B).
34. JetBrains Mellum 2.1 (Thinking et Instruct).
35. Microsoft AesCode (8B et 32B).
36. InternScience Sage-A1.5.
37. Xiaomi MiMo (MiMo-V2.6-Distill-Qwen-9B).
38. IQuest-Q1.
39. Cohere North Mini Code.
40. Ornith 1.0.
41. Recursive Flint 1.1.
42. Nex-N2.5.
43. Tencent Hunyuan Hy4 Preview.
44. Meta Muse Glimmer.
45. Institute of Foundation Models K2-Horizon.
46. Liquid AI LFM2.5.
47. Kolibri 1.1 — repéré dans la recherche, mais pas retenu comme candidat de code confirmé.

Les tailles, quantifications, variantes Instruct/Thinking et checkpoints d'une même famille sont regroupés ici pour éviter de les compter comme plusieurs moteurs indépendants. GPT-OSS 120B est également une variante de la famille GPT-OSS déjà représentée dans les sept modèles configurés ; il n'est donc pas ajouté aux 47.

### C. Cinq modèles spécialisés supplémentaires, non conversationnels

Ils peuvent être des outils complémentaires, mais ne doivent pas être présentés comme des assistants généralistes :
1. NVIDIA Nemotron 3.5 Decision 8B.
2. Perplexity Decider v1.3.
3. Fastino GLiNER2 PII.
4. Kumo Tabular.
5. Kumo Relational.

### D. Modèles identifiés mais exclus du décompte des candidats intégrables

- Kimi K2.6 : tarif/conditions non compatibles avec la règle 0 € vérifiée.
- GLM-5.2 et GLM-5.3 (dont variantes Flash) : accès payant ou conditions non validées dans le catalogue consulté.
- DeepSeek V4 Flash 0731, DeepSeek V4.1 Flash 1017/1214 et DeepSeek V4 Pro 0813 : modèles soumis à conditions payantes ; les variantes appartiennent à la famille DeepSeek V4 déjà listée comme candidat à part.
- Mistral Medium 3.5 128B : repéré mais déprécié, donc pas candidat pour une nouvelle intégration.
- Gemini API : le fournisseur impose des conditions d'âge incompatibles avec l'utilisateur ; aucune intégration ni création de compte ne doit être proposée.
- OpenRouter : conditions d'âge 18+ ; exclu.
- Groq, SambaNova, Hugging Face Inference Providers, Cerebras et Alibaba Cloud Model Studio : les conditions de gratuité durable ou d'accès ne satisfont pas les critères retenus dans le rapport ; ne pas les compter comme moteurs gratuits activables.

### E. Décompte exact selon les catégories du registre

- 7 moteurs configurés dans le Worker.
- 47 familles/candidats supplémentaires consignés, avec des statuts différents (accès sur demande, auto-hébergement, endpoint d'évaluation, gratuité non confirmée ou modèle non retenu).
- 5 modèles spécialisés non conversationnels consignés à part.
- Total documentaire : 59 entrées/familles répertoriées (7 + 47 + 5), **pas 59 moteurs gratuits et actifs**.
- Moteurs nouvellement activés et testés lors de cette consolidation : 0.

Le chiffre de 70 évoqué dans des échanges précédents n'est pas confirmé par le registre maître après dédoublonnage. Il provenait d'un mélange de checkpoints, tailles, variantes, endpoints et profils. Pour atteindre l'objectif de 100, il faut rechercher 41 nouvelles familles/candidats en plus des 59 entrées documentaires, puis vérifier leur caractère réellement distinct, leur accessibilité, leur coût et leurs performances. Les profils spécialisés ne sont jamais ajoutés au compteur des moteurs.


## Nouvelle vague de recherche — 3 familles distinctes ajoutées (1er janvier 2027)

Cette vague privilégie des modèles généralistes, de raisonnement et multimodaux. Les variantes d'une même famille ne sont pas comptées séparément. Les trois familles ci-dessous n'apparaissaient pas dans l'inventaire consolidé précédent.

| Famille | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| Mistral Large 4 | Mistral AI | Modèle multimodal texte/image, raisonnement, programmation agentique, cybersécurité et tâches longues ; environ 1T paramètres dont 49B actifs, contexte 1M | Poids ouverts sous Mistral Ecosystem Open-Weight License, qui comporte des restrictions pour les offres de modèle en tant que service ; modèle très lourd, non hébergé/testé dans AI Universe |
| Olmo 3 | Allen Institute for AI (Ai2) | Famille ouverte 7B et 32B avec versions Base, Instruct et Think ; recherche, raisonnement et tâches générales | Code, checkpoints et détails d'entraînement publiés ; variantes regroupées en une seule famille ; exécution locale à étudier |
| Phi-4 Reasoning Vision | Microsoft | Raisonnement multimodal sur images et documents, mathématiques, compréhension visuelle et tâches de type interface/ordinateur | 15B, licence MIT ; spécialiste vision/raisonnement plutôt qu'agent de programmation généraliste ; non testé |

### Sources primaires consultées

- Mistral Large 4 : https://huggingface.co/blog/mistral-large4
- Olmo 3 32B : https://huggingface.co/allenai/Olmo-3-1125-32B
- Phi-4 Reasoning Vision 15B : https://huggingface.co/microsoft/Phi-4-reasoning-vision-15B

### Déduplication et décisions

- Mistral Large 4 est distinct du Mistral Small 3.1 24B configuré ; ce n'est pas une variante de ce dernier.
- Olmo 3 n'était pas présent dans l'inventaire consolidé des 59 entrées.
- Phi-4 Reasoning Vision n'était pas présent dans l'inventaire consolidé ; il est classé comme moteur multimodal spécialisé.
- Qwen3.8-Flash-Next et MiniMax-M3 ont également été examinés, mais ne sont pas ajoutés au compteur à ce stade : ils risqueraient de gonfler artificiellement le nombre en étant rapprochés de familles déjà répertoriées (Qwen3.8 et MiniMax).
- Les versions FP8/NVFP4, Base/Instruct/Think et tailles d'une même famille ne sont pas comptées comme moteurs séparés.
- Les poids ouverts ne garantissent pas une API gratuite : aucun des trois modèles ajoutés ici n'a été activé ni testé depuis le Worker.

### Compteur documentaire corrigé

- 7 moteurs configurés dans le Worker.
- 50 familles/candidats supplémentaires consignés (47 précédents + 3 nouveaux).
- 5 outils spécialisés non conversationnels consignés à part.
- Total documentaire provisoire : 62 entrées (7 + 50 + 5), et non 64.
- Moteurs nouvellement activés/testés pendant cette vague : 0.
- Il reste 38 entrées documentaires à identifier pour atteindre 100, mais ce total ne signifie pas 62 moteurs gratuits, hébergés ou opérationnels.

Ce décompte est un inventaire de recherche, pas une validation d'accès ni de performance. La priorité reste la qualité générale, le raisonnement, le code, la recherche et les capacités multimodales, avec une intégration strictement sans frais ni contournement de conditions d'âge.


## Nouvelle vague de recherche — 6 familles distinctes supplémentaires (1er janvier 2027)

Cette vague privilégie des modèles généralistes, de recherche scientifique, de raisonnement et de programmation. Les tailles, quantifications et variantes d'une même famille restent regroupées. Les résultats de benchmarks mentionnés sur les fiches sont ceux publiés par les équipes des modèles et ne sont pas des tests indépendants réalisés par AI Universe.

| Famille | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| Atria Dawn Preview | Shanghai Artificial Intelligence Laboratory | Agent de recherche et d'ingénierie : recherche documentaire, planification d'expériences, utilisation d'outils, exécution de code, analyse de résultats et reprise après erreur | Modèle de prévisualisation construit sur une base GLM-5.2 ; candidat distinct par ses poids et son entraînement orienté recherche, non testé dans AI Universe |
| Intern-S2 Preview 397B | InternLM / Shanghai AI Lab | Modèle multimodal pour raisonnement scientifique, compréhension visuelle de documents et agents à long horizon | Apache 2.0 ; très volumineux (environ 397B), auto-hébergement difficile ; aucun endpoint gratuit vérifié |
| K-EXAONE 2.0 | LG AI Research | Modèle généraliste multilingue orienté raisonnement, programmation et tâches longues | 750B paramètres ; Apache 2.0 annoncé par LG ; besoins matériels très élevés, non testé |
| Motif 3 | Motif Technologies | Raisonnement, code, mathématiques, usage d'outils et résolution de tâches agentiques sur plusieurs étapes | 314B paramètres, 13,2B actifs ; licence MIT ; fiche officielle disponible, aucun hébergement gratuit permanent vérifié |
| Ripple-65B Preview | Ricursive Intelligence | Modèle généraliste avec spécialisation en programmation agentique, tâches terminal et raisonnement long contexte | 65B dense, contexte annoncé jusqu'à 1M ; Apache 2.0 ; poids ouverts, mais pas de service gratuit permanent vérifié |
| Ling 3.1 Flash | InclusionAI | Raisonnement hybride, agents généralistes, recherche, productivité, programmation et tâches terminal | 560B paramètres, 25B actifs ; MIT ; nécessite une infrastructure multi-GPU importante ; aucun fournisseur d'inférence gratuit confirmé |

### Sources primaires consultées

- Atria Dawn Preview : https://huggingface.co/internlm/Atria-Dawn-Preview
- Intern-S2 Preview 397B : https://huggingface.co/internlm/Intern-S2-Preview-397B
- K-EXAONE 2.0 : https://www.lgresearch.ai/news/view?seq=678
- Motif 3 : https://huggingface.co/Motif-Technologies/Motif-3
- Ripple-65B Preview : https://huggingface.co/ricursiveAI/Ripple-65B-Preview
- Ling 3.1 Flash : https://huggingface.co/inclusionAI/Ling-3.1-flash

### Déduplication

- Muse Spark Open n'est pas ajouté : il appartient à la lignée Meta Muse déjà représentée par Muse Glimmer.
- Jais 3 n'est pas ajouté au total des familles indépendantes : il est construit sur la famille K2-Horizon déjà inscrite ; il reste une déclinaison arabe spécialisée à conserver en note.
- Ling 3.2 Flash n'est pas ajouté séparément : il appartient à la même famille Ling que Ling 3.1 Flash.
- Qwen-AgentWorld est conservé comme piste de modèle de monde/agent spécialisé, mais n'est pas ajouté au compteur généraliste tant que son statut de famille indépendante n'est pas clarifié.
- Les variantes et checkpoints de chaque famille ne sont pas comptés séparément.

### Décompte après cette vague

- 7 moteurs configurés dans le Worker.
- 56 familles/candidats supplémentaires consignés (50 précédents + 6 nouveaux).
- 5 outils spécialisés non conversationnels consignés à part.
- Total documentaire provisoire : 68 entrées (7 + 56 + 5).
- 0 moteur de cette vague activé ou testé depuis le Worker.
- Il reste 32 entrées documentaires pour atteindre 100 ; ce chiffre ne signifie pas que 68 moteurs sont gratuits, hébergés ou opérationnels.

Les six modèles ajoutés sont des candidats de recherche, pas des intégrations. Les poids ouverts n'impliquent pas une inférence gratuite : toute activation doit rester à 0 €, sans moyen de paiement, et être validée par un appel réel ainsi qu'un contrôle de quota.


## Nouvelle vague de recherche — 3 familles et 1 modèle spécialisé (1er janvier 2027)

Cette vague ajoute des modèles multimodaux, compacts et spécialisés dans la coordination d'agents. Les tailles et checkpoints d'une même famille restent regroupés. Les poids disponibles ne signifient pas que le modèle est hébergé gratuitement ni qu'il a été testé dans AI Universe.

### Trois nouvelles familles candidates

| Famille | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| Molmo 2 | Allen Institute for AI (Ai2) | Compréhension d'images et de vidéos, localisation d'éléments visuels, comptage et suivi d'objets ; famille de modèles vision-langage | Apache 2.0 sur la fiche Molmo2-4B ; modèle visuel spécialisé, basé sur Qwen3-4B-Instruct ; non testé |
| LFM3 | Liquid AI | Modèles compacts pour agents locaux, appels d'outils, sorties structurées et adaptation à des domaines spécifiques | LFM3-1.7B : licence LFM Open License v1.0, contexte 256K ; la fiche précise qu'il n'est pas recommandé pour le codage agentique complexe ou le raisonnement multi-étapes ; non testé |
| Velvet2 | Almawave Labs | Famille multilingue et multimodale ; compréhension du langage, génération structurée, raisonnement et analyse d'images/documents | Velvet2-3B-Vision : Apache 2.0, contexte 32K, support de plusieurs langues dont le français ; famille et tailles regroupées ; non testé |

### Un modèle spécialisé supplémentaire

| Modèle | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| Avalon-M1-Mini | General Reasoning | Modèle d'organisation multi-agents : un agent coordinateur répartit le travail entre des agents spécialistes partageant messages, archive et espace de travail | Fine-tune de NVIDIA Nemotron 3 Super 120B-A12B ; recherche/expérimentation uniquement, pas recommandé pour la production ; compté comme modèle spécialisé distinct, pas comme nouvelle famille de base |

### Sources primaires consultées

- Molmo2-4B : https://huggingface.co/allenai/Molmo2-4B
- LFM3-1.7B : https://huggingface.co/LiquidAI/LFM3-1.7B
- Velvet2-3B-Vision : https://huggingface.co/AlmawaveLabs/Velvet2-3B-Vision
- Avalon-M1-Mini : https://huggingface.co/GeneralReasoning/Avalon-M1-Mini

### Déduplication et pistes non ajoutées

- Muse Spark Open n'est pas ajouté : la recherche l'identifie comme appartenant à la lignée Meta Muse déjà représentée dans le registre ; il est conservé comme variante/évolution à comparer, sans gonfler le nombre de familles.
- INTELLECT-4 est un post-entraînement de DeepSeek-V4-Flash-Base. Il est ajouté comme dérivé notable dans les notes de recherche, mais pas comme nouvelle famille indépendante afin de ne pas recompter la base DeepSeek V4 déjà recensée.
- Les différentes tailles et variantes de Molmo2, LFM3 et Velvet2 ne sont pas comptées séparément.
- Avalon-M1-Mini est séparé dans la catégorie des modèles spécialisés, car il repose sur Nemotron 3 Super et vise la coordination collective d'agents plutôt qu'un modèle généraliste de base.

### Décompte après cette vague

- 7 moteurs configurés dans le Worker.
- 59 familles/candidats supplémentaires consignés (56 précédents + 3 nouvelles familles).
- 6 modèles/outils spécialisés consignés à part (5 précédents + Avalon-M1-Mini).
- Total documentaire provisoire : 72 entrées (7 + 59 + 6).
- 0 moteur de cette vague activé ou testé depuis le Worker.
- Il reste 28 entrées documentaires pour atteindre 100.

### Vérification d'accès et de coût

Les trois familles ajoutées sont documentées par leurs fiches de modèles, mais aucun service d'inférence gratuit permanent n'a été vérifié pour elles. LFM3 peut être exécuté localement sur du matériel compatible, mais cela ne rend pas le calcul cloud gratuit. Molmo2 et Velvet2 exigent également une infrastructure d'inférence. Avalon-M1-Mini est un modèle de recherche qui nécessite son environnement de coordination et une infrastructure adaptée. Aucune clé, aucun compte payant et aucun moyen de paiement ne sont ajoutés au Worker.



## Nouvelle vague de recherche — A.X LLM Series (1er janvier 2027)

| Famille | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| A.X LLM Series (A.X K1 / A.X K2) | SK Telecom | Modèles orientés coréen avec raisonnement, code et longs contextes ; A.X K1 est un MoE de 519B paramètres (33B actifs) et A.X K2 un MoE de 688B (33B actifs), avec une branche multimodale et des modèles audio associés | Comptée comme une seule famille/ligne de modèles ; les modèles et licences varient selon le checkpoint ; poids publics annoncés, mais aucune inférence hébergée gratuite permanente vérifiée ; non connectée et non testée dans AI Universe |

### Source primaire

- Page officielle SK Telecom — A.X LLM Series : https://sktelecom.github.io/en/project/axllm/ (liste A.X K2, A.X K1, A.X 4.0, A.X 3.1 et leurs licences).

### Déduplication et pistes non comptées

- Naive-N0.5-Flash n'est pas ajouté comme famille indépendante : sa fiche indique qu'il est construit sur MiMo-V2.5, lignée MiMo déjà présente dans le catalogue. Il reste une piste de fine-tuning/architecture orientée code et recherche IA, pas un moteur de base supplémentaire.
- Jais 3 n'est pas compté comme nouvelle famille indépendante dans ce décompte : la publication IFM le rattache à la plateforme K2 Horizon déjà recensée ; ses modèles arabophones sont conservés comme déclinaison spécialisée.
- Agent-Venus est un fine-tune de Qwen4 ; il n'est pas ajouté comme famille de base distincte.
- Qwen3.6 est une évolution de la famille Qwen déjà inscrite ; Mistral Large 4 appartient à la famille Mistral déjà inscrite. Ni l'un ni l'autre ne gonfle le compteur.
- Les variantes A.X K1, A.X K2, A.X 4.0 et A.X 3.1 sont regroupées dans une seule ligne de famille pour éviter le comptage artificiel de versions.

### Compteur consolidé corrigé

- 7 moteurs configurés dans le Worker.
- 60 familles/candidats supplémentaires consignés (59 précédents + A.X).
- 6 modèles/outils spécialisés consignés séparément.
- Total documentaire : 73 entrées (7 + 60 + 6).
- 0 moteur de cette nouvelle vague activé ou testé dans le Worker.
- Il reste 27 entrées documentaires pour atteindre 100.

Important : ce chiffre est un inventaire de familles et d'outils distincts, pas 73 moteurs actifs, gratuits en hébergement ou testés. Les poids ouverts peuvent nécessiter du matériel puissant pour une exécution locale ; aucune activation payante ni facturation n'est autorisée.


## Nouvelle vague de recherche — séries Ring et Ming d'Ant Group (1er janvier 2027)

L'inventaire contenait déjà Ling 3.1 Flash, mais pas les deux autres séries que l'organisation Ant Group distingue explicitement dans sa gamme : Ring pour le raisonnement et Ming pour le multimodal. Elles sont donc ajoutées séparément, sans recompter leurs versions successives.

| Famille / série | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| Ring (raisonnement) | InclusionAI / Ant Group | Raisonnement approfondi, mathématiques, programmation, appels d'outils et tâches agentiques longues ; Ring-2.6-1T est la version phare documentée | Série distincte de Ling selon la classification officielle d'Ant Group ; Ring-2.6-1T est un modèle d'environ 1T paramètres sous MIT ; très lourd à exécuter, aucun endpoint gratuit permanent vérifié ; non connecté ni testé |
| Ming (multimodal) | InclusionAI / Ant Group | Compréhension et génération multimodales : texte, image, vidéo et audio ; Ming-flash-omni-2.0 prend en charge les entrées multimodales et produit texte, image et audio | Série distincte de Ling et Ring selon Ant Group ; Ming-flash-omni-2.0 est un MoE de 100B paramètres dont environ 6B actifs, sous MIT ; nécessite une infrastructure GPU importante ; non connecté ni testé |

### Sources primaires

- Présentation officielle Ant Group de sa gamme Ling / Ring / Ming : https://www.antgroup.com/en/technology/new-tech-Technology-Antfocuses-Tabcomnent-detail/20241028001
- Ring-2.6-1T — fiche officielle : https://huggingface.co/inclusionAI/Ring-2.6-1T
- Rapport technique Ling et Ring 2.6 : https://arxiv.org/abs/2606.15079
- Ming-flash-omni-2.0 — fiche officielle : https://huggingface.co/inclusionAI/Ming-flash-omni-2.0
- Code et documentation officielle Ming : https://github.com/inclusionAI/Ming

### Déduplication et exclusions

- Ling 3.1 Flash était déjà recensé : il n'est pas ajouté une deuxième fois.
- Ring et Ming sont comptés comme deux séries distinctes, car Ant Group les définit officiellement comme deux branches spécialisées différentes de sa gamme : raisonnement (Ring) et multimodal (Ming). Leurs versions 2.0, 2.5, 2.6 et variantes ne sont pas comptées séparément.
- Ring-2.5-1T n'est pas compté en plus de Ring-2.6-1T : il s'agit d'une version antérieure de la même série.
- Rakuten AI 3.0 a été examiné mais n'est pas retenu pour l'inventaire utilisable : sa propre fiche indique que le modèle n'est pas destiné aux utilisateurs de l'Union européenne ou de l'Espace économique européen. En outre, il est issu d'un checkpoint DeepSeek-V3-0324 ; il ne sera donc pas utilisé pour gonfler le nombre de familles indépendantes.

### Compteur consolidé après cette vague

- 7 moteurs configurés dans le Worker.
- 62 familles/candidats supplémentaires consignés (60 précédents + Ring + Ming).
- 6 modèles/outils spécialisés consignés séparément.
- Total documentaire : 75 entrées (7 + 62 + 6).
- 0 moteur de cette nouvelle vague activé ou testé dans le Worker.
- Il reste 25 entrées documentaires pour atteindre 100.

Ce total désigne des familles et outils répertoriés, pas 75 moteurs opérationnels. Les modèles Ring et Ming sont des poids téléchargeables, pas des services cloud gratuits confirmés. Aucune intégration payante ni facturation n'est autorisée.


## Nouvelle vague de recherche — famille Arcee Neo (1er janvier 2027)

| Famille | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| Arcee Neo | Arcee AI | Modèles de base orientés raisonnement, mathématiques, longues fenêtres de contexte et programmation ; Neo-Flash-Base consacre une part importante de son pré-entraînement au code et utilise une architecture à répétition de couches ; Neo-Lite-Base explore l'entraînement à très grande échelle | Neo-Flash-Base (426B) et Neo-Lite-Base (206B) sont deux membres de la même génération/famille, comptés une seule fois ; ce sont des modèles de base non ajustés pour le dialogue, pas des assistants prêts à l'emploi ; OpenMDW-1.1 ; téléchargements très volumineux ; aucun endpoint gratuit permanent vérifié ; non connectés et non testés |

### Sources primaires et corroboration

- Annonce technique officielle Arcee AI (1er janvier 2027) : https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base
- Catalogue officiel Arcee : https://www.arcee.ai/open-source-catalog
- Les fiches Hugging Face des checkpoints sont liées depuis l'annonce officielle. Les chiffres de performances restent des résultats publiés par Arcee et doivent être validés indépendamment avant toute sélection.

### Déduplication et limites

- Neo-Flash-Base et Neo-Lite-Base sont regroupés comme une seule famille, pas deux moteurs.
- La famille Neo est distincte de Trinity, la génération précédente d'Arcee, et est explicitement annoncée comme la deuxième génération pré-entraînée.
- Ces checkpoints sont des modèles de base : ils ne sont pas directement des chatbots instruction-tunés. Arcee indique prévoir des versions post-entraînées ultérieurement.
- Les poids nécessitent des ressources matérielles considérables ; leur téléchargement gratuit ne signifie pas que leur exécution cloud est gratuite ni possible dans le Worker Cloudflare actuel.

### Compteur consolidé après cette vague

- 7 moteurs configurés dans le Worker.
- 63 familles/candidats supplémentaires consignés (62 précédents + Arcee Neo).
- 6 modèles/outils spécialisés consignés séparément.
- Total documentaire : 76 entrées (7 + 63 + 6).
- 0 moteur de cette nouvelle vague activé ou testé dans le Worker.
- Il reste 24 entrées documentaires pour atteindre 100.

Ce total désigne des familles et outils répertoriés, pas 76 moteurs opérationnels ou hébergés gratuitement. Aucune activation payante, aucun compte adulte et aucun moyen de paiement ne sont ajoutés.


## Nouvelle vague de recherche — deux modèles spécialisés multimodaux et spatiaux (1er janvier 2027)

Cette recherche a révélé deux modèles utiles pour élargir AI Universe au-delà des chatbots. Ils sont classés dans les modèles spécialisés, pas comme nouvelles familles généralistes.

| Modèle spécialisé | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| Molmo 3 | Ai2 (Allen Institute for AI) | Compréhension spatiale et géométrique en 3D, estimation de profondeur et d'orientation de surfaces, repérage multi-vues, segmentation et raisonnement incarné ; poids 4B et 8B publiés | Évolution spécialisée de la lignée Molmo déjà représentée par Molmo 2 : ne compte pas comme nouvelle famille généraliste. Poids, données et code ouverts selon les éléments publiés par Ai2 ; non intégré ni testé dans AI Universe |
| PAN 2 / FastPAN2 | Institute of Foundation Models (IFM) | Modèle du monde physique : prédit et simule des évolutions possibles avant qu'un agent agisse ; combine raisonnement conceptuel multimodal et génération vidéo/latente ; FastPAN2 réduit fortement le nombre de passes de génération | Outil de simulation du monde, pas un chatbot généraliste. La démonstration de vitesse dépend du matériel indiqué par IFM ; poids et code disponibles selon les composants publiés, mais aucune inférence hébergée gratuite permanente vérifiée ; non intégré ni testé |

### Sources primaires

- Ai2 — annonce Molmo 3 : https://allenai.org/blog/molmo3
- IFM — PAN 2 et FastPAN2 : https://ifm.ai/pan/
- IFM — communiqué et ressources techniques accessibles depuis la page PAN 2.

### Déduplication

- Molmo 3 n'est pas ajouté comme nouvelle famille indépendante : Molmo 2 figure déjà dans les familles candidates. Il est ajouté à part comme modèle spécialisé 3D/spatial, car ses capacités distinctives ne sont pas couvertes par la description de Molmo 2.
- PAN 2 est ajouté comme outil spécialisé de simulation du monde physique, pas comme LLM conversationnel.
- FastPAN2 est une version optimisée de PAN 2 et ne compte pas comme un troisième modèle.
- Aucun de ces modèles n'est connecté au Worker, et aucune API gratuite permanente n'est confirmée.

### Compteur consolidé après cette vague

- 7 moteurs configurés dans le Worker.
- 63 familles/candidats supplémentaires consignés.
- 8 modèles/outils spécialisés consignés séparément (6 précédents + Molmo 3 + PAN 2).
- Total documentaire : 78 entrées (7 + 63 + 8).
- 0 moteur de cette nouvelle vague activé ou testé dans le Worker.
- Il reste 22 entrées documentaires pour atteindre 100.

Ce total est un inventaire de familles et de modèles spécialisés, pas 78 moteurs opérationnels. Les variantes d'une même famille ne sont pas recomptées. Aucun service payant ni aucune facturation n'est autorisé.


## Nouvelle vague de recherche — River, MiniCPM-o, HyperCLOVA X et SeedWorld (1er janvier 2027)

Cette vague ajoute trois familles de modèles et un modèle spécialisé. Les variantes d'une même série sont regroupées.

| Famille | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| River | River AI | Pré-entraînement généraliste à très grande échelle, avec résultats publiés en code, mathématiques, sciences et contexte long ; River-1-Base possède 2,66T paramètres et 1M de contexte | Modèle de base non post-entraîné pour le dialogue ; licence River Open Model License avec obligation de conserver « River » dans le nom des dérivés distribués ; poids très lourds ; aucun endpoint gratuit permanent confirmé ; non testé |
| MiniCPM-o | OpenBMB | Agent multimodal temps réel full-duplex : comprend vidéo, image, audio et texte, parle tout en raisonnant et peut appeler des outils | Série distincte des familles MiniCPM-V et MiniCPM textuelles ; MiniCPM-o 5.5 est 35B-A3B ; code et poids annoncés Apache 2.0 ; déploiement local exigeant malgré les versions quantifiées ; API officielle distincte, tarification à vérifier ; non intégré |
| HyperCLOVA X | NAVER Cloud | Famille coréenne avec modèles omni, raisonnement multimodal et outils ; SEED 8B Omni traite texte, image et audio, SEED 32B Think vise le raisonnement multimodal et l'usage d'outils | Famille regroupée malgré les checkpoints et générations ; certains checkpoints SEED publiés en open weights, mais la disponibilité et les licences diffèrent ; aucun endpoint gratuit permanent vérifié ; non connecté |

### Modèle spécialisé

| Modèle | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| SeedWorld 1.0 Preview | ByteDance Seed | Modèle du monde interactif : simulation cohérente de scènes, espace, mouvements, événements, points de vue, sons et interactions ; applications de création 3D/4D et recherche robotique | Modèle spécialisé de simulation du monde, pas un LLM conversationnel ; accès preview limité à des partenaires entreprise invités et liste d'attente ; non accessible comme moteur gratuit ouvert ; non intégré |

### Sources primaires

- River-1-Base — annonce et détails techniques : https://river.ai/river-1-base
- MiniCPM-o 5.5 — page officielle : https://openbmb.cn/en/model/minicpm-o-5-5
- MiniCPM-o 5.5 — documentation de déploiement : https://openbmb.cn/docs/en/models/minicpm-o/minicpm-o-5.5
- NAVER — annonce HyperCLOVA X SEED Omni et Think : https://www.navercorp.com/en/media/pressReleasesDetail?seq=34256
- NAVER — catalogue HyperCLOVA X : https://www.navercorp.com/en/tech/hyperclovax
- ByteDance Seed — annonce SeedWorld (29 décembre 2026) : https://seed.bytedance.com/en/blog/world-model-seedworld-launch

### Déduplication et vérifications

- River-1-Base est une nouvelle lignée et n'apparaissait pas dans le registre ; River-0 et River-1 restent une seule famille.
- MiniCPM-o est ajouté comme une famille de modèles multimodaux distincte ; les générations 4.5 et 5.5 ne sont pas comptées séparément.
- HyperCLOVA X SEED Omni et SEED Think sont regroupés sous une seule famille NAVER ; ce n'est pas deux entrées.
- SeedWorld est un modèle du monde distinct de PAN 2, mais tous deux restent dans la catégorie spécialisée. SeedWorld 1.0 Preview n'est pas un modèle à poids ouverts librement accessibles : l'annonce indique un accès réservé aux partenaires entreprise invités.
- Ling-3.3-Flash n'est pas ajouté : il appartient à la famille Ling déjà recensée.
- Les annonces et benchmarks des fournisseurs ne sont pas des tests indépendants réalisés par AI Universe.

### Compteur consolidé après cette vague

- 7 moteurs configurés dans le Worker.
- 66 familles/candidats supplémentaires consignés (63 précédents + River + MiniCPM-o + HyperCLOVA X).
- 9 modèles/outils spécialisés consignés séparément (8 précédents + SeedWorld).
- Total documentaire : 82 entrées (7 + 66 + 9).
- 0 moteur de cette nouvelle vague activé ou testé dans le Worker.
- Il reste 18 entrées documentaires pour atteindre 100.

Ce total désigne des familles et modèles spécialisés documentés, pas 82 moteurs actifs ou hébergés gratuitement. Aucune intégration payante, aucun compte adulte et aucun moyen de paiement ne sont ajoutés.


## Nouvelle vague de recherche — NVIDIA Cosmos 3 (1er janvier 2027)

| Modèle spécialisé | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| Cosmos 3 | NVIDIA | Famille de modèles du monde omnimodaux : raisonnement et compréhension sur langage, image, vidéo, audio et actions ; génération d'images et de vidéos, prédiction d'états futurs, simulation d'environnements et génération d'actions pour robotique/agents physiques | Compté comme un seul modèle spécialisé/famille de world models, pas plusieurs entrées pour Super, Nano et leurs variantes ; code, checkpoints, jeux de données synthétiques et benchmark publiés sous OpenMDW-1.1 ; nécessite une infrastructure GPU adaptée ; aucun endpoint cloud gratuit permanent confirmé ; non connecté ni testé dans AI Universe |

### Sources primaires

- Rapport technique NVIDIA, « Cosmos 3: Omnimodal World Models for Physical AI » (22 juin 2026) : https://research.nvidia.com/labs/cosmos-lab/cosmos3/technical-report.pdf
- Code et checkpoints : https://github.com/nvidia/cosmos
- Collection officielle de modèles : https://huggingface.co/collections/nvidia/cosmos3

### Déduplication et limites

- Cosmos 3 est distinct de PAN 2 et SeedWorld déjà répertoriés : il s'agit d'une autre famille de modèles du monde, avec un cadre omnimodal incluant explicitement langage, image, vidéo, audio et actions.
- Cosmos3-Super, Cosmos3-Nano et les variantes de génération/robotique sont regroupés sous une seule entrée.
- Les classements et benchmarks mentionnés sont ceux du rapport NVIDIA ; ils ne constituent pas une validation indépendante d'AI Universe.
- Le modèle n'est pas un chatbot généraliste prêt à être branché tel quel dans le Worker Cloudflare.

### Compteur consolidé après cette vague

- 7 moteurs configurés dans le Worker.
- 66 familles/candidats supplémentaires consignés.
- 10 modèles/outils spécialisés consignés séparément (9 précédents + Cosmos 3).
- Total documentaire : 83 entrées (7 + 66 + 10).
- 0 moteur de cette nouvelle vague activé ou testé dans le Worker.
- Il reste 17 entrées documentaires pour atteindre 100.

Ce total désigne des familles et modèles spécialisés documentés, pas 83 moteurs actifs ou hébergés gratuitement. Aucune intégration payante ni facturation n'est autorisée.



## Nouvelle vague de recherche — Xing4.1, LLaDA3.0, DR Tulu 2 et FAR-1 (1er janvier 2027)

Cette vague ajoute une famille généraliste orientée programmation/agents et trois moteurs spécialisés distincts. Les générations, variantes et modèles dérivés sont regroupés afin d'éviter les doublons.

### Nouvelle famille candidate

| Famille | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| Xing4.1 | China Telecom AI / XingChen-AGI | Xing4.1-Flash : modèle MoE de 285B paramètres au total et 17B actifs, contexte natif annoncé de 1M ; ciblage explicite du coding agentique, des tâches longues, de l'analyse de données, du développement frontend, de la recherche et de l'utilisation d'outils ; compatibilité déclarée avec SGLang et vLLM | Nouvelle lignée non présente dans les entrées précédentes. Les scores du model card mêlent évaluations internes et résultats externes identifiés par l'auteur ; ne pas les considérer comme des tests indépendants d'AI Universe. Poids BF16 nécessitant environ huit GPU 80GB selon la documentation ; aucune inférence hébergée gratuite permanente confirmée ; non intégré ni testé dans le Worker |

### Modèles spécialisés ajoutés

| Modèle / famille spécialisée | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| LLaDA3.0 | Ant Group / inclusionAI | Série multimodale reposant sur la diffusion par blocs et la vérification autorégressive ; LLaDA3.0-Air-Preview combine vision-langage, raisonnement, programmation et appels d'outils ; LLaDA3.0-Live ajoute conversation vocale full-duplex et délégation asynchrone | Compté une seule fois pour la série Air/Live. Air-Preview est construit sur Ling-3.2-Air : il s'agit d'une adaptation spécialisée avec une architecture de décodage distincte, pas d'une nouvelle famille de base indépendante. Poids MIT annoncés pour Air-Preview ; checkpoints Live sous Apache-2.0 selon son dépôt. Le model card Air indique qu'aucun endpoint Inference Providers n'est déployé ; exécution locale exigeante ; non intégré |
| DR Tulu 2 | Ai2 | Agent de recherche approfondie 4B, entraîné par RL sur environnements de recherche simulés ; recherche multi-étapes, lecture de documents et synthèse ; 128K de contexte et jusqu'à 150 appels d'outils par trajectoire dans la documentation | Modèle spécialisé dérivé de Qwen3.5-4B, et non nouvelle famille généraliste. Apache 2.0 avec directives d'utilisation responsable Ai2. Il exige des outils de recherche et de terminal web ; son model card le déconseille pour le coding ouvert ou les usages agentiques sans rapport avec la recherche. Non intégré |
| FAR-1 | Amazon FAR | Modèle omni-modal natif pour la robotique et l'IA physique ; texte, images/vidéos, cartes de profondeur, masques de segmentation, poses de caméra et actions robot ; compréhension spatiale, géométrie, perception et génération visuelle pour world models | Modèle spécialisé de fondation robotique, 62B paramètres selon le rapport technique. Les résultats publiés sont ceux de l'équipe Amazon et ne constituent pas une validation indépendante. Ressources et conditions d'exécution à vérifier avant toute intégration ; aucune API gratuite permanente confirmée ; non intégré |

### Sources primaires

- Xing4.1-Flash — model card officielle : https://huggingface.co/XingChen-AGI/Xing4.1-Flash
- LLaDA3.0-Air-Preview — model card officielle : https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview
- LLaDA3.0-Live — dépôt officiel : https://github.com/inclusionAI/LLaDA3.0-Live
- DR Tulu 2 — annonce Ai2 : https://allenai.org/blog/dr-tulu2
- DR-Tulu2-4B — model card : https://huggingface.co/allenai/DR-Tulu2-4B
- FAR-1 — rapport technique Amazon : https://far.amazon/FAR_1_tech_report.pdf

### Déduplication et vérifications

- Xing4.1-Flash est compté comme une seule nouvelle famille ; les versions Xing4.1 ne sont pas séparées en plusieurs entrées.
- LLaDA3.0-Air et LLaDA3.0-Live sont regroupés dans une seule entrée spécialisée ; Air est construit sur Ling-3.2-Air, mais l'architecture diffusion par blocs et la série LLaDA apportent une fonction distincte. Ne pas recompter la base Ling.
- DR Tulu 2 est dérivé de Qwen3.5-4B et reste dans la catégorie spécialisée ; il n'est pas ajouté comme nouvelle famille généraliste.
- FAR-1 est une fondation multimodale orientée robotique, pas un chatbot généraliste.
- Qwen4 et Amazon Ergo ont été repérés dans les trackers de sorties mais ne sont pas ajoutés : Qwen4 appartient à la famille Qwen déjà présente, et Amazon Ergo figure déjà dans l'inventaire.
- Les annonces et résultats publiés par les équipes ne sont pas des tests indépendants réalisés par AI Universe.
- Aucun de ces modèles n'est connecté ou testé dans le Worker. Aucune dépense ni activation de service payant n'est autorisée.

### Compteur consolidé après cette vague

- 7 moteurs configurés dans le Worker.
- 67 familles/candidats supplémentaires consignés (66 précédents + Xing4.1).
- 13 modèles/outils spécialisés consignés séparément (10 précédents + LLaDA3.0 + DR Tulu 2 + FAR-1).
- Total documentaire : 87 entrées (7 + 67 + 13).
- 0 moteur de cette nouvelle vague activé ou testé dans le Worker.
- Il reste 13 entrées documentaires pour atteindre 100.

Ce total désigne des familles et modèles spécialisés documentés, pas 87 moteurs actifs ou hébergés gratuitement. Les variantes et dérivés ne sont pas artificiellement recomptés. Aucune intégration payante ni facturation n'est autorisée.



## Nouvelle vague de recherche — Fara1.5 et Hy-Nomas (1er janvier 2027)

Cette recherche ajoute deux familles spécialisées distinctes, utiles pour les capacités d'interaction avec des interfaces et de simulation vidéo interactive. Aucune nouvelle famille généraliste de conversation/code n'a été validée dans cette vague.

### Modèles spécialisés ajoutés

| Modèle spécialisé | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| Fara1.5 | Microsoft Research | Famille de Computer Use Agents en 4B, 9B et 27B ; boucle observe-réfléchis-agis à partir de captures d'écran, commandes souris/clavier et navigation web ; entraînement sur des tâches de navigateur réalistes | Les trois tailles sont regroupées en une entrée. Les poids sont annoncés sous licence MIT. Modèle spécialisé d'utilisation d'interface, pas un LLM généraliste indépendant ; construit sur Qwen3.5, déjà présent dans l'inventaire, donc ne compte pas comme nouvelle famille de base. Non intégré ni testé dans AI Universe |
| Hy-Nomas | Tencent | Modèle du monde vidéo interactif ; génère des segments vidéo successifs guidés par instructions textuelles et contrôle de caméra ; conserve l'historique pour permettre des interactions multi-tours et la cohérence du monde | Modèle spécialisé de génération vidéo/world model, pas un assistant généraliste. Poids et code publiés sous Apache-2.0 selon la model card ; l'inférence reste coûteuse en GPU et les ressources web démo nécessitent une infrastructure dédiée. Non intégré ni testé |

### Sources primaires

- Microsoft Research — Fara1.5 : https://www.microsoft.com/en-us/research/articles/fara1-5-computer-use-agent/
- Dépôt officiel Microsoft Fara : https://github.com/microsoft/fara
- Tencent — Hy-Nomas model card : https://huggingface.co/tencent/Hy-Nomas
- Article scientifique Hy-Nomas : https://arxiv.org/abs/2610.36729

### Déduplication et vérifications

- Fara1.5 est compté comme une seule famille spécialisée malgré les trois tailles 4B/9B/27B. Sa base Qwen3.5 n'est pas recomptée.
- Hy-Nomas est distinct de PAN 2, SeedWorld et Cosmos 3 : il se concentre sur la génération vidéo interactive segmentée et le contrôle de caméra au fil d'instructions successives.
- Ornith 1.0 a été retrouvé dans la recherche récente mais figure déjà dans l'inventaire ; il n'est pas ajouté une deuxième fois.
- K2 Horizon est déjà présent et n'est pas recompté.
- Aucun modèle de cette vague n'est connecté ou testé dans le Worker. Les poids téléchargeables ne signifient pas que l'inférence est gratuite : le calcul GPU et l'hébergement peuvent coûter de l'argent. Aucun service payant ni aucune facturation ne sont autorisés.

### Compteur consolidé après cette vague

- 7 moteurs configurés dans le Worker.
- 67 familles/candidats supplémentaires consignés.
- 15 modèles/outils spécialisés consignés séparément (13 précédents + Fara1.5 + Hy-Nomas).
- Total documentaire : 89 entrées (7 + 67 + 15).
- 0 moteur de cette nouvelle vague activé ou testé dans le Worker.
- Il reste 11 entrées documentaires pour atteindre 100.

Ce total désigne des familles et modèles spécialisés documentés, pas 89 moteurs actifs ou hébergés gratuitement. Les variantes et dérivés ne sont pas artificiellement recomptés. Aucune intégration payante ni facturation n'est autorisée.



## Nouvelle vague de recherche — Olmicro, SPECTER3 et MolmoWeb 2 (1er janvier 2027)

Cette vague ajoute une famille de modèles de langage de petite taille et deux modèles spécialisés complémentaires. Les tailles et checkpoints d'une même série sont regroupés en une seule entrée.

### Nouvelle famille candidate

| Famille | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| Olmicro | Ai2 (Allen Institute for AI) | Suite de cinq modèles de base ouverts de 275M à 2.7B paramètres ; publiée avec checkpoints intermédiaires, code d'entraînement et évaluations pour étudier l'apprentissage des modèles de langage avec des ressources modestes | Nouvelle famille de base, distincte des familles Ai2 déjà listées (Olmo, Molmo, Tulu). Ce sont des modèles de recherche pré-entraînés, pas des assistants conversationnels prêts à l'emploi ; post-entraînement et adaptation nécessaires selon le cas d'usage. Non intégré ni testé dans AI Universe |

### Modèles spécialisés ajoutés

| Modèle spécialisé | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| SPECTER3 | Ai2 / Semantic Scholar | Famille d'embeddings de recherche scientifique et de brevets ; recherche sémantique de passages et de documents, recommandation d'articles, rapprochement de publications et recherche de brevets ; quatre modèles de 270M à 4B, dont une variante late-interaction ; prise en charge de documents longs jusqu'à 32K tokens | Outil de représentation et de recherche vectorielle, pas un LLM conversationnel. Adaptation de modèles d'embedding existants (Harrier, Octen, Perplexity) ; les quatre tailles sont regroupées. Code, données et poids publiés ; non intégré |
| MolmoWeb 2 | Ai2 | Agents visuels de navigation web capables d'interpréter des captures d'écran, cliquer, saisir du texte, faire défiler des pages et réaliser des tâches de navigation longues ; modèles 2B, 4B et 27B avec poids, données, code d'entraînement et pipeline RL publiés | Modèle spécialisé de computer-use/web-agent, distinct de Molmo 2 et Molmo 3 par son objectif de navigation web et son entraînement RL dédié ; 2B construit sur Qwen3.5-2B, donc ne compte pas comme nouvelle famille de base. Le modèle 2B demande environ 8GB de mémoire GPU selon Ai2 ; non intégré ni testé |

### Sources primaires

- Ai2 — Introducing Olmicro : https://allenai.org/blog/olmicro
- Ai2 — SPECTER3 : https://allenai.org/blog/specter3
- Rapport technique SPECTER3 : https://allenai.org/papers/specter3
- Ai2 — MolmoWeb 2 : https://allenai.org/blog/molmoweb2

### Déduplication et vérifications

- Olmicro est compté comme une nouvelle famille candidate : suite de modèles de base Ai2 indépendante des lignées Olmo, Molmo et Tulu déjà inscrites.
- SPECTER3 est compté comme un outil spécialisé d'embeddings/recherche, pas comme une famille de chatbots. Ses quatre modèles et ses bases de départ ne sont pas comptés séparément.
- MolmoWeb 2 est ajouté en spécialité d'agent visuel web ; il ne remplace ni ne double compte Molmo 2/Molmo 3. Ses trois tailles et le checkpoint 2B sont regroupés.
- Les scores publiés par Ai2 sont des évaluations de l'organisation ; ils ne sont pas des tests indépendants réalisés par AI Universe.
- Aucun modèle de cette vague n'est connecté ou testé dans le Worker. Les poids ouverts n'impliquent pas une inférence gratuite : le matériel et l'hébergement peuvent avoir un coût. Aucune activation payante ni facturation n'est autorisée.

### Compteur consolidé après cette vague

- 7 moteurs configurés dans le Worker.
- 68 familles/candidats supplémentaires consignés (67 précédents + Olmicro).
- 17 modèles/outils spécialisés consignés séparément (15 précédents + SPECTER3 + MolmoWeb 2).
- Total documentaire : 92 entrées (7 + 68 + 17).
- 0 moteur de cette nouvelle vague activé ou testé dans le Worker.
- Il reste 8 entrées documentaires pour atteindre 100.

Ce total désigne des familles et modèles spécialisés documentés, pas 92 moteurs actifs ou hébergés gratuitement. Les variantes et dérivés ne sont pas artificiellement recomptés. Aucune intégration payante ni facturation n'est autorisée.



## Nouvelle vague de recherche — Clipstral, Granite Docling V2 et Unlimited-SVG (1er janvier 2027)

Trois modèles spécialisés supplémentaires sont retenus après vérification des annonces et dépôts officiels. Les variantes d'une même famille restent regroupées.

### Modèles spécialisés ajoutés

| Modèle spécialisé | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| Mistral Multimodal Embed (Clipstral) | Mistral AI | Encodeur multimodal de 1,24B qui projette images, vidéos et texte multilingue dans un espace commun de 1 024 dimensions ; recherche croisée texte-image/vidéo, classification zéro-shot, déduplication et curation de jeux de données | Modèle d'embeddings, pas un chatbot ni un générateur. Poids et code publiés sous Apache 2.0. Les résultats de benchmarks sont ceux de Mistral et doivent être testés indépendamment. Nécessite du calcul pour indexer et interroger les médias ; non intégré |
| Granite Docling V2 | IBM Research | Deux modèles vision-langage 500M et 2B qui convertissent une page de document en représentation structurée DocLang en préservant les éléments, positions et ordre de lecture ; extraction de tableaux, formules, code, images, titres et paragraphes | Outil de conversion documentaire, pas un moteur conversationnel. Construit à partir de bases Granite 4.0, déjà comptées ; les deux tailles sont regroupées dans une seule spécialité. Apache 2.0 ; non intégré ni testé |
| Unlimited-SVG | Baidu | Modèle multimodal image-vers-SVG qui transforme une image en dessin vectoriel structuré et éditable ; architecture MoE avec environ 0,5B paramètres actifs par token ; conçu pour produire de longs SVG | Générateur spécialisé, pas un assistant généraliste. Basé sur DeepSeek-OCR, déjà présent ; ne compte pas comme nouvelle famille de base. Dépôt et fiche de modèle indiquent MIT ; exécution locale exige environnement compatible et GPU. Non intégré ni testé |

### Sources primaires

- Mistral AI — annonce Clipstral : https://mistral.ai/news/mistral-multimodal-embed/
- Documentation Mistral — Clipstral : https://docs.mistral.ai/models/mistral-multimodal-embed
- IBM Research — Granite Docling V2 et modèles documentaires : https://research.ibm.com/blog/new-granite-models-help-agents-put-enterprise-documents-to-work
- Rapport technique Granite Docling V2 : https://arxiv.org/abs/2611.37727
- Baidu — dépôt officiel Unlimited-SVG : https://github.com/baidu/Unlimited-SVG
- Baidu — fiche de modèle : https://huggingface.co/baidu/Unlimited-SVG

### Déduplication et vérifications

- Clipstral est une spécialité d'embedding multimodal. Il n'est pas compté comme nouvelle famille conversationnelle.
- Granite Docling V2 est une spécialité de conversion documentaire au sein de l'écosystème Granite. Ses bases Granite 4.0 et ses variantes 500M/2B ne sont pas recomptées.
- Unlimited-SVG est une spécialité image-vers-vectoriel reposant sur DeepSeek-OCR. Il ne crée pas une nouvelle famille généraliste.
- LastKV-H3 a été repéré dans les sources de veille, mais n'est pas ajouté à ce total : les éléments trouvés décrivent surtout une méthode de cache et des démonstrations de génération vidéo ; une validation plus complète de la fiche du modèle et de ses poids est nécessaire avant de le compter.
- Aucun modèle de cette vague n'est connecté ou testé dans le Worker. Des poids téléchargeables ne signifient pas une inférence gratuite : le calcul GPU et l'hébergement peuvent coûter de l'argent. Aucun service payant ni aucune facturation ne sont autorisés.

### Compteur consolidé après cette vague

- 7 moteurs configurés dans le Worker.
- 68 familles/candidats supplémentaires consignés.
- 20 modèles/outils spécialisés consignés séparément (17 précédents + Clipstral + Granite Docling V2 + Unlimited-SVG).
- Total documentaire : 95 entrées (7 + 68 + 20).
- 0 moteur de cette nouvelle vague activé ou testé dans le Worker.
- Il reste 5 entrées documentaires pour atteindre 100.

Ce total désigne des familles et modèles spécialisés documentés, pas 95 moteurs actifs ou hébergés gratuitement. Les variantes et dérivés ne sont pas artificiellement recomptés. Aucune intégration payante ni facturation n'est autorisée.



## Nouvelle vague de recherche — FLUNG 8B, EKA-1, Chronos-3, MedGemma 2 et Sarvam-Prism (1er janvier 2027)

Cette vague complète le seuil documentaire de 100 entrées. Elle ajoute deux familles candidates généralistes et trois outils spécialisés. Les tailles, checkpoints et variantes d'une même famille restent regroupés.

### Nouvelles familles candidates

| Famille | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| FLUNG 8B | Black Forest Labs | Modèle de langage 7,9B (9B avec embeddings), entraîné depuis zéro avec une méthode de flow matching ; génération parallèle de blocs de tokens ; post-entraînement conversationnel ; capacités évaluées en mathématiques, code et suivi d'instructions | Première famille de langage de Black Forest Labs, distincte de ses modèles d'image FLUX. Licence CC BY-NC 4.0 : recherche non commerciale uniquement, explicitement non destinée à la production commerciale. Donc à exclure d'une version commerciale du jeu. Non intégré ni testé |
| EKA-1 | Soket AI / Project EKA, soutenu par IndiaAI Mission | Modèle hybride de 26,3B paramètres, 3,6B actifs, spécialisé en mathématiques, code et raisonnement ; architecture RASLNet combinant Mamba-2, MoE latent et Multi-Latent Attention ; contexte 64K ; tokenizer multilingue orienté langues indiennes | Famille distincte. Licence Apache 2.0 selon la model card. Le modèle a surtout subi un fine-tuning supervisé, pas de RL ; la fiche signale des limites de suivi d'instructions et recommande de vérifier le code généré. Checkpoint lourd (52,6 GB BF16) ; non intégré ni testé |

### Modèles spécialisés ajoutés

| Modèle spécialisé | Organisation | Capacités documentées | Limites et statut |
|---|---|---|---|
| Chronos-3 | Amazon Science | Prévision probabiliste de séries temporelles univariées et multivariées, avec covariables et contexte textuel ; cinq tailles de 25M à 1,5B ; jusqu'à 32K pas de contexte | Modèle de prévision, pas un chatbot. Les cinq tailles sont regroupées ; les résultats de benchmarks mentionnés sont ceux publiés par Amazon. Code et poids publiés dans le dépôt officiel ; non intégré |
| MedGemma 2 | Google Research | Modèles multimodaux spécialisés pour applications de recherche en santé ; compréhension de textes et images médicales, audio clinique sur E4B, appels d'outils, génération de code et extraction de données structurées ; variantes E4B et 26B MoE regroupées | Spécialiste médical construit sur l'architecture Gemma 4 déjà présente : ne compte pas comme nouvelle famille de base. Conditions HAI-DEF spécifiques, validation clinique et adaptation nécessaires ; ne pas utiliser pour des décisions cliniques. Non intégré ni testé |
| Sarvam-Prism | Sarvam AI | Modèle de décision qui évalue des options prédéfinies et renvoie des probabilités pour les choix, questions oui/non et scores ; utile pour classer, router et scorer des décisions sans générer de texte ; prend en charge plusieurs langues indiennes et l'anglais | Outil de scoring, pas un chatbot généraliste. Basé sur Sarvam-105B, mais spécialisé par une tête de décision et une méthode d'inférence dédiée ; poids et code sous Apache 2.0. Exige environ 120 GB de mémoire GPU FP8 (classe B200/H200) selon sa fiche ; non intégré |

### Sources primaires

- Black Forest Labs — fiche FLUNG 8B : https://huggingface.co/black-forest-labs/flung-8b
- Article FLUNG : https://arxiv.org/abs/2612.06003
- Soket AI — fiche EKA-1 : https://huggingface.co/soketlabs/EKA-1
- Soket AI — rapport technique : https://soket.ai/reports/eka-1-technical-report.pdf
- Amazon Science — Chronos-3 : https://www.amazon.science/blog/introducing-chronos-3-steering-forecasts-with-natural-language
- Dépôt officiel Chronos : https://github.com/amazon-science/chronos-forecasting
- Google Research — MedGemma 2 : https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/
- Google — fiche MedGemma 2 : https://huggingface.co/google/medgemma-2-E4B-it
- Sarvam AI — fiche Sarvam-Prism : https://huggingface.co/sarvamai/prism

### Déduplication et vérifications

- FLUNG 8B est une nouvelle famille de langage entraînée depuis zéro ; son statut non commercial est explicitement signalé. Les embeddings et variantes de quantification ne sont pas recomptés.
- EKA-1 est une nouvelle famille candidate orientée mathématiques/code/raisonnement. Les conversions GGUF et quantifications ne sont pas comptées séparément.
- Chronos-3 est une nouvelle spécialité de prévision de séries temporelles ; les cinq tailles ne sont comptées qu'une fois.
- MedGemma 2 est ajouté uniquement comme spécialité santé. Ses modèles E4B et 26B dérivent de Gemma 4, déjà présente, et ne sont donc pas comptés comme famille généraliste supplémentaire.
- Sarvam-Prism est ajouté comme outil de décision probabiliste. Il ne génère pas de texte et ne doit pas être présenté comme un assistant conversationnel.
- Qwen4 a été repéré dans les sources de veille, mais n'est pas ajouté car la famille Qwen est déjà représentée dans l'inventaire ; ses nouvelles versions ne sont pas comptées comme familles indépendantes.
- Aucun modèle de cette vague n'est connecté ou testé dans le Worker. Les poids ouverts ne rendent pas l'inférence gratuite : le matériel et l'hébergement peuvent coûter de l'argent. FLUNG ne peut pas être utilisé pour une version commerciale sous sa licence actuelle. Aucune activation payante ni facturation ne sont autorisées.

### Compteur consolidé — seuil documentaire atteint

- 7 moteurs configurés dans le Worker.
- 70 familles/candidats supplémentaires consignés (68 précédents + FLUNG 8B + EKA-1).
- 23 modèles/outils spécialisés consignés séparément (20 précédents + Chronos-3 + MedGemma 2 + Sarvam-Prism).
- Total documentaire : 100 entrées (7 + 70 + 23).
- 0 moteur de cette nouvelle vague activé ou testé dans le Worker.
- Objectif documentaire de 100 atteint ; l'intégration, les tests de qualité, la compatibilité et le coût d'inférence restent à faire.

Ce total désigne 100 familles et modèles spécialisés documentés, pas 100 moteurs actifs, indépendants ou hébergés gratuitement. Les variantes et dérivés ne sont pas artificiellement recomptés. Aucune intégration payante ni facturation n'est autorisée.


## Mise à jour du registre — 2 janvier 2027

Trois modèles spécialisés supplémentaires ont été repérés dans le catalogue officiel Cloudflare et ajoutés au registre Worker en statut candidat, sans routage automatique ni appel d'inférence :

| Modèle | Identifiant | Fonction | État |
|---|---|---|---|
| Moondream 3.1 9B A2B | `@cf/moondream/moondream3.1-9B-A2B` | Compréhension d'images, questions visuelles et détection | Candidat spécialisé, non testé |
| Whisper Large V3 Turbo | `@cf/openai/whisper-large-v3-turbo` | Transcription audio et traduction vocale | Candidat spécialisé, adaptateur audio requis |
| Qwen3 Embedding 0.6B | `@cf/qwen/qwen3-embedding-0.6b` | Embeddings pour recherche sémantique et classement | Candidat spécialisé, non conversationnel |

Ces entrées ne sont pas comptées comme moteurs de chat généralistes. Aucun appel n'a été lancé et aucun statut « actif » ou « gratuit testé » n'est revendiqué. La disponibilité catalogue ne garantit ni le quota restant du compte ni une réponse réussie depuis le Worker.

Sources officielles :
- https://developers.cloudflare.com/workers-ai/models/moondream3.1-9B-A2B/
- https://developers.cloudflare.com/workers-ai/models/whisper-large-v3-turbo/
- https://developers.cloudflare.com/workers-ai/models/qwen3-embedding-0.6b/
- https://developers.cloudflare.com/workers-ai/platform/pricing/



## Mise à jour de veille — 2 janvier 2027 : fournisseurs externes et comptage

### Catalogue externe : signal de recherche, pas preuve d'intégrabilité

Un annuaire tiers de veille, vérifié le 1er janvier 2027, recense 53 fournisseurs et 386 références de modèles. Sa catégorie « gratuit » mélange plusieurs réalités : quota gratuit récurrent, promotion temporaire, crédits d'essai, accès conditionné à une carte bancaire, compte fournisseur ou clé API. Ces références ne sont donc pas ajoutées automatiquement au compteur AI Universe.

Décision :
- ne pas intégrer une entrée uniquement parce qu'un annuaire l'étiquette « free » ;
- écarter les crédits d'essai, promotions temporaires et offres nécessitant une carte bancaire du socle durable à 0 € ;
- exiger une documentation officielle du fournisseur, les limites et conditions applicables, l'accès autorisé, un adaptateur compatible et un test réel réussi ;
- ne demander aucune clé API, aucun jeton ni secret dans le chat ;
- ne pas créer de compte fournisseur externe ni activer un service payant pour ce travail.

Sources de veille :
- https://freeinference.dev/
- https://freeinference.dev/free-inference-api/
- https://github.com/surendranb/free-inference

### Confirmation du candidat de programmation prioritaire

La fiche officielle Cloudflare confirme que `@cf/qwen/qwen2.5-coder-32b-instruct` est un modèle de génération de texte orienté code, hébergé sur Cloudflare Workers AI. La tarification publiée est de 0,66 $ par million de tokens en entrée et 1,00 $ par million de tokens en sortie. Il peut consommer l'allocation gratuite quotidienne de 10 000 Neurons, mais ce n'est pas un accès illimité ni une absence de consommation de quota.

Le modèle reste donc candidat sélectionnable, mais non testé depuis AI Universe. Aucun appel n'est lancé dans cette mise à jour afin de préserver le quota.

Sources officielles :
- https://developers.cloudflare.com/workers-ai/models/qwen2.5-coder-32b-instruct/
- https://developers.cloudflare.com/workers-ai/platform/pricing/

### Correction du périmètre de l'inventaire

Les trois modèles spécialisés ajoutés au registre le 2 janvier (Moondream 3.1, Whisper Large V3 Turbo et Qwen3 Embedding 0.6B) portent le total documentaire de 100 à **103 entrées** selon la convention de l'inventaire :
- 7 moteurs initiaux configurés ;
- 70 familles/candidats supplémentaires documentés ;
- 26 outils spécialisés documentés (23 précédents + 3 ajouts du 2 janvier).

Ce total est un inventaire de recherche, pas un nombre de moteurs gratuits, hébergés, connectés ou actifs. Les 3 ajouts du 2 janvier sont des spécialistes, pas trois nouveaux chatbots généralistes. Le jalon documentaire initial de 100 est donc dépassé, mais l'objectif de 100 moteurs conversationnels indépendants et opérationnels n'est pas atteint.

### État opérationnel conservé

- 7 identifiants initiaux dans le groupe de moteurs de base.
- 5 identifiants supplémentaires routables en sélection manuelle, en attente d'un appel réel réussi.
- 12 identifiants sélectionnables au total ; GPT-OSS 120B est une variante de la famille GPT-OSS déjà représentée par le 20B.
- 0 nouveau candidat déclaré actif-vérifié.
- Aucun test d'inférence, achat, abonnement ou changement de facturation dans cette mise à jour.


## Mise à jour conformité — endpoints d'essai NVIDIA (2 janvier 2027)

Le catalogue NVIDIA affiche certains modèles de programmation avec la mention « Free Endpoint », dont MiniMax M3.1 Flash, Nemotron 3.5 Super VL et Laguna XS 2.1. Ce statut ne signifie ni accès sans condition, ni autorisation de servir une application publique en production.

Les conditions officielles NVIDIA API Trial Terms réservent l'acceptation de l'accord aux personnes majeures selon la loi du pays d'utilisation. La FAQ NVIDIA précise que l'accès Developer Program est destiné au prototypage, à la recherche, au développement et aux tests ; l'utilisation en production qui sert des utilisateurs finaux requiert une licence NVIDIA AI Enterprise.

Conséquence : ces endpoints restent uniquement dans la veille documentaire et sont exclus du routage AI Universe. Aucun compte d'essai, aucune clé API et aucun appel NVIDIA ne sont créés ou demandés.

Sources :
- Conditions officielles : https://assets.ngc.nvidia.com/products/api-catalog/legal/NVIDIA%20API%20Trial%20Terms%20of%20Service.pdf
- FAQ officielle NIM : https://docs.api.nvidia.com/nim/docs/product
- Catalogue NVIDIA des modèles de programmation : https://build.nvidia.com/models?q=coding

