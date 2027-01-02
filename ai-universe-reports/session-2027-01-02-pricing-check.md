# AI Universe — contrôle de démarrage du 2 janvier 2027

## État de départ

- Inventaire documentaire : 100 entrées dans le rapport maître.
- Moteurs configurés dans le Worker : 7.
- Moteurs récemment validés par un appel réussi : 0 selon le registre actuellement publié.
- Candidats Cloudflare supplémentaires recensés : 14, non testés.
- Profils d'agents : 193 ; ce sont des rôles et non des moteurs indépendants.

Le compteur de déploiement reste donc **7/100 configurés**, et non 7/100 testés ou actifs. Aucun candidat n'est promu automatiquement.

## Contrôle tarifaire officiel des deux candidats prioritaires

Consultation des fiches officielles Cloudflare Workers AI :

| Modèle | Identifiant | Prix affiché | Statut pour AI Universe |
|---|---|---:|---|
| Qwen2.5-Coder 32B | `@cf/qwen/qwen2.5-coder-32b-instruct` | 0,66 $ / million de tokens entrants ; 1,00 $ / million de tokens sortants | Candidat catalogue ; quota gratuit partagé seulement ; appel Worker non testé |
| GPT-OSS 120B | `@cf/openai/gpt-oss-120b` | 0,35 $ / million de tokens entrants ; 0,75 $ / million de tokens sortants | Candidat catalogue ; quota gratuit partagé seulement ; appel Worker non testé |

Workers AI Free comprend une allocation globale de 10 000 Neurons par jour, partagée entre tous les modèles et les appels du compte. Au-delà, les requêtes échouent sur le plan gratuit ; elles ne doivent pas être considérées comme illimitées ni basculer vers un plan payant.

Correction de calcul : en consacrant théoriquement les 10 000 Neurons uniquement à la sortie, le tarif publié (90 909 Neurons par million de tokens de sortie pour Qwen2.5-Coder, 68 182 pour GPT-OSS 120B) correspond à environ **110 000 tokens** pour Qwen2.5-Coder ou **146 700 tokens** pour GPT-OSS 120B. Ce sont des plafonds théoriques, pas une capacité garantie : les tokens entrants utilisent aussi le quota partagé, tout comme les autres modèles et appels du compte.

## Décision de déploiement

1. Ne pas ajouter ces deux candidats au routage de production avant un test réel court et une vérification du quota restant.
2. Ne pas activer de facturation, de crédits prépayés ou de bascule payante.
3. Ne pas compter les modèles comme installés tant qu'ils ne sont pas configurés, appelés avec succès et intégrés au registre actif.
4. Continuer l'audit des 100 entrées en séparant les LLM de chat/code des outils spécialisés (vision, audio, embeddings, classement, prévision, documents et computer-use).
5. Les modèles à poids ouverts nécessitent un hôte d'inférence compatible : télécharger des poids ne constitue pas une installation opérationnelle dans le Worker.

## Conclusion de cette vérification

Aucun nouveau moteur n'est déclaré installé ou actif par cette vérification. Le total opérationnel demeure **7 configurés / 0 récemment testés / 0 nouveau activé**. Le cap de 60 moteurs actifs ne peut pas être annoncé comme atteignable aujourd'hui sur la seule base du catalogue Cloudflare : le catalogue est limité, le quota gratuit est partagé et les autres candidats nécessitent un hébergement ou un accès distinct.

## Sources officielles

- Qwen2.5-Coder 32B : https://developers.cloudflare.com/workers-ai/models/qwen2.5-coder-32b-instruct/
- GPT-OSS 120B : https://developers.cloudflare.com/workers-ai/models/gpt-oss-120b/
- Tarification et allocation gratuite : https://developers.cloudflare.com/workers-ai/platform/pricing/
- Erreurs de quota et de disponibilité : https://developers.cloudflare.com/workers-ai/platform/errors/


## Tentative réelle et préparation des tests — 2 janvier 2027

Le workflow automatique de revue du dépôt (run GitHub Actions #27) s'est exécuté le 2 janvier à 05:55 UTC. Les journaux montrent :

- 37 fichiers actifs identifiés, découpés en 236 morceaux et 79 lots prévus.
- Le premier lot a immédiatement reçu HTTP 503 du Worker, avec le message « quota gratuit Cloudflare atteint ou momentanément indisponible ».
- Aucun lot n'a été traité et aucune réponse de modèle n'a été obtenue.
- GitHub a néanmoins affiché le job comme réussi, car le script arrêtait la boucle sans renvoyer un code d'échec. Ce défaut a été corrigé : le script renvoie désormais un statut non nul après une erreur de modèle.

Un script de smoke test a aussi été ajouté pour quatre candidats (Qwen2.5-Coder 32B, GPT-OSS 120B, Llama 4 Scout et Gemma SEA-LION 27B). Il envoie au maximum une courte requête de huit tokens de sortie par modèle, l'une après l'autre, et arrête le lot si le quota est épuisé ou si le jeton du déploiement n'a pas la permission Workers AI. Le workflow et le script sont commités, mais **aucune exécution réussie de ce nouveau lot de tests n'est confirmée** au moment de ce rapport.

### Compteur corrigé

- 7 moteurs présents/configurés dans le Worker.
- 0 moteur récemment validé par un appel réussi depuis le Worker selon le registre publié.
- 0 nouveau candidat testé avec succès lors de cette session.
- 0 nouveau moteur activé dans le routage de production.
- Les 4 candidats du nouveau smoke test restent en attente de résultats.

Les profils spécialisés demeurent des rôles et non des moteurs distincts. Aucune facturation ou bascule payante n'a été activée.


## Mise à jour finale du déploiement — 2 janvier 2027

### Déploiement technique
- Le Worker AI Universe a été redéployé avec succès depuis GitHub Actions.
- La route de test privée est maintenant authentifiée avec un jeton OpenID Connect émis par GitHub Actions, vérifié par signature et limité au dépôt, à la branche `main` et au workflow de déploiement.
- Aucun secret de test temporaire n'est conservé dans le Worker.
- Le test passe désormais l'authentification et atteint réellement le binding Workers AI.

### Résultat de test réel
Le dernier smoke test a reçu HTTP 200 du Worker et a tenté le premier candidat :
- Qwen2.5-Coder 32B : `blocked-quota`. Cloudflare a renvoyé le message indiquant que le quota gratuit est atteint ou momentanément indisponible.
- GPT-OSS 120B : `not-run`, arrêté avant appel pour éviter de répéter les appels après l'erreur de quota.
- Llama 4 Scout : `not-run`, même raison.
- Gemma SEA-LION 27B : `not-run`, même raison.

Résultat : **0/4 appels réussis**. Un appel réel a été tenté sur Qwen2.5-Coder, mais il n'a pas produit de réponse exploitable en raison du quota. Aucun service payant ni basculement de facturation n'a été utilisé.

### Compteur actuel — interprétation correcte
- **11/100 identifiants configurés dans le registre du Worker** : les 7 entrées initiales et 4 candidats supplémentaires enregistrés.
- Parmi ces 11, les 4 nouvelles entrées sont `configured-awaiting-quota-test` et `routable: false`.
- **0 nouveau modèle validé par un appel réussi** lors de cette session.
- **0 nouveau modèle activé dans le routage normal**.
- Le compteur runtime `active_verified` reste à 0 et `configured_recently_tested` reste à 0.

Les 4 nouveaux identifiants figurent donc dans la configuration, mais ne doivent pas être présentés comme des moteurs IA actifs. La prochaine étape nécessite une nouvelle disponibilité du quota gratuit avant de relancer les appels, sans activer de paiement.
