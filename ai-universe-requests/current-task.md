Mission : audit complet du jeu FM26 par Gemma 4 puis relecture contradictoire par GLM-4.7-Flash.

Objectif : repérer les problèmes qui nuisent le plus au fonctionnement du jeu et proposer un plan d'amélioration priorisé. Analyse les fichiers actifs transmis par lots. Ne suppose pas que les fichiers non présents dans un lot sont connus.

Priorités :
1. Bugs bloquants : démarrage/continuer, navigation entre écrans, sauvegarde et reprise de carrière, interactions des boutons.
2. Cohérence du moteur de football : composition, remplacements et limites réglementaires, temps de jeu, buts, fautes, cartons, blessures, statistiques et résultats.
3. Cohérence des données entre modules : effectif, tactique, onze de départ, mercato, calendrier, classement, moral, forme et notes.
4. Expérience manager : boîte mail, offres, comité, supporters, conférences de presse et conversations joueurs.
5. Compatibilité mobile, robustesse JavaScript, performances et sécurité du Worker / des échanges IA.

Pour chaque problème, indique : gravité (bloquant/élevé/moyen/faible), fichier et fonction précise, preuve visible dans le code fourni, conséquence joueur, correction minimale recommandée et test de non-régression. Distingue clairement les faits prouvés des hypothèses nécessitant de lire d'autres fichiers.

Gemma doit produire le diagnostic initial. GLM doit contester les points faibles, repérer les erreurs de raisonnement et proposer une alternative plus simple si possible. Terminez par une synthèse des points d'accord, désaccords et 5 actions les plus utiles, classées par priorité.

N'effectuez aucune modification du code et ne prétendez pas avoir exécuté des tests. Français, précis et sans inventer de résultats.