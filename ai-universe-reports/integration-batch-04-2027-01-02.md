# AI Universe — lot 04 : extension du catalogue de modèles et spécialistes

Date : 2027-01-02

## Changements publiés dans GitHub

- Worker : commit `08a4ca0dabfd0b2fdbf498cd550f408e5df61d98`
- Interface GitHub Pages : commit `bc6527dc712cdea31399ee1b60826724ddd2201d`
- Version du registre Worker : 4
- La page de chat affiche maintenant les nombres renvoyés par `/models`.

## Comptage du registre

Le registre source contient :
- 12 identifiants sélectionnables dans le chat individuel (7 moteurs déjà présents + 5 ajouts précédents).
- 21 outils/modèles spécialisés, catalogués séparément et non présentés comme des chatbots.
- 4 entrées bloquées ou non routables : Inkling 2 Small (plan payant/crédits requis), Mistral 7B Instruct v0.2 LoRA (prix non confirmé dans la grille), Qwen3 30B A3B et Nemotron 3 120B (dépréciés).
- 2 candidats historiques supplémentaires restent dans le catalogue candidat non configuré : Llama 3.2 Vision 11B (acceptation de licence Meta non faite) et Gemma 3 12B (déprécié).
- Total des identifiants de modèle référencés dans le registre/candidats : 39.

Les 12 identifiants de chat ne correspondent pas à 12 familles indépendantes : GPT-OSS 20B/120B sont deux tailles de la même famille ; Qwen Coder et Qwen 3.8 appartiennent à la famille Qwen ; les checkpoints Llama appartiennent à la famille Llama. Les profils d'agents ne sont pas des moteurs.

## 21 outils spécialisés ajoutés au registre

1. Llama Guard 3 8B — classification de sécurité.
2. Clairic — extraction, calcul et prévision à sortie typée.
3. Clairic Flash — variante rapide de Clairic.
4. Clef — décision multimodale structurée.
5. Clef 2 — décision structurée.
6. Clef Flash — décision structurée rapide.
7. Clef Omni — décision multimodale texte/JSON/image/audio/vidéo.
8. Moondream 3.1 9B A2B — vision et OCR.
9. OpenAI Whisper — transcription.
10. Whisper Large V3 Turbo — transcription.
11. Deepgram Nova 3 — reconnaissance vocale.
12. Deepgram Flux — reconnaissance vocale temps réel.
13. Deepgram Aura 1 — synthèse vocale.
14. Deepgram Aura 2 English — synthèse vocale anglaise.
15. BAAI BGE M3 — embeddings.
16. BAAI BGE Reranker Base — reclassement documentaire.
17. IndicTrans2 EN-Indic — traduction.
18. Meta M2M100 1.2B — traduction multilingue.
19. FLUX.2 Klein 4B — génération/édition d'images.
20. FLUX.2 Klein 9B — génération/édition d'images.
21. Microsoft ResNet 50 — classification d'images.

Ces entrées sont dans `specialist_models`, avec un statut `specialist-adapter-pending` ou `specialist-preview`. Aucun adaptateur d'inférence n'est déclaré terminé et aucun de ces outils n'est activé dans le chat.

## Quota et coûts

Workers AI Free fournit 10 000 Neurons par jour, partagés entre les modèles. Les modèles non explicitement soumis à une exigence de plan payant peuvent consommer cette enveloppe gratuite, mais cela ne rend pas les appels illimités. Au-delà du plafond, les requêtes échouent sur Free ; aucun basculement payant n'est activé.

Les modèles explicitement exclus par la grille tarifaire courante incluent notamment Kimi K2.6/K2.7 Code, GLM-5.2/5.3/5.3 Flash, DeepSeek V4 et Inkling 2 Small. Ils ne sont pas ajoutés au chat sélectionnable.

Sources officielles consultées :
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://developers.cloudflare.com/workers-ai/models/
- https://developers.cloudflare.com/workers-ai/changelog/product/workers-ai/
- https://developers.cloudflare.com/workers-ai/models/mistral-7b-instruct-v0.2-lora/
- https://developers.cloudflare.com/workers-ai/models/phonellm-mini-alpha-2/

## Tests et état de déploiement

- Contrôle qualité GitHub associé au commit Pages : réussi.
- Déploiement Worker : en cours lors de la rédaction de ce rapport.
- Déploiement GitHub Pages : en file d'attente lors de la rédaction de ce rapport.
- Aucun test d'inférence n'a été lancé pendant cette passe afin de préserver le quota gratuit.
- `active_verified` reste à 0. Les 12 modèles de chat sont sélectionnables mais pas tous validés par un appel récent.
- Les 21 spécialistes sont catalogués, pas encore intégrés dans un workflow fonctionnel.

## Prochaine étape technique

1. Confirmer les deux déploiements.
2. Contrôler que `/models` retourne les comptes et les 21 spécialistes.
3. Tester un seul modèle à la fois, uniquement après confirmation que le quota gratuit est disponible.
4. Développer les adaptateurs spécialisés séparément (audio, embeddings, reranking, vision, traduction et décisions structurées).
5. Continuer la recherche d'endpoints de programmation réellement gratuits et distincts, sans compter des profils d'agents ou des variantes comme de nouvelles familles.
