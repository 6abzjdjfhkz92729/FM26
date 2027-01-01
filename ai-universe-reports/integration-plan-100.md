# AI Universe — plan technique d'intégration des 100 entrées

Date : 1er janvier 2027  
Inventaire de référence : [100-model-engine-research.md](./100-model-engine-research.md)

## 1. Règle de vérité du registre

Le nombre « 100 » désigne un inventaire documentaire de familles et d'outils distincts. Il ne désigne pas 100 moteurs actifs, hébergés ou gratuits.

Chaque entrée doit porter un statut explicite, sans déduction automatique :

- `documented` : existence et rôle documentés dans l'inventaire.
- `catalogue` : identifiant présent dans le catalogue du fournisseur.
- `free-eligible` : conditions d'accès gratuit vérifiées, sans moyen de paiement requis.
- `configured` : identifiant et adaptateur présents dans le Worker.
- `call-tested` : appel réel réussi depuis l'environnement AI Universe.
- `active` : disponible dans le routage normal après test.
- `blocked` : accès, licence, âge, coût, matériel ou compatibilité empêchent l'activation.
- `needs-hosting` : poids ouverts, mais serveur/matériel d'inférence requis.

Un modèle ne passe jamais à `active` simplement parce que sa fiche ou ses poids existent.

## 2. État de départ vérifié dans le Worker

Le Worker possède sept identifiants Cloudflare configurés. Cela confirme une configuration dans le code, pas un test récent réussi de chacun.

| Moteur | Identifiant | Statut initial | Rôle |
|---|---|---|---|
| Gemma 4 26B A4B | `@cf/google/gemma-4-26b-a4b-it` | `configured` | Généraliste |
| GLM-4.7-Flash | `@cf/zai-org/glm-4.7-flash` | `configured` | Généraliste / code |
| Qwen3.8 27B | `@cf/qwen/qwen3.8-27b` | `configured` | Généraliste / code |
| GPT-OSS 20B | `@cf/openai/gpt-oss-20b` | `configured` | Raisonnement / code |
| Granite 4.0 H Micro | `@cf/ibm-granite/granite-4.0-h-micro` | `configured` | Généraliste / entreprise |
| Llama 3.3 70B | `@cf/meta/llama-3.3-70b-instruct-fp8-fast` | `configured` | Généraliste |
| Mistral Small 3.1 24B | `@cf/mistralai/mistral-small-3.1-24b-instruct` | `configured` | Généraliste / code |

Le Worker utilise actuellement deux moteurs principaux puis, si l'option correspondante est activée, cinq moteurs supplémentaires. Les 193 profils spécialisés sont des configurations de rôle et ne sont pas 193 modèles indépendants.

## 3. Première vague d'intégration à étudier

Les candidats ci-dessous sont déjà identifiés dans le catalogue Cloudflare. Leur présence dans ce tableau n'affirme ni que le tarif est admissible, ni que l'appel fonctionne dans notre compte. Chaque identifiant doit être vérifié avant toute activation.

| Priorité | Identifiant | Usage attendu | Contrôle obligatoire |
|---|---|---|---|
| P0 | `@cf/qwen/qwen2.5-coder-32b-instruct` | Relecture et génération de code | Tarif/quota, disponibilité, appel court |
| P0 | `@cf/openai/gpt-oss-120b` | Raisonnement et code | Tarif/quota, disponibilité, mémoire/limites |
| P1 | `@cf/meta/llama-4-scout-17b-16e-instruct` | Généraliste multimodal | Tarif/quota et format d'entrée |
| P1 | `@cf/meta/llama-3.2-11b-vision-instruct` | Analyse de captures d'écran | Adaptateur vision et tarif |
| P1 | `@cf/aisingapore/gemma-sea-lion-v4-27b-it` | Multilingue | Tarif/quota et langues |
| P2 | `@cf/meta/llama-guard-3-8b` | Contrôle de sécurité | Adaptateur de classification |
| P2 | `@cf/cloudflare/clairic` | Extraction / calcul structuré | Schéma d'entrée-sortie et accès preview |
| P2 | `@cf/cloudflare/clairic-flash` | Décisions structurées rapides | Schéma et accès preview |
| P2 | `@cf/cloudflare/clef` | Décision multimodale | Schéma et accès preview |
| P2 | `@cf/cloudflare/clef-2` | Décision multimodale | Schéma et accès preview |
| P2 | `@cf/cloudflare/clef-flash` | Décision multimodale rapide | Schéma et accès preview |
| P2 | `@cf/cloudflare/clef-omni` | Entrées multimodales | Schéma et accès preview |
| P2 | `@cf/daily-co/phonellm-mini-alpha-2` | Voix | Compatibilité audio et tarif |
| P2 | `@cf/mistral/mistral-7b-instruct-v0.2-lora` | Chat léger | Tarif exact à confirmer |

