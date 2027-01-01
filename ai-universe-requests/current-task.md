Deuxième tour de débat — corriger les conclusions du premier rapport.

Le premier rapport contient deux erreurs/incomplétudes possibles que vous devez réexaminer avec les nouveaux extraits :
1) GLM a affirmé que swap() passait par xiNow()/M.lu. Vérifiez le vrai code : fm26-experience.js: lineupIds() lit S.lineup, complète via xi(), puis réécrit S.lineup. swap() appelle lineupIds(). Dites explicitement si la critique de GLM était fausse.
2) L'audit initial disait que M.subsUsed n'était jamais incrémenté. Dans fm26-matchday.js, l'action sub-player semble faire M.matchXI[selectedSubSlot] = incoming puis M.subsUsed = (M.subsUsed || 0) + 1. Vérifiez et corrigez le verdict : il faut distinguer le nouveau parcours matchday des anciens chemins.

Question centrale : y a-t-il une désynchronisation entre les listes du match ?
- fm26-matchday.js initialise M.matchXI à partir de S.lineup, remplace xi() pour retourner M.matchXI, puis modifie M.matchXI lors d'un remplacement.
- fm26-phase2-3.js initialise M.lu = xi() au lancement et son moteur utilise M.lu pour calculer la force et choisir certains participants.
- fm26-pro-career.js: xiNow() privilégie M.lu quand il contient 11 joueurs ; calculatePlayerRatings() utilise xiNow() et M.proXIIds.
Vérifiez exactement si un changement de M.matchXI met aussi à jour M.lu, si le moteur utilise réellement le remplaçant, et si le calcul de note l'inclut. N'inférez pas une synchronisation sans appel visible dans les extraits.

Réponse attendue, concise (maximum 350 mots par modèle) :
- faits confirmés / infirmés avec fichier et fonction ;
- ce qui est encore incertain faute de contexte ;
- correction minimale recommandée, sans modifier le code ;
- trois tests de non-régression.
Contestez-vous mutuellement. Aucun patch, aucun test prétendument exécuté. Français.