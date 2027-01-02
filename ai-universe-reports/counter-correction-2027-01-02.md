# AI Universe — correction du compteur des 100 moteurs
Date : 2 janvier 2027

## Réponse à la question du compteur

Le calcul « 12 moteurs prêts et testés, donc 88 à implanter » est incorrect.

Le Worker expose actuellement **12 identifiants sélectionnables** dans le chat :
- 7 identifiants du socle initial ;
- 5 modèles supplémentaires en attente de test réel : Qwen2.5-Coder 32B, GPT-OSS 120B, Llama 4 Scout, Gemma SEA-LION 27B et PhoneLLM Mini Alpha 2.

Mais ces 12 identifiants ne sont pas 12 moteurs testés :
- 7 sont marqués `configured-not-recently-tested` ;
- 5 sont marqués `selectable-awaiting-live-test` ;
- **0 appel de modèle réussi n'est confirmé par le registre actuel** ;
- **0 nouveau modèle n'a été validé actif**.

Le dernier essai réel de Qwen2.5-Coder a été bloqué par le quota gratuit Cloudflare. Les autres candidats du lot ont été arrêtés avant appel afin de ne pas répéter des requêtes vouées à échouer.

## Pourquoi « 12 » n'est pas encore le bon décompte de familles indépendantes

Certains identifiants sont des variantes d'une même lignée :
- GPT-OSS 20B et GPT-OSS 120B appartiennent à la famille GPT-OSS ;
- les entrées Llama représentent plusieurs générations de la lignée Llama ;
- les modèles Qwen sont plusieurs familles/générations de la lignée Qwen.

Les 193 profils d'agents sont des rôles et prompts spécialisés, pas 193 moteurs. Les modèles spécialisés de vision, audio, embeddings, traduction, classement ou décision ne sont pas des assistants GPT généralistes ; ils doivent être comptés séparément.

Le nombre exact de familles indépendantes présentes dans les 12 identifiants doit être affiché séparément du nombre d'identifiants/checkpoints. Ne pas annoncer 12 familles sans cette déduplication.

## Compteur officiel à utiliser dans AI Universe

| Mesure | Valeur confirmée |
|---|---:|
| Objectif | 100 moteurs/familles réellement distincts |
| Identifiants sélectionnables dans le chat | 12 |
| Identifiants du socle initial configurés | 7 |
| Identifiants supplémentaires en attente de test | 5 |
| Appels réussis confirmés dans le registre | 0 |
| Nouveaux moteurs actifs vérifiés | 0 |
| Profils d'agents (non comptés comme moteurs) | 193 |

**Le chiffre 88 n'est donc pas un décompte fiable des moteurs manquants.** Il correspond seulement à 100 moins 12 identifiants sélectionnables, avant déduplication des familles et exclusion des outils spécialisés. Le nombre de familles indépendantes déjà représentées est inférieur au nombre d'identifiants.

## Contraintes qui empêchent de simplement ajouter 88 identifiants Cloudflare

Le catalogue Cloudflare Workers AI recensé dans le rapport maître comptait 55 modèles toutes tâches confondues, pas 55 chatbots généralistes. Il mélange notamment chat, embeddings, audio, vision et classement. Le quota gratuit de 10 000 Neurons/jour est partagé entre les appels du compte ; les modèles payants ou nécessitant des crédits prépayés sont exclus du budget 0 €.

Les modèles à poids ouverts ne sont pas implantés dans le Worker en ajoutant leur nom : ils nécessitent un serveur d'inférence compatible et des ressources matérielles. Les fournisseurs externes soumis à une limite d'âge incompatible ne sont pas utilisés et aucune restriction n'est contournée.

## Règles de progression

Un moteur ne passe à l'état :
1. `catalogue` qu'après confirmation de son existence et de son identifiant ;
2. `eligible-free` qu'après vérification du coût, de la licence et de l'accès ;
3. `configured` qu'après ajout d'un adaptateur et d'une route réels ;
4. `call-tested` qu'après une réponse réelle validée ;
5. `active` qu'après intégration au routage de production.

Un identifiant de catalogue, un rôle d'agent, un checkpoint d'une famille déjà comptée ou un modèle nécessitant un hôte inexistant ne doit jamais incrémenter le compteur des moteurs actifs.

## Prochaine priorité

1. Maintenir les 5 candidats supplémentaires dans un état isolé et non automatique.
2. Attendre le rétablissement du quota gratuit avant tout nouvel appel ; aucun paiement ni basculement payant.
3. Rechercher d'autres familles de LLM généralistes et de code auprès de voies d'accès compatibles, en distinguant clairement API gratuite, auto-hébergement et simple fiche de modèle.
4. N'ajouter au compteur des moteurs implantés que les modèles ayant un identifiant exact, un adaptateur, une route et un statut vérifiable.
5. Mettre à jour le compteur en double vue : identifiants/checkpoints et familles indépendantes.

Aucun secret, aucune clé API et aucun moyen de paiement ne doivent être ajoutés au dépôt.
