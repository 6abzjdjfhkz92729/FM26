Mission prioritaire : audit technique de FM26 par les sept moteurs Cloudflare Workers AI, avec le conseil AI Universe désormais structuré en 193 profils d'agents spécialisés.

Composition du conseil :
- 193 profils d'agents spécialisés définis dans ai-universe-worker/src/index.js : les 100 profils précédents sont conservés et 93 agents supplémentaires sont ajoutés.
- Parmi les 93 nouveaux agents, 65 sont spécialisés en programmation, donc le minimum demandé de 50 est dépassé.
- Les 193 agents sont répartis entre les sept moteurs Cloudflare configurés ; les nouveaux profils sont distribués en 7 cellules de 13 à 14 agents.
- Les profils ont chacun un nom, une mission et une spécialité distincts, mais ne sont pas 193 modèles indépendants : ils sont orchestrés par sept moteurs. Ne jamais les présenter comme 193 fournisseurs ou 193 processus indépendants.
- Les sept moteurs sont configurés, mais chaque réponse doit être confirmée par le résultat réel de l'appel. Indiquer clairement les moteurs qui répondent, échouent ou ne sont pas sollicités.
- Aucun fournisseur payant ni bascule payante. Respecter les quotas gratuits et arrêter proprement en cas de quota atteint.

Priorités d'audit :
- Architecture JavaScript, dépendances, erreurs d'exécution et cohérence des états.
- Moteur de match, règles arbitrales, remplacements, tactiques et déterminisme.
- Sauvegardes, migrations, sécurité, confidentialité et gestion des erreurs.
- Performance, compatibilité mobile Safari, accessibilité et tests automatisés.
- Inbox, transferts, joueurs, conférences de presse et réactions des supporters.

Méthode :
- Gemma formule une analyse technique.
- GLM critique les affirmations fragiles et propose une synthèse révisée.
- Les cinq autres moteurs donnent chacun une lecture indépendante sur le même lot.
- Chaque cellule utilise les sièges qui correspondent au code transmis ; éviter les réponses artificiellement séparées pour chaque siège si les preuves ne le justifient pas.
- Pour chaque problème : gravité, fichier/fonction, preuve, conséquence pour le joueur, correction minimale et test de non-régression.
- Produire une synthèse avec accords, désaccords, risques et cinq améliorations classées par priorité.
- Ne modifier aucun fichier du jeu et ne prétendre à aucun test exécuté.
- Répondre en français.
