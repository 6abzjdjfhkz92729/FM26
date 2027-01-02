# AI Universe — lot 03 : extension et tri du catalogue chat

Date : 2027-01-02

## Ajout sélectionnable

1. **PhoneLLM Mini Alpha 2** — `@cf/daily-co/phonellm-mini-alpha-2` — moteur de génération texte orienté agents vocaux. Cloudflare documente explicitement une entrée `messages` texte et une sortie texte ; il est donc ajouté au sélecteur pour essai individuel. L'interface actuelle n'utilise pas ses modalités audio.

Source officielle : https://developers.cloudflare.com/workers-ai/models/phonellm-mini-alpha-2/

## Modèles découverts mais exclus du routage

- **Inkling 2 Small** — `@cf/thinkingmachines/inkling-2-small` : Cloudflare exige un plan Workers Paid ou des crédits prépayés. Exclu du budget 0 €.
- **Mistral 7B Instruct v0.2 LoRA** — `@cf/mistral/mistral-7b-instruct-v0.2-lora` : la page officielle existe, mais ce modèle précis n'apparaît pas dans la grille tarifaire courante. Il reste `pricing-unverified` et non routable.
- **Qwen3 30B A3B** et **NVIDIA Nemotron 3 120B** : retirés du routage et marqués dépréciés, conformément au changelog Cloudflare du 20 novembre 2026.
- **Llama 3.2 Vision 11B** : reste bloqué derrière l'acceptation explicite de la licence et de l'AUP Meta, qui n'a pas été faite.
- **PhoneLLM** n'est pas un moteur audio dans cette interface ; il est uniquement testé comme chat texte.

## Aucun test d'inférence supplémentaire

Aucun appel de modèle n'a été exécuté pendant cette passe afin de ne pas consommer le quota partagé. PhoneLLM est donc `selectable-awaiting-live-test`, et pas actif-vérifié.

## Budget gratuit

Cloudflare fournit 10 000 Neurons par jour sur Workers Free. Les requêtes dépassant la limite échouent ; le passage à Workers Paid ou aux crédits prépayés est exclu. La grille tarifaire indique explicitement les modèles qui exigent un paiement et les limites quotidiennes.

Sources officielles :
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://developers.cloudflare.com/workers-ai/models/
- https://developers.cloudflare.com/workers-ai/changelog/product/workers-ai/

## Comptage

Le total exact des modèles sélectionnables est calculé par la route Worker `/models`. Les variantes d'une famille restent identifiées séparément par ID, mais ne sont pas comptées comme familles indépendantes. Les profils d'agents ne sont pas des moteurs. Aucun modèle n'est promu `active_verified` sans réponse réelle réussie.
