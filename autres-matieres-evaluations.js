// Version : 1.0
// =====================================================================
// Évaluations de « Préparations aux autres matières » (page Évaluations de l'onglet).
// Rédigées par Claude d'après les fiches de autres-matieres-data.js.
// Une évaluation = une matière : un quiz court (10 à 20 questions, réponse expliquée)
// et 3 à 5 exercices robustes (énoncé + correction rédigée, à faire sur le cahier).
// q : question ; c : choix ; r : indice de la bonne réponse ; e : explication ; f : fiche source.
// =====================================================================
window.AUTRES_MATIERES_EVALUATIONS = {
  creeLe: "2026-11-28",
  matieres: [
    {
      cle: "maths", nom: "Maths",
      titre: "Symétrie centrale et nombres relatifs",
      sources: ["maths-1", "maths-2"],
      quiz: [
        { q: "Le point A' est le symétrique du point A par rapport au point O si…", c: ["O est sur la droite (AA')", "O est le milieu du segment [AA']", "OA = 2 × OA'", "(AA') est perpendiculaire à O"], r: 1, e: "Définition du cours : O est le milieu de [AA']. Sur la figure, on code OA = OA' avec les mêmes petits traits.", f: "maths-1" },
        { q: "Quel est le symétrique du point O par rapport à O ?", c: ["Il n'existe pas", "Un point à la même distance de O", "Le point O lui-même", "Tout le cercle de centre O"], r: 2, e: "Remarque du cours : le point O est son propre symétrique.", f: "maths-1" },
        { q: "Le symétrique d'une droite par rapport à un point est…", c: ["une droite parallèle", "une droite perpendiculaire", "un segment", "la même droite, toujours"], r: 0, e: "La symétrie centrale conserve le parallélisme : l'image d'une droite est une droite parallèle (la même droite si elle passe par O).", f: "maths-1" },
        { q: "[AB] mesure 5 cm. Son symétrique [A'B'] par rapport à O mesure…", c: ["2,5 cm", "5 cm", "10 cm", "ça dépend de la position de O"], r: 1, e: "La symétrie centrale conserve les longueurs : [A'B'] est un segment parallèle de même longueur.", f: "maths-1" },
        { q: "Le symétrique d'un cercle de rayon 3 cm est…", c: ["un cercle de rayon 6 cm", "un cercle de rayon 3 cm", "un demi-cercle", "un cercle de même centre"], r: 1, e: "Un cercle de même rayon, dont le centre est le symétrique du centre de départ.", f: "maths-1" },
        { q: "Un angle de 47° a pour symétrique un angle de…", c: ["133°", "47°", "94°", "43°"], r: 1, e: "La symétrie centrale conserve les angles (et les longueurs, et le parallélisme).", f: "maths-1" },
        { q: "Combien d'axes de symétrie a un carré ?", c: ["1", "2", "4", "une infinité"], r: 2, e: "Tableau des figures usuelles : quatre axes de symétrie et un centre de symétrie O.", f: "maths-1" },
        { q: "Laquelle de ces figures n'a PAS de centre de symétrie ?", c: ["Le rectangle", "Le losange", "Le cercle", "Le triangle équilatéral"], r: 3, e: "Rectangle, losange, carré et cercle ont un centre de symétrie (le point O du tableau). Le triangle équilatéral a 3 axes mais aucun centre.", f: "maths-1" },
        { q: "(+5) + (−4) = ?", c: ["+9", "−1", "+1", "−9"], r: 2, e: "Signes contraires : on garde le signe de celui qui a la plus grande distance à zéro (+5) et on soustrait : 5 − 4 = 1. Résultat (+1).", f: "maths-2" },
        { q: "(−5) + (+4) = ?", c: ["−1", "+1", "−9", "+9"], r: 0, e: "Signes contraires : le signe de −5 l'emporte, 5 − 4 = 1. Résultat (−1).", f: "maths-2" },
        { q: "(−7) + (−6) = ?", c: ["+13", "−1", "−13", "+1"], r: 2, e: "Même signe : on garde le signe commun (−) et on additionne les distances à zéro : 7 + 6 = 13.", f: "maths-2" },
        { q: "(−3) − (+8) = ?", c: ["−11", "+5", "−5", "+11"], r: 0, e: "Soustraire, c'est additionner l'opposé : (−3) + (−8) = (−11). C'est le piège corrigé en rouge sur la fiche (C = −9).", f: "maths-2" },
        { q: "(+2) − (−9) = ?", c: ["−7", "+11", "−11", "+7"], r: 1, e: "(+2) − (−9) = (+2) + (+9) = (+11).", f: "maths-2" },
        { q: "A = −(−3) + (−4) + (−5) − (+6) − (−4) + (+7). Combien vaut A ?", c: ["−1", "+1", "−11", "+29"], r: 0, e: "On transforme les soustractions : A = 3 − 4 − 5 − 6 + 4 + 7. Positifs : 3 + 4 + 7 = 14. Négatifs : 4 + 5 + 6 = 15. A = 14 − 15 = −1.", f: "maths-2" },
        { q: "Sur une droite graduée, A a pour abscisse 2 et B a pour abscisse −1. AB = ?", c: ["1", "3", "−3", "2"], r: 1, e: "La distance est la différence entre la plus grande et la plus petite abscisse : 2 − (−1) = 2 + 1 = 3. Une distance n'est jamais négative.", f: "maths-2" },
        { q: "C a pour abscisse −5 et D a pour abscisse 5. CD = ?", c: ["0", "5", "10", "−10"], r: 2, e: "5 − (−5) = 5 + 5 = 10.", f: "maths-2" }
      ],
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
      ]
    },
    {
      cle: "svt", nom: "SVT",
      titre: "La digestion",
      sources: ["svt-3", "svt-4", "svt-5", "svt-6", "svt-7", "svt-8", "svt-9"],
      quiz: [
        { q: "La digestion, c'est…", c: ["l'évacuation des excréments", "la simplification des aliments en nutriments", "le passage du sang dans les organes", "la mastication seulement"], r: 1, e: "Vocabulaire de l'activité 1 : transformation mécanique (mastication, brassage) et chimique (enzymes) des aliments en nutriments.", f: "svt-3" },
        { q: "Une enzyme est…", c: ["un organe du tube digestif", "un nutriment", "une substance qui permet une transformation chimique", "un aliment riche en sucre"], r: 2, e: "Une enzyme permet de transformer les aliments en nutriments (ex. : l'amylase).", f: "svt-3" },
        { q: "Quel organe conduit le bol alimentaire jusqu'à l'estomac ?", c: ["L'œsophage", "L'intestin grêle", "Le gros intestin", "Le pancréas"], r: 0, e: "« Je ressemble à un tube qui peut se contracter » : l'œsophage (réponse a).", f: "svt-3" },
        { q: "Où les nutriments sont-ils absorbés ?", c: ["Dans l'estomac", "Dans la bouche", "Dans l'intestin grêle", "Dans le rectum"], r: 2, e: "L'intestin grêle, très long et plein de replis, est le lieu de l'absorption des nutriments.", f: "svt-9" },
        { q: "Quel est le rôle du gros intestin ?", c: ["Broyer les aliments", "Récupérer les restes non digérés et former les excréments", "Produire la salive", "Absorber tout le glucose"], r: 1, e: "Réponse g du « Qui suis-je ? » : il stocke les excréments avant leur évacuation par l'anus.", f: "svt-3" },
        { q: "Dans l'expérience de Réaumur, la viande protégée par un tube en fer blanc a perdu de la matière. Cela montre que…", c: ["les dents broient la viande", "les aliments subissent aussi une action chimique", "la buse ne digère pas la viande", "le fer blanc se dissout"], r: 1, e: "Le tube empêche toute action mécanique ; pourtant la viande change : il y a une autre action, chimique.", f: "svt-7" },
        { q: "Dans l'expérience de Spallanzani, quel est le facteur variable entre les tubes A et B ?", c: ["La température", "La présence de suc gastrique", "La durée", "Le morceau de viande"], r: 1, e: "Le prof l'a écrit en rouge : seul le suc gastrique change entre A et B (même viande, même eau, 37 °C, 4 h).", f: "svt-4" },
        { q: "L'eau iodée devient bleu-noir. Cela indique la présence…", c: ["de glucose", "d'amidon", "de protéines", "d'eau"], r: 1, e: "Test de l'amidon : bleu-noir = amidon présent ; jaune-orangé = absence d'amidon.", f: "svt-6" },
        { q: "La bandelette-test devient verte. Cela signifie…", c: ["absence de glucose", "présence d'amidon", "présence de glucose (test positif)", "le test a raté"], r: 2, e: "Tube 2 en fin d'expérience : bandelette verte, test positif, présence de glucose.", f: "svt-6" },
        { q: "L'amylase transforme…", c: ["le glucose en amidon", "l'amidon en glucose", "les protéines en acides aminés", "les lipides en acides gras"], r: 1, e: "Conclusion du TP : l'amylase transforme l'amidon en glucose, qui fournit l'énergie aux muscles.", f: "svt-6" },
        { q: "Où trouve-t-on l'amylase utilisée dans le TP ?", c: ["Dans le sang", "Dans la salive", "Dans le gros intestin", "Dans les muscles"], r: 1, e: "Amylase salivaire : « enzyme présente dans notre salive » (Bilan).", f: "svt-7" },
        { q: "À quelle température la solution de digestion est-elle active dans le TP ?", c: ["0 °C", "20 °C", "37 °C", "100 °C"], r: 2, e: "Placée à 37 °C (la température du corps) pendant 20 minutes.", f: "svt-5" },
        { q: "À la fin de la digestion, les protéines deviennent…", c: ["du glucose", "des acides gras", "des acides aminés", "de l'amidon"], r: 2, e: "N.B. : amidon → glucose ; protéines → acides aminés ; lipides → acides gras.", f: "svt-9" },
        { q: "À la fin de la digestion, les lipides (graisses) deviennent…", c: ["des acides gras", "des acides aminés", "du glucose", "des vitamines"], r: 0, e: "Voir le N.B. de la page Villosités.", f: "svt-9" },
        { q: "À quoi servent les villosités intestinales ?", c: ["À broyer les aliments", "À augmenter la surface d'échange et faciliter l'absorption", "À fabriquer les excréments", "À ralentir le sang"], r: 1, e: "Bilan : de très nombreux replis appelés villosités augmentent la surface d'échange.", f: "svt-9" },
        { q: "Quelle est la longueur de l'intestin grêle ?", c: ["50 cm", "1 à 2 m", "5 à 7 m", "20 m"], r: 2, e: "Situation-problème du TP de modélisation : entre 5 et 7 mètres, rangés grâce aux replis.", f: "svt-8" },
        { q: "Après l'absorption, les nutriments passent…", c: ["dans le sang, par les capillaires", "dans l'air des poumons", "dans le gros intestin", "dans l'estomac"], r: 0, e: "Ils traversent la paroi très fine de la villosité et passent dans les capillaires : le sang sortant est riche en nutriments.", f: "svt-9" },
        { q: "Lequel de ces organes ne produit PAS de suc digestif ?", c: ["Les glandes salivaires", "Le pancréas", "Le foie", "Le cœur"], r: 3, e: "Bilan : sucs produits par les glandes salivaires, le foie, le pancréas et des glandes de l'estomac et de l'intestin grêle.", f: "svt-7" }
      ],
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
      ]
    },
    {
      cle: "latin", nom: "Latin",
      titre: "La 2e déclinaison et L'origine de Rome : déclinaisons, être et adjectifs",
      sources: ["latin-10", "latin-11"],
      quiz: [
        { q: "La deuxième déclinaison comporte des noms…", c: ["féminins seulement", "masculins et neutres", "neutres seulement", "masculins, féminins et neutres"], r: 1, e: "Leçon « La deuxième déclinaison » : des noms masculins (dominus, ager) et des noms neutres (templum).", f: "latin-10" },
        { q: "Quel est le génitif singulier de ager (le champ) ?", c: ["ageri", "agri", "agrum", "agro"], r: 1, e: "ager, agri, m. : le e disparaît dès qu'on ajoute une terminaison. Radical agr- : agri = « du champ ».", f: "latin-10" },
        { q: "Dans « Domini dant agros servis », servis est au…", c: ["nominatif pluriel", "accusatif pluriel", "datif pluriel", "génitif singulier"], r: 2, e: "-is : datif (ou ablatif) pluriel. Ici datif, complément d'attribution : « aux esclaves ».", f: "latin-10" },
        { q: "Quelle forme de bonus, a, um accorder à templum (nominatif neutre singulier) ?", c: ["bonus", "bona", "bonum", "boni"], r: 2, e: "L'adjectif s'accorde en genre, en nombre et en cas : templum bonum (neutre, singulier, nominatif).", f: "latin-10" },
        { q: "Quel est le génitif singulier de equus (cheval) ?", c: ["equum", "equi", "equo", "eque"], r: 1, e: "equus, i, m. : le dictionnaire donne le génitif (equi). Il se traduit par « du cheval ».", f: "latin-11" },
        { q: "Dans la liste equo – equi – equorum – equus – eque – equum – equo, quel est l'intrus ?", c: ["eque", "equorum", "equum", "equi"], r: 1, e: "equorum est un génitif PLURIEL : il n'a rien à faire dans la déclinaison au singulier.", f: "latin-11" },
        { q: "Dans quel ordre récite-t-on les cas ?", c: ["nominatif, vocatif, accusatif, génitif, datif, ablatif", "nominatif, génitif, accusatif, datif, vocatif, ablatif", "accusatif, nominatif, datif, génitif, ablatif, vocatif", "nominatif, accusatif, ablatif, datif, génitif, vocatif"], r: 0, e: "Ordre habituel des manuels de collège : nominatif, vocatif, accusatif, génitif, datif, ablatif. D'où : equus, eque, equum, equi, equo, equo.", f: "latin-11" },
        { q: "« eque » est au…", c: ["nominatif", "vocatif", "datif", "ablatif"], r: 1, e: "Le vocatif sert à appeler : « Ô cheval ! ». Pour les noms en -us, il est en -e.", f: "latin-11" },
        { q: "« puellam » est au…", c: ["nominatif singulier", "accusatif singulier", "génitif pluriel", "ablatif singulier"], r: 1, e: "puella, ae, f. : -am est la terminaison de l'accusatif singulier (complément d'objet).", f: "latin-11" },
        { q: "Le pluriel de « servum et puellam » est…", c: ["servi et puellae", "servos et puellas", "servis et puellis", "servorum et puellarum"], r: 1, e: "Accusatif pluriel : -os pour servus, -as pour puella.", f: "latin-11" },
        { q: "Le nominatif pluriel de templum est…", c: ["templi", "templos", "templa", "templae"], r: 2, e: "Les neutres font leur nominatif et leur accusatif pluriels en -a : templa.", f: "latin-11" },
        { q: "Traduis : « Servus spectat. »", c: ["L'esclave regarde.", "Les esclaves regardent.", "On regarde l'esclave.", "L'esclave est regardé."], r: 0, e: "servus est au nominatif singulier (sujet) ; spectat : 3e personne du singulier de specto.", f: "latin-11" },
        { q: "Traduis : « Templum servus spectat. »", c: ["Le temple regarde l'esclave.", "L'esclave regarde le temple.", "L'esclave du temple regarde.", "Les temples regardent l'esclave."], r: 1, e: "C'est la terminaison qui compte, pas la place du mot : servus (nominatif) est sujet, templum (accusatif neutre) est COD.", f: "latin-11" },
        { q: "Dans « Dei templum servus spectat », dei veut dire…", c: ["les dieux", "du dieu", "au dieu", "ô dieu"], r: 1, e: "dei est ici génitif singulier, complément du nom templum : « L'esclave regarde le temple du dieu ».", f: "latin-11" },
        { q: "Traduis : « Magni dei templum servus spectat. »", c: ["Le grand esclave regarde le temple du dieu.", "L'esclave regarde le temple du grand dieu.", "L'esclave regarde le grand temple des dieux.", "Le dieu regarde le grand temple de l'esclave."], r: 1, e: "magni s'accorde avec dei (génitif singulier masculin) : « du grand dieu ».", f: "latin-11" },
        { q: "« sumus » signifie…", c: ["ils sont", "nous sommes", "vous êtes", "je suis"], r: 1, e: "Verbe esse : sum, es, est, sumus, estis, sunt.", f: "latin-11" },
        { q: "Traduis : « Estis boni. »", c: ["Ils sont bons.", "Vous êtes bons.", "Nous sommes bons.", "Tu es bon."], r: 1, e: "estis = vous êtes ; boni est un adjectif attribut au nominatif pluriel masculin.", f: "latin-11" },
        { q: "Dans « Puellae pulchrae sunt », l'adjectif est…", c: ["puellae", "pulchrae", "sunt", "il n'y en a pas"], r: 1, e: "pulchrae (belles) s'accorde avec puellae : nominatif pluriel féminin. « Les jeunes filles sont belles. »", f: "latin-11" },
        { q: "Comment dit-on « Les temples sont nombreux » ?", c: ["Templum multum est.", "Templa multa sunt.", "Templi multi sunt.", "Templa multae sunt."], r: 1, e: "Sujet neutre pluriel templa, adjectif accordé au neutre pluriel multa, verbe sunt.", f: "latin-11" },
        { q: "Selon la légende, qui a fondé Rome ?", c: ["Jules César", "Romulus", "Énée", "Auguste"], r: 1, e: "Culture du chapitre « L'origine de Rome » : Romulus, élevé avec son jumeau Rémus par une louve, fonde Rome en 753 av. J.-C. selon la tradition.", f: "latin-11" }
      ],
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
      ]
    }
  ]
};
