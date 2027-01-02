# Protocole de collaboration multi-IA — AI Universe

Date : 2027-01-02

## Objectif

Permettre à AI Universe de faire travailler plusieurs moteurs configurés sur une même demande, de confronter leurs réponses et de restituer les contributions séparément. Le protocole ne doit jamais présenter une réponse simulée comme une réponse réellement produite par un moteur.

## Modes disponibles dans la page AI Universe

### 1. Moteur individuel

- L'interface transmet l'identifiant du moteur sélectionné dans `modelId`.
- Le Worker valide cet identifiant par rapport à `DIRECT_CHAT_MODELS`.
- Le Worker appelle uniquement ce moteur via le binding Cloudflare Workers AI.
- La réponse indique le nom du moteur qui a réellement répondu.
- En cas d'échec, l'interface affiche l'erreur ; elle ne fabrique pas de réponse.

### 2. Collaboration — deux moteurs

- Gemma 4 reçoit la demande initiale et le contexte.
- GLM-4.7-Flash reçoit la demande, le contexte et la première réponse pour produire une analyse indépendante.
- Le Worker renvoie les deux contributions séparément.
- Si le premier moteur échoue, le Worker peut essayer un autre moteur déjà configuré ; les erreurs de quota arrêtent immédiatement les tentatives afin de ne pas gaspiller davantage de requêtes.

### 3. Conseil des 7

- Le mode réutilise les deux contributions de base (Gemma et GLM).
- Les cinq moteurs Cloudflare supplémentaires configurés reçoivent ensuite une mission de relecture et d'avis complémentaire.
- Les réponses réussies sont affichées individuellement avec le nom du moteur.
- Les échecs sont signalés dans un avertissement ; une absence de réponse ne doit jamais être interprétée comme un accord.
- Ce mode peut consommer jusqu'à sept appels de modèles par demande et doit être utilisé avec prudence lorsque le quota gratuit est limité.

## Règles de vérité et de qualité

1. Un moteur n'est déclaré « actif et vérifié » qu'après un appel réel réussi.
2. « Configuré » ou « sélectionnable » ne signifie pas « disponible maintenant ».
3. Chaque contribution doit être attribuée au moteur réellement appelé.
4. Ne jamais inventer une réponse de modèle en cas d'erreur, de quota épuisé ou de délai dépassé.
5. Les désaccords doivent être conservés et rendus visibles ; le nombre de réponses concordantes ne prouve pas qu'une affirmation est vraie.
6. La synthèse doit séparer : faits confirmés, points de convergence, désaccords, incertitudes et prochaines vérifications.
7. Les profils spécialisés sont des consignes de rôle, pas des moteurs supplémentaires.
8. GPT-6 dans ChatGPT n'est pas un moteur connecté au Worker. Il ne faut pas afficher GPT-6 comme participant réel tant qu'une intégration autorisée et fonctionnelle n'existe pas.
9. Aucun fournisseur payant, compte payant, basculement payant ou clé secrète fournie par l'utilisateur ne doit être nécessaire dans la configuration à 0 €.

## État technique constaté

- La page `ai-universe.html` transmet `aiMode` et expose les modes individuel, collaboration et Conseil des 7.
- Le Worker possède les chemins de routage correspondants.
- Le registre contient sept moteurs principaux sélectionnables et quatre candidats supplémentaires en attente de tests.
- Le dernier lot de tests du 2 janvier 2027 a validé 0 appel sur 4 candidats ; le premier a été bloqué par le quota gratuit Cloudflare. Les trois autres n'ont pas été lancés.
- Le statut du Worker « prêt » confirme la présence du binding Workers AI, pas la disponibilité du quota ni la réussite de chaque modèle.

## Procédure de validation à la prochaine fenêtre de quota

1. Tester un seul moteur principal avec une demande courte.
2. Enregistrer le statut HTTP, le nom du modèle, la latence et la présence d'une réponse non vide.
3. Tester le second moteur principal séparément.
4. Tester le mode Collaboration à deux moteurs.
5. Tester le Conseil des 7 seulement si les appels précédents réussissent et que le quota disponible le permet.
6. Enregistrer les résultats réels dans le registre ; ne promouvoir que les moteurs ayant passé les tests.
7. En cas de quota atteint, arrêter les tests et attendre la prochaine fenêtre gratuite.

## Résultat attendu

Une conversation AI Universe traçable, dans laquelle chaque message est relié à un appel réel et où les échecs, les désaccords et les limites de quota sont explicitement signalés.