Les candidats P2 ne doivent pas être branchés au routeur de chat générique : classification, décision structurée et voix nécessitent des adaptateurs dédiés.

## 4. Architecture d'intégration visée

### A. Registre central

Chaque entrée du registre doit contenir au minimum :

- identifiant stable interne ;
- nom et famille du modèle ;
- fournisseur et identifiant fournisseur ;
- catégorie de tâche (chat, code, vision, audio, embedding, recherche, prévision, décision, document, computer-use) ;
- capacités d'entrée et de sortie ;
- licence et restrictions ;
- mode d'hébergement (Workers AI, API externe autorisée, auto-hébergé, outil spécialisé) ;
- statut gratuit vérifié ;
- statut de test ;
- limites, quota et date de dernière vérification.

### B. Adaptateurs par tâche

Ne pas imposer une interface « chat » à tous les modèles. Prévoir des adaptateurs séparés :

1. `chat` : messages texte et génération ;
2. `code` : analyse, patchs, tests et revue de code ;
3. `vision` : images et captures d'écran ;
4. `audio` : transcription ou synthèse ;
5. `embedding-search` : vectorisation et recherche ;
6. `document` : extraction de documents ;
7. `forecast` : séries temporelles ;
8. `decision` : classement et scores structurés ;
9. `computer-use` : actions d'interface sous contrôle strict.

### C. Orchestrateur collaboratif

L'orchestrateur sélectionne seulement les moteurs compatibles avec la tâche et le statut d'accès. Il doit :

- limiter le nombre d'appels parallèles ;
- appliquer un plafond de consommation ;
- respecter les limites par fournisseur ;
- collecter les erreurs et délais ;
- éviter les appels redondants ;
- demander une synthèse critique à un moteur de contrôle lorsque cela est pertinent ;
- conserver la provenance de chaque réponse ;
- ne jamais router vers un moteur `blocked`, `needs-hosting` ou non testé.

## 5. Contraintes non négociables

- Budget fournisseur : 0 €. Ne pas activer de facturation, de crédits payants ou de bascule payante.
- Ne pas ajouter de clé API, jeton ou secret au dépôt, au frontend ou aux journaux.
- Ne pas proposer de fournisseur dont les conditions d'âge ne permettent pas l'utilisation.
- Ne pas employer un modèle sous licence incompatible avec l'usage prévu du jeu. FLUNG 8B, par exemple, est signalé non commercial dans l'inventaire et ne doit pas être utilisé dans une version commerciale.
- Les poids ouverts ne sont pas une API gratuite : l'auto-hébergement nécessite du matériel et de l'énergie.
- Les modèles spécialisés de santé, de décision ou de navigation ne doivent pas être présentés comme des assistants généralistes.

## 6. Séquence de livraison

1. **Inventaire runtime** : transformer les 100 entrées documentaires en registre machine lisible et attribuer un statut à chacune.
2. **Tests de base** : vérifier les sept identifiants déjà configurés, un par un, avec une requête courte et un contrôle du quota.
3. **Vague Cloudflare P0** : vérifier le tarif et la disponibilité, puis tester Qwen2.5-Coder et GPT-OSS 120B sans modifier les routes de production avant succès.
4. **Adaptateurs spécialisés** : ajouter les outils vision, sécurité, audio, embeddings et documents seulement après validation de leurs schémas.
5. **Hébergement local** : évaluer séparément les modèles à poids ouverts ; ne les compter comme disponibles qu'après installation et test sur une machine identifiée.
6. **Orchestration** : activer le routage multi-moteur progressivement, avec limites de coût et journalisation.
7. **Validation** : comparer les réponses sur un jeu de tâches de code et de football, mesurer qualité, latence, erreurs et consommation.

## 7. Critères d'acceptation

Une entrée ne sera annoncée comme intégrée que si :

- son identifiant et son adaptateur sont enregistrés ;
- son accès gratuit et ses conditions d'usage sont confirmés ;
- un appel réel réussit depuis le Worker ou l'hôte désigné ;
- les erreurs et limites sont gérées ;
- elle apparaît avec son vrai statut dans le tableau de bord.

**État initial de ce plan :** 7 identifiants configurés ; tests récents à confirmer ; aucun des 93 autres éléments n'est déclaré actif par ce document.
