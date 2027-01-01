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


---

# Mise à jour de recherche — 1er janvier 2027

Cette mise à jour corrige des informations de la première version à partir des documentations officielles ouvertes aujourd'hui.

## Fournisseurs et modèles à considérer

### 1. Google Gemini API — candidat gratuit confirmé
La page officielle distingue clairement Free et Paid. Le Free tier donne des tokens d'entrée et de sortie gratuits pour certains modèles, mais pas tous. Modèles texte à évaluer en priorité :
- `gemini-3.8-flash` : la page officielle le présente comme modèle pour l'ingénierie logicielle et les agents autonomes ; Free tier indiqué.
- `gemini-3.1-flash-lite` : Free tier indiqué.
- `gemini-2.5-flash-lite` : Free tier indiqué.
- `gemma-4` : Free tier indiqué, modèle open.
Les quotas RPM/TPM/RPD sont à vérifier dans AI Studio pour le projet ; ils ne sont pas garantis comme des limites fixes universelles. La documentation précise aussi que le contenu du Free tier peut être utilisé pour améliorer les produits Google. Ne pas y envoyer de secrets, de données personnelles ou de code privé sensible.

Statut : **candidat gratuit**, non connecté à AI Universe, non testé depuis notre Worker.

Sources :
- https://aistudio.google.com/docs/pricing
- https://ai.google.dev/gemini-api/docs/rate-limits
- https://ai.google.dev/gemini-api/docs/terms

### 2. GroqCloud — candidat gratuit, modèles à dédupliquer
La documentation Groq affiche notamment les identifiants :
- `openai/gpt-oss-120b`
- `openai/gpt-oss-20b`
- `openai/gpt-oss-safeguard-20b`
- `qwen/qwen3.8-27b`
Mais plusieurs correspondent à des familles déjà configurées via Cloudflare : les compter une deuxième fois comme moteurs distincts serait trompeur. Les limites exactes dépendent du compte et du modèle ; la page indique que le tableau visible par défaut est celui du Developer plan, et que les limites précises se consultent dans le compte.

Statut : **candidat à vérifier pour le plan Free** ; aucun nouveau moteur ajouté au Worker.

Sources :
- https://console.groq.com/docs/models
- https://console.groq.com/docs/rate-limits
- https://console.groq.com/docs/billing-faqs

### 3. OpenRouter — catalogue gratuit dynamique
Les variantes dont l'identifiant finit par `:free` ont un prix modèle de 0 $, et la documentation confirme 20 requêtes/minute et 50 requêtes/jour sans achat de crédits. Le catalogue change et peut inclure plusieurs hébergeurs du même modèle : les identifiants doivent être dédupliqués par modèle de base et fournisseur. Ne jamais acheter de crédits pour augmenter le quota.

Statut : **candidat gratuit confirmé sous quota**, catalogue à inventorier et à dédupliquer au moment de l'intégration.

Sources :
- https://openrouter.ai/collections/free-models/
- https://openrouter.ai/docs/api_reference/limits

### 4. NVIDIA NIM — candidat d'essai gratuit, quotas à confirmer
Le catalogue officiel annonce des endpoints serverless gratuits pour le développement et montre plusieurs modèles, dont des modèles orientés raisonnement et programmation. La page consultée ne fournit pas un quota gratuit permanent uniforme pour tous les endpoints. Il faut donc vérifier les conditions propres à chaque endpoint avant tout usage.

Statut : **candidat à vérifier**, pas compté dans les moteurs gratuits garantis.

Source :
- https://build.nvidia.com/explore/discover?id=NVIDIANIMAPIs

## Fournisseurs exclus du décompte gratuit permanent

- **Mistral API** : la documentation actuelle dit explicitement que le mode Free n'inclut pas l'utilisation API ; les requêtes API échouent sans activation d'un mode payant ou crédits prépayés. Exclu.
  Source : https://docs.mistral.ai/admin/billing-usage/usage-limits/
- **SambaNova Cloud** : la documentation actuelle exige un moyen de paiement lié et des crédits achetés pour utiliser SambaCloud. Exclu.
  Source : https://docs.sambanova.ai/docs/en/models/rate-limits
- **Cerebras** : ne pas compter un crédit d'essai temporaire conditionné à un moyen de paiement comme moteur gratuit permanent.
- **Hugging Face Inference Providers** : aucun crédit mensuel d'inférence gratuit permanent pour les comptes gratuits selon la tarification publiée. Exclu du décompte garanti.
  Source : https://huggingface.co/docs/inference-providers/main/pricing

## Cloudflare : inventaire mieux défini

La page officielle Workers AI affiche **55 modèles au catalogue** au moment de la consultation, toutes tâches confondues. Cela inclut notamment embeddings, classification, audio, image et texte : ce chiffre ne signifie pas 55 modèles de chat. La page de prix liste les modèles et leurs coûts en Neurons ; l'allocation Free est de 10 000 Neurons/jour, et certains modèles sont explicitement réservés à un plan payant ou à des crédits prépayés.

Modèles à ne pas activer sur le compte Free : les identifiants signalés par la documentation comme nécessitant une méthode de paiement, notamment plusieurs modèles DeepSeek V4 et GLM-5.x récents. Vérifier systématiquement la fiche de chaque modèle avant ajout.

Sources :
- https://developers.cloudflare.com/workers-ai/models/
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://developers.cloudflare.com/workers-ai/platform/limits/

## Décompte prudent après recherche

| Catégorie | Nombre / statut |
|---|---:|
| Moteurs Cloudflare déjà configurés dans le Worker | 7 |
| Nouveaux modèles Google gratuits candidats (à tester) | 4 |
| Catalogue OpenRouter gratuit | dynamique, non dédupliqué |
| Groq | plusieurs identifiants, mais chevauchements avec Cloudflare ; plan Free à confirmer |
| NVIDIA NIM | endpoints gratuits de développement annoncés, quotas à confirmer |
| Fournisseurs écartés car API non gratuite ou paiement nécessaire | Mistral API, SambaNova Cloud, Cerebras en essai payant/conditionné, Hugging Face Inference |

**Important :** les 4 candidats Google ne sont pas connectés. Les modèles hébergés par plusieurs fournisseurs ne seront comptés qu'une seule fois si c'est le même modèle sous-jacent. Les moteurs de transcription, embeddings, image ou classification ne seront pas comptés dans l'objectif des 100 moteurs conversationnels/codage, sauf si l'objectif est élargi explicitement aux moteurs spécialisés non-chat.

## Prochaine phase de recherche
1. Extraire les identifiants exacts du catalogue gratuit OpenRouter et comparer les noms de modèles sous-jacents.
2. Examiner chaque modèle de texte Cloudflare et sa fiche de facturation pour isoler ceux utilisables dans Workers Free.
3. Vérifier les endpoints gratuits NVIDIA et les modèles Groq réellement accessibles au plan Free.
4. Constituer un registre avec les statuts : `catalogue`, `gratuit documenté`, `clé nécessaire`, `appel réussi`, `actif dans AI Universe`.
5. N'ajouter aucun fournisseur ni aucune clé sans validation explicite du propriétaire du compte ; aucune clé ne doit être mise dans le dépôt GitHub public.
