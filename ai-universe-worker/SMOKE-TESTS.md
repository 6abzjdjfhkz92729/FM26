# AI Universe — tests de génération de code

Les tests d'inférence Workers AI sont réservés au workflow manuel avec l'option `run_model_smoke_tests: true`. La CI des pull requests vérifie le code sans appeler les modèles ni consommer le quota gratuit.

## Protocole Cloudflare

- Huit modèles sont appelés séquentiellement par le binding `env.AI`.
- Chaque moteur reçoit le même petit exercice : écrire une fonction JavaScript `isEven(n)`.
- Chaque réponse est limitée à 120 tokens.
- `call-tested` est attribué uniquement après un appel réel renvoyant une signature de fonction et une expression de parité reconnues.
- Une réponse sans fonction `isEven(n)` ou sans expression de parité (`% 2` ou `& 1`) devient `failed-validation`.
- Les erreurs de quota, paiement requis, limite ou autorisation arrêtent le lot ; les modèles restants deviennent `not-run`.
- Rien dans ce test ne déclenche un passage à un plan payant, ne consomme des crédits prépayés ou ne bascule vers un fournisseur tiers.
- Même un résultat `call-tested` ne met pas automatiquement à jour `active_verified`. Il indique seulement que l'appel de test a réussi à cet instant.

## Huit moteurs évalués

| Modèle | Qualification |
|---|---|
| Qwen2.5-Coder 32B | Modèle explicitement spécialisé en code |
| GPT-OSS 120B | Généraliste de raisonnement, évalué sur du code |
| Qwen 3.8 27B | Généraliste agentique, évalué sur du code |
| GPT-OSS 20B | Généraliste compact, évalué sur du code |
| GLM-4.7-Flash | Généraliste rapide, évalué sur du code |
| IBM Granite 4.0 H Micro | Généraliste agentique, évalué sur du code |
| Llama 3.3 70B | Généraliste, évalué sur du code |
| Mistral Small 3.1 24B | Généraliste, évalué sur du code |

Seul Qwen2.5-Coder 32B est classé ici comme spécialiste de programmation explicite. Les sept autres mesurent leur capacité à réussir un exercice de code, pas une spécialisation revendiquée.

## Modèles locaux WebGPU (sans quota Cloudflare)

L'interface AI Universe propose quatre variantes locales Qwen2.5-Coder via WebLLM :

| Modèle | VRAM estimée dans le catalogue WebLLM |
|---|---:|
| Qwen2.5-Coder 0.5B | 945 Mo |
| Qwen2.5-Coder 1.5B | 1,6 Go |
| Qwen2.5-Coder 3B | 2,4 Go |
| Qwen2.5-Coder 7B | 5 Go |

- Les moteurs locaux s'exécutent sur l'appareil via WebGPU ; ils n'appellent pas le Worker Cloudflare et ne consomment donc pas ses Neurons.
- Le navigateur et l'appareil doivent prendre en charge WebGPU et disposer d'assez de mémoire GPU.
- Le premier usage télécharge les fichiers du modèle après sélection explicite ; les chargements suivants peuvent réutiliser le cache du navigateur.
- Chaque variante n'est marquée « test réussi sur cet appareil » qu'après une génération locale réelle contenant une fonction JavaScript attendue.
- Cette vérification est propre au navigateur et à l'appareil courant. Elle ne modifie pas le compteur `active_verified` du Worker.
- Si WebGPU n'est pas disponible ou si le chargement échoue, l'interface affiche une erreur et conserve les modèles Cloudflare.

## Quota et coût

Workers AI Free comprend 10 000 Neurons par jour, partagés entre les modèles du compte. Au-delà, les requêtes gratuites échouent ; AI Universe ne doit pas tenter un plan payant ou relancer en boucle pour contourner cette limite.

## CI et sécurité

Le smoke test d'inférence reste manuel et opt-in. La CI de pull request ne déploie pas le Worker et ne lance pas de requête de modèle. Les secrets Cloudflare ne sont ni copiés dans les fichiers ni affichés dans les rapports.
