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

Le site principal fonctionne sur GitHub Pages. Les conversations peuvent rester en simulation locale ou utiliser le Worker AI Universe décrit ci-dessous ; les clés API ne sont jamais placées dans le navigateur.


## AI Universe — collaboration entre modèles

Le Worker Cloudflare `ai-universe-worker/src/index.js` sert de passerelle entre FM26 et les modèles IA. Les conversations utilisent d’abord Gemma 4 puis GLM-4.7-Flash via Cloudflare Workers AI. Gemini, Mistral et ChatGPT peuvent ensuite donner un avis supplémentaire lorsqu’ils sont configurés et autorisés.

Le Worker expose :
- `/health` : état du service et liste des fournisseurs activés ;
- `/chat` : conversations dans FM26 ;
- `/dev-review` : revue collaborative du code, utilisée par GitHub Actions.

### Sécurité des clés

Le site GitHub Pages est public. **Ne place jamais de clé API dans un fichier JavaScript du site ou dans le dépôt GitHub.** Les clés doivent être ajoutées uniquement dans les secrets du Worker Cloudflare, sous les noms :
- `GEMINI_API_KEY`
- `MISTRAL_API_KEY`
- `OPENAI_API_KEY`

Les interrupteurs suivants sont des variables du Worker (pas des secrets) :
- Gemini : `GEMINI_ENABLED=true`. Modèle par défaut : `gemini-3-flash-preview` ; il peut être remplacé par `GEMINI_MODEL`.
- Mistral : `MISTRAL_ENABLED=true` et `MISTRAL_PAID_APPROVED=true`. Modèle par défaut : `mistral-small-latest`.
- ChatGPT via API OpenAI : `OPENAI_ENABLED=true` et `OPENAI_PAID_APPROVED=true`. Modèle par défaut : `gpt-4.1-mini`.

**Ne mets pas les interrupteurs Mistral/OpenAI à true si tu veux rester à 0 €.** Ils sont bloqués tant que le marqueur d’autorisation de facturation correspondant n’est pas activé. Une clé ChatGPT classique ne suffit pas : l’API OpenAI est distincte de l’abonnement ChatGPT. Le mode gratuit Mistral ne comprend pas l’usage de l’API ; des appels API nécessitent un forfait qui l’inclut ou des crédits. Le niveau gratuit Gemini n’offre que certains modèles et quotas ; les limites peuvent changer. Le niveau gratuit Gemini peut également utiliser les requêtes et réponses pour améliorer les produits Google. Vérifie les conditions et le modèle disponible avant l’activation.

### Gratuité et limites

- Le Worker doit rester sur Cloudflare Workers Free. Workers AI dispose d’une allocation gratuite quotidienne ; au-delà, les requêtes échouent sur l’offre Free au lieu de basculer automatiquement vers un service payant.
- Aucun fournisseur payant n’est appelé sans les variables d’activation explicites décrites ci-dessus.
- Les limites et modèles gratuits des fournisseurs peuvent changer. Une erreur de quota ne doit jamais provoquer de bascule vers un modèle payant.
- Les messages libres et un résumé de la carrière peuvent être transmis aux fournisseurs activés pour produire leurs réponses. N’écris aucune information personnelle ou confidentielle dans ces conversations.
- Le Worker ne stocke pas l’historique des conversations. FM26 conserve les échanges dans la sauvegarde locale du navigateur.

### Déploiement

Le workflow `.github/workflows/ai-universe-worker.yml` déploie le Worker lorsque des fichiers de `ai-universe-worker/` changent. Il utilise les secrets GitHub Actions `CLOUDFLARE_API_TOKEN` et `CLOUDFLARE_ACCOUNT_ID`. Le site FM26 reste publié par le workflow GitHub Pages.
