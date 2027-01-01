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
3. Classer les 93 entrées supplémentaires, une par une, selon : modèle de conversation, modèle de code, vision/audio/embedding, outil spécialisé, poids ouverts nécessitant un hébergement, ou bloqué/pay ant/licence incompatible/accès non vérifié.
4. Pour chaque entrée, donner fournisseur, identifiant exact, tâche, adaptateur, licence, accès gratuit vérifié, contraintes de matériel/quota et prochaine action.
5. Vérifier les modèles réellement compatibles avec Workers AI Free à 0 €. Ne pas supposer qu'un modèle est gratuit parce que ses poids sont ouverts.
6. Proposer des adaptateurs et un routeur multi-modèles séparant chat, code, vision, audio, recherche, documents et prévision.
7. Prioriser les modèles généralistes et code compatibles à 0 €, puis les spécialistes compatibles.
8. Définir les tests : appel réel, latence, erreurs, quota, qualité, sécurité, licence et non-régression.
9. Recommander précisément les prochains branchements. Aucun candidat ne passe en production sans vérification de coût et compatibilité.

## Contraintes obligatoires

- Budget strict : 0 €. Ne jamais activer facturation, modèle payant ou repli payant.
- Ne demander aucune clé API ou aucun secret dans le chat.
- Ne pas contourner les conditions d'âge des fournisseurs.
- Ne pas modifier le moteur du jeu pendant cet audit.
- Ne pas prétendre que les 93 modèles sont déjà intégrés ou actifs.
- Les profils d'agents ne sont pas des modèles supplémentaires.
- Distinguer faits prouvés, hypothèses et points à vérifier.

## Format attendu

Rapport en français : résumé de faisabilité, tableau des 93 entrées, modèles intégrables en premier, architecture et fichiers à modifier, tests et garde-fous, désaccords/arbitrage, tâches ordonnées.

## Relance

Cette mise à jour sert à relancer le workflow GitHub Actions sur push. Exécuter l'audit avec les sept moteurs configurés, puis enregistrer les résultats et les erreurs réelles dans `ai-universe-reports/last-review.md`. Ne pas considérer le simple déclenchement du workflow comme un déploiement des 93 modèles.
