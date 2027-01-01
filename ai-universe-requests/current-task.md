# Mission AI Universe — intégrer les 93 modèles restants

Objectif : préparer une intégration réelle, progressive et vérifiable des 93 entrées supplémentaires du catalogue de 100 moteurs IA dans AI Universe, sans casser le jeu FM26.

## Mandat des sept moteurs configurés

Les sept moteurs Cloudflare Workers AI configurés dans le Worker doivent contribuer à l'analyse de chaque lot transmis par le workflow :
1. Gemma 4 26B A4B — architecture et synthèse initiale.
2. GLM-4.7-Flash — critique technique et contre-vérification.
3. Qwen3.8 27B — compatibilité, code et orchestration.
4. GPT-OSS 20B — architecture, code et résilience.
5. Granite 4.0 H Micro — tests, qualité et cohérence des données.
6. Llama 3.3 70B — logique, sécurité et intégration.
7. Mistral Small 3.1 24B — UX, priorisation et expérience du jeu.

IMPORTANT : les sept moteurs ne sont pas réputés avoir répondu tant que le Worker ne renvoie pas leur contribution réelle. Signaler individuellement les réponses manquantes et erreurs. Ne pas inventer de débat ou de résultat.

## Travail demandé aux sept moteurs

1. Lire le catalogue complet `ai-universe-reports/100-model-engine-research.md` et le plan `ai-universe-reports/integration-plan-100.md`.
2. Examiner l'architecture actuelle dans `ai-universe-worker/src/index.js`, `wrangler.jsonc`, les workflows et les fichiers de connexion du jeu.
3. Classer les 93 entrées supplémentaires, une par une, selon :
   - modèle de conversation directement intégrable ;
   - modèle de code ;
   - vision / audio / embedding ;
   - outil spécialisé (documents, recherche, prévision, décision, computer-use) ;
   - poids ouverts nécessitant un hébergement ;
   - bloqué / payant / licence incompatible / accès non vérifié.
4. Pour chaque entrée, donner fournisseur, identifiant exact si disponible, tâche, adaptateur nécessaire, licence, accès gratuit vérifié ou non, contraintes de matériel/quota et prochaine action.
5. Identifier toutes les entrées réellement compatibles avec Workers AI Free à 0 € et vérifier les identifiants avant de proposer un branchement. Ne pas supposer qu'un modèle est gratuit parce que ses poids sont ouverts.
6. Proposer une architecture d'adaptateurs et un routeur multi-modèles qui ne mélange pas chat, code, vision, audio, recherche, documents et prévision.
7. Concevoir une intégration par vagues : priorité aux modèles de code et généralistes compatibles à 0 €, puis spécialistes compatibles, puis hébergement local seulement si une machine adéquate est identifiée.
8. Définir les tests nécessaires : appel réel, latence, erreurs, quota, qualité, sécurité, licence et non-régression.
9. Recommander précisément quels modèles brancher ensuite et quels modèles exclure. Aucun appel de modèle candidat ne doit être ajouté en production sans vérification de coût et de compatibilité.

## Contraintes obligatoires

- Budget strict : 0 €. Ne jamais activer de facturation, de modèle payant ou de repli payant.
- Ne demander aucune clé API ou aucun secret dans le chat. Ne jamais exposer de secrets.
- Ne pas contourner les conditions d'âge des fournisseurs.
- Ne pas modifier le moteur du jeu pendant cet audit ; produire des recommandations et des changements minimaux séparés.
- Ne pas prétendre que les 93 modèles sont déjà intégrés ou actifs.
- Les sept moteurs configurés sont des moteurs, les profils d'agents ne sont pas des modèles supplémentaires.
- Distinguer clairement les faits prouvés, les hypothèses et les points à vérifier.

## Format de sortie attendu

Rapport structuré en français :
A. Résumé exécutif et verdict de faisabilité à 0 €.
B. Tableau des 93 entrées, avec statut et voie d'intégration.
C. Liste priorisée des moteurs réellement intégrables en premier.
D. Architecture technique proposée et fichiers à modifier.
E. Plan de tests et garde-fous de coût.
F. Désaccords entre moteurs et arbitrage argumenté.
G. Tâches concrètes, ordonnées, pour la prochaine phase.

Ne modifiez aucun fichier du jeu et n'annoncez aucun test comme réussi sans preuve d'exécution.