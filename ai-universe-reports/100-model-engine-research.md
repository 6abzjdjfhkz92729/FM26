# AI Universe — recherche de 100 moteurs IA réellement distincts

Date de vérification : 1 janvier 2027

## Objectif demandé

Atteindre 100 moteurs IA différents (modèles distincts), et non 100 profils d'agents partageant quelques modèles. Priorité à des modèles réellement utilisables pour le développement logiciel. Aucun modèle payant, aucune bascule vers une API payante et aucune dépense autorisée.

## État réel du projet

Le Worker FM26 possède actuellement 7 modèles Cloudflare configurés :
- @cf/google/gemma-4-26b-a4b-it
- @cf/zai-org/glm-4.7-flash
- @cf/qwen/qwen3.8-27b
- @cf/openai/gpt-oss-20b
- @cf/ibm-granite/granite-4.0-h-micro
- @cf/meta/llama-3.3-70b-instruct-fp8-fast
- @cf/mistralai/mistral-small-3.1-24b-instruct

Les 193 profils du registre sont des rôles spécialisés, pas 193 moteurs. Les 7 modèles configurés sont les seuls moteurs Cloudflare explicitement configurés dans le Worker à la date de cette recherche. Les connexions API externes ne sont pas activées dans le Worker.

## Résultats de la recherche

### Cloudflare Workers AI
- Le catalogue officiel affiche 78 modèles au total, toutes tâches confondues.
- Le catalogue mélange génération de texte, embeddings, image, audio, classification et autres tâches : 78 ne signifie donc pas 78 moteurs conversationnels.
- Le quota gratuit Workers AI est de 10 000 Neurons par jour. Au-delà, les opérations échouent sur le plan gratuit.
- La documentation précise que certains modèles du catalogue nécessitent une méthode de paiement : ils doivent être exclus de notre configuration gratuite.

Sources officielles :
- https://developers.cloudflare.com/workers-ai/models/
- https://developers.cloudflare.com/workers-ai/platform/pricing/

### OpenRouter
- Le catalogue officiel du routeur gratuit indiquait 25 modèles disponibles au moment de la vérification.
- Ce total mélange plusieurs types de modèles et de tâches ; il ne représente pas 25 moteurs de chat/codage utilisables de façon interchangeable.
- Les variantes gratuites sont limitées à 20 requêtes par minute et 50 requêtes par jour sans achat de crédits.
- Le routeur openrouter/free choisit lui-même un modèle gratuit compatible ; il ne garantit pas de choisir un modèle précis à chaque appel.
- Les modèles gratuits peuvent disparaître ou changer. Il faut relire le catalogue avant chaque activation.
- Il faut une clé API côté serveur. Aucune clé ne doit être publiée dans le dépôt GitHub ni envoyée dans une conversation.

Sources officielles :
- https://openrouter.ai/openrouter/free/
- https://openrouter.ai/collections/free-models/
- https://openrouter.ai/docs/guides/routing/model-variants/free
- https://openrouter.ai/pricing/

### Hugging Face Inference Providers
- Les comptes gratuits ne disposent pas de crédits mensuels d'inférence ; il ne faut donc pas le compter comme une source API gratuite permanente.

Source officielle :
- https://huggingface.co/docs/inference-providers/main/pricing

## Conclusion vérifiée

Il n'est pas honnête d'annoncer 100 moteurs gratuits opérationnels aujourd'hui. Les catalogues accessibles recensent beaucoup de modèles, mais une partie n'est pas conversationnelle, une partie est payante, et les offres gratuites ont des quotas stricts. La recherche effectuée ne permet pas de confirmer 100 modèles de chat/codage distincts, utilisables par API sans paiement.

## Plan d'activation sans risque financier

1. Construire un registre de modèles distincts, avec fournisseur, identifiant exact, type de tâche, spécialité (notamment codage), statut gratuit vérifié, quota et date de vérification.
2. Exclure automatiquement tout modèle qui nécessite une carte, un crédit, un abonnement ou une facturation.
3. N'activer un modèle qu'après un test réel concluant et une vérification que son coût est nul.
4. Mettre en place des plafonds de requêtes et arrêter les appels avant tout dépassement de quota.
5. Garder séparés les compteurs : modèles répertoriés, modèles gratuits vérifiés, modèles connectés et modèles ayant répondu lors du dernier test.
6. Ne déclarer l'objectif « 100 moteurs actifs » atteint que lorsque 100 identifiants de modèles distincts ont chacun réussi un appel réel, sans frais.

## Statut
- 7 moteurs Cloudflare configurés dans le Worker.
- 193 profils spécialisés conservés, mais ils ne sont pas des moteurs.
- 100 moteurs distincts : objectif non atteint.
- Aucun nouveau fournisseur externe déclaré actif.
- Aucun service payant activé.
