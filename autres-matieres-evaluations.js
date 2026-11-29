// Version : 1.2
// =====================================================================
// Évaluations de « Préparations aux autres matières » (page Évaluations de l'onglet).
// Rédigées par Claude d'après les fiches de autres-matieres-data.js.
// Une évaluation = une matière : plusieurs quiz de 15 questions (réponse expliquée), rangés par notion,
// et des exercices robustes (énoncé + correction rédigée, à faire sur le cahier).
// Les quiz et les exercices ajoutés le 28/11/2026 au soir sont dans autres-matieres-eval-<matière>.js
// (window.AM_EVAL_PLUS), chargés AVANT ce fichier.
// animations (facultatif) : pages d'animations à ouvrir, affichées en vignette verte (comme les codes QR).
// =====================================================================
window.AUTRES_MATIERES_EVALUATIONS = {
  creeLe: "2026-11-28",
  matieres: [
    {
      cle: "maths", nom: "Maths",
      titre: "Symétrie centrale et nombres relatifs",
      sources: ["maths-1", "maths-2"],
      quiz: window.AM_EVAL_PLUS.maths.quiz,
      exercices: [
        {
          titre: "Construire un symétrique sur quadrillage",
          enonce: "<p>Sur une feuille à petits carreaux, place un point O. Place ensuite :</p><ul><li>A : 3 carreaux à droite et 2 carreaux en haut de O ;</li><li>B : 4 carreaux à gauche et 1 carreau en haut de O ;</li><li>C : 1 carreau à droite et 5 carreaux en bas de O.</li></ul><p>1. Construis A', B' et C', symétriques de A, B et C par rapport à O. <strong>Mets le codage.</strong><br>2. Trace les triangles ABC et A'B'C'. Que peux-tu dire de leurs côtés ?</p>",
          correction: "<p>1. Pour le symétrique, on « traverse » O et on fait le même déplacement en sens inverse :</p><ul><li>A' : 3 carreaux à gauche et 2 en bas de O ;</li><li>B' : 4 carreaux à droite et 1 en bas de O ;</li><li>C' : 1 carreau à gauche et 5 en haut de O.</li></ul><p>Codage : sur [AA'], [BB'] et [CC'], les deux moitiés portent le même signe (//, ///, ×) car O est le milieu de chaque segment.</p><p>2. ABC et A'B'C' sont symétriques par rapport à O : A'B' = AB, B'C' = BC, A'C' = AC, et chaque côté est parallèle à son image ((A'B') // (AB), etc.).</p>"
        },
        {
          titre: "Utiliser les propriétés (rédaction)",
          enonce: "<p>Le triangle EFG a pour symétrique E'F'G' par rapport au point O. On sait que EF = 6 cm, FG = 4,5 cm et que l'angle EFG mesure 52°.</p><p>1. Donne la longueur E'F' et la mesure de l'angle E'F'G'. Justifie.<br>2. Démontre que les droites (EF) et (E'F') sont parallèles.</p>",
          correction: "<p>1. <em>Je sais que</em> E'F'G' est le symétrique de EFG par rapport à O. <em>Or</em> la symétrie centrale conserve les longueurs et les angles. <em>Donc</em> E'F' = EF = 6 cm et l'angle E'F'G' mesure 52°.</p><p>2. <em>Je sais que</em> la droite (E'F') est la symétrique de la droite (EF) par rapport à O. <em>Or</em> le symétrique d'une droite par rapport à un point est une droite parallèle. <em>Donc</em> (EF) // (E'F').</p>"
        },
        {
          titre: "Lettres et centres de symétrie",
          enonce: "<p>Voici des lettres majuscules d'imprimerie : <strong>A, H, N, O, S, T, X, Z, E, I</strong>.</p><p>1. Lesquelles ont un centre de symétrie ?<br>2. Lesquelles ont au moins un axe de symétrie mais pas de centre ?<br>3. Écris un mot de trois lettres qui garde le même aspect quand on le fait tourner d'un demi-tour.</p>",
          correction: "<p>1. Centre de symétrie : H, N, O, S, X, Z, I (un demi-tour autour du centre les laisse identiques).</p><p>2. Axe(s) mais pas de centre : A, T, E.</p><p>3. Par exemple « SOS », « NON » ou « ZOZ » : chaque lettre a un centre, et le demi-tour échange la 1re et la 3e lettre, qui sont identiques.</p>"
        },
        {
          titre: "Calculer une expression algébrique en 4 étapes",
          enonce: "<p>Calcule en détaillant chaque étape de la méthode du cours (transformer les soustractions, regrouper, additionner, conclure) :</p><p>B = (+7) − (−3) + (−12) − (+5) + (−1)</p><p>C = −(−6) − (+4) + (−9) − (−10)</p>",
          correction: "<p><strong>B</strong> : on transforme les soustractions en additions de l'opposé : B = (+7) + (+3) + (−12) + (−5) + (−1). Positifs : 7 + 3 = 10. Négatifs : 12 + 5 + 1 = 18. B = (+10) + (−18) = <strong>−8</strong>.</p><p><strong>C</strong> : C = (+6) + (−4) + (−9) + (+10). Positifs : 6 + 10 = 16. Négatifs : 4 + 9 = 13. C = (+16) + (−13) = <strong>+3</strong>.</p>"
        },
        {
          titre: "Températures et distances sur une droite graduée",
          enonce: "<p>À Moscou, un matin de janvier, il fait −7 °C à 6 h et +5 °C à 14 h. Le soir, la température baisse de 9 degrés.</p><p>1. Quel écart de température y a-t-il entre 6 h et 14 h ?<br>2. Quelle température fait-il le soir ?<br>3. Sur une droite graduée, place M (−7), N (5) et P (−4). Calcule MN, MP et NP.</p>",
          correction: "<p>1. Écart = 5 − (−7) = 5 + 7 = <strong>12 degrés</strong>.</p><p>2. 5 + (−9) = <strong>−4 °C</strong>.</p><p>3. MN = 5 − (−7) = 12 ; MP = −4 − (−7) = −4 + 7 = 3 ; NP = 5 − (−4) = 9. Vérification : MP + PN = 3 + 9 = 12 = MN, car P est entre M et N.</p>"
        }
      ].concat(window.AM_EVAL_PLUS.maths.exercices)
    },
    {
      cle: "svt", nom: "SVT",
      titre: "La digestion",
      sources: ["svt-3", "svt-4", "svt-5", "svt-6", "svt-7", "svt-8", "svt-9"],
      animations: [{ titre: "Parcours de la digestion", sousTitre: "animations SVG", url: "autres-matieres/parcours-digestion.html" }],
      quiz: window.AM_EVAL_PLUS.svt.quiz,
      exercices: [
        {
          titre: "Le voyage de la pomme (à présenter à l'oral)",
          enonce: "<p>Explique en 6 à 8 lignes ce que devient une pomme dans ton appareil digestif.</p><p>Ta réponse doit citer, dans l'ordre, les organes traversés, le rôle de chacun (action mécanique ou chimique), les nutriments obtenus (au moins deux) et ce que deviennent les restes.</p>",
          correction: "<p>Dans la <strong>bouche</strong>, les dents broient la pomme (action mécanique) et la salive commence la digestion chimique grâce à l'amylase. Le bol alimentaire descend par l'<strong>œsophage</strong> jusqu'à l'<strong>estomac</strong>, qui le brasse plusieurs heures avec les sucs digestifs (actions mécanique et chimique). Dans l'<strong>intestin grêle</strong>, les sucs du pancréas, du foie et de l'intestin terminent la transformation : les glucides comme l'amidon deviennent du <strong>glucose</strong>, les protéines des <strong>acides aminés</strong>, les lipides des <strong>acides gras</strong>. Ces nutriments sont absorbés au niveau des villosités et passent dans le <strong>sang</strong>, qui les distribue aux organes. Les restes non digérés vont dans le <strong>gros intestin</strong>, forment les excréments et sont évacués par l'<strong>anus</strong>.</p>"
        },
        {
          titre: "Une nouvelle expérience : le blanc d'œuf",
          enonce: "<p>On place un cube de blanc d'œuf cuit dans trois tubes, pendant 6 heures :</p><ul><li>Tube 1 : eau, à 37 °C → le cube ne change pas.</li><li>Tube 2 : suc pancréatique, à 37 °C → le cube a presque disparu, le liquide est trouble.</li><li>Tube 3 : suc pancréatique, à 5 °C → le cube ne change presque pas.</li></ul><p>1. Quel est le facteur variable entre les tubes 1 et 2 ? Et entre les tubes 2 et 3 ?<br>2. À quoi sert le tube 1 ?<br>3. Rédige une conclusion avec « On observe que… ; or… ; donc… ».</p>",
          correction: "<p>1. Tubes 1 et 2 : la présence de suc pancréatique. Tubes 2 et 3 : la température.</p><p>2. Le tube 1 est le <strong>témoin</strong> : il montre que l'eau seule à 37 °C ne transforme pas le blanc d'œuf.</p><p>3. <em>On observe que</em> le blanc d'œuf disparaît seulement dans le tube contenant du suc pancréatique à 37 °C. <em>Or</em> le blanc d'œuf contient des protéines et les sucs digestifs contiennent des enzymes. <em>Donc</em> le suc pancréatique transforme chimiquement les protéines en substances plus simples (acides aminés), et cette action ne se fait bien qu'à la température du corps (37 °C).</p>"
        },
        {
          titre: "Interpréter un tableau de résultats",
          enonce: "<p>On reprend le TP de Valentin avec un troisième tube.</p><table class=\"am-tab\"><tr><th>Tube (après 20 min)</th><th>Eau iodée</th><th>Bandelette-test</th></tr><tr><td>1 : pain + eau, 37 °C</td><td>bleu-noir</td><td>jaune</td></tr><tr><td>2 : pain + amylase, 37 °C</td><td>jaune-orangé</td><td>verte</td></tr><tr><td>3 : pain + amylase bouillie puis refroidie, 37 °C</td><td>bleu-noir</td><td>jaune</td></tr></table><p>1. Traduis chaque résultat : amidon présent ou absent, glucose présent ou absent.<br>2. Quels tubes comparer pour montrer le rôle de l'amylase ? Justifie.<br>3. Que montre le tube 3 ?<br>4. Réponds à Valentin en une phrase.</p>",
          correction: "<p>1. Tube 1 : amidon présent, glucose absent. Tube 2 : amidon absent, glucose présent. Tube 3 : amidon présent, glucose absent.</p><p>2. Les tubes 1 et 2 : la seule différence est la présence d'amylase. Dans le tube 2, l'amidon a disparu et du glucose est apparu : l'amylase a transformé l'amidon en glucose.</p><p>3. L'amylase bouillie n'agit plus : chauffée trop fort, l'enzyme est détruite.</p><p>4. « Valentin, dans ton tube digestif, des enzymes comme l'amylase transforment l'amidon des pâtes en glucose, qui passe dans le sang et donne à tes muscles l'énergie dont ils ont besoin. »</p>"
        },
        {
          titre: "Calculs autour de l'intestin grêle",
          enonce: "<p>Dans le TP de modélisation, Marc a mesuré : carton sans feuille, surface intérieure 114 cm² ; carton avec la feuille pliée en accordéon, surface 294,5 cm².</p><p>1. Quelle surface est la plus grande ? Écris la comparaison correctement avec le signe &lt; ou &gt;.<br>2. Combien de fois environ la surface est-elle multipliée par les replis ? (arrondis au dixième)<br>3. L'intestin grêle mesure environ 6 m et un élève de 5e mesure 1,50 m. Combien de fois l'intestin est-il plus long que l'élève ?<br>4. En deux phrases, explique pourquoi les replis et la grande longueur sont utiles.</p>",
          correction: "<p>1. La surface avec replis est la plus grande : <strong>294,5 cm² &gt; 114 cm²</strong> (sur la fiche, le signe était écrit à l'envers).</p><p>2. 294,5 ÷ 114 ≈ <strong>2,6</strong> : la surface est multipliée par environ 2,6.</p><p>3. 6 ÷ 1,5 = <strong>4</strong> : l'intestin est 4 fois plus long que l'élève. Il tient dans l'abdomen parce qu'il est replié.</p><p>4. Plus la surface de la paroi est grande, plus les nutriments peuvent passer vite dans le sang. Les replis et les villosités augmentent cette surface d'échange sans prendre plus de place dans le ventre.</p>"
        }
      ].concat(window.AM_EVAL_PLUS.svt.exercices)
    },
    {
      cle: "latin", nom: "Latin",
      titre: "La 2e déclinaison et L'origine de Rome : déclinaisons, être et adjectifs",
      sources: ["latin-10", "latin-11"],
      quiz: window.AM_EVAL_PLUS.latin.quiz,
      exercices: [
        {
          titre: "La deuxième déclinaison : repérer, décliner, accorder",
          enonce: "<p>1. Dans les deux phrases de la leçon, donne le cas et le nombre de chaque nom : <em>Filius domini spectat servum.</em> — <em>Domini dant agros servis.</em><br>2. Décline <em>puer, i, m.</em> (l'enfant) au singulier et au pluriel. <em>Aide : comme ager, mais puer garde son e partout (radical puer-).</em><br>3. Accorde <em>bonus, a, um</em> avec : a. dominus (nominatif) ; b. templa (nominatif) ; c. agrorum ; d. rosam.<br>4. Traduis : <em>Multi discipuli novos libros legunt.</em> Puis mets la phrase au singulier.</p>",
          correction: "<p>1. filius : nominatif singulier (sujet) ; domini : génitif singulier (« du maître ») ; servum : accusatif singulier (COD). Domini : nominatif pluriel (sujet) ; agros : accusatif pluriel (COD) ; servis : datif pluriel (« aux esclaves »).</p><p>2. Singulier : puer, puer, puerum, pueri, puero, puero. Pluriel : pueri, pueri, pueros, puerorum, pueris, pueris.</p><p>3. a. dominus <strong>bonus</strong> ; b. templa <strong>bona</strong> (neutre pluriel) ; c. agrorum <strong>bonorum</strong> ; d. rosam <strong>bonam</strong>.</p><p>4. « De nombreux élèves lisent de nouveaux livres. » Au singulier : <em>Discipulus novum librum legit.</em> (multus n'a pas de sens ici au singulier : on l'enlève.)</p>"
        },
        {
          titre: "Décliner equus en entier",
          enonce: "<p>1. Remets la déclinaison de <em>equus, i, m.</em> au singulier dans l'ordre (nominatif, vocatif, accusatif, génitif, datif, ablatif) et barre l'intrus : equo – equi – equorum – equus – eque – equum – equo.<br>2. Décline maintenant <em>equus</em> au pluriel.<br>3. Sur le même modèle, décline <em>servus, i, m.</em> au singulier et au pluriel.</p>",
          correction: "<p>1. Singulier : nom. <strong>equus</strong>, voc. <strong>eque</strong>, acc. <strong>equum</strong>, gén. <strong>equi</strong>, dat. <strong>equo</strong>, abl. <strong>equo</strong>. Intrus : <s>equorum</s> (génitif pluriel).</p><p>2. Pluriel : equi, equi, equos, equorum, equis, equis.</p><p>3. servus, serve, servum, servi, servo, servo ; pluriel : servi, servi, servos, servorum, servis, servis.</p>"
        },
        {
          titre: "Cas et passage au pluriel",
          enonce: "<p>Ces groupes nominaux sont au singulier. Indique leur cas puis transpose-les au pluriel (les deux mots d'un groupe sont au même cas).</p><p>a. servum et puellam<br>b. filio et puella<br>c. templum et dea<br>d. dominae et servi <em>(attention au piège !)</em></p>",
          correction: "<p>a. Accusatif singulier → <strong>servos et puellas</strong>.</p><p>b. filio peut être datif ou ablatif ; puella peut être nominatif, vocatif ou ablatif. Le seul cas commun est l'<strong>ablatif</strong> → <strong>filiis et puellis</strong>.</p><p>c. templum (nominatif ou accusatif neutre) et dea (nominatif, vocatif ou ablatif) : cas commun, le <strong>nominatif</strong> → <strong>templa et deae</strong>.</p><p>d. dominae (génitif ou datif singulier) et servi (génitif singulier) : cas commun, le <strong>génitif singulier</strong> → <strong>dominarum et servorum</strong>. Piège : dominae et servi peuvent aussi être des nominatifs pluriels, mais la consigne dit que les groupes sont au singulier.</p>"
        },
        {
          titre: "Version progressive",
          enonce: "<p>Traduis en français, en repérant d'abord le sujet (nominatif) et le COD (accusatif) :</p><p>1. Domina templum spectat.<br>2. Deae templum puellae spectant.<br>3. Magnae deae templa servi spectant.<br>4. Servi deorum templa spectant.</p><p><em>Vocabulaire : domina, ae, f. : la maîtresse ; spectant : ils/elles regardent.</em></p>",
          correction: "<p>1. La maîtresse regarde le temple.</p><p>2. Les jeunes filles regardent le temple de la déesse. (puellae est sujet car le verbe est au pluriel ; deae, génitif singulier, complète templum.)</p><p>3. Les esclaves regardent les temples de la grande déesse.</p><p>4. Les esclaves regardent les temples des dieux. (deorum : génitif pluriel.)</p>"
        },
        {
          titre: "Thème : décrire une place de Rome",
          enonce: "<p>Traduis en latin (accorde bien les adjectifs) :</p><p>1. Les esclaves sont mauvais.<br>2. Nous sommes grands. <em>(garçons)</em><br>3. La déesse est belle.<br>4. Les temples des dieux sont nouveaux.<br>5. Les statues sont nombreuses.</p><p>Puis écris une phrase de ton choix qui décrit l'image d'Alix (exercice 5 b de la fiche).</p><p><em>Vocabulaire : statua, ae, f. : la statue ; via, ae, f. : la rue ; multus, a, um : nombreux ; novus, a, um : nouveau ; malus, a, um : mauvais ; magnus, a, um : grand ; pulcher, chra, chrum : beau.</em></p>",
          correction: "<p>1. Servi mali sunt.</p><p>2. Magni sumus.</p><p>3. Dea pulchra est.</p><p>4. Deorum templa nova sunt.</p><p>5. Statuae multae sunt.</p><p>Exemple de phrase libre : <em>Via magna est et templa multa sunt.</em> (La rue est grande et les temples sont nombreux.)</p>"
        }
      ].concat(window.AM_EVAL_PLUS.latin.exercices)
    }
  ]
};
