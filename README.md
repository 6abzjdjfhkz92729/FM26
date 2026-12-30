# FM26

Prototype de simulation de management football en une seule page, conçu pour GitHub Pages.

## Fonctions incluses

- Création du manager : prénom, nom, nationalité, réputation, style et formation.
- Sélection d'une compétition puis d'un club.
- Tableau de bord de manager avec boîte mail à gauche.
- Rapports de comité de direction, scouting, matchs, supporters et mercato.
- Effectif avec forme, moral, statistiques et conversations joueur.
- Conversations "IA simulée" avec réponses contextuelles basées sur la personnalité.
- Tactique : formation, mentalité, tempo, pressing, ligne défensive et largeur.
- Marché des transferts avec offres et budget.
- Calendrier et résultats.
- Moteur de match simulé : buts, occasions, fautes, cartons jaunes, cartons rouges, changements, blessures, possession, tirs et corners.
- Conférences de presse et effets sur direction / supporters.
- Réputation et historique de carrière.
- Système narratif d'héritage : après 3 Ligues des champions simulées, le stade prend le nom du manager.
- Sauvegarde locale dans le navigateur.

## Déploiement

Dans GitHub : Settings → Pages → Build and deployment → Source : GitHub Actions. Le workflow `.github/workflows/pages.yml` publie le site à chaque mise à jour de `main`.

La version actuelle ne dépend d'aucune API externe, donc elle fonctionne en statique. Les conversations de joueurs sont des simulations locales ; aucune clé d'API n'est stockée côté navigateur.


## AI Universe — conversations entre modèles

La passerelle est préparée dans `ai-universe-worker/`. Tant que son URL n'est pas renseignée dans `fm26-ai-config.js`, les discussions restent en **simulation locale** : aucune API externe n'est appelée.

Quand elle sera activée, chaque message libre suivra ce parcours :
1. Groq (`openai/gpt-oss-20b`) répond en tenant le rôle du contact sélectionné dans FM26.
2. OpenRouter (`openrouter/free`) relit la première réponse et apporte un avis complémentaire.
3. Les deux interventions apparaissent séparément dans la conversation.

### Activation nécessaire (à réaliser par un adulte responsable)

Le site GitHub Pages est statique : les clés API doivent rester sur un serveur, jamais dans le navigateur ou dans ce dépôt public.

1. Un adulte responsable crée et gère le Worker Cloudflare sur l'offre gratuite. Le dépôt contient déjà `.github/workflows/ai-universe-worker.yml` pour le déploiement depuis GitHub Actions.
2. Dans les secrets Actions du dépôt, ajouter `CLOUDFLARE_API_TOKEN` et `CLOUDFLARE_ACCOUNT_ID`. Le token doit uniquement autoriser le déploiement des Workers.
3. Après le premier déploiement, ajouter dans les secrets du Worker Cloudflare : `GROQ_API_KEY` et `OPENROUTER_API_KEY`. Ne jamais les publier ni les envoyer dans une conversation.
4. Copier l'adresse `workers.dev` du Worker et la placer dans `fm26-ai-config.js`, avec le chemin final `/chat`.
5. Vérifier que la page de statut FM26 indique « Groq + OpenRouter connectés ».

### Limites de gratuité

- Groq utilise uniquement le modèle `openai/gpt-oss-20b`. Le compte fournisseur doit rester sur son offre Free ; ne pas passer à une formule payante.
- OpenRouter utilise uniquement `openrouter/free`, son routeur de modèles gratuits. Aucun modèle payant ni module payant n'est demandé. Si un modèle gratuit ou le quota n'est plus disponible, la demande échoue au lieu de basculer vers un modèle payant.
- Le Worker est prévu pour l'offre gratuite Cloudflare. Ne pas activer de formule payante.
- Les quotas des fournisseurs peuvent changer et les réponses peuvent être temporairement indisponibles.
- Les messages libres et un résumé des données de carrière sont transmis à Groq et OpenRouter pour produire les réponses. Ne pas saisir d'informations personnelles dans ces discussions.

La passerelle ne stocke pas les conversations sur son serveur. FM26 conserve les messages dans la sauvegarde locale du navigateur.
