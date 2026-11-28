// Version : 1.0 — Préparations aux autres matières : quiz et exercices supplémentaires de MATHS.
// 6 quiz de 15 questions + 7 exercices (s'ajoutent aux 5 d'autres-matieres-evaluations.js).
// q : question ; c : choix ; r : indice de la bonne réponse ; e : explication ; f : fiche source.
window.AM_EVAL_PLUS = window.AM_EVAL_PLUS || {};
window.AM_EVAL_PLUS.maths = {
  quiz: [
    {
      titre: "Symétrie centrale : définition et construction",
      questions: [
        { q: "Le point A' est le symétrique du point A par rapport au point O si…", c: ["O est sur la droite (AA')", "O est le milieu du segment [AA']", "OA = 2 × OA'", "(AA') est perpendiculaire à O"], r: 1, e: "Définition du cours : O est le milieu de [AA']. Sur la figure, on code OA = OA' avec le même codage.", f: "maths-1" },
        { q: "Quel est le symétrique du point O par rapport à O ?", c: ["Il n'existe pas", "Un point à la même distance de O", "Le point O lui-même", "Tout le cercle de centre O"], r: 2, e: "Remarque du cours : le point O est son propre symétrique.", f: "maths-1" },
        { q: "Pour construire A', symétrique de A par rapport à O, on commence par…", c: ["tracer la perpendiculaire à (AO) en O", "tracer la demi-droite [AO)", "tracer le cercle de centre A passant par O", "plier la feuille"], r: 1, e: "Étape 1 de la méthode : tracer la demi-droite [AO), qui part de A et passe par O.", f: "maths-1" },
        { q: "Ensuite, avec le compas, on reporte…", c: ["la longueur AO à partir de O, sur la demi-droite", "la longueur AO à partir de A", "deux fois la longueur AO à partir de O", "n'importe quelle longueur"], r: 0, e: "Pointe du compas en O, écartement OA, on reporte de l'autre côté de O sur la demi-droite : on obtient A'.", f: "maths-1" },
        { q: "OA = 4 cm. Combien mesure AA' ?", c: ["4 cm", "2 cm", "8 cm", "16 cm"], r: 2, e: "O est le milieu de [AA'] : AA' = OA + OA' = 4 + 4 = 8 cm.", f: "maths-1" },
        { q: "AA' = 9 cm et A' est le symétrique de A par rapport à O. Combien mesure OA' ?", c: ["9 cm", "4,5 cm", "18 cm", "3 cm"], r: 1, e: "O est le milieu de [AA'] : OA' = 9 ÷ 2 = 4,5 cm.", f: "maths-1" },
        { q: "Que doit-on TOUJOURS ajouter sur la figure d'une construction de symétrique (le professeur l'a répété) ?", c: ["Le codage des longueurs égales", "La date", "Une couleur différente", "Le nom du chapitre"], r: 0, e: "Sur la fiche, le professeur a écrit deux fois « mettre codage » : on code OA = OA' (petits traits identiques).", f: "maths-1" },
        { q: "Si A' est le symétrique de A par rapport à O, alors A est…", c: ["le symétrique de A' par rapport à O", "le milieu de [OA']", "le symétrique de O par rapport à A'", "sans rapport avec A'"], r: 0, e: "O est le milieu de [AA'] comme de [A'A] : A et A' sont symétriques l'un de l'autre.", f: "maths-1" },
        { q: "Sur un quadrillage, A est 3 carreaux à gauche et 2 carreaux en haut de O. Où est A' ?", c: ["3 carreaux à droite et 2 en bas de O", "3 carreaux à gauche et 2 en bas de O", "3 carreaux à droite et 2 en haut de O", "6 carreaux à gauche et 4 en haut de O"], r: 0, e: "On fait le même déplacement dans l'autre sens à partir de O : à droite au lieu de gauche, en bas au lieu de haut.", f: "maths-1" },
        { q: "Les points A, O et A' sont toujours…", c: ["sur un même cercle de centre A", "alignés", "les sommets d'un triangle rectangle", "à la même distance de A"], r: 1, e: "A' est sur la demi-droite [AO) : les trois points sont alignés, O au milieu.", f: "maths-1" },
        { q: "La symétrie centrale de centre O correspond à…", c: ["un pliage le long d'une droite", "un demi-tour autour de O", "un quart de tour autour de O", "un glissement"], r: 1, e: "Faire tourner une figure d'un demi-tour (180°) autour de O la superpose à sa symétrique.", f: "maths-1" },
        { q: "Deux figures F et F' sont symétriques par rapport au point O si…", c: ["elles ont la même aire", "elles se superposent parfaitement par un demi-tour autour de O", "elles se superposent par pliage", "elles sont de part et d'autre d'une droite"], r: 1, e: "Définition de la fiche : F et F' se superposent parfaitement (par demi-tour autour de O).", f: "maths-1" },
        { q: "Le point O, dans une symétrie centrale, s'appelle…", c: ["l'axe de symétrie", "le centre de symétrie", "la médiatrice", "le sommet"], r: 1, e: "Fiche : « Le point O est appelé centre de symétrie ».", f: "maths-1" },
        { q: "« F' est l'image de F dans la symétrie de centre O » veut dire la même chose que…", c: ["F' est le symétrique de F par rapport à O", "F' est plus grande que F", "F' est l'agrandissement de F", "F' est la moitié de F"], r: 0, e: "Vocabulaire du cours : « image » et « symétrique » sont deux façons de dire la même chose.", f: "maths-1" },
        { q: "Pour construire le symétrique d'un triangle ABC par rapport à O, il suffit de…", c: ["construire le symétrique de A seulement", "construire les symétriques de A, B et C puis les relier", "tracer la médiatrice de chaque côté", "décalquer le triangle"], r: 1, e: "On construit A', B', C' (un par un, au compas ou sur quadrillage) puis on trace le triangle A'B'C'.", f: "maths-1" }
      ]
    },
    {
      titre: "Symétrie centrale : ce qu'elle conserve",
      questions: [
        { q: "La symétrie centrale conserve…", c: ["les longueurs, les angles et le parallélisme", "seulement les longueurs", "seulement les angles", "rien du tout"], r: 0, e: "Propriétés de la fiche (partie d) : le parallélisme, les longueurs, les angles.", f: "maths-1" },
        { q: "Le symétrique d'une droite par rapport à un point est…", c: ["une droite parallèle", "une droite perpendiculaire", "un segment", "un cercle"], r: 0, e: "La symétrie centrale conserve le parallélisme : l'image d'une droite est une droite parallèle (ou la même droite si elle passe par O).", f: "maths-1" },
        { q: "[AB] mesure 5 cm. Son symétrique [A'B'] par rapport à O mesure…", c: ["2,5 cm", "5 cm", "10 cm", "ça dépend de la position de O"], r: 1, e: "La symétrie centrale conserve les longueurs : [A'B'] est un segment parallèle de même longueur.", f: "maths-1" },
        { q: "Le symétrique d'un cercle de rayon 3 cm est…", c: ["un cercle de rayon 6 cm", "un cercle de rayon 3 cm", "un cercle de rayon 1,5 cm", "une droite"], r: 1, e: "Un cercle de même rayon, dont le centre est le symétrique du centre.", f: "maths-1" },
        { q: "Un angle de 47° a pour symétrique un angle de…", c: ["133°", "47°", "94°", "43°"], r: 1, e: "La symétrie centrale conserve les angles.", f: "maths-1" },
        { q: "Une droite (d) passe par le centre O. Son symétrique par rapport à O est…", c: ["une droite perpendiculaire à (d)", "la droite (d) elle-même", "une droite parallèle distincte de (d)", "le point O"], r: 1, e: "Chaque point de (d) a son symétrique sur (d) : la droite est sa propre image.", f: "maths-1" },
        { q: "Le symétrique du segment [AB] par rapport à O est…", c: ["[A'B'], parallèle à [AB] et de même longueur", "[A'B'], perpendiculaire à [AB]", "[AB] lui-même, toujours", "[A'B'], deux fois plus long"], r: 0, e: "Réponse de l'élève sur la fiche : « un segment // de même longueur ».", f: "maths-1" },
        { q: "Un cercle a pour centre C. Le centre de son symétrique par rapport à O est…", c: ["O", "C", "C', le symétrique de C par rapport à O", "le milieu de [OC]"], r: 2, e: "On construit C', symétrique de C, puis le cercle de centre C' et de même rayon.", f: "maths-1" },
        { q: "Le triangle ABC a un périmètre de 15 cm. Le périmètre de son symétrique A'B'C' est…", c: ["7,5 cm", "15 cm", "30 cm", "impossible à savoir"], r: 1, e: "Les trois côtés gardent leur longueur, donc le périmètre aussi.", f: "maths-1" },
        { q: "Dans le triangle ABC, l'angle en A mesure 60°. Dans son symétrique A'B'C', l'angle en A' mesure…", c: ["120°", "60°", "30°", "180°"], r: 1, e: "Conservation des angles : l'angle en A' mesure aussi 60°.", f: "maths-1" },
        { q: "(AB) est parallèle à (CD). Leurs symétriques (A'B') et (C'D') par rapport à O sont…", c: ["perpendiculaires", "parallèles", "sécantes en O", "confondues"], r: 1, e: "La symétrie centrale conserve le parallélisme.", f: "maths-1" },
        { q: "Pour prouver que (A'B') est parallèle à (AB), on écrit…", c: ["« On le voit sur la figure. »", "« La symétrie centrale conserve le parallélisme : l'image d'une droite est une droite parallèle. »", "« Car elles ont la même longueur. »", "« Car O est au milieu. »"], r: 1, e: "Une preuve cite la propriété du cours : ce qu'on voit sur une figure ne prouve rien.", f: "maths-1" },
        { q: "Le symétrique d'un rectangle de 6 cm sur 4 cm par rapport à un point est…", c: ["un rectangle de 6 cm sur 4 cm", "un carré de 5 cm", "un rectangle de 12 cm sur 8 cm", "un losange"], r: 0, e: "Mêmes longueurs, mêmes angles droits : c'est un rectangle identique, retourné d'un demi-tour.", f: "maths-1" },
        { q: "Le symétrique d'un triangle rectangle en B est…", c: ["un triangle rectangle en B'", "un triangle équilatéral", "un triangle isocèle", "un triangle quelconque"], r: 0, e: "L'angle droit en B a pour image un angle droit en B'.", f: "maths-1" },
        { q: "Une figure a une aire de 12 cm². L'aire de sa symétrique par rapport à O est…", c: ["6 cm²", "24 cm²", "12 cm²", "144 cm²"], r: 2, e: "Les deux figures se superposent parfaitement : elles ont la même aire.", f: "maths-1" }
      ]
    },
    {
      titre: "Centres et axes de symétrie, frises",
      questions: [
        { q: "Combien d'axes de symétrie a un carré ?", c: ["2", "4", "1", "une infinité"], r: 1, e: "Les 2 médianes et les 2 diagonales.", f: "maths-1" },
        { q: "Combien d'axes de symétrie a un rectangle (non carré) ?", c: ["4", "2", "1", "aucun"], r: 1, e: "Tableau de la fiche : deux axes (les droites qui passent par les milieux des côtés opposés), un centre O.", f: "maths-1" },
        { q: "Combien d'axes de symétrie a un losange (non carré) ?", c: ["2 : ses diagonales", "4", "aucun", "1"], r: 0, e: "Les deux diagonales du losange sont ses axes de symétrie ; il a aussi un centre O.", f: "maths-1" },
        { q: "Un cercle a…", c: ["2 axes de symétrie", "4 axes de symétrie", "une infinité d'axes : toute droite passant par le centre", "aucun axe"], r: 2, e: "Fiche : toute droite passant par le centre est un axe de symétrie.", f: "maths-1" },
        { q: "Où est le centre de symétrie d'un rectangle ?", c: ["Sur un sommet", "Au point d'intersection des diagonales", "Au milieu d'un côté", "Il n'en a pas"], r: 1, e: "Le centre O est le milieu commun des deux diagonales.", f: "maths-1" },
        { q: "Laquelle de ces figures n'a PAS de centre de symétrie ?", c: ["Le carré", "Le cercle", "Le triangle équilatéral", "Le rectangle"], r: 2, e: "Un triangle n'a jamais de centre de symétrie (un demi-tour le met « à l'envers »). Il a 3 axes s'il est équilatéral.", f: "maths-1" },
        { q: "Laquelle de ces lettres a un centre de symétrie ?", c: ["A", "N", "T", "E"], r: 1, e: "Un demi-tour superpose N à lui-même. A, T et E n'ont qu'un axe.", f: "maths-1" },
        { q: "Une figure a un centre de symétrie O si…", c: ["elle se superpose à elle-même par un demi-tour autour de O", "elle se superpose à elle-même par pliage", "elle a quatre côtés", "elle est coupée en deux par O"], r: 0, e: "C'est la définition du centre de symétrie d'une figure.", f: "maths-1" },
        { q: "Rappel : A et A' sont symétriques par rapport à la droite (d) si…", c: ["(d) est la médiatrice de [AA']", "(d) passe par A", "(d) est parallèle à (AA')", "A et A' sont sur (d)"], r: 0, e: "Rappel de symétrie axiale de la fiche : (d) est la médiatrice du segment [AA'].", f: "maths-1" },
        { q: "Deux figures symétriques par rapport à une droite se superposent…", c: ["par un demi-tour", "par pliage le long de la droite", "par agrandissement", "jamais"], r: 1, e: "Rappel : symétrie axiale = pliage ; symétrie centrale = demi-tour.", f: "maths-1" },
        { q: "Une frise est constituée d'un motif…", c: ["reproduit dans une seule direction", "reproduit dans toutes les directions", "jamais répété", "tourné autour d'un point"], r: 0, e: "Définition de la fiche.", f: "maths-1" },
        { q: "Dans la frise de la fiche, on fabrique d'abord le motif double par…", c: ["un agrandissement", "une symétrie axiale du motif élémentaire", "une rotation d'un quart de tour", "un coloriage"], r: 1, e: "Schéma de la fiche : motif élémentaire, puis symétrie axiale, puis on répète.", f: "maths-1" },
        { q: "Dans une frise faite d'un motif et de son symétrique répétés, les axes de symétrie sont…", c: ["horizontaux seulement", "les droites au milieu de chaque motif double et entre deux motifs doubles", "inexistants", "un seul axe au milieu de la frise"], r: 1, e: "Schéma de la frise : traits rouges au milieu des motifs doubles, bleus entre eux : tous sont des axes.", f: "maths-1" },
        { q: "Combien d'axes de symétrie a un triangle équilatéral ?", c: ["0", "1", "3", "6"], r: 2, e: "Ses trois médiatrices (qui sont aussi ses hauteurs).", f: "maths-1" },
        { q: "Le parallélogramme (non rectangle, non losange) a…", c: ["2 axes et un centre", "un centre de symétrie mais aucun axe", "un axe mais pas de centre", "ni axe ni centre"], r: 1, e: "Le point d'intersection de ses diagonales est un centre de symétrie, mais aucun pliage ne le superpose à lui-même.", f: "maths-1" }
      ]
    },
    {
      titre: "Additionner des nombres relatifs",
      questions: [
        { q: "(+5) + (+4) = ?", c: ["+9", "+1", "−9", "−1"], r: 0, e: "Même signe : on garde le signe + et on additionne les valeurs absolues : 5 + 4 = 9.", f: "maths-2" },
        { q: "(−5) + (−4) = ?", c: ["+9", "−9", "−1", "+1"], r: 1, e: "Même signe : on garde le signe − et on additionne 5 + 4 = 9.", f: "maths-2" },
        { q: "(+5) + (−4) = ?", c: ["+1", "−1", "+9", "−9"], r: 0, e: "Signes contraires : on garde le signe du nombre de plus grande valeur absolue (+5) et on soustrait : 5 − 4 = 1.", f: "maths-2" },
        { q: "(−5) + (+4) = ?", c: ["+1", "−1", "−9", "+9"], r: 1, e: "Signes contraires : 5 > 4, on garde le signe de −5 ; 5 − 4 = 1, donc −1.", f: "maths-2" },
        { q: "(−7) + (−6) = ?", c: ["+13", "−1", "−13", "+1"], r: 2, e: "Même signe négatif : −(7 + 6) = −13.", f: "maths-2" },
        { q: "(−12) + (+8) = ?", c: ["−4", "+4", "−20", "+20"], r: 0, e: "Signes contraires : 12 > 8, signe −, 12 − 8 = 4 : −4.", f: "maths-2" },
        { q: "(+3) + (−10) = ?", c: ["+7", "−7", "+13", "−13"], r: 1, e: "Signes contraires : 10 > 3, on garde le signe de −10 ; 10 − 3 = 7 : −7.", f: "maths-2" },
        { q: "(−6) + (+6) = ?", c: ["−12", "+12", "0", "−6"], r: 2, e: "Deux nombres opposés ont une somme nulle.", f: "maths-2" },
        { q: "(−2,5) + (−1,5) = ?", c: ["−4", "−1", "+4", "+1"], r: 0, e: "Même signe : −(2,5 + 1,5) = −4.", f: "maths-2" },
        { q: "Pour additionner deux nombres de même signe, on…", c: ["garde le signe commun et additionne les valeurs absolues", "change le signe et soustrait", "multiplie les valeurs absolues", "garde le signe du plus grand et soustrait"], r: 0, e: "Méthode I a) de la fiche.", f: "maths-2" },
        { q: "Pour additionner deux nombres de signes contraires, on…", c: ["additionne les valeurs absolues", "garde le signe du nombre qui a la plus grande valeur absolue et soustrait les valeurs absolues", "garde toujours le signe +", "garde toujours le signe −"], r: 1, e: "Méthode I b) de la fiche (VA = valeur absolue).", f: "maths-2" },
        { q: "La valeur absolue de −8 est…", c: ["−8", "8", "0", "1/8"], r: 1, e: "La valeur absolue, c'est la distance à zéro : le nombre sans son signe.", f: "maths-2" },
        { q: "(+15) + (−9) + (−6) = ?", c: ["0", "+30", "−30", "+12"], r: 0, e: "(+15) + (−9) = +6, puis (+6) + (−6) = 0.", f: "maths-2" },
        { q: "Il fait −3 °C le matin ; la température monte de 8 °C. Quelle température fait-il ?", c: ["+5 °C", "−11 °C", "−5 °C", "+11 °C"], r: 0, e: "(−3) + (+8) = +5.", f: "maths-2" },
        { q: "Quel nombre faut-il ajouter à (−9) pour obtenir 0 ?", c: ["−9", "+9", "0", "+18"], r: 1, e: "L'opposé de −9 est +9 : (−9) + (+9) = 0.", f: "maths-2" }
      ]
    },
    {
      titre: "Soustraire et calculer une expression algébrique",
      questions: [
        { q: "Soustraire un nombre relatif, c'est…", c: ["additionner son opposé", "soustraire sa valeur absolue", "le multiplier par −1", "changer le signe du résultat"], r: 0, e: "Définition de la fiche (partie II).", f: "maths-2" },
        { q: "(+5) − (+4) = ?", c: ["+9", "+1", "−1", "−9"], r: 1, e: "(+5) − (+4) = (+5) + (−4) = +1.", f: "maths-2" },
        { q: "(−5) − (−4) = ?", c: ["−9", "+1", "−1", "+9"], r: 2, e: "(−5) − (−4) = (−5) + (+4) = −1.", f: "maths-2" },
        { q: "(−5) − (+4) = ?", c: ["−1", "−9", "+9", "+1"], r: 1, e: "Exemple corrigé en rouge par le professeur : (−5) + (−4) = −9.", f: "maths-2" },
        { q: "(−3) − (+8) = ?", c: ["+5", "−5", "−11", "+11"], r: 2, e: "(−3) + (−8) = −11.", f: "maths-2" },
        { q: "(+2) − (−9) = ?", c: ["−7", "+11", "−11", "+7"], r: 1, e: "(+2) + (+9) = +11.", f: "maths-2" },
        { q: "(−4) − (−10) = ?", c: ["−14", "+6", "−6", "+14"], r: 1, e: "(−4) + (+10) = +6.", f: "maths-2" },
        { q: "(+7) − (+12) = ?", c: ["+5", "−5", "+19", "−19"], r: 1, e: "(+7) + (−12) = −5.", f: "maths-2" },
        { q: "0 − (−6) = ?", c: ["−6", "+6", "0", "−60"], r: 1, e: "0 + (+6) = +6.", f: "maths-2" },
        { q: "Une expression algébrique, c'est…", c: ["une suite d'additions et/ou de soustractions de nombres relatifs", "une seule multiplication", "une équation à résoudre", "un nombre à virgule"], r: 0, e: "Définition de la fiche (partie III).", f: "maths-2" },
        { q: "Étape 1 du calcul d'une expression : on transforme…", c: ["les « −( ) » en « +( ) » en ajoutant l'opposé", "les + en −", "les parenthèses en crochets", "tous les nombres en positifs"], r: 0, e: "On applique la définition de la soustraction : toute soustraction devient l'addition de l'opposé.", f: "maths-2" },
        { q: "A = −(−3) + (−4) + (−5) − (+6) − (−4) + (+7). Combien vaut A ?", c: ["−1", "+1", "−29", "+5"], r: 0, e: "A = (+3) + (−4) + (−5) + (−6) + (+4) + (+7). Opposés −4 et +4 : on les supprime. Positifs : 3 + 7 = 10 ; négatifs : −(5 + 6) = −11 ; 10 − 11 = −1.", f: "maths-2" },
        { q: "B = (+6) − (−2) + (−5) − (+3). Combien vaut B ?", c: ["0", "+16", "−4", "+4"], r: 0, e: "B = (+6) + (+2) + (−5) + (−3) = 8 − 8 = 0.", f: "maths-2" },
        { q: "C = (−8) + (+3) − (+3) − (−8). Combien vaut C ?", c: ["−16", "0", "+6", "−6"], r: 1, e: "C = (−8) + (+3) + (−3) + (+8) : deux paires d'opposés, C = 0.", f: "maths-2" },
        { q: "Dans une expression, pourquoi regroupe-t-on les positifs d'un côté et les négatifs de l'autre ?", c: ["Pour n'avoir plus qu'une addition de deux nombres de signes contraires à la fin", "Parce que c'est plus joli", "Pour changer le résultat", "On n'a pas le droit de le faire"], r: 0, e: "L'addition peut se faire dans n'importe quel ordre : on additionne les positifs, puis les négatifs, puis on termine par une seule addition.", f: "maths-2" }
      ]
    },
    {
      titre: "Droite graduée et révision générale",
      questions: [
        { q: "Sur une droite graduée, A a pour abscisse 2 et B a pour abscisse −1. AB = ?", c: ["1", "3", "−3", "2"], r: 1, e: "AB = 2 − (−1) = 2 + 1 = 3 (la plus grande abscisse moins la plus petite).", f: "maths-2" },
        { q: "C a pour abscisse −5 et D a pour abscisse 5. CD = ?", c: ["0", "5", "10", "−10"], r: 2, e: "CD = 5 − (−5) = 10.", f: "maths-2" },
        { q: "B a pour abscisse −1 et C a pour abscisse −5. BC = ?", c: ["6", "−4", "4", "−6"], r: 2, e: "BC = (−1) − (−5) = (−1) + (+5) = 4.", f: "maths-2" },
        { q: "D a pour abscisse 5 et A a pour abscisse 2. DA = ?", c: ["3", "7", "−3", "10"], r: 0, e: "DA = 5 − 2 = 3.", f: "maths-2" },
        { q: "La distance entre deux points d'une droite graduée est égale à…", c: ["la plus grande abscisse moins la plus petite", "la somme des abscisses", "le produit des abscisses", "la plus petite abscisse moins la plus grande"], r: 0, e: "Propriété de la fiche (partie IV). Une distance est toujours positive.", f: "maths-2" },
        { q: "E a pour abscisse −3,5 et F a pour abscisse 1,5. EF = ?", c: ["2", "5", "−5", "−2"], r: 1, e: "EF = 1,5 − (−3,5) = 1,5 + 3,5 = 5.", f: "maths-2" },
        { q: "Une distance peut-elle être négative ?", c: ["Oui, si les points sont à gauche de zéro", "Non, jamais", "Oui, si on la calcule à l'envers", "Seulement en hiver"], r: 1, e: "Une distance est une longueur : elle est toujours positive (ou nulle si les points sont confondus).", f: "maths-2" },
        { q: "Quel point est le plus à gauche sur la droite graduée : −7, −2, 0 ou 3 ?", c: ["−7", "−2", "0", "3"], r: 0, e: "Plus un nombre négatif a une grande valeur absolue, plus il est à gauche.", f: "maths-2" },
        { q: "Quel est le point à égale distance de −4 et de +4 ?", c: ["−8", "0", "+4", "+8"], r: 1, e: "0 est le milieu : il est à 4 de chacun. C'est aussi le centre de symétrie de la droite graduée !", f: "maths-2" },
        { q: "(−9) + (+4) − (−3) = ?", c: ["−2", "−8", "+2", "−16"], r: 0, e: "(−9) + (+4) + (+3) = (−9) + (+7) = −2.", f: "maths-2" },
        { q: "Sur une droite graduée, le symétrique du point d'abscisse 3 par rapport à l'origine a pour abscisse…", c: ["3", "−3", "6", "0"], r: 1, e: "Symétrie de centre 0 : chaque nombre a pour image son opposé.", f: "maths-2" },
        { q: "Un sous-marin est à −120 m ; il remonte de 45 m. À quelle altitude est-il ?", c: ["−165 m", "−75 m", "+75 m", "+165 m"], r: 1, e: "(−120) + (+45) = −75 : il est encore sous l'eau, à 75 m de profondeur.", f: "maths-2" },
        { q: "A' est le symétrique de A par rapport à O et OA = 3,2 cm. OA' = ?", c: ["6,4 cm", "1,6 cm", "3,2 cm", "0 cm"], r: 2, e: "O est le milieu de [AA'] : OA' = OA.", f: "maths-1" },
        { q: "Quelle figure a exactement 2 axes de symétrie ET un centre de symétrie ?", c: ["Le carré", "Le rectangle", "Le cercle", "Le triangle équilatéral"], r: 1, e: "Le rectangle (comme le losange). Le carré en a 4, le cercle une infinité, le triangle aucun centre.", f: "maths-1" },
        { q: "La symétrie centrale conserve-t-elle l'aire et le périmètre ?", c: ["Oui, les deux", "Seulement l'aire", "Seulement le périmètre", "Non"], r: 0, e: "Les deux figures se superposent : mêmes longueurs (donc même périmètre) et même surface.", f: "maths-1" }
      ]
    }
  ],
  exercices: [
    {
      titre: "Construction au compas, étape par étape",
      enonce: "<p>Trace un segment [AO] de 4 cm.</p><p>1. Construis au compas le point A', symétrique de A par rapport à O. Écris les deux étapes de ta construction avec des phrases.<br>2. Code la figure.<br>3. Quelle est la longueur AA' ? Justifie.<br>4. Place un point B à 3 cm de O, non aligné avec A et O, puis construis B'. Quelle est la nature du quadrilatère ABA'B' ? <em>(Indice : regarde ses diagonales.)</em></p>",
      correction: "<p>1. Étape 1 : je trace la demi-droite [AO). Étape 2 : je place la pointe du compas en O, je prends l'écartement OA et je reporte cette longueur sur la demi-droite, de l'autre côté de O : j'obtiens A'.</p><p>2. On code OA = OA' avec le même symbole (deux petits traits par exemple).</p><p>3. O est le milieu de [AA'], donc AA' = 2 × OA = 2 × 4 = <strong>8 cm</strong>.</p><p>4. Les diagonales [AA'] et [BB'] ont le même milieu O : ABA'B' est un <strong>parallélogramme</strong> (pas un rectangle, car AA' = 8 cm et BB' = 6 cm ne sont pas égales).</p>"
    },
    {
      titre: "Calculer des longueurs et des angles dans une figure symétrique",
      enonce: "<p>Le triangle EFG est tel que EF = 5 cm, FG = 7 cm, EG = 4 cm et l'angle en F mesure 34°. Le triangle E'F'G' est son symétrique par rapport à un point O.</p><p>1. Donne les longueurs E'F', F'G' et E'G'.<br>2. Donne la mesure de l'angle en F'.<br>3. Calcule le périmètre de E'F'G'.<br>4. Rédige une phrase qui justifie tes réponses.</p>",
      correction: "<p>1. E'F' = 5 cm, F'G' = 7 cm, E'G' = 4 cm.</p><p>2. L'angle en F' mesure 34°.</p><p>3. Périmètre : 5 + 7 + 4 = <strong>16 cm</strong>.</p><p>4. « La symétrie centrale conserve les longueurs et les mesures d'angles, donc le triangle E'F'G' a les mêmes longueurs et les mêmes angles que EFG. »</p>"
    },
    {
      titre: "Prouver que deux droites sont parallèles",
      enonce: "<p>(d) est une droite et O un point qui n'est pas sur (d). On construit (d'), symétrique de (d) par rapport à O.</p><p>1. Que peut-on dire des droites (d) et (d') ? Rédige la preuve en citant la propriété du cours.<br>2. M est un point de (d) et M' son symétrique. Sur quelle droite se trouve M' ? Pourquoi ?<br>3. Si O était sur (d), quelle serait la droite (d') ?</p>",
      correction: "<p>1. « La symétrie centrale conserve le parallélisme : le symétrique d'une droite par rapport à un point est une droite parallèle. Donc <strong>(d') est parallèle à (d)</strong>. »</p><p>2. M' est sur (d') : l'image d'un point de (d) est sur l'image de (d).</p><p>3. Si O est sur (d), alors (d') est la droite (d) elle-même.</p>"
    },
    {
      titre: "Symétrique d'un cercle",
      enonce: "<p>Le cercle (C) a pour centre K et pour rayon 2,5 cm. Le point O est tel que OK = 4 cm.</p><p>1. Construis le centre K' du cercle (C'), symétrique de (C) par rapport à O. Quelle est la longueur KK' ?<br>2. Quel est le rayon de (C') ? Justifie.<br>3. Les deux cercles se coupent-ils ? <em>(Compare KK' à la somme des rayons.)</em></p>",
      correction: "<p>1. K' est le symétrique de K : O est le milieu de [KK'], donc KK' = 2 × 4 = <strong>8 cm</strong>.</p><p>2. Le rayon de (C') est <strong>2,5 cm</strong> : le symétrique d'un cercle est un cercle de même rayon.</p><p>3. La somme des rayons vaut 2,5 + 2,5 = 5 cm, et 8 cm > 5 cm : les cercles sont trop éloignés, ils <strong>ne se coupent pas</strong>.</p>"
    },
    {
      titre: "La pyramide des relatifs",
      enonce: "<p>Dans cette pyramide, chaque case est la SOMME des deux cases situées juste en dessous.</p><p>Ligne du bas : (−6) ; (+4) ; (−9) ; (+3)<br>Ligne 2 : ? ; ? ; ?<br>Ligne 3 : ? ; ?<br>Sommet : ?</p><p>Complète la pyramide en écrivant chaque calcul.</p>",
      correction: "<p>Ligne 2 : (−6) + (+4) = <strong>−2</strong> ; (+4) + (−9) = <strong>−5</strong> ; (−9) + (+3) = <strong>−6</strong>.</p><p>Ligne 3 : (−2) + (−5) = <strong>−7</strong> ; (−5) + (−6) = <strong>−11</strong>.</p><p>Sommet : (−7) + (−11) = <strong>−18</strong>.</p>"
    },
    {
      titre: "Expressions algébriques en 4 étapes",
      enonce: "<p>Calcule en écrivant toutes les étapes (transformer les soustractions, supprimer les opposés, regrouper les positifs et les négatifs, conclure).</p><p>B = (−8) − (+3) + (−2) − (−10)<br>C = (+12) − (−5) + (−7) − (+12) + (−3)<br>D = −(−4) − (+9) + (+6) − (−1) + (−4)</p>",
      correction: "<p>B = (−8) + (−3) + (−2) + (+10). Négatifs : −13 ; positifs : +10 ; B = <strong>−3</strong>.</p><p>C = (+12) + (+5) + (−7) + (−12) + (−3). On supprime +12 et −12. Reste (+5) + (−7) + (−3) = (+5) + (−10) = <strong>−5</strong>.</p><p>D = (+4) + (−9) + (+6) + (+1) + (−4). On supprime +4 et −4. Reste (+6) + (+1) + (−9) = (+7) + (−9) = <strong>−2</strong>.</p>"
    },
    {
      titre: "Problèmes avec des relatifs",
      enonce: "<p>1. Un ascenseur part du niveau −2 (parking), monte de 7 étages, puis descend de 3 étages. À quel niveau est-il ? Écris le calcul.<br>2. Le compte de Mamie Arpine est à +85 €. Elle paie 120 € de courses, puis reçoit 50 €. Combien reste-t-il sur son compte ?<br>3. À Moscou il fait −14 °C, à Paris +6 °C. Quel est l'écart de température ? Place les deux villes sur une droite graduée et utilise la propriété de la distance.</p>",
      correction: "<p>1. (−2) + (+7) + (−3) = (+5) + (−3) = <strong>+2</strong> : l'ascenseur est au 2e étage.</p><p>2. (+85) + (−120) + (+50) = (−35) + (+50) = <strong>+15 €</strong>.</p><p>3. Écart = 6 − (−14) = 6 + 14 = <strong>20 °C</strong> (la plus grande abscisse moins la plus petite).</p>"
    }
  ]
};
