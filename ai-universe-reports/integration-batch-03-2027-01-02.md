# AI Universe — lot 03 : extension du catalogue chat

Date : 2027-01-02

## Ajouts

Deux modèles supplémentaires sont inscrits dans le Worker comme moteurs de discussion sélectionnables pour des essais individuels :

1. **Inkling 2 Small** — `@cf/thinkingmachines/inkling-2-small` — génération de texte, raisonnement, outils et entrée image (l'interface actuelle envoie uniquement du texte).
2. **Mistral 7B Instruct v0.2 LoRA** — `@cf/mistral/mistral-7b-instruct-v0.2-lora` — génération de texte ; la documentation Cloudflare montre une invocation avec messages. La capacité de réponse dans ce compte reste à tester.

Sources officielles :
- https://developers.cloudflare.com/workers-ai/models/
- https://developers.cloudflare.com/workers-ai/models/mistral-7b-instruct-v0.2-lora/

## Précautions

- Ces deux moteurs sont marqués `selectable-awaiting-live-test`.
- Ils ne sont pas ajoutés au relais automatique ni au mode collaboratif.
- Aucun appel d'inférence supplémentaire n'a été effectué pendant cette modification, afin de ne pas consommer le quota partagé.
- Aucun service payant ni basculement payant n'est activé.
- PhoneLLM Mini Alpha 2 reste exclu du chat texte routable : il est destiné aux agents vocaux et nécessite un adaptateur dédié.
- Llama 3.2 Vision reste en attente d'acceptation explicite de licence et d'un adaptateur d'entrée image.

## Comptage

Le total exact des modèles sélectionnables est fourni par la route Worker `/models`. Les variantes d'une même famille sont conservées comme IDs distincts, mais ne sont pas comptées comme familles indépendantes. Les profils d'agents ne sont pas des moteurs.

Aucun modèle n'est promu `active_verified` sans réponse réelle réussie.
