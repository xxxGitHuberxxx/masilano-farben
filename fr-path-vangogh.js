// v7.8 French path step texts: vangogh life path.
// Faithful translation of the existing DE/EN. No new facts.
// Letter quotes are translations of the German self-translations
// (except letter 569 / blvdclichy: from Vincent’s own English).
// Citations keep letter numbers, recipients, places and dates.
(function () {
  var P = window.FR = window.FR || {};
  var pt = P.pathTexts = P.pathTexts || {};
  var add = {
  "minersnow": {
    "text": [
      "À l’hiver 1880, Vincent dessine les mineurs de Cuesmes qui, à l’aube, traversent la neige pour aller à la fosse. Il connaît de près la vie du Borinage : maisons étroites, vêtements mouillés, dures postes sous terre.",
      "La famille ne comprend pas pourquoi il reste là. Le père aurait préféré une vie rangée près d’Etten. Vincent se dérobe – et dans ces feuilles il cherche déjà ce qui fera plus tard de lui un peintre : des êtres au travail, sans les enjoliver."
    ],
    "fact": "La feuille naît à une époque où Vincent compte à peine encore comme peintre. Beaucoup de travaux précoces du Borinage sont des dessins, souvent au crayon sombre sur un papier simple.",
    "quote": {
      "text": "Ce que la mue est pour les oiseaux, le temps où ils changent de plumage, c’est pour nous, êtres humains, le malheur, le temps difficile. On peut rester coincé dans cette mue, mais on peut aussi en sortir comme renouvelé.",
      "cite": "Lettre 155, Cuesmes, vers le 22–24 juin 1880, à Theo"
    }
  },
  "burden": {
    "text": [
      "Les porteuses de fardeaux – des femmes qui traînent de lourds sacs – appartiennent aux premières grandes feuilles de figures de Vincent. Dans le Borinage, il a vu comment les femmes, à côté du travail de la fosse, portaient la vie des cités.",
      "En septembre 1880, il prend la décision qui déterminera le reste de sa vie : il veut dessiner, sérieusement et chaque jour. Theo doit le soutenir dans cela. Du prédicateur raté naît un débutant qui s’enseigne le métier à lui-même."
    ],
    "fact": "Le motif des porteuses courbées reste longtemps fidèle à Vincent. Des années plus tard, il le reprend en France, cette fois en couleur.",
    "quote": {
      "text": "Quoi qu’il en soit : je me relèverai, je reprendrai le crayon que j’ai laissé là dans mon grand découragement, et je me remettrai à dessiner – et à partir de là, me semble-t-il, tout a changé pour moi, et maintenant je suis en chemin.",
      "cite": "Lettre 158, Cuesmes, 24 septembre 1880, à Theo"
    }
  },
  "marsh": {
    "text": [
      "Dès son arrivée à Etten, Vincent dessine le paysage qu’il a devant la porte : fossés, pâturages, un marais avec des nénuphars. La feuille est encore modeste – mais elle montre avec quel sérieux il prend l’observation.",
      "Theo continue d’envoyer de l’argent et des conseils. Dans les lettres, les frères parlent déjà comme d’une entreprise commune : Vincent doit devenir peintre, Theo lui tiendra le dos."
    ],
    "fact": "L’aquarelle appartient aujourd’hui à la National Gallery of Canada à Ottawa. C’est l’une des rares feuilles en couleur de l’année 1881."
  },
  "sickle": {
    "text": [
      "Dans les champs autour d’Etten, Vincent dessine des paysans au travail. Ce garçon à la faucille s’agenouille dans l’herbe – une scène simple, observée de près, encore sans l’éclat plus tard si connu.",
      "Il étudie les corps, la posture, les souliers lourds. La vie paysanne devient son premier grand sujet, longtemps avant que naissent Les Mangeurs de pommes de terre."
    ],
    "fact": "La feuille se trouve au Kröller-Müller Museum à Otterlo, qui conserve l’une des plus riches collections Van Gogh au monde."
  },
  "sower81": {
    "text": [
      "Vincent reprend le semeur de Jean-François Millet, qu’il admire. Millet avait peint le travail des champs avec dignité et sérieux. Vincent dessine le semeur d’après lui – comme exercice et comme profession de foi : il veut être un peintre des gens simples.",
      "Le semeur reste un motif conducteur. Des années plus tard, à Arles, il le peint à nouveau, alors en or et en violet. Ici à Etten, c’est encore un homme en sabots qui jette la semence."
    ],
    "fact": "Vincent n’a jamais rencontré Millet en personne, mais il étudie sans cesse ses estampes et reproductions. Plus tard, il reprend le semeur des dizaines de fois."
  },
  "ettenchurch": {
    "text": [
      "Le presbytère et l’église d’Etten : le village où vivent les parents, et la charge du père, à laquelle Vincent aspira lui-même un jour. Il avait déjà dessiné le presbytère en avril 1876, lors d’une visite, avec calme et objectivité, des années avant la querelle avec son père.",
      "Dans la maison même, l’atmosphère s’alourdit. Kee loge par moments chez la famille, et les sentiments de Vincent se heurtent à un mur."
    ],
    "fact": "Le dessin appartient au Van Gogh Museum d’Amsterdam. On voit le presbytère à gauche et le clocher à droite – la maison parentale de Vincent depuis 1875."
  },
  "schevwoman": {
    "text": [
      "Déjà à Etten, Vincent dessine une femme dans le costume de Scheveningen, le village de pêcheurs près de La Haye. Peut-être l’a-t-il vue lors d’une sortie, peut-être dessinée d’après un modèle.",
      "À l’été 1881, il tombe amoureux de Kee et le lui avoue : c’est comme si elle était son prochain, et lui le sien. En novembre, il le raconte à Theo. Il résume le refus de Kee en trois mots néerlandais : « nooit neen nimmer » – jamais, non, plus jamais."
    ],
    "fact": "Kee Vos-Stricker était la fille d’un oncle de Vincent, pasteur à Amsterdam, et déjà veuve. Elle ne voulait pas de la demande, et la famille se rangea derrière elle.",
    "quote": {
      "text": "Mais quand je le lui ai dit, elle m’a répondu que son passé et son avenir ne faisaient qu’un pour elle et qu’elle ne pourrait donc jamais répondre à mes sentiments.",
      "cite": "Lettre 179, Etten, 3 novembre 1881, à Theo"
    }
  },
  "beermug": {
    "text": [
      "La nature morte à la chope et aux fruits appartient aux premiers tableaux à l’huile de Vincent. Anton Mauve, peintre respecté de l’école de La Haye et apparenté à la famille, l’a encouragé à peindre avec la couleur.",
      "Vincent envoie des dessins à Mauve, espère un enseignement – et en même temps s’enfonce toujours plus dans la querelle avec le père. À Noël 1881, la rupture a lieu. Quelques jours plus tard, Vincent est à La Haye."
    ],
    "fact": "Anton Mauve était marié à Jet Carbentus, une cousine de la mère de Vincent. Par cette parenté, Vincent trouve le chemin vers la scène artistique de La Haye.",
    "quote": {
      "text": "J’aime vraiment Pa et Moe, mais c’est une tout autre sorte d’affection que celle que j’ai pour toi ou pour Mauve. Pa ne peut pas vivre et sentir avec moi, et je ne peux pas m’introduire dans le système de Pa et Moe.",
      "cite": "Lettre 193, Etten, vers le 23 décembre 1881, à Theo"
    }
  },
  "carpyard": {
    "text": [
      "De la fenêtre de son atelier sur le Schenkweg, Vincent regarde une cour intérieure : du bois, des cordes à linge, de petits toits, le quotidien des voisins. Il dessine cette vue au printemps 1882, avec précision et beaucoup de patience.",
      "L’atelier est pour lui plus qu’une pièce. C’est la preuve qu’il vit maintenant vraiment comme peintre – même si l’argent est court et que Mauve se retire."
    ],
    "fact": "L’atelier se trouvait sur le Schenkweg, alors à la lisière de La Haye. Aujourd’hui le quartier est bâti ; la vue depuis la fenêtre ne se voit plus que dans les feuilles de Vincent.",
    "quote": {
      "text": "Fin janvier, je pense environ quinze jours après mon arrivée ici, Mauve fut soudain tout changé dans son humeur à mon égard – aussi peu amical qu’il avait été amical auparavant.",
      "cite": "Lettre 219, Den Haag, vers le 21 avril 1882, à Theo"
    }
  },
  "nursery": {
    "text": [
      "Juste à côté se trouve la pépinière de Pierre van de Putte : plates-bandes, allées, arbres dépouillés, en hiver souvent sous la neige. Vincent la dessine à plusieurs reprises. Entre les maisons grises de La Haye, il trouve déjà ici un peu de couleur et d’ordre.",
      "Le dessin est aujourd’hui au Rijksmuseum. Il montre avec quel soin, cette année-là, il exerce le métier : la perspective, les plans, le temps qu’il fait au-dessus de la ville."
    ],
    "fact": "La pépinière se trouvait directement sur le Schenkweg, donc à la porte de Vincent. Il n’avait pas à aller loin pour trouver un motif."
  },
  "factory": {
    "text": [
      "La Haye n’est pas seulement une élégante petite ville de résidence. Vincent dessine aussi l’industrie : hangars, chaudières, fumée, arbres dépouillés. L’usine lui paraît aussi digne d’être peinte qu’une église ou un chemin de dunes.",
      "Il cherche, comme il l’écrit à Theo, à saisir la vie « en profondeur » – pas seulement le beau que l’on attend dans les salons."
    ],
    "fact": "Le dessin appartient à la Staatliche Kunsthalle Karlsruhe. Il montre que déjà à La Haye Vincent ne fuit pas le moderne et l’inconfortable."
  },
  "stormbeach": {
    "text": [
      "En août 1882, Vincent plante le chevalet dans le vent de Scheveningen. La mer est haute, le ciel est lourd, de petites figures se penchent contre la tempête. Dans la peinture mouillée souffle du vrai sable de plage – il est encore dans le tableau aujourd’hui.",
      "C’est l’un de ses premiers vrais tableaux en plein air. Après les dessins sombres du début, on voit déjà ici le peintre qui veut faire entrer le temps qu’il fait lui-même dans la couleur."
    ],
    "fact": "Au Van Gogh Museum, on peut encore reconnaître le sable dans la peinture. Vincent a vraiment peint le tableau sur la plage, pas seulement à l’atelier d’après des croquis."
  },
  "calmbeach": {
    "text": [
      "Il peint aussi la même plage par vent calme : deux bateaux, une eau tranquille, une vaste étendue gris-brun. Pour lui, cet été-là, Scheveningen est un atelier en plein air.",
      "Entre les courses vers la côte, il continue de travailler en ville – et sa vie privée change profondément précisément en ces mois, comme tu le verras à la prochaine station."
    ],
    "fact": "« Par vent calme » et « Par tempête » vont ensemble : Vincent s’exerce à saisir le même motif sous des temps différents."
  },
  "bleach": {
    "text": [
      "Sur les prés derrière les dunes, le linge est mis à blanchir : de longues bandes de toile, des femmes au travail, l’horizon plat de Scheveningen. Vincent peint la scène dans des tons assourdis, terreux.",
      "L’école de La Haye aimait ces paysages gris et silencieux. Vincent apprend d’elle – et plus tard, en France, va bien au-delà."
    ],
    "fact": "Le blanchiment du linge sur des prés ouverts était un spectacle quotidien sur la côte néerlandaise. Vincent ne peint pas une idylle, mais un paysage de travail."
  },
  "nets": {
    "text": [
      "Dans les dunes, des femmes sont assises et raccommodent des filets. C’est le monde des familles de pêcheurs de Scheveningen, en costume et avec le travail rude au bord de la mer.",
      "Cette année-là, Vincent passe de longues heures parmi ces gens. Il veut comprendre leur attitude, leurs mains, leur paysage – tout comme, dans le Borinage, il a compris les mineurs."
    ],
    "fact": "Les rapièceuses de filets sont un motif typique de l’école de La Haye. Avec ce tableau, Vincent s’inscrit dans une tradition néerlandaise qu’il quittera bientôt."
  },
  "willow": {
    "text": [
      "Un saule têtard de travers se dresse le long d’un chemin, le ciel est vaste, la terre plate. Vincent peint l’arbre comme une figure – courbé, tenace, dressé contre le temps qu’il fait.",
      "Les arbres deviennent souvent chez lui des êtres. Plus tard, à Saint-Rémy, il peint oliviers et cyprès avec la même intensité."
    ],
    "fact": "L’aquarelle appartient au Van Gogh Museum. Les saules têtards marquent encore aujourd’hui le paysage néerlandais des rivières et des fossés."
  },
  "dunes": {
    "text": [
      "Les dunes derrière Scheveningen : de l’herbe, du sable, un ciel vaste. Vincent sort quand le temps le permet, et ramène des croquis à l’atelier.",
      "Dans ces paysages, on remarque comment il s’éloigne du pur dessin. La couleur devient plus hardie, les coups de pinceau plus libres."
    ],
    "fact": "Scheveningen se trouvait alors encore nettement aux portes de la ville. Aujourd’hui le lieu a grandi avec La Haye."
  },
  "girlwood": {
    "text": [
      "Dans le bois près de La Haye, Vincent peint une jeune fille en vêtements clairs parmi les troncs et un sol d’automne. Soudain il y a beaucoup de couleur : rouge rouille, or, vert profond.",
      "Après les plages grises, ce tableau fait l’effet d’un souffle. Vincent découvre qu’il peut peindre non seulement la misère et le travail, mais aussi la lumière dans le sous-bois."
    ],
    "fact": "Le tableau a été fait en 1882. Il appartient aux travaux les plus colorés de la période de La Haye et est donc particulièrement beau à colorier."
  },
  "forestedge": {
    "text": [
      "Un chemin mène dans le bois, les troncs se tiennent comme des colonnes, le ciel luit entre les cimes. Vincent peint la lisière avec calme, presque solennellement.",
      "À La Haye, en ces mois, il apprend à composer les paysages comme un tout – et pas seulement à poser des figures isolées sur une feuille."
    ],
    "fact": "Le tableau se trouve au Kröller-Müller Museum à Otterlo. La lisière du bois est un motif que Vincent reprend plus tard à Nuenen et en France."
  },
  "sorrow": {
    "text": [
      "« Sorrow » – Chagrin – est la feuille la plus célèbre de ces mois. Sien est assise nue, recroquevillée sur elle-même, la tête posée sur les bras. En bas, Vincent a écrit une phrase de Michelet : Comment se fait-il qu’il puisse y avoir sur la terre une femme seule ?",
      "Il a employé Sien comme modèle tout l’hiver, aidé à payer son loyer, l’a protégée, elle et l’enfant, de la faim et du froid, autant qu’il le pouvait. La feuille n’est pas une accusation en grands mots. C’est un regard précis et dur."
    ],
    "fact": "Vincent a dessiné « Sorrow » et l’a multipliée en lithographie. Le mot du titre est anglais – il l’a écrit lui-même ainsi sous la figure.",
    "quote": {
      "text": "Cet hiver j’ai rencontré une femme enceinte, abandonnée par l’homme dont elle portait l’enfant. Une femme enceinte qui, en hiver, errait dans la rue – et devait gagner son pain, tu sais bien comment. J’ai pris cette femme comme modèle et j’ai travaillé avec elle tout l’hiver.",
      "cite": "Lettre 224, Den Haag, vers le 7 mai 1882, à Theo"
    }
  },
  "churchpew": {
    "text": [
      "Dans un banc d’église, les fidèles sont assis tout contre, de vieux visages, des fichus, un enfant. Vincent dessine les gens qu’il rencontre dans les quartiers pauvres et les salles d’attente de La Haye.",
      "Il se sent, comme il l’écrit à Theo, au « cœur du peuple ». Les salons fins de la ville ne sont pas son monde."
    ],
    "fact": "La feuille se trouve au Kröller-Müller Museum. À La Haye, Vincent fréquentait souvent des lieux publics – soupes populaires, salles d’attente, églises – pour trouver des modèles."
  },
  "lottery": {
    "text": [
      "Devant le bureau de la loterie d’État, les gens se pressent, dans l’espoir d’un billet. Vincent peint la scène comme une image de la pauvreté et du désir d’une issue.",
      "Lui-même vit des envois de Theo. Le savoir d’être dépendant l’accompagne à travers toutes ces années – et le rend attentif aux gens qui attendent un coup de chance."
    ],
    "fact": "Le bureau de la loterie d’État était un motif connu de la peinture sociale. Vincent montre ceux qui attendent comme un groupe, non comme des « types » isolés dont on rirait."
  },
  "bulbfields": {
    "text": [
      "Soudain la Hollande s’illumine : des plates-bandes de tulipes et de jacinthes en bandes droites, rose, jaune, bleu, blanc, devant de basses maisons sous un ciel vaste. Vincent peint les champs des horticulteurs – l’un des tableaux les plus colorés de ses années néerlandaises.",
      "Le tableau naît en 1883, vers la fin de la période de La Haye. On voit déjà le peintre qui, plus tard, en Provence, libérera la couleur. Ici elle est encore liée aux plates-bandes, mais elle est là."
    ],
    "fact": "Le tableau est accroché à la National Gallery of Art à Washington. Il fait partie des rares tableaux précoces de Vincent qui ont déjà une chromaticité si claire et joyeuse."
  },
  "cows": {
    "text": [
      "Des vaches dans un pré, un vaste ciel du soir, le vert profond des pâturages néerlandais. Vincent peint avec calme et de façon terreuse, encore tout près de l’école de La Haye.",
      "La vie avec Sien devient plus difficile. Manque d’argent, maladie, le refus de la famille : l’espoir d’une vie commune stable pâlit."
    ],
    "fact": "Le tableau a été fait en 1883, dans la dernière année de La Haye. Le paysage paraît paisible – le quotidien de Vincent, alors, ne l’était souvent pas."
  },
  "wheelbarrow": {
    "text": [
      "Une brouette se tient dans une terre humide et verte, sous un ciel clair. Un motif simple, soigneusement peint – typique du regard de Vincent à cette époque : il n’a pas besoin d’un château, il a besoin d’un outil dans l’herbe.",
      "L’aquarelle est aujourd’hui à Cleveland. Elle montre comme sa main est déjà devenue sûre dans les paysages."
    ],
    "fact": "Le Cleveland Museum of Art conserve cette feuille. À La Haye, Vincent a peint un très grand nombre d’aquarelles, souvent vite et devant le motif."
  },
  "farmhouses": {
    "text": [
      "Des fermes sous des arbres jaunissants, un fossé, une eau tranquille : une image du bord de la ville, déjà presque en chemin vers la campagne. En 1883, le désir de quitter La Haye grandit en Vincent.",
      "En septembre, il se sépare de Sien et part pour le Drenthe, au nord. La séparation lui est dure, mais il ne voit plus d’autre voie que de continuer à travailler seul."
    ],
    "fact": "Le tableau a été fait à l’été 1883, peu avant que Vincent quitte La Haye. Les arbres dorés ont déjà l’air d’un adieu à l’ouest des Pays-Bas."
  },
  "peatfarm": {
    "text": [
      "Une basse ferme, devant elle les typiques tas de tourbe découpée. Vincent peint ce qui fait vivre la région : la tourbe que l’on coupe et que l’on sèche comme combustible.",
      "Il est arrivé à Hoogeveen le 11 septembre et voyage bientôt plus avant dans le pays, en chaland par les canaux de tourbe."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Les tas de tourbe devant les fermes étaient dans le Drenthe un spectacle quotidien et caractéristique.",
    "quote": {
      "text": "C’est ici tout entier ce que je trouve beau. C’est-à-dire : ici il y a la paix.",
      "cite": "Lettre 393, Nieuw-Amsterdam, vers le 7 octobre 1883, à Theo"
    }
  },
  "moorwomen": {
    "text": [
      "Deux femmes travaillent dans la tourbière, courbées, sous un ciel lourd. Dans le Drenthe, Vincent retrouve le sujet qui l’accompagne depuis le Borinage : des êtres qui retournent la terre.",
      "Les couleurs restent sombres, l’attitude honnête. Il ne veut pas peindre un joli souvenir de la lande."
    ],
    "fact": "Ce tableau aussi se trouve au Van Gogh Museum. Les dos courbés des femmes rappellent les porteuses de fardeaux de 1881."
  },
  "cottages83": {
    "text": [
      "De basses chaumières sous un ciel du soir, le chaume presque aussi sombre que la terre. Vincent peint les cabanes où vivent les tourbiers.",
      "La solitude ronge. Il se demande si Sien pourrait le rejoindre, et lâche à nouveau la pensée. La vie à deux, telle qu’elle était à La Haye, ne lui paraît plus possible ici."
    ],
    "fact": "« Chaumières » a été fait en 1883 dans le Drenthe et appartient au Van Gogh Museum. La ligne basse de l’horizon laisse le ciel occuper presque la moitié du tableau."
  },
  "drawbridge": {
    "text": [
      "Le pont-levis de Nieuw-Amsterdam, en novembre, avec de la neige et des arbres dépouillés. Un homme marche sur le chemin, le ciel est clair, le monde est calme.",
      "Peu après, Vincent quitte le Drenthe. Le prochain chez-soi est le presbytère de Nuenen – et la phase de travail la plus intense de ses années néerlandaises."
    ],
    "fact": "L’aquarelle appartient au Groninger Museum. Nieuw-Amsterdam était un lieu jeune dans les colonies de tourbe, avec des canaux et des ponts-levis plutôt que de vieilles rues de ville."
  },
  "parsonage": {
    "text": [
      "Au printemps 1884, Vincent peint le jardin du presbytère : allées, plates-bandes, une femme, la tour à l’arrière-plan. C’est le terrain sur lequel il vit et travaille maintenant.",
      "Le jardin devient, en ces deux années, un motif récurrent – au printemps, sous la neige, avec et sans figures. Il est à la fois le domaine des parents et le propre champ d’observation de Vincent."
    ],
    "fact": "Le tableau appartient au Groninger Museum. En mars 2020, il a été volé lors d’un prêt au Museum Singer Laren et est depuis lors manquant. La photographie ici date du temps d’avant."
  },
  "oldtower": {
    "text": [
      "La vieille tour de Nuenen se dresse au crépuscule dans le champ, une figure solitaire passe, au-dessus de l’horizon est suspendue la lune. Vincent peint la tour à plusieurs reprises – comme silhouette, comme signe du village, comme quelque chose qui demeure tandis que les êtres passent.",
      "Plus tard, après la mort du père, le cimetière auprès de cette tour prendra encore un autre sens pour lui."
    ],
    "fact": "La tour médiévale de Nuenen a été abattue en 1885. Les tableaux de Vincent sont parmi les derniers témoignages de la façon dont elle se tenait dans le paysage."
  },
  "millgennep": {
    "text": [
      "Sur les cours d’eau autour de Nuenen se tiennent de vieux moulins. Vincent peint le moulin à eau de Gennep avec ses roues, l’eau et le ciel vaste – l’un des morceaux de terre les plus vivants de ces années.",
      "Il va à pied dans les hameaux alentour, souvent par mauvais temps, et revient à l’atelier avec des études."
    ],
    "fact": "Le tableau appartient à la Colección Carmen Thyssen-Bornemisza. Gennep se trouve près de Nuenen, sur l’un des nombreux ruisseaux de la région."
  },
  "millkollen": {
    "text": [
      "Il peint le moulin à eau de Kollen (Collse watermolen) dans des tons plus vigoureux et plus chauds : le bois sombre, le vert des arbres, l’eau sous la roue.",
      "À côté des paysages, Vincent s’assied des heures durant auprès des tisserands du village. Les moulins et les métiers de Nuenen sont pour lui le même monde : le métier, la patience, une vie tirée de la matière."
    ],
    "fact": "Le Collse watermolen se tient encore aujourd’hui près d’Eindhoven et est un motif Van Gogh bien connu. Le tableau est conservé par le Noordbrabants Museum."
  },
  "poplars": {
    "text": [
      "En octobre 1884, Vincent peint une allée de peupliers dans un or et un vert d’automne. Au bout du chemin se tient une petite construction, une figure marche dans l’ombre. C’est l’un des plus beaux tableaux de couleur de la période de Nuenen.",
      "On voit comme il est allé loin depuis les dessins gris de 1880 – et l’on remarque en même temps que la grande clarté de la France manque encore. L’or siège encore dans la terre, non dans le soleil."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Vincent aimait les allées : elles donnent à un paysage une direction, une profondeur et un rythme silencieux."
  },
  "villagenight": {
    "text": [
      "Un village paysan le soir, peu plus que de sombres toits sous un ciel jaune-brun. À Nuenen, Vincent cherche souvent le crépuscule, la lumière de la lampe, l’heure où le travail finit.",
      "Cette humeur mène tout droit aux Mangeurs de pommes de terre : une vie qui se rassemble autour de la table et de la lampe, quand il a fait noir dehors."
    ],
    "fact": "Le tableau est accroché au Rijksmuseum à Amsterdam. Il est petit et très sombre – en le coloriant, la patience vaut la peine, alors le village apparaît hors de la nuit."
  },
  "shepherd": {
    "text": [
      "Un berger pousse son troupeau à travers le champ, le ciel est vaste, les moutons sont une seule masse en mouvement. Vincent peint la vie de la campagne de Nuenen sous toutes ses formes : non seulement des tisserands et des fossoyeurs, mais aussi des gardiens et des troupeaux.",
      "Le format long et étroit souligne l’étendue de la plaine brabançonne."
    ],
    "fact": "Le tableau appartient au Museo Soumaya à Mexico. Un berger avec son troupeau est un motif que Vincent a aussi exercé encore et encore dans des dessins."
  },
  "potatplant": {
    "text": [
      "Des paysans plantent des pommes de terre : un homme, une femme, un bœuf, le long sillon. Le sujet « pomme de terre » occupe Vincent toute l’année – de la mise en terre des tubercules jusqu’au repas dans le plat.",
      "Il veut montrer d’où vient la nourriture qu’il rassemble plus tard sur la table des Mangeurs de pommes de terre."
    ],
    "fact": "Les pommes de terre étaient l’aliment de base de la population rurale brabançonne. Vincent peint tout le cercle : planter, récolter, éplucher, manger."
  },
  "stillclogs": {
    "text": [
      "Quand le temps le retient à l’intérieur, Vincent peint des natures mortes : cruches, bouteilles, sabots. De simples choses de la maison, en couleurs terreuses, posées fermement et lourdement sur la table.",
      "Ces exercices entraînent son œil aux valeurs de tons – exactement ce dont il a besoin pour un grand intérieur avec des figures."
    ],
    "fact": "Les sabots appartiennent presque toujours aux tableaux paysans de Vincent. Ils sont le contraire de l’élégance de salon, et c’est exactement ce qu’il veut."
  },
  "honesty": {
    "text": [
      "Dans un vase se tiennent des feuilles d’honnêteté séchées, qu’on appelle en allemand Judaspfennig : des disques ronds, couleur nacre. Parmi elles, un feuillage rouge et vert. Un tableau silencieux, étrangement précieux, dans une année autrement si terreuse.",
      "Vincent montre ici qu’il peut aussi peindre des choses tendres et claires – pas seulement la tourbe et la lampe."
    ],
    "fact": "La monnaie-du-pape (Lunaria) se conserve séchée tout l’hiver. Le tableau appartient au Van Gogh Museum."
  },
  "weaverwin": {
    "text": [
      "Un tisserand est assis au métier, concentré, dans une pièce sombre. Par la fenêtre ouverte, on voit des champs et la tour de Nuenen. Dedans le travail, dehors le village – dans un seul tableau.",
      "En 1884, Vincent a peint des dizaines d’études de tisserands. Les métiers sont pour lui de grandes machines presque animales, qui enserrent la personne. Il respecte la patience de ce métier."
    ],
    "fact": "Le tableau est accroché à la Neue Pinakothek à Munich. La tour dans la fenêtre ancre fermement la scène à Nuenen."
  },
  "wintergarden": {
    "text": [
      "Le jardin du presbytère en hiver, comme un grand dessin à la plume de roseau : un arbre noueux, des branches nues, la tour au loin, des allées sous un ciel de plomb. Vincent dessine le jardin comme si l’arbre était un être avec des veines et des articulations.",
      "C’est l’hiver 1884/85, l’hiver des nombreuses études de têtes et de mains qui entrent plus tard dans Les Mangeurs de pommes de terre. La maison des parents se tient tout contre ce jardin."
    ],
    "fact": "Le dessin appartient au Musée des Beaux-Arts de Budapest. Vincent a aussi peint à l’huile le jardin hivernal du presbytère ; cette feuille montre particulièrement clairement comment il construit les arbres « de l’intérieur »."
  },
  "congreg": {
    "text": [
      "Des gens quittent l’église réformée de Nuenen, de petites figures devant le bâtiment, des arbres dépouillés tout autour. Vincent avait commencé le tableau en 1884 et continue d’y travailler en 1885, après la mort du père.",
      "Theodorus van Gogh meurt de façon inattendue le 26 mars 1885. Vincent est bouleversé, même après toutes les querelles. L’église dans laquelle le père voulut prêcher et prêcha devient, en ces semaines, une image de souvenir."
    ],
    "fact": "Le tableau achevé appartient au Van Gogh Museum. Après la mort du père, Vincent a retravaillé les figures et l’humeur. Ce n’est pas un portrait du père, mais une image de son village et de sa charge.",
    "quote": {
      "text": "Je suis encore tout à fait sous l’impression de ce qui vient d’arriver.",
      "cite": "Lettre 490, Nuenen, 6 avril 1885, à Theo"
    }
  },
  "potato": {
    "text": [
      "Les Mangeurs de pommes de terre sont le but de tout ce premier tronçon du parcours. Cinq personnes sont assises sous une lampe autour d’un plat, les visages sont rudes, les mains lourdes, la couleur est celle de la terre et des peaux de pomme de terre.",
      "Tout l’hiver, Vincent a étudié les têtes et les mains des paysans de Nuenen. Il ne veut pas une jolie idylle de famille. Il veut que l’on voie qui sont ces êtres – et avec quoi ils ont gagné leur nourriture.",
      "Ici s’achèvent les années néerlandaises. Devant Vincent se trouvent Anvers, Paris, Arles, Saint-Rémy et Auvers. La couleur deviendra plus claire. Mais l’attitude qui commence ici, il ne la lâche jamais tout à fait."
    ],
    "fact": "Début mai 1885, Vincent envoie le tableau à Theo à Paris. Il reste son plus important tableau de figures des années néerlandaises – et le commencement de tout ce qui vient ensuite.",
    "quote": {
      "text": "J’ai très délibérément travaillé à ceci : que l’on ait l’idée que ces gens qui mangent leurs pommes de terre près de leur petite lampe ont eux-mêmes retourné la terre avec les mêmes mains qu’ils mettent dans le plat – et qu’il s’agit donc de travail manuel, et du fait qu’ils ont si honnêtement gagné leur nourriture.",
      "cite": "Lettre 497, Nuenen, 30 avril 1885, à Theo"
    }
  },
  "snowyards": {
    "text": [
      "De la fenêtre de sa chambre, Vincent voit des cours sous la neige : des toits de travers, des arbres dépouillés, un étroit chemin entre les maisons. C’est l’un des premiers tableaux anversois, peint en décembre 1885.",
      "La ville est encore sombre comme Nuenen, mais ce n’est plus le village. Derrière ces murs se trouvent le port, les musées et l’espoir de travailler comme peintre parmi des gens qui achètent des tableaux."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Vincent mentionne expressément l’étude depuis la fenêtre dans une lettre à Theo – l’un des rares motifs anversois que l’on peut assigner aussi clairement.",
    "quote": {
      "text": "La semaine dernière j’ai encore peint trois études, une avec des derrières de vieilles maisons – vues de ma fenêtre – et deux dans le parc.",
      "cite": "Lettre 546, Antwerpen, vers le 6 décembre 1885, à Theo"
    }
  },
  "antoldman": {
    "text": [
      "À Anvers, Vincent cherche des modèles, souvent des personnes âgées, qu’il peut à peine se payer. Cet homme barbu est assis de profil, la lumière pose dur sur le front et le nez.",
      "Il veut rassembler des têtes, non une idylle paysanne. La ville lui donne d’autres visages que Nuenen, et il les peint vite, avec les mêmes tons terreux qu’il a apportés du Brabant."
    ],
    "fact": "Le portrait a été fait en décembre 1885 et appartient au Van Gogh Museum. Vincent écrit à Theo qu’il peint à nouveau des têtes – même quand il ne peut pas payer le modèle."
  },
  "antwoman": {
    "text": [
      "Les cheveux défaits, le regard direct : à Anvers, Vincent peint des femmes du quartier du port où il habite. Ce ne sont pas des portraits enjolivés, mais des études d’après nature.",
      "Dans la même chambre, des images japonaises sont accrochées au mur. Les couleurs étrangères et les formes plates l’occupent déjà ici, longtemps avant qu’il peigne à Paris des tableaux entiers d’après Hiroshige et Eisen."
    ],
    "fact": "Le petit tableau appartient au Van Gogh Museum. Vincent achète les gravures en couleurs dans le quartier du port – à bon marché, et à Paris elles lui restent une étoile conductrice.",
    "quote": {
      "text": "Mon atelier est assez supportable, surtout parce que j’ai épinglé aux murs un tas d’images japonaises, qui m’amusent beaucoup. Tu les connais : ces petites figures de femmes dans des jardins ou sur la plage, des cavaliers, des fleurs, des branches d’épine noueuses.",
      "cite": "Lettre 545, Antwerpen, 28 novembre 1885, à Theo"
    }
  },
  "midwife": {
    "text": [
      "La vieille femme porte une coiffe blanche, le visage est large et ferme. À Anvers on l’appelle plus tard la sage-femme – on ne sait pas avec certitude si le nom est juste.",
      "Vincent reste auprès des têtes des gens simples. Même en ville, il ne cherche pas d’élégantes commanditaires, mais des visages qui montrent le travail et l’âge."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum et a été fait en décembre 1885. La coiffe rappelle encore les études paysannes de Nuenen, mais le pinceau est déjà un peu plus libre."
  },
  "redribbon": {
    "text": [
      "Un ruban rouge dans les cheveux sombres, un col clair, la tête de trois quarts : ici la couleur est déjà un peu plus hardie que dans les têtes paysannes brabançonnes.",
      "Dans les musées, Vincent a vu Rubens et parle dans les lettres de carmin, de cobalt et de vert émeraude. La palette s’éclaircit lentement, avant même que Paris ne prenne cela tout à fait en charge."
    ],
    "fact": "Le portrait est dans une collection particulière. Le ruban rouge est un petit signe, mais clair : Vincent commence à poser la couleur pure comme accent."
  },
  "womanblue": {
    "text": [
      "Une jeune femme en robe bleue, le regard va de côté. En ces semaines, Vincent peint, autant que l’argent le permet, un portrait après l’autre.",
      "En même temps, il pense déjà à Paris. Theo lui-même a proposé que Vincent pourrait dessiner chez Cormon. Le saut dans la grande ville devient un plan commun des frères."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Quelques semaines plus tard, Vincent est assis, à peine annoncé, au Louvre et attend Theo.",
    "quote": {
      "text": "Cela me fait un très grand plaisir que tu proposes maintenant toi-même aussi le plan d’aller chez Cormon.",
      "cite": "Lettre 557, Antwerpen, vers le 2 février 1886, à Theo"
    }
  },
  "skullcig": {
    "text": [
      "Un crâne anatomique, une cigarette allumée entre les dents : le tableau le plus connu de l’académie d’Anvers. C’est une plaisanterie entre étudiants – et une étude précise des os.",
      "Là, Vincent dessine d’après des plâtres et des squelettes, souvent plus longtemps qu’il ne le voudrait. La feuille montre qu’il peut tordre le devoir académique en quelque chose de sien : sec, tranchant et un peu insolent."
    ],
    "fact": "Le petit tableau appartient au Van Gogh Museum. Il naît à l’hiver 1885/86 à l’académie et est l’un des rares travaux anversois que l’on reconnaît aussitôt."
  },
  "roofsparis": {
    "text": [
      "Des toits gris et bleus sous un ciel vaste : l’un des premiers tableaux urbains de Paris. Vincent ne regarde plus des cours sous la neige, mais par-dessus une métropole.",
      "Il est arrivé chez Theo, presque sans prévenir. La lettre au frère est courte et en français – ils vivent maintenant dans la même ville et n’ont plus qu’à se rejoindre."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. La vue haute sur les toits appartient aux premières tentatives de saisir Paris comme ville, encore dans une couleur plutôt assourdie.",
    "quote": {
      "text": "Ne m’en veux pas d’être venu tout d’un coup. J’y ai tant pensé, et je crois que de cette façon nous gagnons du temps. Je serai au Louvre à partir de midi, ou plus tôt si tu veux.",
      "cite": "Lettre 567, Paris, vers le 28 février 1886, à Theo"
    }
  },
  "pontlouvre": {
    "text": [
      "Le pont du Carrousel, derrière lui la longue façade du Louvre. C’est exactement ici que Vincent donne rendez-vous au frère le jour de son arrivée.",
      "Pour lui, Paris devient non seulement un atelier, mais un musée : Delacroix, les anciens, et bientôt les nouveaux tableaux que Theo connaît dans le commerce de l’art. La ville est claire au bord du fleuve, le pinceau se relâche."
    ],
    "fact": "Le tableau est accroché à la Ny Carlsberg Glyptotek à Copenhague. Il lie le fleuve, le pont et le Louvre en un seul regard – le nouveau champ de travail de Vincent."
  },
  "luxembourg": {
    "text": [
      "Au jardin du Luxembourg, les gens flânent sous de hauts arbres, l’allée de gravier est claire, les cimes déjà vertes. Vincent découvre le parc comme motif, plus seulement le champ et le village.",
      "La couleur reste d’abord encore retenue, mais l’air est autre qu’en Brabant : plus de lumière, plus de mouvement, plus de ville."
    ],
    "fact": "Le tableau appartient au Clark Art Institute à Williamstown. Le jardin du Luxembourg était un motif favori des impressionnistes – Vincent s’en approche à sa manière."
  },
  "july14": {
    "text": [
      "Des drapeaux, des lanternes, un soir de fête : Vincent peint le 14 juillet, la fête nationale française. Le rouge, le bleu et le blanc luisent entre les arbres.",
      "C’est un motif parisien de part en part. L’homme de Zundert ne fête pas sa propre patrie, mais la lumière et la foule de la ville dans laquelle il vit maintenant."
    ],
    "fact": "Le tableau appartient à la Villa Flora à Winterthur. C’est l’un des travaux parisiens précoces les plus colorés, et il montre comme la palette de Vincent s’éclaircit vite après l’arrivée."
  },
  "montquarry": {
    "text": [
      "La butte Montmartre avec la carrière : en haut la ville, en bas la terre ouverte. Vincent habite tout près et connaît ces chemins pour y marcher chaque jour.",
      "En 1886, Montmartre n’est pas encore le pur quartier de plaisirs. Il y a des jardins, des moulins, des pentes – un bord de la ville qui peut lui rappeler un village, seulement beaucoup plus près du centre."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Vincent peint la butte à plusieurs reprises, en différentes saisons et lumières."
  },
  "blutefin": {
    "text": [
      "Les moulins à vent de Montmartre se tiennent encore, parmi eux le Moulin Blute-Fin. Vincent les pose contre le ciel et le versant, fermement et presque comme des repères.",
      "Pour lui, les moulins sont l’emblème de son nouveau quartier. Ils apparaissent sur plusieurs tableaux de ces années, souvent avec des chemins, des clôtures et de petites figures."
    ],
    "fact": "Le tableau appartient au Bridgestone Museum of Art à Tokyo. Les moulins de Montmartre disparaissent plus tard presque tout à fait de la ville ; Vincent en fixe un, qu’il pouvait voir chaque jour."
  },
  "guinguette": {
    "text": [
      "La Guinguette est un café-jardin sur la butte Montmartre : des tables sous le feuillage, quelques hôtes, des lanternes aux perches. On est assis en plein air, plus dans la sombre pièce paysanne.",
      "Vincent commence à peindre le plaisir parisien – encore sans les nuits criardes qui viendront plus tard à Arles, mais déjà avec de la lumière, de l’air et de la compagnie."
    ],
    "fact": "Le tableau est accroché au Musée d’Orsay à Paris. Une guinguette était un simple cabaret d’excursion au bord de la ville, avec du vin, de la musique et des tables dans le vert."
  },
  "montgardens": {
    "text": [
      "Des jardins potagers et des moulins sur la Butte Montmartre, une vue vaste, beaucoup de petits champs. Vincent peint la ville du côté où elle pousse encore et jardine.",
      "En 1887, la couleur est déjà plus claire, les coups de pinceau plus courts. On sent qu’il a travaillé dehors tout l’été – pas seulement depuis la fenêtre."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Il montre Montmartre comme une butte avec des jardins potagers, non comme une vue de carte postale des places plus tard célèbres."
  },
  "montbehind": {
    "text": [
      "Derrière le Moulin de la Galette se trouvent des jardins, des clôtures, un chemin qui descend la pente. Vincent ne cherche pas la salle de bal, mais le revers du quartier.",
      "Ce sont exactement de tels bords qui l’intéressent : là où la ville s’arrête et où il reste encore de la place pour les herbes, le bois et le vent. La lumière est déjà d’une clarté impressionniste."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Le Moulin de la Galette était célèbre pour ses bals ; Vincent préfère peindre le terrain derrière."
  },
  "impasse": {
    "text": [
      "L’impasse des Deux Frères en hiver : de la neige, un moulin, peu de passants. Une ruelle silencieuse sur la butte Montmartre, tout près du logement.",
      "Entre les tableaux d’été colorés, Vincent reste aussi auprès de telles vues dépouillées. Paris n’a pas pour lui seulement des boulevards, mais aussi d’étroits chemins et une lumière froide."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. La ruelle se trouvait à Montmartre, non loin de la rue Lepic, où les frères habitaient."
  },
  "blvdclichy": {
    "text": [
      "Le boulevard de Clichy dans la lumière du matin, des façades jaunes, des arbres dépouillés, un peu de circulation. Vincent peint la grande rue au pied de Montmartre, qui descend vers la ville.",
      "À Paris, il voit maintenant les impressionnistes de ses propres yeux. Il n’appartient pas à leur cercle, mais admire certains tableaux – et cherche lui-même une couleur plus claire, plus vivante."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Le boulevard de Clichy se trouvait au-dessous du logement de la rue Lepic et était l’un des axes animés du quartier.",
    "quote": {
      "text": "À Anvers je ne savais même pas ce que c’étaient que les impressionnistes, maintenant je les ai vus et, bien que n’étant pas du club, j’ai pourtant beaucoup admiré certains tableaux impressionnistes – de Gas, figure nue – Claude Monet, paysage.",
      "cite": "Lettre 569, Paris, septembre ou octobre 1886, à Horace Mann Livens"
    }
  },
  "theoview": {
    "text": [
      "Du logement du 54 rue Lepic, le regard tombe sur des toits, des cheminées et un ciel vaste. Vincent et Theo habitent ensemble à cet étage.",
      "Parce qu’ils partagent le même ménage, il n’y a de Paris que peu de lettres à Theo. D’autant plus précieux sont les tableaux depuis la fenêtre : ils montrent ce que les frères avaient chaque jour sous les yeux."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. L’adresse 54 rue Lepic, Vincent la nomme lui-même, entre autres dans la lettre au peintre anglais Livens."
  },
  "plumtree": {
    "text": [
      "Le prunier en fleurs d’après Hiroshige : Vincent reprend la composition du maître japonais et la met à l’huile, avec un cadre de signes et de tracés qui lui sont propres.",
      "Ce qui, à Anvers, avait commencé comme une petite image au mur devient ici un grand tableau sûr de lui. Il apprend du plan plat, du cadrage et de la ligne claire."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. La gravure d’Hiroshige « Jardin des pruniers à Kameido » était le modèle ; le cadre de Vincent n’est pas une copie, mais son apport."
  },
  "rainbridge": {
    "text": [
      "Des gens se hâtent sur un pont en arche sous la pluie, le fleuve est vert, le ciel d’un bleu profond. De nouveau Vincent suit une feuille d’Hiroshige, et de nouveau il en fait quelque chose de sien.",
      "La couleur est éclatante et presque sans ombre. De tels tableaux l’aident à laisser derrière lui l’harmonie grise des années néerlandaises."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Le modèle est « Averse soudaine sur le grand pont » d’Hiroshige. Vincent garde le cadrage et exalte la couleur."
  },
  "courtesan": {
    "text": [
      "La courtisane d’après un motif d’Eisen se tient comme sur une scène, entourée d’une bordure de bambou, de grues et de grenouilles. Vincent peint le tableau d’après une reproduction, non d’après un modèle.",
      "Le Japon n’est pas pour lui un souvenir exotique. Dans ces feuilles, il cherche une autre manière de composer : claire, plane, avec une ligne vigoureuse – et il emporte cela dans les portraits des mois suivants."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Pour modèle servit une figure de Keisai Eisen, que Vincent connaissait vraisemblablement d’une revue."
  },
  "segatori": {
    "text": [
      "Agostina Segatori est assise dans son Café du Tambourin, une tasse à la main, derrière elle des ombrelles ou des éventails japonais. Elle vient d’Italie, tient le lieu et laisse Vincent y exposer.",
      "Pendant un temps, le Tambourin est son lieu dans la ville : table, boisson, conversation, tableaux au mur. La relation reste compliquée, mais le tableau retient l’amie et l’hôtesse, non la querelle plus tardive."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Le café se trouvait sur le boulevard de Clichy. Vincent y exposa des travaux et échangea des tableaux contre des repas."
  },
  "italwoman": {
    "text": [
      "La même Agostina, vue tout autrement : comme Italienne en jupe colorée, de face, contre un fond vigoureux. Le tableau est à la fois un portrait en costume et une expérience de couleur.",
      "Vincent cherche le portrait – non le tableau poli de salon, mais une figure qui porte la couleur et le caractère. Segatori lui en donne un visage qu’il connaît."
    ],
    "fact": "Le tableau est accroché au Musée d’Orsay à Paris. Si Segatori a vraiment posé n’est pas établi dans chaque détail ; l’identification est aujourd’hui tenue pour très probable."
  },
  "tanguy": {
    "text": [
      "Père Tanguy est assis les mains jointes devant un mur d’estampes japonaises. Il commerce des couleurs, est patient avec les jeunes peintres et prend souvent un tableau au lieu d’argent comptant.",
      "Pour Vincent, Tanguy est plus qu’un marchand. Dans ce portrait, l’amitié, le Japon et le nouveau coloris clair se fondent en une seule phrase : voilà comment il veut peindre les êtres."
    ],
    "fact": "Vincent a portraituré Père Tanguy à plusieurs reprises. Cette version avec les feuilles japonaises à l’arrière-plan est la plus connue ; le tableau est dans une collection particulière."
  },
  "absinthe": {
    "text": [
      "Une carafe, un verre d’absinthe, un journal sur une table de marbre devant une fenêtre. Pas un portrait, mais une nature morte silencieuse de café – typiquement Paris, typiquement 1887.",
      "Vincent a de telles tables sous les yeux au Tambourin et dans d’autres lieux. La couleur est claire, les objets sont simples, la composition presque japonaise dans sa brièveté."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. L’absinthe était dans les cafés du temps une boisson quotidienne ; Vincent la peint sans morale, comme couleur et forme."
  },
  "theoportrait": {
    "text": [
      "Theo au chapeau de paille, le regard calme, la barbe claire. Longtemps on prit le tableau pour un autoportrait ; aujourd’hui le Van Gogh Museum y voit le frère.",
      "Theo porte la vie de Vincent à Paris : le logement, l’argent, l’accès au commerce de l’art. Vincent écrit à sa sœur qu’il faut être fort pour tenir, comme Theo, tant d’années dans cette ville."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. L’identification comme Theo s’appuie sur la comparaison avec des portraits connus du frère ; plus tôt, il circulait comme autoportrait.",
    "quote": {
      "text": "Pour ma part, je trouve que l’apparence de Theo, cette dernière année, a au contraire beaucoup gagné en distinction. Il faut être fort pour soutenir comme lui la vie à Paris tant d’années.",
      "cite": "Lettre 574, Paris, fin octobre 1887, à Willemien (Wil)"
    }
  },
  "walkseine": {
    "text": [
      "Un chemin au bord de la Seine, de hauts arbres, une figure dans la lumière. Vincent peint la promenade, non le Paris historique, mais l’air frais de la banlieue.",
      "Les traits sont courts, les ombres colorées. Ici commence ce qu’il voudra plus tard hausser encore dans le Midi : la couleur comme dessin, non comme un remplissage ajouté après coup."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Asnières se trouvait sur la Seine, joignable en train et à pied ; beaucoup de peintres du temps y travaillaient en plein air.",
    "quote": {
      "text": "L’année dernière je n’ai presque rien peint d’autre que des fleurs, pour m’habituer à d’autres couleurs que le gris, à savoir le rose, le vert tendre ou vigoureux, le bleu clair, le violet, le jaune, l’orange, un beau rouge. Et quand j’ai peint cet été le paysage à Asnières, j’y ai vu plus de couleur qu’auparavant.",
      "cite": "Lettre 574, Paris, fin octobre 1887, à Willemien (Wil)"
    }
  },
  "fishing": {
    "text": [
      "Deux bateaux, un pêcheur à la ligne, le pont de Clichy au printemps. Tout est vert, jaune et bleu, l’eau tremble en traits courts.",
      "Vincent peint le loisir au bord du fleuve aussi sérieusement qu’il peignait autrefois le travail paysan. Ce qui lui importe, c’est la lumière sur l’eau et la nouvelle couleur ouverte."
    ],
    "fact": "Le tableau appartient à l’Art Institute of Chicago. Le pont de Clichy relie Asnières au côté de la ville ; Vincent le peint à plusieurs reprises cet été."
  },
  "grandejatte": {
    "text": [
      "La Seine avec le pont de la Grande Jatte : une vaste étendue d’eau, un pont, un temps clair. Tout près, Seurat peignait son célèbre tableau du dimanche – Vincent cherche le même fleuve d’une autre manière.",
      "Il ne pointille pas comme les néo-impressionnistes, mais étend la couleur en bandes mouvantes. Le lieu est moderne, le pinceau reste le sien."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. L’île de la Grande Jatte se trouvait dans le champ de vision d’Asnières et était un but d’excursion prisé."
  },
  "bridges": {
    "text": [
      "Plusieurs ponts se poussent l’un derrière l’autre sur la Seine, au-dessous un train ou un tramway, à côté un peu de verdure. Vincent bâtit avec le fer, l’eau et le feuillage un seul tissu clair.",
      "La banlieue est à la fois industrie et loisir. C’est exactement ce mélange qui l’intéresse : non le vieux Paris, mais le Paris qui est en train de s’étendre."
    ],
    "fact": "Le tableau appartient au Museum of Fine Arts à Houston. Les ponts superposés d’Asnières étaient un motif typique de la banlieue moderne."
  },
  "factories": {
    "text": [
      "Des cheminées derrière un pré, de la fumée dans le ciel d’été : les usines d’Asnières, vues du quai de Clichy. Vincent ne met pas l’industrie au bord, il en fait le tableau.",
      "Comme déjà à La Haye avec les ateliers, il cherche le travail de la ville. Seulement la couleur est maintenant une autre : vert, rose, une brume claire au lieu de la terre brune."
    ],
    "fact": "Le tableau appartient au Saint Louis Art Museum. Du quai de Clichy, la rive industrielle d’Asnières se voyait bien ; Vincent la peint comme un paysage, non comme une accusation."
  },
  "sirene": {
    "text": [
      "Le Restaurant de la Sirène se tient clair sur la rue, avec un auvent, des drapeaux et un peu de verdure. Un cabaret d’excursion où l’on pouvait s’arrêter après avoir peint ou avant le retour.",
      "Vincent peint la maison de face et avec bienveillance, presque comme une nature morte de la banlieue. La façade est jaune-blanc, l’été est posé dessus."
    ],
    "fact": "Le tableau appartient à l’Ashmolean Museum à Oxford. Il existe une seconde version semblable à Paris ; toutes deux montrent la même maison à Asnières."
  },
  "restfront": {
    "text": [
      "Devant un restaurant à Asnières : des tables en plein air, une façade, un peu d’ombre. On n’est pas encore dans la salle, mais sous le ciel.",
      "De tels motifs sont proches de Bernard et des autres qui peignent la même banlieue. Vincent retient l’arrêt quotidien sur le chemin, sans grande scène."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Il montre comme, à l’été 1887, Vincent cherche la vie dehors – même pour manger et s’asseoir."
  },
  "restint": {
    "text": [
      "À l’intérieur d’un restaurant, les tables sont prêtes, des nappes à carreaux, des fleurs, une pièce chaude, vert-jaune. Personne n’est assis, et pourtant la salle est pleine de couleur.",
      "Vincent exerce ici l’intérieur et le motif – en préparation des tableaux de chambre plus tardifs. Le plan est déjà posé rythmiquement, presque comme une étoffe."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum d’Otterlo. C’est un intérieur parisien, non la chambre plus tardive d’Arles ; mais l’amour apparenté pour une pièce à motifs se sent déjà."
  },
  "parkcouples": {
    "text": [
      "Dans le parc Voyer d’Argenson à Asnières, des couples marchent sous les arbres, l’herbe est jaune-vert, le chemin clair. Un tableau du dimanche sans raideur.",
      "Vincent observe les êtres dans le loisir, comme il observait autrefois les paysans dans le champ. Seulement les vêtements, la lumière et la couleur appartiennent à un autre monde."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Le parc d’Asnières était un lieu de promenade prisé ; Vincent le peint en plusieurs découpes."
  },
  "womanwalk": {
    "text": [
      "Une femme en robe claire marche dans l’herbe haute, l’été monte jusqu’à la hanche. La figure est petite dans le tableau, le pré est le véritable événement.",
      "La couleur et le mouvement portent la scène. C’est un tableau silencieux, et pour cela même l’un des plus accueillants de cet été."
    ],
    "fact": "Le tableau est dans une collection particulière. La femme reste sans nom ; ce qui compte, c’est le jardin, la lumière et le simple passage à travers le vert."
  },
  "undergrowth": {
    "text": [
      "Des arbres et du sous-bois, un tapis dense de feuilles, des ombres violettes et vertes. Aucune vue vaste, seulement l’intérieur d’un petit bois.",
      "Vincent s’approche des plantes, presque sans horizon. De telles études entraînent l’œil à ce qui, plus tard, dans les jardins du Midi, devient encore plus sauvage."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Des tableaux de sous-bois naissent en 1887 en plusieurs versions ; ce sont des exercices de rythme et de couleur complémentaire."
  },
  "selfdarkhat": {
    "text": [
      "L’un des premiers autoportraits parisiens : un chapeau de feutre sombre, un paletot sombre, un fond encore terreux. Vincent est arrivé, mais l’ancienne palette lui pèse encore aux épaules.",
      "Comparé aux têtes plus tardives, on voit le chemin avec une clarté particulière. Ici commence la série qui l’accompagne à travers les années parisiennes."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Il naît en 1886, peu après l’arrivée, et se tient encore plus près des tons néerlandais que des portraits plus tardifs, clairs."
  },
  "shoes": {
    "text": [
      "Une paire de souliers usés sur le sol, lourds et silencieux. Vincent les peint comme un portrait – non comme un ornement, mais comme une chose qui connaît le travail et les chemins.",
      "Entre les fleurs et les autoportraits, ce motif reste étonnamment simple. Il rappelle que, même à Paris, il reste le peintre des objets simples."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Vincent peint des souliers à Paris à plusieurs reprises ; cette paire de 1886 est l’une des plus précoces."
  },
  "hollyhocks": {
    "text": [
      "Des roses trémières dans un vase, hautes et lumineuses, presque trop grandes pour le format. Vincent s’exerce sur les fleurs à la couleur pure – jaune, rouge, vert contre un fond plus sombre.",
      "Les fleurs se fanent vite, il doit donc peindre rapidement. C’est exactement ce qu’il veut : gagner de la sûreté dans la couleur, sans longtemps corriger."
    ],
    "fact": "Le tableau appartient au Kunsthaus Zürich. Il naît en 1886, dans la première série de fleurs parisienne, avec laquelle Vincent quitte sciemment la palette grise."
  },
  "gladioli": {
    "text": [
      "Des glaïeuls et des asters dans un verre, hauts, blancs et roses, contre un fond froid. Encore un exercice, et encore un bouquet plein et festif.",
      "Theo peut plus facilement montrer de tels tableaux dans le commerce que de sombres scènes paysannes. Vincent le sait – et se sert en même temps des fleurs comme d’une école pour lui-même."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Les glaïeuls et les asters de Chine sont des fleurs d’atelier typiques de cet été et de cet automne à Paris."
  },
  "fritillaries": {
    "text": [
      "Des fritillaires impériales dans un vase de cuivre, orange et jaune contre un fond bleu profond. L’un des plus beaux tableaux de fleurs des années parisiennes, clair dans le contraste des couleurs.",
      "Ce sont exactement de tels contrastes que Vincent entend quand il parle de bleu et d’orange, de tons rompus et d’une brutalité directe. La nature morte devient un laboratoire."
    ],
    "fact": "Le tableau est accroché au Musée d’Orsay à Paris. Les couronnes impériales (Fritillaria imperialis) étaient un motif d’atelier saillant ; le chaudron de cuivre leur renvoie leur orange.",
    "quote": {
      "text": "J’ai fait une série d’études de couleur en peignant simplement des fleurs, des coquelicots rouges, des bleuets et des myosotis, des roses blanches et roses, des chrysanthèmes jaunes – cherchant des oppositions de bleu avec l’orange, de rouge et de vert, de jaune et de violet, cherchant LES TONS ROMPUS ET NEUTRES pour harmoniser des extrêmes brutaux.",
      "cite": "Lettre 569, Paris, septembre ou octobre 1886, à Horace Mann Livens"
    }
  },
  "cornflowers": {
    "text": [
      "Des coquelicots rouges et des bleuets dans un vase simple : exactement les fleurs que Vincent nomme dans la lettre à Livens. Le bouquet est dense, la couleur va jusqu’à sa voisine sans peur.",
      "Qui a encore les Mangeurs de pommes de terre en tête voit ici le tournant. Le même peintre cherche maintenant la paire sonore des couleurs complémentaires."
    ],
    "fact": "Le tableau est dans une collection particulière. Les coquelicots et les bleuets appartiennent aux fleurs récurrentes des natures mortes parisiennes, claires, champêtres et très colorées."
  },
  "cabbages": {
    "text": [
      "Des choux rouges et des oignons sur un drap, un bleu froid, un violet vigoureux. Même les légumes deviennent une étude de couleur, non une note de cuisine.",
      "Vincent reste auprès de ce qui est posé sur la table devant lui. La leçon est la même que pour les fleurs : couleur contre couleur, ferme et claire."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Aux Pays-Bas, il s’appelait « Choux rouges et oignons » ; la couleur criarde est purement parisienne."
  },
  "threebooks": {
    "text": [
      "Trois romans français jaunes sont posés sur une table, un petit bouquet avec eux. Vincent aime les naturalistes – Zola, Maupassant, les Goncourt – et aime mettre leurs livres dans le tableau.",
      "Il recommande exactement cette littérature à sa sœur. La nature morte est donc aussi un autoportrait du lecteur qui, à Paris, non seulement peint, mais écoute comment le temps parle."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Les reliures jaunes des romans contemporains étaient un motif de nature morte prisé ; Vincent les peint à plusieurs reprises."
  },
  "quinces": {
    "text": [
      "Des coings, des citrons, des poires et des raisins sur une table, tout en jaune et en or, le fond presque jaune lui aussi. Un seul champ de couleur, chaud.",
      "Vincent réduit la nature morte à une famille de tons. Cela est proche de ce qu’il appelle dans les lettres « vivre dans la couleur » : modeler non avec le gris, mais avec des couleurs parentes."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. L’ordonnance presque monochrome en jaune annonce déjà les surfaces de couleur plus tardives, encore plus hardies, d’Arles."
  },
  "selfstraw": {
    "text": [
      "Un chapeau de paille, un fond clair, le regard ferme : l’un des autoportraits parisiens les plus connus. Vincent se montre comme peintre dans la lumière d’été, plus comme l’homme sombre du Nord.",
      "Parce que les modèles sont chers, il pose lui-même. La série des têtes devient une chronique de sa palette – et un exercice pour rencontrer les êtres sans les flatter."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Vincent porte le chapeau de paille sur plusieurs portraits de l’année 1887 ; la version plus claire appartient aux plus mûres de cette série."
  },
  "felthat": {
    "text": [
      "Encore un chapeau de feutre, mais cette fois gris et contre un fond bleu-vert, le pinceau déjà libre et rythmique. On connaît le tableau par le récit court ; ici il se tient dans la série des années parisiennes.",
      "En ce temps, Vincent cherche expressément le portrait. Le chapeau, la barbe, le regard perçant : il bâtit un moi reconnaissable, qui tient devant la nouvelle couleur."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. C’est la même œuvre que dans le récit court de Van Gogh ; les progrès au coloriage comptent aux deux endroits."
  },
  "selforsay": {
    "text": [
      "Contre un fond turquoise, la tête se tient libre, le regard est éveillé, les traits sont courts et colorés. Cet autoportrait est né à Paris et se trouve aujourd’hui à Chicago.",
      "Ici la transformation est presque achevée : du peintre des Mangeurs de pommes de terre est venu quelqu’un qui peut se tenir dans la couleur pure."
    ],
    "fact": "Le tableau est accroché à l’Art Institute of Chicago. Il appartient aux autoportraits les plus clairs de l’année 1887 et montre la couleur parisienne de Vincent à son sommet avant Arles."
  },
  "selfartist": {
    "text": [
      "Vincent comme peintre, la palette à la main, la toile à côté de lui, le regard fixé sur nous. Le tableau naît au début de 1888, encore à Paris, et est un accord final conscient.",
      "Il veut peser moins à Theo, et il veut aller dans le Midi, « où il y a encore plus de couleur et encore plus de soleil ». Ce qu’il espère atteindre, il l’écrit à sa sœur tout simplement : peindre un bon portrait. Puis il fait ses bagages et part pour Arles."
    ],
    "chapterText": [
      "Vincent comme peintre, la palette à la main, la toile à côté de lui, le regard fixé sur nous. Le tableau naît au début de 1888, encore à Paris, et est un accord final conscient.",
      "Il veut peser moins à Theo, et il veut aller dans le Midi. Puis il fait ses bagages et part pour Arles.",
      "Sur la palette se trouvent les paires de couleurs complémentaires rouge et vert, jaune et violet, bleu et orange – précisément les couleurs avec lesquelles le tableau est peint, comme le bleu de la blouse à côté du rouge orangé de la barbe."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum et a été fait à l’hiver 1887/88, encore avant le départ pour Arles. C’est l’autoportrait de Vincent comme artisan : palette, pinceau, travail.",
    "quote": {
      "text": "Si je n’avais pas Theo, il ne me serait pas possible de parvenir à mon droit avec mon travail ; mais puisque je l’ai pour ami, je crois que j’avancerai encore et que je pourrai tenir. Mon plan est, dès que je le pourrai, d’aller un temps dans le Midi, où il y a encore plus de couleur et encore plus de soleil. Ce que j’espère atteindre, c’est de peindre un bon portrait.",
      "cite": "Lettre 574, Paris, fin octobre 1887, à Willemien (Wil)"
    }
  },
  "snowland": {
    "text": [
      "Vincent arrive à Arles le 20 février et trouve la ville et la campagne sous la neige. Il peint la plaine blanche, la ville à l’arrière-plan, le ciel aussi clair que les surfaces elles-mêmes.",
      "Dès la première lettre à Theo, il compare ces tableaux d’hiver à ceux des Japonais. Le voyage vers le Midi ne commence donc pas dans la chaleur, mais dans un blanc silencieux et lumineux."
    ],
    "fact": "Le tableau est dans une collection particulière. Il appartient aux toutes premières études d’Arles, peintes en février 1888, encore sous la neige.",
    "quote": {
      "text": "D’abord je dois te dire que partout il est tombé au moins 60 centimètres de neige et qu’il neige encore. Arles ne me paraît pas plus grande que Breda ou Mons. Et les paysages sous la neige, avec les cimes blanches contre un ciel aussi lumineux que la neige, étaient tout à fait comme les paysages d’hiver que les Japonais ont faits.",
      "cite": "Lettre 577, Arles, 21 février 1888, à Theo"
    }
  },
  "almondsprig": {
    "text": [
      "Un seul rameau d’amandier dans un verre, déjà en fleurs, tandis qu’il y a encore de la neige dehors. Vincent peint les petites études rapidement, près de l’objet, claires et nettes.",
      "L’amandier fleurit tôt dans le Midi. Pour Vincent, c’est la première preuve que le printemps vient – et qu’il a eu raison de quitter Paris."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. En mars, Vincent mentionne deux petites études d’un rameau d’amandier déjà en fleurs.",
    "quote": {
      "text": "Ici il gèle ferme, et à la campagne il y a encore de la neige – j’ai une étude d’un paysage blanchi avec la ville à l’arrière-plan. Puis deux petites études d’un rameau d’amandier qui, malgré cela, fleurit déjà.",
      "cite": "Lettre 582, Arles, vers le 2 mars 1888, à Theo"
    }
  },
  "pinkpeach": {
    "text": [
      "Un pêcher en pleine floraison rose, le ciel bleu, dans l’herbe le nom : Souvenir de Mauve. Vincent destine le tableau à Jet Mauve, la veuve de son maître de La Haye.",
      "Mauve est mort en février. Le tableau n’est pas une pièce sombre de deuil, mais un arbre en fleurs – un remerciement et un adieu dans la langue que Vincent cherche maintenant : la couleur pure."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum. Vincent et Theo signent ensemble le souvenir ; il part pour Jet Mauve, à La Haye.",
    "quote": {
      "text": "Tu le verras peut-être, car j’ai décidé de destiner ceci à Jet Mauve. J’ai écrit dessus : Souvenir de Mauve, Vincent & Theo.",
      "cite": "Lettre 590, Arles, vers le 30 mars 1888, à Willemien (Wil)"
    }
  },
  "pinkorchard": {
    "text": [
      "Des abricotiers en fleurs dans un jardin d’un vert frais : tout un bouquet, non un seul arbre. En ces semaines, Vincent travaille presque chaque jour en plein air.",
      "Les vergers roses et blancs deviennent une petite série. Il veut montrer à Theo et aux marchands en Hollande quels motifs le Midi donne."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Il montre des abricotiers en fleurs et naît en mars 1888.",
    "quote": {
      "text": "Je viens de faire un bouquet d’abricotiers en fleurs dans un petit verger d’un vert frais.",
      "cite": "Lettre 589, Arles, vers le 25 mars 1888, à Theo"
    }
  },
  "whiteorchard": {
    "text": [
      "Des fleurs blanches contre un ciel clair, le sol déjà vert. L’un des vergers les plus nets de ce printemps, largement ouvert et calme.",
      "Vincent ne cherche pas ici le détail de chaque branche, mais la grande clarté de la floraison. Le verger devient une surface de couleur."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum et naît en avril 1888, dans la série la plus dense des jardins en fleurs."
  },
  "plumorchard": {
    "text": [
      "Des pruniers en fleurs, le jardin plus profond et plus frais de ton que le verger blanc. Vincent change les arbres, mais reste auprès de l’unique motif du printemps.",
      "Chacun de ces tableaux est une étude et en même temps un tableau achevé. La série montre comme il trouve vite, à Arles, un style clair qui lui est propre."
    ],
    "fact": "Le tableau est accroché à la Scottish National Gallery à Édimbourg. Il naît en avril 1888."
  },
  "peartree": {
    "text": [
      "Un seul poirier, haut et étroit, les fleurs presque blanches contre le ciel frais. Vincent isole l’arbre comme un portrait.",
      "À côté des vastes vergers se tient ici un seul être. Les estampes japonaises qu’il a recueillies à Paris se sentent encore dans de tels cadrages."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Le poirier en fleurs naît en avril 1888."
  },
  "peachblossom": {
    "text": [
      "Encore un pêcher, cette fois avec une clôture jaune, plus vigoureux dans le jaune et le rose. Ce n’est pas le souvenir de Mauve, mais un tableau plus tardif du même motif.",
      "Vincent revient à des arbres qu’il connaît déjà. La répétition n’est pas un défaut – il veut devenir plus sûr dans la couleur du Midi."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum et naît en avril et mai 1888, vers la fin de la série des vergers."
  },
  "fieldflowers": {
    "text": [
      "Un champ plein de fleurs devant Arles, vert et jaune, l’horizon vaste. Le printemps passe dans le début de l’été.",
      "Entre les vergers et la moisson plus tardive se tient ce champ ouvert. Vincent peint ce qui pousse immédiatement devant la ville."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Il naît en mai 1888, quand la floraison des fruitiers est passée et que le pays est plein de fleurs."
  },
  "langlois": {
    "text": [
      "Un pont-levis sur le canal, un petit chariot dessus, qui se détache contre le ciel bleu. En bas des lavandières, les rives orange, l’eau bleue.",
      "Vincent peint le pont à plusieurs reprises, à l’huile et en dessin. C’est l’un de ses premiers tableaux clairs d’Arles : simplement bâti, vigoureux dans la couleur."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Le pont de Langlois se trouvait au sud d’Arles ; Vincent le peint en mars 1888 en plusieurs versions.",
    "quote": {
      "text": "Pour le travail, j’ai ramené aujourd’hui une toile de 15 : un pont-levis, sur lequel passe un petit chariot et qui se détache contre un ciel bleu – la rivière bleue aussi, des rives orange avec du vert, un groupe de lavandières aux vestes et aux coiffes de couleurs.",
      "cite": "Lettre 585, Arles, vers le 16 mars 1888, à Theo"
    }
  },
  "farmwheat": {
    "text": [
      "Une basse ferme dans un champ de blé déjà haut, le ciel vaste. Vincent trouve de telles fermes dans la plaine devant la ville.",
      "Entre le pont et la moisson se tient ce tableau silencieux : le pays qu’il peindra tout l’été apparaît déjà ici."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum et naît en mai 1888."
  },
  "boatsbeach": {
    "text": [
      "Des bateaux de pêche sur le sable, fermes, colorés, nettement dessinés, comme s’ils gisaient dans une scène d’estampe japonaise. Derrière, la mer et une autre voile.",
      "Vincent dessine les bateaux à Saintes-Maries et en termine certains à l’atelier. Les coques colorées sont observées de près et en même temps posées de façon ornementale."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Il naît en juin 1888, après le court séjour sur la côte."
  },
  "seascape": {
    "text": [
      "La Méditerranée dans un bleu et un vert mouvants, un petit bateau, l’horizon bas. Vincent écrit qu’on ne sait jamais tout à fait de quelle couleur est l’eau.",
      "Il peint la mer sur place, rapidement, dans l’air frais. C’est l’un de ses rares pures marines – et bien loin de la mer du Nord à Scheveningen."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum et naît en juin 1888 à Saintes-Maries-de-la-Mer.",
    "quote": {
      "text": "Je t’écris de Saintes-Maries, enfin à la Méditerranée – la Méditerranée a une couleur comme les maquereaux, c’est-à-dire changeante : on ne sait pas toujours si elle est verte ou violette, on ne sait pas toujours si elle est bleue, parce qu’à la seconde suivante le reflet changeant a pris un ton rose ou gris.",
      "cite": "Lettre 619, Saintes-Maries-de-la-Mer, vers le 3 ou 4 juin 1888, à Theo"
    }
  },
  "viewsaintes": {
    "text": [
      "Le village vu depuis les champs : un clocher, des toits, une mer de vert et de violet au premier plan. Saintes-Maries s’étend à plat derrière le pays.",
      "Dans sa lettre depuis le lieu, Vincent nomme deux marines et une vue du village. Cette vue retient la petite ville avant qu’il ne reparte pour Arles."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum. Il naît en juin 1888."
  },
  "cottages": {
    "text": [
      "Trois chaumières blanches sous un ciel bleu, de la verdure tout autour, les toits sombres. Un tableau simple, presque festif, de la côte.",
      "À sa sœur, Vincent écrit plus tard qu’il avait pensé qu’elle choisirait exactement ces chaumières blanches sous le ciel bleu, si elle pouvait emporter un tableau de lui."
    ],
    "fact": "Le tableau appartient au Kunsthaus Zürich. Il naît en juin 1888, après le retour ou encore à Saintes-Maries.",
    "quote": {
      "text": "J’avais moi-même pensé que tu aurais pris les chaumières blanches sous le ciel bleu dans le vert, que j’ai faites à Saintes-Maries au bord de la Méditerranée.",
      "cite": "Lettre 678, Arles, 9 et vers le 14 septembre 1888, à Willemien (Wil)"
    }
  },
  "harvest88": {
    "text": [
      "La vaste plaine de la Crau au temps de la moisson : des champs jaunes, un chariot, des fermes, à l’horizon la colline de Montmajour. L’un des grands paysages de l’été.",
      "Vincent travaille une semaine entière sur cette toile de 30. Il la tient pour plus sérieuse que plus d’une étude rapide – un tableau qui saisit le paysage comme un tout."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. Il naît en juin 1888 et montre la moisson dans la Crau avec Montmajour à l’arrière-plan.",
    "quote": {
      "text": "La moisson est un peu plus sérieuse. C’est le motif sur lequel j’ai travaillé cette semaine, sur une toile de 30.",
      "cite": "Lettre 625, Arles, vers le 15 et 16 juin 1888, à Theo"
    }
  },
  "hayprovence": {
    "text": [
      "Deux grandes meules d’un jaune lumineux devant un pays vaste, le ciel clair. Vincent esquisse d’abord le motif rapidement pour Theo, puis le peint à fond.",
      "Les meules se tiennent comme des figures dans le paysage. Le jaune de l’été est ici presque sans ton mêlé, plein et chaud."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum et naît en juin 1888."
  },
  "farmprovence": {
    "text": [
      "Une ferme soignée derrière un mur, une meule, le ciel d’un bleu frais. La cour paraît ferme, presque gaie.",
      "Vincent ne peint pas seulement la vaste plaine, mais aussi la ferme particulière. Le tableau appartient aujourd’hui à une collection américaine."
    ],
    "fact": "Le tableau appartient à la National Gallery of Art à Washington et naît en juin 1888."
  },
  "wheateve": {
    "text": [
      "Un champ de blé d’un jaune profond, le ciel déjà vers le soir, la ville comme une silhouette sombre. La chaleur du jour s’apaise, la couleur demeure.",
      "Cet été, Vincent ne cherche pas seulement le midi, mais aussi la fin de la lumière. Le tableau est aujourd’hui accroché à Winterthur."
    ],
    "fact": "Le tableau appartient au Kunstmuseum Winterthur et naît en juin 1888."
  },
  "rocks88": {
    "text": [
      "Des rochers et un chêne, plus frais que les champs de blé, le vert plus vigoureux. À Montmajour, Vincent ne peint pas seulement le lointain, mais aussi la pierre.",
      "Après des semaines dans la plaine, c’est un autre motif : massif, proche, avec une lumière dure sur les surfaces."
    ],
    "fact": "Le tableau appartient au Museum of Fine Arts de Houston et naît en juillet 1888."
  },
  "flowergarden": {
    "text": [
      "Un jardin en fleurs avec un chemin, dense, coloré, plein de plates-bandes. À côté de la moisson dorée se tient ici le vert et le rouge proches des fleurs.",
      "Vincent reste auprès de ce que la saison donne. Le jardin est plus agité que les vastes champs – et tout aussi marqué par le Midi."
    ],
    "fact": "Le tableau appartient au Kunstmuseum Den Haag et naît en juillet 1888.",
    "quote": {
      "text": "J’ai sept études de blé, malheureusement toutes, tout à fait contre mon désir, rien que des paysages. Des paysages d’un jaune d’or vieux – faits vite, vite, vite et à la hâte, comme le moissonneur qui, sous le soleil brûlant, se tait et se concentre à les rentrer.",
      "cite": "Lettre 633, Arles, 27 juin 1888, à Emile Bernard"
    }
  },
  "yellowhouse": {
    "text": [
      "La maison d’angle de droite sur la place Lamartine, à l’extérieur d’un jaune beurre frais, les volets d’un vert criard, le ciel d’un cobalt pur. À gauche le café, devant la place avec des arbres.",
      "Vincent peint la maison dans laquelle il vit et qu’il veut aménager pour une communauté d’atelier. C’est à la fois un tableau et un programme : ici il veut rester et accueillir d’autres."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. La Maison jaune se tenait sur la place Lamartine ; elle a été endommagée pendant la Seconde Guerre mondiale et plus tard démolie.",
    "quote": {
      "text": "Ma maison ici est peinte à l’extérieur d’un jaune beurre frais, avec des volets d’un vert criard, et elle se tient en plein soleil sur la place, où il y a un jardin vert de platanes, de lauriers-roses et d’acacias. À l’intérieur elle est tout à fait chaulée, et le sol est de briques rouges. Et le ciel bleu profond au-dessus. Là-dedans je peux vivre et respirer et penser et peindre.",
      "cite": "Lettre 678, Arles, 9 et vers le 14 septembre 1888, à Willemien (Wil)"
    }
  },
  "bedroom": {
    "text": [
      "La chambre de Vincent à l’étage : le lit, deux chaises, le lavabo, des tableaux au mur, les volets fermés. Tout est simple et fermement bâti.",
      "Il veut que la couleur seule exprime le repos. On connaît le tableau par le récit court ; ici il se tient à sa place, dans la Maison jaune, comme une part de l’ameublement."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. C’est la même œuvre que dans le récit court de Van Gogh ; les progrès au coloriage comptent aux deux endroits.",
    "quote": {
      "text": "Cette fois c’est tout simplement ma chambre ; seulement la couleur doit ici faire la chose et, par sa simplification, donner aux choses un plus grand style, et suggérer ici le repos ou le sommeil en général. La vue du tableau doit reposer la tête, ou plutôt l’imagination. Les murs sont d’un violet pâle. Le sol est de carreaux rouges. Le bois du lit et les chaises sont de la couleur du beurre frais.",
      "cite": "Lettre 705, Arles, 16 octobre 1888, à Theo"
    }
  },
  "sunflowers": {
    "text": [
      "Quinze tournesols dans un vase jaune contre un fond jaune : clair sur clair, le tableau que Vincent lui-même tient pour le meilleur de cette série.",
      "Il peint les fleurs de bon matin, parce qu’elles se fanent vite. Elles doivent orner la chambre dans laquelle Gauguin habitera – une décoration, non une simple étude. Le même tableau se tient déjà dans la galerie et dans le récit court."
    ],
    "fact": "Le tableau est accroché à la National Gallery à Londres. C’est la même œuvre que dans la galerie et dans le récit court de Van Gogh ; les progrès au coloriage comptent à tous les endroits.",
    "quote": {
      "text": "Je peins avec l’ardeur d’un Marseillais qui mange de la bouillabaisse, ce qui ne t’étonnera pas quand il s’agit de grands tournesols. Dans l’espoir de vivre avec Gauguin dans un atelier à nous, je veux faire une décoration pour l’atelier. Rien que de grands tournesols. L’ensemble sera donc une symphonie en bleu et en jaune.",
      "cite": "Lettre 666, Arles, 21 ou 22 août 1888, à Theo"
    }
  },
  "sunflowermunich": {
    "text": [
      "Douze tournesols dans un pot jaune, le fond plus sombre que dans la version londonienne. Une seconde version, indépendante, de la même décoration.",
      "Vincent mène vraiment à bien le plan de plusieurs grands tableaux de fleurs. Cette toile de Munich appartient aux plus achevées de la série."
    ],
    "fact": "Le tableau est accroché à la Neue Pinakothek à Munich. Il naît en août 1888 et n’est pas la même œuvre que les tournesols de Londres."
  },
  "poetsgarden": {
    "text": [
      "Le jardin public devant la Maison jaune, une verdure dense, un chemin, la lumière lourde et chaude. Vincent l’appelle le jardin du poète.",
      "Il pense alors au poète qui doit venir – à Gauguin, et à la chambre qui donne sur le jardin et le lever du soleil."
    ],
    "fact": "Le tableau appartient à l’Art Institute of Chicago et naît en septembre 1888."
  },
  "vgchair": {
    "text": [
      "La propre chaise de Vincent : simple, de bois clair, avec une pipe et du tabac dessus, le sol de briques rouges. Un portrait sans personne.",
      "Avec le fauteuil de Gauguin, la chaise forme une paire. Vincent se présente lui-même comme un objet simple et clair – non comme maître de la maison, mais comme habitant."
    ],
    "fact": "Le tableau est accroché à la National Gallery à Londres. Il naît en décembre 1888, dans les semaines du séjour de Gauguin."
  },
  "gauguinchair": {
    "text": [
      "Le fauteuil de Gauguin est plus bas, plus sombre, nocturne : sur le siège des bougies et des livres, le tapis rouge-vert, l’air plus lourd.",
      "Vincent peint l’ami absent dans son meuble. Le tableau n’est pas une moquerie, mais un pendant : deux manières de s’asseoir, deux manières de vivre, dans une maison."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum et naît en décembre 1888."
  },
  "sowerarles": {
    "text": [
      "Un semeur devant un énorme soleil jaune, l’arbre noir comme une écriture, le champ en violet et en jaune. En novembre, Vincent revient à un motif qui l’accompagne depuis des années.",
      "Dès juin, il avait retravaillé un semeur avec un ciel jaune et un sol violet. Cette version plus tardive est plus hardie, plus plane, plus proche de ce qu’il appelle une langue de la couleur."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum et naît en novembre 1888.",
    "quote": {
      "text": "Hier et aujourd’hui j’ai travaillé au semeur, qui a été tout à fait retravaillé. Le ciel est jaune et vert, le sol violet et orange.",
      "cite": "Lettre 634, Arles, vers le 28 juin 1888, à Theo"
    }
  },
  "zouave": {
    "text": [
      "Un zouave en uniforme bleu avec un rouge-orange défraîchi, le bonnet rouge, le regard ferme. Vincent a enfin un modèle et commence plus d’un portrait de lui.",
      "Il décrit le jeune homme comme un garçon au petit visage, au cou de taureau et à l’œil de tigre. La couleur de l’uniforme est dure, dit-il – un bleu ordinaire, difficile à saisir."
    ],
    "chapterText": [
      "Un zouave en uniforme bleu avec un rouge-orange défraîchi, le bonnet rouge, le regard ferme. Vincent a enfin un modèle et commence plus d’un portrait de lui.",
      "La couleur de l’uniforme est dure, dit-il – un bleu ordinaire, difficile à saisir.",
      "Il plaque la tête contre une porte peinte en vert et les briques orangées d’un mur. Le tableau appartient au Van Gogh Museum."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum. C’est la demi-figure du zouave, peinte en juin 1888 ; une version assise naît en même temps.",
    "quote": {
      "text": "Enfin j’ai un modèle – un zouave – c’est un garçon au petit visage, au cou de taureau et à l’œil de tigre, et j’ai commencé un portrait et j’en ai recommencé un autre.",
      "cite": "Lettre 629, Arles, 21 juin 1888, à Theo"
    }
  },
  "mousme": {
    "text": [
      "Une jeune fille d’Arles en blouse rayée, le rameau de laurier-rose à la main, le regard calme. Vincent lui donne un nom tiré de la littérature.",
      "Il prend le mot dans le roman « Madame Chrysanthème » de Pierre Loti. Une « mousmé » y est une jeune Japonaise ; ici c’est une Provençale, peinte avec la clarté qu’il cherche à Arles."
    ],
    "fact": "Le tableau appartient à la National Gallery of Art à Washington et naît en juillet 1888.",
    "quote": {
      "text": "Si tu sais ce qu’est une « mousmé » (tu le sauras quand tu auras lu Madame Chrysanthème de Loti), je viens d’en peindre une.",
      "cite": "Lettre 650, Arles, 29 juillet 1888, à Theo"
    }
  },
  "roulin": {
    "text": [
      "Joseph Roulin dans l’uniforme bleu galonné d’or de la poste, la barbe pleine, le regard ouvert. Vincent trouve en lui plus qu’un costume.",
      "Roulin devient un ami de la maison : il pose, s’occupe, reste proche plus tard aussi. Le portrait est l’un de plusieurs que Vincent peint de lui et de la famille."
    ],
    "fact": "Le tableau appartient au Detroit Institute of Arts et naît en août 1888.",
    "quote": {
      "text": "Maintenant je suis à un autre modèle, un facteur en uniforme bleu galonné d’or, un grand visage barbu, très socratique. Un républicain furieux comme Père Tanguy. Un homme plus intéressant que bien d’autres gens.",
      "cite": "Lettre 652, Arles, 31 juillet 1888, à Theo"
    }
  },
  "escalier": {
    "text": [
      "Patience Escalier, un jardinier et ancien berger, dans un chapeau d’un jaune paille, les mains croisées, le fond vigoureux. Vincent ne cherche pas ici un type urbain, mais un homme de la Crau.",
      "Dans une lettre, il parle de l’« homme terrible » qu’il a dû peindre dans l’éclat de la moisson, à midi : un orange brûlant, des tons d’or vieux dans l’obscurité."
    ],
    "fact": "Le tableau se trouve dans une collection particulière et naît en août 1888."
  },
  "boch": {
    "text": [
      "Le peintre belge Eugène Boch, la tête fine contre un outremer profond dans lequel se tiennent des étoiles. Vincent le peint sciemment comme un poète.",
      "Boch loge tout près ; tous deux parlent du Midi et du Nord. Des années plus tard, la sœur de Boch, Anna, achète le vignoble rouge – le seul tableau vendu du vivant de Vincent."
    ],
    "fact": "Le tableau est accroché au Musée d’Orsay à Paris et naît en septembre 1888.",
    "quote": {
      "text": "J’en ai un pour commencer, le portrait d’un jeune impressionniste belge ; je l’ai peint un peu comme un poète, la tête fine et nerveuse contre un ciel nocturne d’outremer profond avec le scintillement des étoiles.",
      "cite": "Lettre 678, Arles, 9 et vers le 14 septembre 1888, à Willemien (Wil)"
    }
  },
  "milliet": {
    "text": [
      "Paul-Eugène Milliet, sous-lieutenant des zouaves, en uniforme, sur un fond vert émeraude avec une lune et une étoile, l’emblème de son régiment. Vincent lui donne des leçons de dessin avec le cadre perspectif.",
      "Milliet pose et aide plus tard à porter des tableaux à Paris. Pendant l’hiver, le portrait est accroché dans la chambre de Vincent, à côté du portrait de Boch."
    ],
    "chapterText": [
      "Paul-Eugène Milliet, sous-lieutenant des zouaves, en uniforme : le képi rouge sur un fond vert émeraude, en haut à droite une lune et une étoile, l’emblème de son régiment.",
      "Milliet pose et aide plus tard à porter des tableaux à Paris. Pendant l’hiver, le portrait est accroché dans la chambre de Vincent, à côté du portrait de Boch.",
      "Le tableau appartient au Kröller-Müller Museum et naît à la fin de septembre 1888. Milliet montre du zèle pour apprendre et commence lui-même à dessiner. Le 1er novembre 1888, il doit partir pour Guelma, en Algérie."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum et naît en septembre 1888.",
    "quote": {
      "text": "Je connais ici un sous-lieutenant des zouaves nommé Milliet. Je lui donne des leçons de dessin – avec mon cadre perspectif.",
      "cite": "Lettre 628, Arles, vers le 19 juin 1888, à Emile Bernard"
    }
  },
  "armand": {
    "text": [
      "Armand Roulin, le fils aîné du facteur, en costume sombre et chapeau jaune, le regard de côté, jeune et grave.",
      "Vincent peint plusieurs membres de la famille : le père, les fils, plus tard Augustine près du berceau. Les Roulin sont, cette année-là, ses gens à Arles."
    ],
    "fact": "Le tableau appartient au Museum Boijmans Van Beuningen à Rotterdam et naît en novembre et décembre 1888."
  },
  "arlesienne": {
    "text": [
      "Madame Ginoux, patronne du Café de la Gare, en Arlésienne : le costume noir, l’ombrelle, les gants, le regard de côté. Un portrait et un type à la fois.",
      "Vincent la peint en quelques séances, nette et ferme dans le contour. Le Café de la Gare est l’un de ses lieux dans la ville ; la patronne connaît la maison et les hôtes."
    ],
    "fact": "Le tableau est accroché au Musée d’Orsay à Paris et naît en novembre 1888."
  },
  "cafe": {
    "text": [
      "La terrasse du café sur la place du Forum, éclairée de jaune, au-dessus le ciel bleu profond, étoilé, de petites figures aux tables. Un tableau de nuit sans noir.",
      "Vincent le peint la nuit, sur place. On connaît le même tableau par la galerie et le récit court ; ici il se tient dans la série des nuits d’Arles."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum. C’est la même œuvre que dans la galerie et dans le récit court de Van Gogh ; les progrès au coloriage comptent à tous les endroits.",
    "quote": {
      "text": "J’ai fait ces jours-ci un nouveau tableau, qui représente l’extérieur d’un café le soir. Sur la terrasse il y a de petites figures de buveurs. Une énorme lanterne jaune éclaire la terrasse, la façade, le trottoir et jette même une lumière sur le pavé de la rue, qui prend un ton rose violet. C’est un tableau de nuit sans noir, seulement avec un beau bleu et du violet et du vert, et dans cet entourage la place éclairée se colore d’un soufre pâle, d’un vert citron.",
      "cite": "Lettre 678, Arles, 9 et vers le 14 septembre 1888, à Willemien (Wil)"
    }
  },
  "nightcafe": {
    "text": [
      "L’intérieur du café de nuit : des murs rouge sang, un billard vert, quatre lampes d’un jaune citron, quelques hôtes qui sont assis ou dorment dans les coins. Vincent y a peint trois nuits et a dormi le jour.",
      "Il veut exprimer avec le rouge et le vert les « terribles passions humaines ». Le tableau, dit-il, est l’un des plus laids qu’il ait faits – et pourtant il le met à côté des Mangeurs de pommes de terre."
    ],
    "chapterText": [
      "L’intérieur du café de nuit : des murs rouge sang, un billard vert, quatre lampes d’un jaune citron, quelques hôtes qui sont assis ou dorment dans les coins. Vincent y a peint trois nuits et a dormi le jour.",
      "Le tableau, dit-il, est l’un des plus laids qu’il ait faits – et pourtant il le met à côté des Mangeurs de pommes de terre.",
      "En septembre, il peint trois tableaux de nuit : la terrasse du café sous les étoiles, l’intérieur du café de nuit et le ciel étoilé sur le Rhône. Le ciel étoilé, écrit-il à Theo, il le peint la nuit même, sous un bec de gaz."
    ],
    "fact": "Le tableau appartient à la Yale University Art Gallery à New Haven et naît en septembre 1888.",
    "quote": {
      "text": "Souvent il me semble que la nuit est bien plus vivante et plus richement colorée que le jour. J’ai essayé d’exprimer avec le rouge et le vert les terribles passions humaines. La salle est rouge sang et jaune terne, au milieu un billard vert, quatre lampes d’un jaune citron avec une auréole orange et verte.",
      "cite": "Lettre 676, Arles, 8 septembre 1888, à Theo"
    }
  },
  "rhone": {
    "text": [
      "Le Rhône de nuit : le ciel bleu-vert, l’eau d’un bleu royal, la ville violette, le gaz d’un jaune d’or dans le courant. Au premier plan deux petites figures. Enfin le ciel étoilé, peint dans la nuit elle-même.",
      "Sur le ciel se tient la Grande Ourse, d’un chatoiement vert et rose, contre l’or brutal des becs de gaz. Ce n’est pas la Nuit étoilée plus tardive de Saint-Rémy, mais ce tableau de fleuve d’Arles."
    ],
    "fact": "Le tableau est accroché au Musée d’Orsay à Paris et naît en septembre 1888. C’est une autre œuvre que La Nuit étoilée de 1889.",
    "quote": {
      "text": "Ci-joint une petite esquisse d’une toile carrée de 30 – enfin le ciel étoilé, peint dans la nuit elle-même, sous un bec de gaz. Le ciel est bleu-vert, l’eau est d’un bleu royal, le terrain est mauve. La ville est bleue et violette. Le gaz est jaune, et ses reflets sont d’un or roux et descendent jusqu’au vert bronze. Sur le champ bleu-vert du ciel, la Grande Ourse a un scintillement vert et rose, dont la pâleur discrète se détache de l’or brutal du gaz. Au premier plan deux figures colorées d’amoureux.",
      "cite": "Lettre 691, Arles, vers le 29 septembre 1888, à Theo"
    }
  },
  "greenvine": {
    "text": [
      "Un vignoble vert près d’Arles, des gens entre les rangs, au fond la ville. Vincent peint les vignes en vert, pourpre et jaune, les grappes violettes.",
      "À côté des tableaux de nuit, la campagne reste présente. Le vignoble appartient à l’automne qui commence maintenant – encore vert, pas encore le vignoble rouge plus tardif avec Gauguin."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum et naît en septembre 1888.",
    "quote": {
      "text": "Les vignobles que je viens de peindre sont verts, pourpres, jaunes – avec des grappes violettes, avec des sarments noirs et orange.",
      "cite": "Lettre 694, Arles, 3 octobre 1888, à Theo"
    }
  },
  "selfgauguin": {
    "text": [
      "Vincent se peint lui-même pour l’échange avec Gauguin : barbe courte, regard pénétrant, le fond vert clair. Le tableau naît dans l’espoir, avant même que l’ami n’arrive.",
      "Les peintres du groupe échangent des têtes, pour se tenir présents les uns aux autres. Vincent envoie son portrait à Pont-Aven ; c’est une invitation aussi bien qu’un portrait."
    ],
    "fact": "Le tableau appartient au Fogg Museum à Cambridge et naît en septembre 1888, avant l’arrivée de Gauguin."
  },
  "alyscamps": {
    "text": [
      "L’ancienne allée des tombeaux des Alyscamps en automne : de hauts arbres, des feuilles qui tombent, deux figures sous la voûte des peupliers. Vincent et Gauguin peignent ici l’un à côté de l’autre.",
      "Le motif est partagé. On voit comme ils travaillent ensemble de près en ces premières semaines – la même allée, des yeux différents."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum et naît en novembre 1888, peu après l’arrivée de Gauguin."
  },
  "redvineyard": {
    "text": [
      "Des ouvriers dans le vignoble sous un ciel d’un jaune profond, le feuillage déjà rouge, le sol violet. Vincent peint les vendanges pendant que Gauguin est dans la maison.",
      "Anna Boch, elle-même peintre et sœur d’Eugène Boch, achète le tableau en 1890 à une exposition à Bruxelles. Il reste le seul tableau vendu du vivant de Vincent."
    ],
    "fact": "Le tableau appartient au musée Pouchkine à Moscou et naît en novembre 1888."
  },
  "memorygarden": {
    "text": [
      "Souvenir du jardin à Etten : la mère et la sœur, un chemin, des fleurs, un ciel comme d’un rêve. Vincent peint le tableau dans la maison, non devant le motif.",
      "En ces semaines, Gauguin conseille plus de travail de tête. Vincent l’essaie – et reste partagé. Le tableau est dense, ornemental, un peu étranger dans sa propre série."
    ],
    "fact": "Le tableau appartient à l’Ermitage à Saint-Pétersbourg et naît en novembre 1888."
  },
  "dancehall": {
    "text": [
      "La salle de danse à Arles : beaucoup de têtes, des lumières, un jaune d’intérieur dense. Cela aussi naît au temps du travail en commun.",
      "Le tableau est plus agité que les jardins et les vignobles. On sent l’étroitesse de la salle et la proximité de la ville en hiver."
    ],
    "fact": "Le tableau est accroché au Musée d’Orsay à Paris et naît en décembre 1888.",
    "quote": {
      "text": "Comme tu l’as appris par mon télégramme, Gauguin est arrivé sain et sauf. Il donne même l’impression d’aller mieux que moi. Comme homme il est très, très intéressant, et j’ai toute confiance que nous ferons avec lui une foule de choses.",
      "cite": "Lettre 712, Arles, vers le 25 octobre 1888, à Theo"
    }
  },
  "bandaged": {
    "text": [
      "Vincent en manteau d’hiver, la tête enveloppée dans un bonnet de fourrure, l’oreille gauche sous un bandeau blanc. Derrière lui une scène de gravure sur bois en couleurs japonaise et une toile sur le chevalet.",
      "Il se peint après qu’on lui a permis de quitter l’hôpital : non comme une sensation, mais comme un compte rendu. Le regard est éveillé, la couleur est froide et nette."
    ],
    "fact": "Le tableau appartient à la Courtauld Gallery à Londres et naît en janvier 1889."
  },
  "bandagedpipe": {
    "text": [
      "Encore une fois le bandeau, cette fois avec une pipe, contre un fond double d’orange et de rouge. Un autoportrait plus calme, presque domestique.",
      "La pipe est un attribut connu. Vincent se montre en train de fumer, assis, non comme un malade au lit, mais comme un peintre qui retravaille."
    ],
    "fact": "Le tableau est en collection privée et naît en janvier 1889."
  },
  "onions88": {
    "text": [
      "Une planche à dessin, une pipe, une lettre, des oignons, un bout de bougie, un verre de vin : les choses sur la table d’un homme qui recommence tout juste.",
      "Sur la lettre on devine l’écriture de Theo. La nature morte est un portrait secret des frères : l’un écrit, l’autre se réinstalle dans l’atelier."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum et naît en janvier 1889, peu après la sortie de l’hôpital."
  },
  "crab": {
    "text": [
      "Un crabe sur le dos, la carapace criarde, les pinces ouvertes, le fond vert. Une nature morte inhabituelle de ces semaines.",
      "Vincent peint l’animal avec exactitude et sans ornement. À côté des portraits et du bandeau, il reste auprès de ce qui se trouve devant lui sur la table."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum et naît en janvier 1889."
  },
  "doctorrey": {
    "text": [
      "Félix Rey, le jeune médecin de l’hôpital d’Arles, en costume, le regard ferme, derrière lui un motif vigoureux. Vincent le remercie avec ce portrait.",
      "Rey l’a soigné en décembre et en janvier. Le portrait est un signe de gratitude, peint dès que la force pour cela est là."
    ],
    "fact": "Le tableau appartient au musée Pouchkine à Moscou et naît en janvier 1889."
  },
  "berceuse": {
    "text": [
      "Augustine Roulin en Berceuse : la femme près du berceau, la corde du berceau à la main, le fond riche et ornemental, l’expression silencieuse.",
      "Vincent peint le motif en plusieurs versions. Il pense à des marins qu’un tel tableau pourrait consoler dans la cabine – un berceau, un chant, une surface calme."
    ],
    "fact": "Ce tableau appartient au Stedelijk Museum à Amsterdam et naît en mars 1889 ; c’est l’une de plusieurs versions de la Berceuse."
  },
  "hospitalgarden": {
    "text": [
      "Le jardin de l’hôpital d’Arles : des arbres, des plates-bandes, la façade, quelques figures. Vincent peint le lieu où il a été soigné, sans pathos.",
      "Au printemps, le jardin redevient clair. Le travail en plein air fait partie de la convalescence, tout comme les vergers un an plus tôt étaient le commencement."
    ],
    "fact": "Le tableau appartient à la Sammlung Oskar Reinhart « Am Römerholz » à Winterthur et naît en avril 1889."
  },
  "vieworchards": {
    "text": [
      "Vue d’Arles avec des arbres de nouveau en fleurs : la ville au loin, devant une floraison rose et blanche. Un an après l’arrivée, le premier motif revient.",
      "Vincent voit maintenant les jardins avec une autre expérience. Le tableau est clair et vaste – un tableau de clôture de l’année à Arles, avant qu’il ne parte à Saint-Rémy."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum et naît en avril 1889."
  },
  "roulin89": {
    "text": [
      "Encore une fois Joseph Roulin, maintenant plus plan, la barbe ornementale, derrière lui des fleurs stylisées. Une version plus tardive de l’ami.",
      "Roulin a désormais été muté ; le tableau naît d’après des études antérieures et de mémoire. L’amitié reste visible dans l’œuvre, même quand le quotidien change."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum et naît en avril 1889."
  },
  "irises": {
    "text": [
      "Des iris densément étagés en bleu et en violet, parmi le vert et quelques tiges brisées. Vincent les peint en mai, peu après son arrivée, encore dans le jardin de l’asile.",
      "En été, il envoie à Theo, entre autres, ces iris – comme une étude d’après nature, avant que les grands paysages ne suivent."
    ],
    "fact": "Le tableau appartient aujourd’hui au J. Paul Getty Museum à Los Angeles et naît en mai 1889.",
    "quote": {
      "text": "Voici les sujets de ces sept études. Les iris – Vue de l’asile à Saint-Rémy, tous deux sur des toiles de la grandeur 30.",
      "cite": "Lettre 789, Saint-Rémy-de-Provence, 14 ou 15 juillet 1889, à Theo"
    }
  },
  "lilacs": {
    "text": [
      "Un buisson de lilas remplit presque toute la surface : violet, vert et un blanc rompu contre un fond froid. Vincent trouve l’arbuste dans le jardin dans lequel il reste les premières semaines.",
      "La proximité est typique de ces premiers tableaux de Saint-Rémy : non le vaste paysage, mais un morceau de jardin, dense et presque sans horizon."
    ],
    "fact": "Le tableau appartient à l’Ermitage à Saint-Pétersbourg et naît en mai 1889."
  },
  "asylumgarden": {
    "text": [
      "Deux chemins mènent le long du mur jaune de la maison dans le jardin. Des buissons fleurissent, l’herbe est haute, le ciel est bleu. Vincent reste d’abord à l’intérieur des murs et peint ce qu’il voit chaque jour.",
      "Il écrit que la vie se passe surtout dans le jardin – et que ce n’est pas si triste qu’on pourrait le penser."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum à Otterlo et naît en mai 1889.",
    "quote": {
      "text": "Depuis que je suis ici, le jardin désolé, planté de hauts pins, sous lesquels pousse haute et mal entretenue une herbe, mêlée de toutes sortes de mauvaises herbes, m’a suffi pour travailler, et je ne suis pas encore sorti.",
      "cite": "Lettre 776, Saint-Rémy-de-Provence, vers le 23 mai 1889, à Theo"
    }
  },
  "ivyunder": {
    "text": [
      "Des troncs et un tapis dense de lierre : vert sur vert, avec des lumières jaunes sur le sol. Dans le jardin de l’asile, Vincent cherche encore et encore ce sous-bois.",
      "Dès les premiers jours, il décrit à Theo des troncs d’arbres couverts de lierre. Cette étude naît en été, encore dans le même jardin."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam et naît en juillet 1889.",
    "quote": {
      "text": "D’épais troncs d’arbres, couverts de lierre, le sol également couvert de lierre et de pervenche, un banc de pierre et un buisson de roses défraîchies dans l’ombre fraîche. C’est vert, violet et rose.",
      "cite": "Lettre 776, Saint-Rémy-de-Provence, vers le 23 mai 1889, à Theo"
    }
  },
  "moth": {
    "text": [
      "Un grand papillon de nuit est posé sur un fond vert, les ailes ouvertes, en olive, gris et une touche de rouge. Vincent a trouvé l’animal dans le jardin et l’a d’abord dessiné, puis peint.",
      "Il écrit à Theo d’un très grand papillon rare, d’une coloration distinguée. L’animal peint est un grand paon de nuit."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam et naît en mai 1889. Vincent mentionne le papillon dans la lettre 776 à Theo, vers le 23 mai 1889."
  },
  "starry": {
    "text": [
      "Un village sous un ciel tourbillonnant, la lune et les étoiles grandes comme des lanternes, un cyprès sombre devant comme une flamme. Vincent peint la nuit non comme une image calme, mais comme un mouvement.",
      "En juin, il écrit à Theo qu’il a une nouvelle étude du ciel étoilé – avec un paysage d’oliviers."
    ],
    "fact": "Le tableau appartient au Museum of Modern Art à New York et naît en juin 1889.",
    "quote": {
      "text": "Maintenant j’ai un paysage avec des oliviers et aussi une nouvelle étude du ciel étoilé.",
      "cite": "Lettre 782, Saint-Rémy-de-Provence, vers le 18 juin 1889, à Theo"
    }
  },
  "cypresses": {
    "text": [
      "Deux hauts cyprès remplissent la hauteur de la toile, d’un vert sombre et comme des flammes, devant un bas fourré, derrière des collines et un ciel clair. Vincent lutte avec ce difficile vert bouteille.",
      "Les arbres l’occupent tout l’été. Dans les lignes, écrit-il, ils sont beaux comme un obélisque égyptien."
    ],
    "chapterText": [
      "Deux hauts cyprès remplissent la hauteur de la toile, d’un vert sombre et comme des flammes, devant un bas fourré, derrière des collines et un ciel clair. Vincent lutte avec ce difficile vert bouteille.",
      "Les arbres l’occupent tout l’été.",
      "Deux études de cyprès naissent ; il travaille les avant-plans par des empâtements de blanc de céruse, ce qui donne de la fermeté aux terrains. Le tableau appartient au Metropolitan Museum of Art à New York et naît en juin 1889."
    ],
    "fact": "Le tableau appartient au Metropolitan Museum of Art à New York et naît en juin 1889.",
    "quote": {
      "text": "Les cyprès ne me lâchent pas, je voudrais en faire quelque chose comme les toiles de tournesols, parce qu’il m’étonne qu’on ne les ait pas encore faits comme je les vois. Dans les lignes et les proportions ils sont beaux comme un obélisque égyptien.",
      "cite": "Lettre 783, Saint-Rémy-de-Provence, 25 juin 1889, à Theo"
    }
  },
  "greenwheat": {
    "text": [
      "Un champ de blé encore vert sous un ciel agité, au bord un cyprès sombre, derrière les collines. La couleur est froide et fraîche, l’été en est encore au commencement.",
      "En ces semaines, Vincent cherche encore et encore le même motif : champ, arbre et chaîne de montagnes, tout près l’un de l’autre."
    ],
    "fact": "Le tableau appartient à la Galerie nationale à Prague et naît en juin 1889."
  },
  "greenzurich": {
    "text": [
      "De vastes ondulations vertes sous un ciel clair, sans maison et presque sans arbre. Le champ lui-même devient figure : des vagues de jaune-vert et de bleu.",
      "Le tableau est accroché aujourd’hui à Zurich, un morceau de Saint-Rémy en Suisse."
    ],
    "fact": "Le tableau appartient au Kunsthaus Zürich et naît en juin 1889."
  },
  "wheatcyp": {
    "text": [
      "Un champ de blé doré, deux cyprès, à droite des buissons d’un vert olive, derrière des collines violettes et un ciel plein de tourbillons blancs. C’est le tableau d’été typique de Saint-Rémy : champ, arbre et montagne ensemble.",
      "Début juillet, il écrit à Theo d’une toile avec des cyprès, des épis de blé, des pavots et un ciel bleu, qui est comme un tissu écossais à carreaux colorés."
    ],
    "chapterText": [
      "Un champ de blé doré, deux cyprès, à droite des buissons d’un vert olive, derrière des collines violettes et un ciel plein de tourbillons blancs. C’est le tableau d’été typique de Saint-Rémy : champ, arbre et montagne ensemble.",
      "Dès que Vincent peut aller en rase campagne à Saint-Rémy, il peint les champs de blé devant les Alpilles et les cyprès. Durant l’été 1889, il dessine ce tableau et envoie la feuille à son frère Theo le 2 juillet."
    ],
    "fact": "Le tableau appartient au Metropolitan Museum of Art à New York et naît en juin 1889.",
    "quote": {
      "text": "J’ai une toile avec des cyprès, quelques épis de blé, des pavots, un ciel bleu, qui est comme un tissu écossais à carreaux colorés.",
      "cite": "Lettre 784, Saint-Rémy-de-Provence, 2 juillet 1889, à Theo"
    }
  },
  "wheatreaper": {
    "text": [
      "Un champ jaune en plein soleil, un seul moissonneur dedans, le ciel presque blanc de chaleur. Vincent appelle de tels tableaux l’extrême chaleur.",
      "Le moissonneur devient pour lui une figure du travail dans le champ – petite contre la surface, mais le seul être humain dans le paysage."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum à Otterlo et naît en juin 1889.",
    "quote": {
      "text": "J’ai un champ de blé très jaune et très clair, peut-être la toile la plus claire que j’aie faite.",
      "cite": "Lettre 783, Saint-Rémy-de-Provence, 25 juin 1889, à Theo"
    }
  },
  "mountains": {
    "text": [
      "Derrière l’asile s’élèvent les Alpilles, bleues et violettes, avec quelques maisons et des oliviers au pied. Le regard va du terrain clos vers le pays ouvert.",
      "Vincent écrit que le paysage de Saint-Rémy est très beau, et que peu à peu il y fera des étapes."
    ],
    "fact": "Le tableau appartient à la Ny Carlsberg Glyptotek à Copenhague et naît en juin 1889."
  },
  "olivealpilles": {
    "text": [
      "Des oliviers devant les Alpilles ondulées, le sol en rose et en ocre, le ciel en tourbillons. Vincent ne cherche pas ici la forme botanique exacte, mais le rythme des arbres dans le vent.",
      "En juin, il mentionne à Theo un nouveau paysage d’oliviers – avec l’étude du ciel étoilé."
    ],
    "fact": "Le tableau appartient au Museum of Modern Art à New York et naît en juin 1889.",
    "quote": {
      "text": "Maintenant j’ai un paysage avec des oliviers et aussi une nouvelle étude du ciel étoilé.",
      "cite": "Lettre 782, Saint-Rémy-de-Provence, vers le 18 juin 1889, à Theo"
    }
  },
  "olivekm": {
    "text": [
      "Un bosquet dense, le feuillage d’un vert argenté, le sol chaud. Les arbres se tiennent tout près les uns des autres, presque sans horizon, comme si l’on était au milieu de la plantation.",
      "Vincent dit que les oliviers sont très particuliers, et qu’il lutte pour saisir cela."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum à Otterlo et naît en juin 1889."
  },
  "olivekc": {
    "text": [
      "Des oliviers plus pâles, ouverts, sous un ciel bleu clair. Les troncs jettent des ombres violettes sur le sol clair – exactement le contraste que Vincent décrit à sa sœur.",
      "Il compare le vert gris des arbres à celui des saules, et les ombres au violet sur le sable ensoleillé."
    ],
    "fact": "Le tableau appartient au Nelson-Atkins Museum of Art à Kansas City et naît en juin 1889.",
    "quote": {
      "text": "Je viens de terminer un paysage qui représente une oliveraie, avec un vert gris à peu près comme celui des saules, leurs ombres portées violettes sur le sable ensoleillé.",
      "cite": "Lettre 780, Saint-Rémy-de-Provence, 16 juin 1889, à Willemien (Wil)"
    }
  },
  "olivesun": {
    "text": [
      "Un grand soleil jaune se tient au-dessus des oliviers, le ciel presque orange, le sol en ocre rompu. Ici l’argent des feuilles est plongé dans une lumière chaude.",
      "Vincent écrit que cela l’attire de travailler au milieu de l’or ou de l’argent – mais que c’est très difficile, très difficile."
    ],
    "chapterText": [
      "Un grand soleil jaune se tient au-dessus des oliviers, le ciel presque orange, le sol en ocre rompu. Ici l’argent des feuilles est plongé dans une lumière chaude.",
      "Vincent écrit que cela l’attire de travailler au milieu de l’or ou de l’argent.",
      "Les oliveraies devant les collines deviennent pour lui un sujet à part. En décembre 1889, il peint aussi la cueillette des olives : des gens qui ramassent les olives sous les arbres, par des journées claires et froides, sous un beau soleil."
    ],
    "fact": "Le tableau appartient au Minneapolis Institute of Art et naît en novembre 1889.",
    "quote": {
      "text": "Les oliviers, en revanche, sont très particuliers, et je lutte pour saisir cela. C’est de l’argent, tantôt plus bleuâtre, tantôt plus verdâtre, bronzé, blanchâtre, sur un sol jaune, rose, violet ou orange, jusqu’à un ocre rouge terne. Mais très difficile, très difficile.",
      "cite": "Lettre 806, Saint-Rémy-de-Provence, 28 septembre 1889, à Theo"
    }
  },
  "olivepick": {
    "text": [
      "Trois femmes cueillent des olives sous les arbres, l’une d’elles debout sur une échelle ; les couronnes sont vertes et bleutées, le ciel rose pâle. Vincent reprend la figure qui lui manque souvent à l’asile.",
      "Il écrit à Bernard que l’argent sur un sol orange ou violet sous le grand ciel bleu n’a encore presque pas été fait – contrairement aux pommiers ou aux saules."
    ],
    "fact": "Cette version de 1889 appartient à la National Gallery of Art de Washington. Une autre version du motif est conservée au Metropolitan Museum of Art de New York.",
    "quote": {
      "text": "Les oliviers d’ici, mon cher, ce serait quelque chose pour vous. […] C’est de l’argent sur un sol orange ou violet sous le grand ciel bleu.",
      "cite": "Lettre 809, Saint-Rémy, vers le 8 octobre 1889, à Emile Bernard"
    }
  },
  "moonrise": {
    "text": [
      "Au-dessus d’un champ de gerbes, la lune se lève, grande et pâle, le ciel encore clair du soir. Derrière, les collines gisent dans un bleu froid.",
      "Vincent nomme plus tard le motif dans une liste à Theo : « lever de lune », lever de lune – à côté de pavots, d’un effet de nuit et du moissonneur."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum à Otterlo et naît en juillet 1889."
  },
  "reapersun": {
    "text": [
      "Le moissonneur se tient de nouveau dans le blé, cette fois dans la lumière du matin : le soleil est bas, le champ est d’un jaune d’or, le ciel clair. La figure reste petite contre la surface.",
      "Vincent peint le motif plusieurs fois, dans différentes lumières – de la chaleur brûlante de midi jusqu’à ce clair commencement du jour."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam et naît en septembre 1889."
  },
  "enclosed": {
    "text": [
      "Un champ clos, un laboureur, derrière un moulin devant les collines. Le sol est ouvert, les sillons mènent dans la profondeur.",
      "Après les étendues ouvertes de blé, Vincent cherche ici la forme fermée du champ – le travail et une limite dans un tableau."
    ],
    "fact": "Le tableau appartient au Museum of Fine Arts à Boston et naît en octobre 1889."
  },
  "mulberry": {
    "text": [
      "Un seul mûrier au feuillage d’automne d’un jaune criard se tient contre un ciel clair, le tronc se tord comme une flamme. Le tableau est presque un portrait de l’arbre.",
      "En octobre, le jardin et le pays autour de l’asile se colorent. Vincent retient cette couleur brève et forte avant que les feuilles ne tombent."
    ],
    "fact": "Le tableau appartient au Norton Simon Museum à Pasadena et naît en octobre 1889."
  },
  "planetees": {
    "text": [
      "De grands platanes se tiennent au-dessus d’une rue sur laquelle des hommes réparent le revêtement. Les troncs sont épais, le feuillage jaune et vert, le sol violet et ocre.",
      "Vincent peint le travail devant le village : non le champ, mais le chemin quotidien, sous des arbres qui portent tout le tableau."
    ],
    "fact": "Le tableau appartient au Cleveland Museum of Art et naît en novembre 1889."
  },
  "pieta": {
    "text": [
      "Marie en bleu tient le Christ mort, devant une grotte, sous un ciel agité après l’orage. Vincent peint la scène d’après une lithographie de Delacroix qui avait été endommagée chez lui.",
      "Il décrit à sa sœur exactement la disposition : le corps épuisé, la femme derrière, les vêtements dans le vent."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam et naît en septembre 1889.",
    "quote": {
      "text": "Le Delacroix est une Pietà, c’est-à-dire un Christ mort avec la Mater dolorosa. À l’entrée d’une grotte le corps épuisé gît de biais, les mains en avant du côté gauche, et la femme se tient derrière. C’est un soir après l’orage.",
      "cite": "Lettre 804, Saint-Rémy-de-Provence, 19 septembre 1889, à Willemien (Wil)"
    }
  },
  "samaritan": {
    "text": [
      "Un homme sur un cheval, un blessé est hissé sur l’animal, les couleurs violentes et nettes. Vincent annonce à Theo qu’il copiera aussi le Bon Samaritain de Delacroix.",
      "Comme pour la Pietà, ce qui lui importe n’est pas une copie fidèle du modèle, mais une interprétation en couleur d’une scène qu’il estime."
    ],
    "chapterText": [
      "Un homme sur un cheval, un blessé est hissé sur l’animal, les couleurs violentes et nettes.",
      "Comme pour la Pietà, ce qui lui importe n’est pas une copie fidèle du modèle, mais une interprétation en couleur d’une scène qu’il estime.",
      "Le modèle est une estampe d’après Delacroix. Le tableau naît en mai 1890, peu avant que Vincent ne quitte Saint-Rémy.",
      "Il travaille avec des lignes appuyées et une touche ondulée."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum à Otterlo et naît en mai 1890.",
    "quote": {
      "text": "Je vais aussi copier le Bon Samaritain de Delacroix.",
      "cite": "Lettre 805, Saint-Rémy-de-Provence, vers le 20 septembre 1889, à Theo"
    }
  },
  "noonrest": {
    "text": [
      "Deux moissonneurs dorment à l’ombre d’une meule, la faucille gît au premier plan, la lumière est lourde et jaune. Vincent peint le repos après le travail d’après un modèle de Millet.",
      "Les travaux des champs de Millet l’accompagnent depuis les débuts. Ici il traduit le repos de midi dans les couleurs du Midi."
    ],
    "fact": "Le tableau appartient au Musée d’Orsay à Paris et naît en janvier 1890.",
    "quote": {
      "text": "Je peux t’assurer que cela m’intéresse énormément de faire des copies, et que, n’ayant pas de modèles pour le moment, je ne perdrai tout de même pas de vue la figure.",
      "cite": "Lettre 805, Saint-Rémy-de-Provence, vers le 20 septembre 1889, à Theo"
    }
  },
  "firststeps": {
    "text": [
      "Un enfant fait ses premiers pas entre deux parents, devant une plate-bande et une maison simple. Millet est de nouveau le modèle ; Vincent place la scène dans une lumière claire et chaude.",
      "La figure qui lui manque souvent à l’asile, il la retrouve ainsi dans les tableaux des maîtres plus anciens."
    ],
    "fact": "Le tableau appartient au Metropolitan Museum of Art à New York et naît en janvier 1890."
  },
  "sowermillet": {
    "text": [
      "Le semeur s’avance sur le champ, le bras déployé, derrière lui le soleil. Vincent a le motif avec lui depuis des années – ici encore une fois d’après Millet, en un jaune et un violet vigoureux.",
      "Il écrit qu’il met devant lui le noir et blanc de Delacroix ou de Millet et qu’il improvise la couleur par-dessus."
    ],
    "chapterText": [
      "Le semeur s’avance sur le champ, le bras déployé, derrière lui le soleil. Vincent a le motif avec lui depuis des années – ici encore une fois d’après Millet, en un jaune et un violet vigoureux.",
      "En septembre 1889, Vincent écrit depuis l’asile qu’il n’a pour le moment pas de modèles ; en copiant, dit-il, il ne perd pas la figure de vue.",
      "Vincent connaît « Le Semeur » de Millet par une eau-forte de Lerat. Selon le Kröller-Müller Museum, il va plus loin que Millet dans la couleur ; Millet peignait surtout en tons terreux et sombres."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum à Otterlo et naît en janvier 1890.",
    "quote": {
      "text": "Je mets devant moi le noir et blanc de Delacroix ou de Millet ou d’après eux comme motif. Et alors j’improvise la couleur par-dessus, naturellement pas tout à fait comme moi-même, mais en cherchant des souvenirs de leurs tableaux.",
      "cite": "Lettre 805, Saint-Rémy-de-Provence, vers le 20 septembre 1889, à Theo"
    }
  },
  "lazarus": {
    "text": [
      "Lazare se redresse hors du tombeau, dans un rocher escarpé, deux femmes sur les côtés. Le modèle est une eau-forte de Rembrandt ; les couleurs sont celles de Vincent : jaune, bleu, un blanc criard.",
      "Pour lui Rembrandt reste une mesure de la peinture qui veut plus qu’une illusion de l’œil. Cette copie naît au printemps 1890, peu avant qu’il ne quitte Saint-Rémy."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam et naît en mai 1890."
  },
  "selfremy": {
    "text": [
      "Vincent en manteau clair, le regard ferme, derrière lui un fond vert-bleu tourbillonnant – apparenté au ciel de La Nuit étoilée. Le tableau naît en septembre, après une phase difficile.",
      "Il envoie à Theo un autoportrait de ce temps. C’est l’un des portraits les plus nets qu’il peigne à Saint-Rémy."
    ],
    "fact": "Le tableau appartient au Musée d’Orsay à Paris et naît en septembre 1889."
  },
  "trabuc": {
    "text": [
      "Le surveillant Charles-Elzéard Trabuc, chauve, avec des bords de barbe gris, dans une blouse bleue contre un fond clair. Vincent peint l’homme qui lui appartient dans le quotidien de l’asile.",
      "Le portrait est accroché aujourd’hui au Kunstmuseum Solothurn – un morceau de Saint-Rémy en Suisse."
    ],
    "fact": "Le tableau appartient au Kunstmuseum Solothurn et naît en septembre 1889."
  },
  "fallleaves": {
    "text": [
      "Un chemin dans le parc, les feuilles tombent en rouge et en orange, deux petites figures marchent sous les arbres. Le jardin que Vincent peignait plein de fleurs au printemps se montre maintenant en automne.",
      "L’asile reste son premier motif, même lorsqu’il a depuis longtemps le droit de travailler dehors : le parc familier, cette fois dans la saison qui tombe."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam et naît en octobre 1889."
  },
  "gardenoct": {
    "text": [
      "Des arbres et des bancs dans le jardin de l’asile, la lumière déjà basse, les couronnes sombres contre un fond clair. Moins le chemin que l’espace entre les troncs détermine le tableau.",
      "Vincent revient encore et encore aux mêmes endroits du parc et les peint à différentes heures et saisons."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam et naît en octobre 1889."
  },
  "almond": {
    "text": [
      "Des branches d’amandier en fleurs contre un ciel clair, d’un bleu pâle : pas de sol, pas d’horizon, seulement des branches et des fleurs. Vincent peint le tableau pour le fils nouveau-né de son frère.",
      "Il écrit à sa sœur qu’il a commencé pour l’enfant une grande toile bleu ciel, sur laquelle se détachent des branches en fleurs. Plus tard, le tableau est accroché chez Theo et Jo au-dessus du piano."
    ],
    "chapterText": [
      "Des branches d’amandier en fleurs contre un ciel clair, d’un bleu pâle : pas de sol, pas d’horizon, seulement des branches et des fleurs. Vincent peint le tableau pour le fils nouveau-né de son frère.",
      "Plus tard, le tableau est accroché chez Theo et Jo au-dessus du piano.",
      "En mai, Vincent quitte l’asile. Il passe par Paris, voit Theo, Jo et l’enfant, et continue vers Auvers-sur-Oise."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam. Vincent Willem, le fils de Theo et Jo, vient au monde le 31 janvier 1890.",
    "quote": {
      "text": "Mais enfin l’enfant est là – et comme je l’écris à sa grand-mère, j’ai commencé ces jours-ci à peindre pour lui : une grande toile bleu ciel, sur laquelle se détachent des branches en fleurs.",
      "cite": "Lettre 856, Saint-Rémy-de-Provence, 19 février 1890, à Willemien (Wil)"
    }
  },
  "irises90": {
    "text": [
      "Des iris dans un pot, cette fois contre un fond jaune vigoureux. Un an après les iris dans le jardin, Vincent peint les fleurs en nature morte, nettement et fermement dessinées.",
      "La surface jaune tient les fleurs violettes comme un cadre. C’est l’un des derniers tableaux de Saint-Rémy."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam et naît en mai 1890."
  },
  "rosesnga": {
    "text": [
      "Des roses roses dans un récipient, le vert des feuilles presque aussi pesant que les fleurs, le fond clair. Vincent peint les roses au printemps, dans le même temps que les iris tardifs.",
      "Les natures mortes de fleurs l’accompagnent depuis Paris. Ici elles sont douces, pleines et sans sévérité – un pendant aux cyprès sombres de l’été précédent."
    ],
    "fact": "Le tableau appartient à la National Gallery of Art à Washington et naît en mai 1890."
  },
  "butterflies": {
    "text": [
      "Des pavots et une autre verdure, au-dessus de clairs papillons. Le format est haut, les plantes se tiennent denses, comme si l’on voyait un petit morceau d’un pré.",
      "Entre les derniers jours à l’asile, Vincent cherche encore une fois le morceau proche et vivant de nature qui l’a tenu dans le jardin dès le commencement."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam et naît en avril ou mai 1890."
  },
  "roadstar": {
    "text": [
      "Un chemin mène entre des cyprès dans la profondeur, au-dessus de l’horizon un croissant de lune et une étoile claire, deux petites figures marchent devant. Le jour et la nuit semblent se rejoindre dans un tableau.",
      "Peu avant le départ, Vincent mentionne à Theo « un cyprès avec une étoile » – l’un des tableaux qu’il emporte de Saint-Rémy."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum à Otterlo et naît en mai 1890. Vincent mentionne « un cyprès avec une étoile » dans la lettre 891, Auvers-sur-Oise, 24 juin 1890, à Theo."
  },
  "gachetgarden": {
    "text": [
      "Un jardin escarpé avec des sapins bleus, des toits rouges et un chemin qui monte. Vincent peint le jardin du médecin chez qui il ira bientôt et viendra.",
      "Il écrit à Theo et Jo que chez Gachet il peut peindre un tableau chaque fois qu’il sort, et que le docteur l’invite à dîner."
    ],
    "fact": "Le tableau appartient au Musée d’Orsay à Paris et naît en mai 1890."
  },
  "drgachet": {
    "text": [
      "Le docteur Gachet est assis à la table, la tête appuyée sur la main, en manteau bleu, avec une calotte blanche, une digitale à côté de lui. Vincent peint le portrait que Gachet souhaite de la même manière que le propre portrait de Vincent.",
      "À sa sœur, il décrit le visage comme une brique surchauffée, brunie par le soleil, les cheveux roux, le manteau d’un bleu outremer contre des collines bleues."
    ],
    "fact": "Le tableau appartient au Musée d’Orsay à Paris et naît en juin 1890. C’est la version que Gachet a gardée – non le second portrait, volé plus tard.",
    "quote": {
      "text": "Puis j’ai trouvé dans le docteur Gachet un ami tout fait, et quelque chose comme un nouveau frère – tant nous nous ressemblons physiquement et aussi moralement.",
      "cite": "Lettre 879, Auvers-sur-Oise, 5 juin 1890, à Willemien (Wil)"
    }
  },
  "churchauvers": {
    "text": [
      "L’église d’Auvers se tient de biais et d’un violet sombre contre un ciel d’un cobalt profond, le premier plan en vert et en rose ensoleillés. Vincent décrit le tableau à sa sœur presque comme nous le voyons aujourd’hui.",
      "Le bâtiment n’a pas l’air ferme et silencieux, mais en mouvement, comme si le sol sous les contreforts était mou."
    ],
    "fact": "Le tableau appartient au Musée d’Orsay à Paris et naît en juin 1890.",
    "quote": {
      "text": "Là-dessus j’ai un plus grand tableau de l’église du village – un effet où le bâtiment paraît violet contre un ciel profond et simple d’un cobalt pur, les vitraux paraissent comme des taches d’un bleu outremer, le toit est violet et en partie orange. Au premier plan un peu de verdure en fleurs et du sable rose ensoleillé.",
      "cite": "Lettre 879, Auvers-sur-Oise, 5 juin 1890, à Willemien (Wil)"
    }
  },
  "marguerite": {
    "text": [
      "Marguerite Gachet, la fille du médecin, est assise en robe claire au piano, le mur derrière elle vert. Vincent peint le portrait en format haut avec une joie visible et le dit difficile.",
      "Il écrit à Theo exactement les couleurs : la robe rose, le mur vert avec un point orange, le tapis rouge avec un point vert, le piano d’un violet sombre. Aujourd’hui le tableau est accroché à Bâle, et la robe paraît presque blanche : selon Martin Bailey, auteur de « Van Gogh’s Finale », les rouges particulièrement fragiles de Vincent ont pâli, et la robe rose est devenue un blanc aux reflets bleutés et violacés."
    ],
    "chapterText": [
      "Marguerite Gachet, la fille du médecin, est assise en robe claire au piano, le mur derrière elle vert. Vincent peint le portrait en format haut avec une joie visible et le dit difficile.",
      "Aujourd’hui le tableau est accroché à Bâle, et la robe paraît presque blanche. Les rouges de Vincent sont particulièrement fragiles ; selon Martin Bailey, auteur de « Van Gogh’s Finale », la robe rose a pâli en un blanc aux reflets bleutés et violacés.",
      "Le 20 mai 1890, Vincent arrive à Auvers-sur-Oise ; le docteur Paul Gachet, lui-même peintre à ses heures, doit veiller sur lui. Marguerite Gachet a alors 21 ans ; le 22 juin, la famille fête son anniversaire et celui de son frère, Vincent est invité à déjeuner, et le portrait naît la même semaine."
    ],
    "fact": "Le tableau appartient au Kunstmuseum Basel et naît en juin 1890. Marguerite Gachet a alors 21 ans.",
    "quote": {
      "text": "Hier et avant-hier j’ai peint le portrait de Mlle Gachet, que tu verras j’espère bientôt. La robe est rose, le mur du fond vert avec un point orange, le tapis rouge avec un point vert, le piano d’un violet sombre.",
      "cite": "Lettre 893, Auvers-sur-Oise, 28 juin 1890, à Theo"
    }
  },
  "chaponval": {
    "text": [
      "Des chaumières en grès à Chaponval, un hameau près d’Auvers, sous un ciel agité. Dès après son arrivée, Vincent avait loué les vieux chaumes, qui se font rares.",
      "Le tableau est accroché aujourd’hui au Kunsthaus Zürich – à côté du champ de blé vert de Saint-Rémy, un second morceau de ce chemin en Suisse."
    ],
    "fact": "Le tableau appartient au Kunsthaus Zürich et naît en juillet 1890.",
    "quote": {
      "text": "Auvers est très belle – entre autres beaucoup de vieux chaumes, qui se font rares.",
      "cite": "Lettre 873, Auvers-sur-Oise, 20 mai 1890, à Theo et Jo"
    }
  },
  "chestnut90": {
    "text": [
      "Un châtaignier en pleine floraison se tient devant des maisons et un chemin clair. À Auvers, Vincent retrouve encore une fois le printemps qu’il a commencé à Saint-Rémy avec les amandiers.",
      "Les chandelles blanches de l’arbre éclairent tout le centre. C’est l’un des premiers tableaux après l’arrivée."
    ],
    "fact": "Le tableau appartient au Kröller-Müller Museum à Otterlo et naît en mai 1890."
  },
  "cordeville": {
    "text": [
      "Des chaumières à Cordeville, dans un vert et un violet profonds, le chemin clair devant. Vincent peint les vieux toits, dont il espère que des tableaux sérieux pourraient couvrir les frais du séjour.",
      "Peu après l’arrivée, il écrit d’une étude de vieux chaumes, devant un champ en fleurs et du blé, derrière une colline."
    ],
    "chapterText": [
      "Des chaumières à Cordeville, dans un vert et un violet profonds, le chemin clair devant. Vincent peint les vieux toits, dont il espère que des tableaux sérieux pourraient couvrir les frais du séjour.",
      "Le 20 mai 1890, Vincent arrive à Auvers-sur-Oise, au nord de Paris. En 1905, il est montré dans la rétrospective Van Gogh au Salon des Indépendants à Paris, et la même année à Amsterdam. Le tableau a appartenu à la collection du docteur Paul Gachet, puis à son fils ; en 1954, il est entré dans les collections de l’État à titre de don.",
    ],
    "fact": "Le tableau appartient au Musée d’Orsay à Paris et naît en juin 1890.",
    "quote": {
      "text": "Maintenant j’ai une étude de vieux chaumes, au premier plan un champ de pois en fleurs et du blé, une colline comme fond.",
      "cite": "Lettre 874, Auvers-sur-Oise, vers le 21 mai 1890, à Theo et Jo"
    }
  },
  "daubigny": {
    "text": [
      "Un jardin avec une plate-bande de roses, un gazon vert, un banc et la maison claire au fond : le jardin de Daubigny, un motif que Vincent avait en tête dès le commencement.",
      "Fin juillet, il l’appelle l’une de ses toiles les plus voulues et envoie à Theo une esquisse avec l’emplacement exact des plates-bandes, de la haie et du noisetier."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam et naît en juin et juillet 1890.",
    "quote": {
      "text": "Maintenant la troisième toile est le jardin de Daubigny, un tableau que j’avais en tête depuis que je suis ici.",
      "cite": "Lettre 898, Auvers-sur-Oise, vers le 10 juillet 1890, à Theo et Jo"
    }
  },
  "wheatcloud": {
    "text": [
      "Un vaste champ de blé sous un ciel profond, riche en nuages, sans maisons et presque sans arbres. La surface est étirée en largeur, l’horizon est bas.",
      "Vincent écrit d’immenses étendues de blé sous des ciels agités. Ce tableau appartient à cette série tardive."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam et naît en juillet 1890.",
    "quote": {
      "text": "Ce sont d’immenses étendues de blé sous des ciels agités, et je ne me suis pas retenu d’exprimer la tristesse, l’extrême solitude.",
      "cite": "Lettre 898, Auvers-sur-Oise, vers le 10 juillet 1890, à Theo et Jo"
    }
  },
  "rainauvers": {
    "text": [
      "Des traits obliques tombent sur des champs et un chemin, comme si la pluie avait été grattée dans la couleur. Vincent peint le temps mouillé qui l’avait déjà attiré à Saint-Rémy.",
      "Dans l’une des dernières lettres, il mentionne des esquisses de deux toiles avec d’immenses étendues de blé après la pluie."
    ],
    "fact": "Le tableau appartient au National Museum Cardiff et naît en juillet 1890. Vincent mentionne des étendues de blé après la pluie dans la lettre 902, Auvers-sur-Oise, 23 juillet 1890, à Theo."
  },
  "chateauauvers": {
    "text": [
      "Deux arbres sombres contre un ciel qui jaunit, derrière le château d’Auvers dans un vert violet. Vincent décrit à Theo exactement ce soir : des poiriers, du blé, le château dans la profondeur.",
      "Le format est de nouveau très large, comme dans les champs tardifs : une bande de terre, une bande de ciel."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam et naît en juin 1890. Vincent décrit le soir avec le château dans la lettre 891, Auvers-sur-Oise, 24 juin 1890, à Theo."
  },
  "townhall": {
    "text": [
      "La mairie d’Auvers le 14 juillet, décorée pour la fête, la place devant elle claire et presque vide. Vincent loge juste en face, à l’auberge Ravoux.",
      "La fête nationale donne au petit bâtiment des drapeaux et des guirlandes. C’est un tableau du lieu, proche et quotidien, sans l’étendue des champs."
    ],
    "fact": "Le tableau se trouve en collection privée et naît le 14 juillet 1890. Vincent loge depuis mai à l’auberge Ravoux, place de la Mairie."
  },
  "poppyauvers": {
    "text": [
      "Un champ plein de pavots rouges sous un ciel agité, le premier plan dense et lumineux. À Auvers, Vincent trouve aussi cette floraison brève et forte du début de l’été.",
      "Le tableau est accroché aujourd’hui au Kunstmuseum Den Haag – un autre morceau du dernier été dans un musée public."
    ],
    "fact": "Le tableau appartient au Kunstmuseum Den Haag et naît en juin 1890."
  },
  "crows": {
    "text": [
      "Un champ de blé sous un ciel sombre, des chemins qui se divisent, des oiseaux noirs au-dessus des épis. Le tableau appartient aux paysages tardifs, larges, de champs d’Auvers.",
      "En ces semaines, Vincent a écrit d’immenses étendues de blé sous des ciels agités. Les corbeaux font partie de ces derniers champs, et non une interprétation inventée."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam et naît en juillet 1890.",
    "quote": {
      "text": "Ce sont d’immenses étendues de blé sous des ciels agités, et je ne me suis pas retenu d’exprimer la tristesse, l’extrême solitude.",
      "cite": "Lettre 898, Auvers-sur-Oise, vers le 10 juillet 1890, à Theo et Jo"
    }
  },
  "treeroots": {
    "text": [
      "Des racines et des troncs au bord du chemin, en bleu, orange et vert, presque sans horizon. Le tableau a l’air d’un morceau de sol, proche et embrouillé, et appartient aux derniers travaux.",
      "Jusqu’à la fin, Vincent reste auprès de ce qu’il a devant lui : non une scène inventée, mais un morceau de nature au bord du village."
    ],
    "fact": "Le tableau appartient au Van Gogh Museum à Amsterdam et naît en juillet 1890."
  },
  "sheaves90": {
    "text": [
      "Des gerbes de blé se tiennent en rangs sur le chaume, épaisses et dorées, sous un ciel clair. La moisson est rentrée, les formes sont calmes et fermes.",
      "À côté des vastes surfaces de champ agitées, Vincent peint aussi cette image postérieure, ordonnée, du travail."
    ],
    "fact": "Le tableau appartient au Dallas Museum of Art et naît en juillet 1890."
  },
  "wheatcorn": {
    "text": [
      "Un champ de blé, parsemé de bleuets, sous un ciel agité. Le tableau est accroché aujourd’hui dans la Fondation Beyeler à Riehen.",
      "Comme les autres champs tardifs, il est étiré en largeur : en bas les épis, en haut les nuages, entre eux à peine un village."
    ],
    "fact": "Le tableau appartient à la Fondation Beyeler à Riehen et naît en juillet 1890."
  },
  "farmsauvers": {
    "text": [
      "Des fermes et des chaumes à flanc de coteau, dans un format très large, sous un ciel clair. Vincent reste auprès des vieux chaumes qui l’avaient frappé dès la première semaine.",
      "C’est un regard par-dessus le village, plus calme que les champs sous un ciel lourd, et l’un des derniers tableaux du lieu."
    ],
    "fact": "Le tableau appartient à la Tate à Londres et naît en juillet 1890."
  }
};
  for (var k in add) if (Object.prototype.hasOwnProperty.call(add, k)) pt[k] = add[k];
})();
