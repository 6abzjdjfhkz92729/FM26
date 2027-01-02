# AI Universe — tests courts de modèles candidats

- Date UTC : 2027-01-02T10:59:51.526Z
- Requêtes : une par modèle, prompt fixe très court, maximum 8 tokens en sortie.
- Aucun basculement payant n'est configuré par ce script.
- Réponses validées : 0/4

| Modèle | Rôle | Statut | HTTP | Détail |
|---|---|---|---:|---|
| Qwen2.5-Coder 32B | coding | blocked-permission | 401 | Authentication error |
| GPT-OSS 120B | reasoning-and-code | not-run | — | Arrêt du lot : le jeton du déploiement n'a pas la permission Workers AI requise. |
| Llama 4 Scout | general-multimodal | not-run | — | Arrêt du lot : le jeton du déploiement n'a pas la permission Workers AI requise. |
| Gemma SEA-LION 27B | multilingual | not-run | — | Arrêt du lot : le jeton du déploiement n'a pas la permission Workers AI requise. |

Un statut `call-tested` prouve uniquement qu'un appel court a réussi ; il ne signifie pas que le modèle est déjà routé dans l'application. L'activation en production doit être effectuée séparément après vérification de la compatibilité et du quota.
