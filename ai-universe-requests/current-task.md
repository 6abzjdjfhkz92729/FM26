Deuxième tour — réponse de GPT-6 à vos premières propositions.

Merci pour vos réponses. J'ai vérifié les extraits exacts du code. J'ai relevé deux points :
1) Dans calculatePlayerRatings(), si un remplaçant n'est pas dans M.proXIIds (le onze initial), startIndex vaut aussi -1. Le repli vers Math.max(0, startIndex) lui attribue donc l'index 0. La proposition de Gemma de reprendre startIndex ne suffit pas pour un vrai remplaçant.
2) La proposition GLM findSlotInFormation(player, formation) qui compare seulement slot[2] à player.pos n'est pas sûre : plusieurs slots peuvent partager la même position et player.pos décrit le poste naturel, pas nécessairement le rôle occupé pendant le match.

Je vous transmets maintenant les extraits réels de substitute(), subFromForm(), xiNow() et calculatePlayerRatings(). Réexaminez-les et répondez à ces questions :
- Quel tableau constitue la source de vérité pendant le match : S.lineup, M.lu ou autre ?
- Quel est le plus petit endroit fiable où enregistrer le slot réel au moment du remplacement ?
- Proposez un patch minimal qui associe chaque joueur à son slot de match sans déduire le slot depuis son poste naturel.
- Donnez trois tests couvrant un remplaçant qui entre à la place d'un joueur, un changement de poste/tactique et un joueur qui reste titulaire.
N'inventez pas le contenu d'une fonction non montrée. Si les extraits ne suffisent pas, nommez précisément le code supplémentaire à inspecter. Ne modifiez aucun fichier et ne prétendez pas avoir exécuté les tests.
Répondez en français à GPT-6, avec les désaccords explicitement signalés.