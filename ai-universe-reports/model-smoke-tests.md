# AI Universe — tests courts de modèles candidats
- Date UTC : 2027-01-02T11:40:10.524Z
- Transport : identité OIDC signée de GitHub Actions, vérifiée par le Worker.
- Requêtes : une requête séquentielle par modèle, réponse limitée à 8 tokens.
- Prévol du registre /models : 12 moteurs sélectionnables ; les 5 nouveaux moteurs manuels sont bien publiés.
- Aucun service payant ni basculement payant n'est utilisé.
- Réponses validées : 0/4
| Modèle | Rôle | Statut | Détail |
|---|---|---|---|
| Qwen2.5-Coder 32B | code | blocked-quota | Le quota gratuit Cloudflare est atteint ou momentanément indisponible. Aucun service payant ne sera utilisé. Réessaie plus tard. |
| GPT-OSS 120B | reasoning-code | not-run | Arrêt du lot : quota ou limite Workers AI. |
| Llama 4 Scout | general-multimodal | not-run | Arrêt du lot : quota ou limite Workers AI. |
| Gemma SEA-LION 27B | multilingual | not-run | Arrêt du lot : quota ou limite Workers AI. |
Un statut `call-tested` prouve uniquement qu'un appel court a réussi ; il ne signifie pas que le modèle est déjà activé dans le routage normal d'AI Universe.
