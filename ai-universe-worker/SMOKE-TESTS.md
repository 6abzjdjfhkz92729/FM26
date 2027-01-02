# AI Universe — tests de génération de code

Les tests sont déclenchés uniquement par le workflow manuel, avec l'option `run_model_smoke_tests: true`. La CI qualité des pull requests ne déploie pas le Worker et ne consomme pas le quota Workers AI.

## Protocole

- Huit modèles sélectionnables sont appelés l'un après l'autre depuis le binding `env.AI`.
- Chaque modèle reçoit le même petit exercice : écrire une fonction JavaScript `isEven(n)`.
- Chaque réponse est limitée à 120 tokens.
- Le test passe uniquement si un appel réel renvoie une réponse non vide qui contient la définition de `isEven`.
- Les erreurs de quota, de limite ou d'autorisation arrêtent immédiatement le lot ; les modèles restants sont marqués `not-run`.
- Aucun test n'active un forfait payant, des crédits prépayés ou un fournisseur externe.
- Un statut `call-tested` prouve seulement que cet appel précis a fonctionné. Il ne modifie pas automatiquement le statut `active_verified` du registre.

## Huit modèles évalués

| Modèle | Qualification |
|---|---|
| Qwen2.5-Coder 32B | Modèle explicitement spécialisé en code |
| GPT-OSS 120B | Généraliste de raisonnement, cas développeur |
| Qwen 3.8 27B | Généraliste agentique, évalué sur une tâche de code |
| GPT-OSS 20B | Généraliste compact, cas développeur |
| GLM-4.7-Flash | Généraliste rapide, évalué sur une tâche de code |
| IBM Granite 4.0 H Micro | Généraliste agentique / appels d'outils |
| Llama 3.3 70B | Généraliste, évalué sur une tâche de code |
| Mistral Small 3.1 24B | Généraliste, évalué sur une tâche de code |

Les modèles autres que Qwen2.5-Coder ne sont pas décrits comme des spécialistes de code. Le test mesure leur aptitude sur un exercice simple, pas leur qualité sur un vrai projet.

## Quota gratuit et protection

Workers AI Free partage 10 000 Neurons quotidiens entre tous les modèles du compte. Les appels au-delà de l'allocation échouent sur le plan gratuit. Le test ne doit jamais être relancé en boucle pour contourner un quota indisponible.

La CI de pull request exécute seulement les contrôles statiques/qualité. Le workflow de déploiement et le smoke test restent séparés et manuels.

## Moteur de code local (séparé de Workers AI)

L'interface AI Universe propose aussi `Qwen2.5-Coder-1.5B-Instruct-q4f16_1-MLC` via WebLLM/WebGPU dans le navigateur.
- Le modèle n'appelle pas le Worker Cloudflare et ne consomme donc pas les Neurons Workers AI.
- WebGPU doit être disponible sur le navigateur et l'appareil. La documentation WebLLM estime environ 1,6 Go de mémoire GPU pour cette variante.
- Le premier usage télécharge les fichiers du modèle depuis le dépôt du modèle WebLLM ; il faut une connexion et suffisamment de mémoire. Les usages suivants peuvent réutiliser le cache du navigateur.
- Le moteur ne passe à l'indication « test réussi sur cet appareil » qu'après une vraie génération locale contenant une fonction JavaScript `isEven`.
- Ce résultat local n'est pas ajouté au compteur `active_verified` du Worker : il est valable uniquement pour le navigateur/appareil courant.
