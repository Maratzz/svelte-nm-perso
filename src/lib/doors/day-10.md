## Scratchy, derrière la scène

*des idées qui ont été abandonnées ou retravaillées pour devenir autre chose*

- des fenêtres à superposer et qui auraient formé ensemble un dessin ou un code ou un mot, façon pièces de puzzle *jigsaw*.
- des boutons à cliquer dans un certain ordre, avec des intéractions en javascript. Comme les renvois vers les fenêtres avec les mots qui agissent en hyperlien finalement, mais un cran au-dessus. Je n'ai pas eu le courage de faire du JS pour le jeu et gérer un deuxième système par-dessus le moteur de jeu. Ce sera finalement la clé qui fera office d'intéraction externalisée, directement sur le site.
- un deuxième chapitre qui se lance après certaines conditions, façon *new game+*. La fin méta prendra finalement le relais pour implémenter cette idée. Vous avez vu qu'il y avait une fin méta, n'est-ce pas ? ;)
- une vidéo qui se lance, comme dans ######### (le concert de Death Grips) ou ######## (la deuxième fin).
- des fenêtres qui formeraient un acrostiche, voire une phrase-clé à réutiliser ailleurs. L'arc-en-ciel reprend un peu cette idée et la complexifie en quelque sorte.

*des difficultés à imaginer les puzzles*

je sais à quel point on peut imaginer qu'un puzzle est logique et fait sens dans notre tête, parce qu'on l'a fait mille fois et qu'on ne voit pas que depuis l'extérieur c'est incompréhensible. J'ai vu (et parfois joué à) suffisamment de jeux de ce genre pour voir qu'une bonne partie du travail consiste à sortir de sa tête et rendre ça intelligible pour tout le reste du monde, qui n'est pas dans notre tête.

en mettant un code couleur pour les fenêtres qui vont ensemble, soit parce qu'elles ont le même thème ou qu'elles servent pour le même puzzle, je me suis dit que ça faciliterait l'identification des différents groupes, surtout quand on finit par avoir l'écran entièrement rempli de fenêtres. Les roses pour la partie chair, les bleues pour la clé et la méta-relecture des textes précédents, les rouges pour la grille de pixels, les mauves pour le méta, les jaunes pour les textes extérieurs. Idéalement j'aurais aimé rajouter des fenêtres purement décoratives, comme la graine Pikmin qui pousse sur le fond de musique de Starseed Pilgrim, mais il ne fallait pas qu'elles soient trop distrayantes par rapport aux puzzles principaux. J'ai gardé la graine parce qu'elle était cohérente avec ce qui se passait à l'écran, mais je n'ai pas cherché à en faire plus.

*les limites du moteur*

le moteur du jeu a un gros défaut, c'est que les évènements ne se lancent qu'une seule fois, même si on clique à nouveau sur le mot associé. A partir de là, comment faire pour éviter de softlock la personne qui joue ? L'aspect le plus pénible était de contourner un peu ça en faisant en sorte que les fenêtres importantes, si elles étaient associées à un évènement déclenché, ne pouvaient pas être refermées car alors il n'y avait plus aucun moyen de les faire apparaître à cause de cette contrainte des évènements uniques. Beaucoup de fenêtres ont été labellées "data-pinned" du coup, ce qui veut dire qu'elles n'ont pas de croix pour les refermer, peut-être trop à mon goût. Et en même temps, j'ai trouvé que ça participait à générer le sentiment de fouiller dans des données de plus en plus nombreuses et qui échappent à notre contrôle.

il y a un deuxième défaut aussi: une fenêtre B qui vient remplacer le contenu d'une fenêtre A ne signifie pas que la fenêtre B a été ouverte pour autant. En fait elle a juste remplacé le contenu. Et pour les évènements qui surveillent si une fenêtre a été *ouverte*, ça ne marche pas du coup. J'ai dû bidouiller pas mal de détours pour avoir les effets recherchés du remplacement et de l'activation en même temps.

*pour la prochaine fois*

non, il n'y aura pas de prochaine fois