// Version : 1.0 — Préparations aux autres matières : quiz et exercices supplémentaires de SVT (La digestion).
// 8 quiz de 15 questions + 6 exercices (s'ajoutent aux 4 d'autres-matieres-evaluations.js).
// q : question ; c : choix ; r : indice de la bonne réponse ; e : explication ; f : fiche source.
window.AM_EVAL_PLUS = window.AM_EVAL_PLUS || {};
window.AM_EVAL_PLUS.svt = {
  quiz: [
    {
      titre: "Aliments, nutriments et vocabulaire",
      questions: [
        { q: "La digestion, c'est…", c: ["la simplification des aliments en nutriments", "le passage du sang dans le cœur", "la respiration des cellules", "la fabrication des aliments"], r: 0, e: "Vocabulaire de l'Activité 1 : simplification des aliments en nutriments, par une action mécanique et chimique.", f: "svt-3" },
        { q: "Une enzyme est…", c: ["un organe", "une substance qui permet une transformation chimique", "un aliment", "un muscle"], r: 1, e: "Définition de la fiche. Exemple : l'amylase.", f: "svt-3" },
        { q: "Pourquoi notre organisme a-t-il besoin de nutriments ?", c: ["Pour répondre à ses besoins en énergie et faire fonctionner les organes", "Pour fabriquer de l'eau", "Seulement pour grandir les cheveux", "Il n'en a pas besoin"], r: 0, e: "Introduction de l'Activité 1 : les nutriments servent aux besoins énergétiques et au bon fonctionnement des organes.", f: "svt-3" },
        { q: "Lequel de ces éléments n'est PAS indiqué dans la pomme du Document 1 ?", c: ["Glucides", "Protéines", "Minéraux", "Oxygène"], r: 3, e: "Document 1 : glucides, lipides, protéines, vitamines, minéraux.", f: "svt-3" },
        { q: "Les lipides sont aussi appelés…", c: ["les sucres", "les graisses", "les vitamines", "les fibres"], r: 1, e: "N.B. de la fiche Villosités : les lipides (graisses).", f: "svt-9" },
        { q: "L'amidon des pâtes est…", c: ["un glucide", "une protéine", "un lipide", "un minéral"], r: 0, e: "L'amidon est un glucide (un « sucre lent ») : il sera transformé en glucose.", f: "svt-6" },
        { q: "La digestion associe deux sortes d'actions. Lesquelles ?", c: ["Mécanique et chimique", "Électrique et magnétique", "Chaude et froide", "Rapide et lente"], r: 0, e: "Mécanique : mastication, brassage. Chimique : enzymes des sucs digestifs.", f: "svt-3" },
        { q: "La mastication par les dents est une action…", c: ["chimique", "mécanique", "électrique", "sanguine"], r: 1, e: "Les dents coupent et broient : elles changent la taille, pas la nature chimique.", f: "svt-3" },
        { q: "Le brassage des aliments par l'estomac est une action…", c: ["mécanique", "chimique", "respiratoire", "nerveuse"], r: 0, e: "Définition de la digestion : transformation mécanique (mastication, brassage par l'estomac).", f: "svt-3" },
        { q: "L'action des enzymes sur les aliments est une action…", c: ["mécanique", "chimique", "musculaire", "osseuse"], r: 1, e: "Les enzymes transforment chimiquement les grosses molécules en nutriments.", f: "svt-3" },
        { q: "Un nutriment est…", c: ["un aliment entier", "un élément simple issu de la digestion, que le corps peut utiliser", "une enzyme", "un organe"], r: 1, e: "Exemples : glucose, acides aminés, acides gras.", f: "svt-9" },
        { q: "Dans le « Qui suis-je ? », quel organe est « l'entrée de l'appareil digestif » où les aliments se mélangent à la salive ?", c: ["L'estomac", "La bouche", "L'œsophage", "L'anus"], r: 1, e: "Proposition b : la bouche.", f: "svt-3" },
        { q: "La salive contient une enzyme. Laquelle ?", c: ["L'amylase", "Le glucose", "L'amidon", "L'eau iodée"], r: 0, e: "Bilan : « Amylase : enzyme présente dans notre salive ».", f: "svt-7" },
        { q: "Le trajet d'une pomme dans le tube digestif est, dans l'ordre :", c: ["bouche, œsophage, estomac, intestin grêle, gros intestin, anus", "bouche, estomac, œsophage, gros intestin, intestin grêle, anus", "œsophage, bouche, estomac, intestin grêle, anus, gros intestin", "bouche, intestin grêle, estomac, œsophage, gros intestin, anus"], r: 0, e: "C'est l'ordre du schéma à légender de l'Activité 1.", f: "svt-3" },
        { q: "Où se termine la transformation des aliments ?", c: ["Dans la bouche", "Dans l'œsophage", "Dans l'intestin grêle", "Dans l'anus"], r: 2, e: "« Qui suis-je ? » c : l'intestin grêle joue un rôle très important dans la fin de la transformation des aliments.", f: "svt-3" }
      ]
    },
    {
      titre: "Les organes du tube digestif : Qui suis-je ?",
      questions: [
        { q: "« Je ressemble à un tube qui peut se contracter et conduire le bol alimentaire jusqu'à l'estomac. »", c: ["L'œsophage", "L'intestin grêle", "Le gros intestin", "Le pancréas"], r: 0, e: "Proposition a : l'œsophage.", f: "svt-3" },
        { q: "« Je n'ai aucune pitié pour les aliments, je les réduis en petits morceaux. »", c: ["L'estomac", "Les dents", "Le foie", "L'anus"], r: 1, e: "Proposition d : les dents (action mécanique).", f: "svt-3" },
        { q: "« Je suis la sortie de l'appareil digestif, je permets l'évacuation des excréments. »", c: ["Le rectum", "L'anus", "Le gros intestin", "La bouche"], r: 1, e: "Proposition e : l'anus.", f: "svt-3" },
        { q: "« Organe creux, je reçois le bol alimentaire et le brasse quelques heures, en présence d'enzymes. »", c: ["L'estomac", "L'œsophage", "La bouche", "Le foie"], r: 0, e: "Proposition f : l'estomac.", f: "svt-3" },
        { q: "« Je récupère le reste des aliments non digérés et je forme les excréments que je stocke. »", c: ["L'intestin grêle", "Le gros intestin", "L'estomac", "Le pancréas"], r: 1, e: "Proposition g : le gros intestin.", f: "svt-3" },
        { q: "« Je suis très long, mes replis me permettent de tenir dans l'abdomen ; c'est en moi que les nutriments sont absorbés. »", c: ["Le gros intestin", "L'intestin grêle", "L'œsophage", "L'estomac"], r: 1, e: "Proposition c : l'intestin grêle.", f: "svt-3" },
        { q: "Quel organe conduit le bol alimentaire jusqu'à l'estomac ?", c: ["La trachée", "L'œsophage", "L'intestin grêle", "Le pancréas"], r: 1, e: "L'œsophage relie la bouche à l'estomac.", f: "svt-3" },
        { q: "Où les nutriments sont-ils absorbés ?", c: ["Dans l'estomac", "Dans l'intestin grêle", "Dans le gros intestin", "Dans la bouche"], r: 1, e: "Les nutriments traversent la paroi de l'intestin grêle et passent dans le sang.", f: "svt-9" },
        { q: "Quel est le rôle du gros intestin ?", c: ["Absorber le glucose", "Récupérer les restes non digérés et former les excréments", "Produire la salive", "Broyer les aliments"], r: 1, e: "Proposition g du « Qui suis-je ? ».", f: "svt-3" },
        { q: "Sur le schéma de l'appareil digestif, quel organe est déjà légendé et se trouve juste avant l'anus ?", c: ["Le rectum", "Le foie", "Le pancréas", "L'œsophage"], r: 0, e: "Les légendes imprimées étaient : foie, pancréas, rectum.", f: "svt-3" },
        { q: "Les aliments passent-ils par le foie ?", c: ["Oui, juste après l'estomac", "Non : le foie est une glande qui déverse un suc dans l'intestin", "Oui, avant l'œsophage", "Oui, après le gros intestin"], r: 1, e: "Le foie et le pancréas ne font pas partie du tube : ce sont des glandes digestives.", f: "svt-7" },
        { q: "Le bol alimentaire, c'est…", c: ["l'assiette du repas", "les aliments mâchés et mélangés à la salive, qu'on avale", "un organe", "le contenu du gros intestin"], r: 1, e: "Après la bouche, les aliments mâchés forment le bol alimentaire qui descend par l'œsophage.", f: "svt-3" },
        { q: "Quel organe est situé juste après l'estomac ?", c: ["L'œsophage", "L'intestin grêle", "Le gros intestin", "L'anus"], r: 1, e: "Ordre du tube : bouche, œsophage, estomac, intestin grêle, gros intestin, anus.", f: "svt-3" },
        { q: "Sur le schéma de la fiche, quelles deux cases l'élève avait-il laissées vides ?", c: ["Bouche et œsophage", "Gros intestin et anus", "Estomac et intestin grêle", "Foie et pancréas"], r: 1, e: "L'élève avait rempli bouche, œsophage, estomac, intestin grêle : il restait gros intestin et anus.", f: "svt-3" },
        { q: "Dans la légende du schéma, les pointillés de l'intestin grêle vers le sang représentent…", c: ["le trajet des aliments non utilisés", "l'absorption des nutriments issus de la digestion", "la libération des sucs digestifs", "la respiration"], r: 1, e: "Légende : « Absorption des nutriments issus de la digestion des aliments ».", f: "svt-3" }
      ]
    },
    {
      titre: "Système digestif, glandes et sucs digestifs",
      questions: [
        { q: "Le système digestif est constitué…", c: ["du tube digestif et des glandes digestives", "du cœur et des poumons", "seulement de l'estomac", "du sang et des vaisseaux"], r: 0, e: "Bilan du chapitre 2.", f: "svt-7" },
        { q: "Le tube digestif, c'est…", c: ["l'ensemble des organes qui forment le « tuyau » dans lequel passent les aliments", "un vaisseau sanguin", "une glande", "une enzyme"], r: 0, e: "Bilan : les organes qui forment le « tuyau ».", f: "svt-7" },
        { q: "Les glandes digestives…", c: ["produisent des substances qui transforment les aliments en nutriments", "font passer les aliments", "stockent les excréments", "fabriquent le sang"], r: 0, e: "Bilan : elles produisent les sucs digestifs.", f: "svt-7" },
        { q: "Lequel de ces organes ne produit PAS de suc digestif ?", c: ["Le pancréas", "Le foie", "Les glandes salivaires", "Le cœur"], r: 3, e: "Sucs digestifs : glandes salivaires, foie, pancréas, glandes de l'estomac et de l'intestin grêle.", f: "svt-7" },
        { q: "Les sucs digestifs contiennent…", c: ["des enzymes", "du sang", "des excréments", "de l'air"], r: 0, e: "Bilan : les sucs digestifs contiennent des enzymes.", f: "svt-7" },
        { q: "Où se passe l'action chimique de la digestion ?", c: ["Dans la bouche, l'estomac et l'intestin grêle", "Seulement dans le gros intestin", "Seulement dans l'anus", "Dans les poumons"], r: 0, e: "Bilan : action chimique dans la bouche, l'estomac et l'intestin grêle.", f: "svt-7" },
        { q: "La bouche et les dents permettent de…", c: ["découper et fragmenter les aliments : action mécanique", "absorber les nutriments", "produire du glucose", "fabriquer les excréments"], r: 0, e: "Bilan, premier point.", f: "svt-7" },
        { q: "Le suc produit par l'estomac s'appelle…", c: ["le suc gastrique", "la salive", "la bile", "le sang"], r: 0, e: "Document 2 de l'Activité 2 : suc gastrique.", f: "svt-4" },
        { q: "Le pancréas déverse son suc digestif…", c: ["dans l'intestin grêle", "dans la bouche", "dans le gros intestin", "dans les poumons"], r: 0, e: "Le schéma montre la libération des sucs du foie et du pancréas vers l'intestin grêle.", f: "svt-3" },
        { q: "Sur le schéma, que représentent les petits triangles ?", c: ["Les nutriments", "Les sucs digestifs", "Le trajet des aliments", "Le sang"], r: 1, e: "Légende du schéma : triangles = sucs digestifs ; points = nutriments.", f: "svt-3" },
        { q: "Une enzyme, selon le bilan, est une substance qui permet de…", c: ["transformer les aliments en nutriments", "faire circuler le sang", "contracter les muscles", "respirer"], r: 0, e: "Bilan : « Enzyme : substance qui permet de transformer les aliments en nutriments ».", f: "svt-7" },
        { q: "Les sucs digestifs transforment les aliments en éléments…", c: ["plus gros", "plus simples : les nutriments", "plus durs", "identiques"], r: 1, e: "Bilan : transformation chimique en éléments plus simples, les nutriments.", f: "svt-7" },
        { q: "Les glandes salivaires produisent…", c: ["la salive", "le suc gastrique", "la bile", "les excréments"], r: 0, e: "La salive contient l'amylase.", f: "svt-7" },
        { q: "Le foie est…", c: ["une glande digestive", "une partie du tube digestif", "un muscle de l'estomac", "un os"], r: 0, e: "Il produit un suc digestif mais les aliments n'y passent pas.", f: "svt-7" },
        { q: "Laquelle de ces affirmations est FAUSSE ?", c: ["L'estomac contient des glandes qui produisent un suc digestif.", "L'intestin grêle contient des glandes qui produisent un suc digestif.", "Le gros intestin est une glande digestive.", "Le pancréas produit un suc digestif."], r: 2, e: "Le gros intestin fait partie du tube digestif ; il ne figure pas dans la liste des glandes du bilan.", f: "svt-7" }
      ]
    },
    {
      titre: "Action mécanique et action chimique : Réaumur et Spallanzani",
      questions: [
        { q: "Dans l'expérience de Réaumur, quel animal avale le tube ?", c: ["Un lapin", "Une buse (oiseau)", "Un chien", "Une vache"], r: 1, e: "Document 1 : une buse.", f: "svt-4" },
        { q: "Dans quoi Réaumur place-t-il le morceau de viande ?", c: ["Dans un sac en plastique", "Dans un tube en fer blanc ouvert aux deux bouts", "Dans une boîte fermée", "Dans un verre"], r: 1, e: "Un tube en fer blanc, ouvert aux deux extrémités.", f: "svt-4" },
        { q: "Pourquoi le tube est-il ouvert aux deux extrémités ?", c: ["Pour que les sucs digestifs puissent atteindre la viande", "Pour que l'oiseau respire", "Pour qu'il soit plus léger", "Pour faire joli"], r: 0, e: "Le tube protège des actions mécaniques mais laisse entrer les sucs digestifs.", f: "svt-4" },
        { q: "Au bout de combien de temps l'oiseau rejette-t-il le tube ?", c: ["5 minutes", "12 à 24 heures", "1 semaine", "1 mois"], r: 1, e: "Schéma : rejet du tube par l'oiseau 12 à 24 h après.", f: "svt-4" },
        { q: "Dans quel état est le tube à la sortie ?", c: ["Écrasé", "Intact", "Fondu", "Percé"], r: 1, e: "Le tube est intact : il n'y a donc pas eu d'action mécanique sur la viande.", f: "svt-4" },
        { q: "La viande protégée par le tube a perdu de la matière. Cela montre que…", c: ["les aliments subissent aussi une action chimique", "l'oiseau a des dents", "la viande s'est évaporée", "le tube a été mâché"], r: 0, e: "Corrigé de la question 1 : pas seulement une action mécanique, mais aussi une action chimique.", f: "svt-4" },
        { q: "Dans l'expérience de Spallanzani, quel est le facteur variable entre les tubes A et B ?", c: ["La température", "La présence de suc gastrique", "La taille de la viande", "La durée"], r: 1, e: "Le professeur a écrit « facteur variable » à côté de « suc gastrique ».", f: "svt-4" },
        { q: "À quelle température sont placés les tubes de Spallanzani ?", c: ["0 °C", "20 °C", "37 °C", "100 °C"], r: 2, e: "37 °C, la température du corps humain.", f: "svt-4" },
        { q: "Combien de temps attend-on dans l'expérience de Spallanzani ?", c: ["4 heures", "20 minutes", "2 jours", "12 à 24 heures"], r: 0, e: "Document 2 : 4 heures plus tard.", f: "svt-4" },
        { q: "Que devient la viande dans le tube A (eau seule) ?", c: ["Elle disparaît", "Pas de changement d'aspect", "Elle devient verte", "Elle se transforme en glucose"], r: 1, e: "Tube A : pas de changement d'aspect.", f: "svt-4" },
        { q: "Que devient la viande dans le tube B (eau + suc gastrique) ?", c: ["Pas de changement", "Elle change d'aspect et semble se dissoudre", "Elle grossit", "Elle durcit"], r: 1, e: "Corrigé de la question 2 : elle change d'aspect et semble se dissoudre.", f: "svt-4" },
        { q: "Le tube A de Spallanzani sert de…", c: ["témoin", "facteur variable", "résultat", "hypothèse"], r: 0, e: "Le tube témoin est identique au tube B sauf pour le facteur testé : il permet la comparaison.", f: "svt-4" },
        { q: "Conclusion de Spallanzani : le suc gastrique…", c: ["n'a aucun effet", "transforme la viande en substances plus simples : action chimique", "écrase la viande : action mécanique", "réchauffe la viande"], r: 1, e: "Corrigé de la question 2.", f: "svt-4" },
        { q: "Pourquoi faut-il ne changer qu'un seul facteur entre deux tubes ?", c: ["Pour être sûr que la différence de résultat vient de ce facteur", "Pour aller plus vite", "Pour économiser le matériel", "Ce n'est pas nécessaire"], r: 0, e: "Si plusieurs choses changent, on ne sait pas laquelle explique le résultat.", f: "svt-4" },
        { q: "« Les aliments ne subissent pas uniquement une action mécanique. » Quelle expérience le montre ?", c: ["L'expérience de Réaumur", "La modélisation de l'intestin", "Le test à l'eau iodée", "La pomme du Document 1"], r: 0, e: "Question 1 de l'Activité 2, à l'aide du Document 1 (Réaumur).", f: "svt-4" }
      ]
    },
    {
      titre: "Une digestion par étapes et la démarche scientifique",
      questions: [
        { q: "Le Document 3 montre l'aspect des aliments dans le système digestif de quel animal ?", c: ["Le lapin", "La buse", "Le chat", "L'homme"], r: 0, e: "Document 3 : système digestif du lapin.", f: "svt-4" },
        { q: "Dans la bouche, les aliments sont…", c: ["broyés en morceaux", "liquides", "en crottes", "absorbés"], r: 0, e: "Corrigé de la question 3 : broyés dans la bouche.", f: "svt-4" },
        { q: "Dans l'estomac, les aliments…", c: ["deviennent mous et se mélangent aux sucs digestifs", "sont déjà des crottes", "passent dans le sang", "restent intacts"], r: 0, e: "Corrigé de la question 3.", f: "svt-4" },
        { q: "Dans l'intestin grêle, les aliments sont…", c: ["entiers", "presque liquides", "secs et durs", "en crottes"], r: 1, e: "Corrigé de la question 3.", f: "svt-4" },
        { q: "Dans le gros intestin, les restes prennent la forme…", c: ["d'une bouillie", "de crottes (excréments)", "d'un liquide", "de morceaux de pomme"], r: 1, e: "Corrigé de la question 3.", f: "svt-4" },
        { q: "Les aliments sont-ils transformés en une seule fois ?", c: ["Oui, dans l'estomac", "Non, progressivement, étape par étape", "Oui, dans la bouche", "Ils ne sont jamais transformés"], r: 1, e: "Conclusion de la question 3 : transformation étape par étape, le long du tube digestif.", f: "svt-4" },
        { q: "Pour répondre à une question « argumenter », il faut…", c: ["donner son avis sans preuve", "s'appuyer sur des observations des documents", "recopier la question", "dessiner"], r: 1, e: "Argumenter = justifier avec des faits observés (ici l'aspect à chaque étape).", f: "svt-4" },
        { q: "Dans le TP, quel est le problème posé par Valentin ?", c: ["Comment les pâtes peuvent-elles apporter de l'énergie ?", "Pourquoi les pâtes sont-elles jaunes ?", "Combien de temps cuire les pâtes ?", "Pourquoi court-il vite ?"], r: 0, e: "Problème : comment les pâtes peuvent apporter de l'énergie.", f: "svt-5" },
        { q: "Une hypothèse, c'est…", c: ["une réponse possible au problème, qu'on va tester", "le résultat final certain", "le matériel", "un tableau de résultats"], r: 0, e: "Hypothèse de l'élève : « l'amidon se transforme en glucose dans le corps ».", f: "svt-6" },
        { q: "L'hypothèse de l'élève dans le compte-rendu est…", c: ["l'amidon se transforme en glucose dans le corps", "les pâtes contiennent du sang", "le glucose devient de l'amidon", "les pâtes ne servent à rien"], r: 0, e: "Compte-rendu, partie 2.", f: "svt-6" },
        { q: "Dans quel ordre présente-t-on un compte-rendu ?", c: ["Problème, hypothèse, expériences (schémas), résultats, conclusion", "Conclusion, problème, hypothèse", "Résultats, matériel, titre", "Hypothèse, conclusion, problème"], r: 0, e: "Consignes du TP.", f: "svt-5" },
        { q: "Les schémas d'expérience doivent être faits…", c: ["au crayon de papier, à la règle et légendés", "au feutre, à main levée", "en couleur, sans légende", "au stylo, sans règle"], r: 0, e: "Consigne du TP.", f: "svt-5" },
        { q: "La conclusion d'un compte-rendu doit…", c: ["répondre au problème posé (ici, la réponse à Valentin)", "répéter le matériel", "poser une nouvelle question", "être un dessin"], r: 0, e: "Grille : la conclusion propose une réponse juste et précise à Valentin.", f: "svt-6" },
        { q: "Dans le TP, combien d'élèves par groupe ?", c: ["2", "3", "4", "Seul"], r: 1, e: "Travail en groupes de 3 élèves.", f: "svt-5" },
        { q: "Pourquoi le coach conseille-t-il des pâtes la veille ?", c: ["Elles sont riches en amidon, transformé en glucose, source d'énergie", "Elles contiennent beaucoup de vitamines C", "Elles font dormir", "Elles sont froides"], r: 0, e: "Conclusion du TP : l'amidon devient du glucose qui fournit l'énergie aux muscles.", f: "svt-6" }
      ]
    },
    {
      titre: "TP : l'amylase transforme l'amidon en glucose",
      questions: [
        { q: "L'eau iodée devient bleu-noir. Cela indique la présence…", c: ["de glucose", "d'amidon", "de protéines", "d'eau"], r: 1, e: "L'eau iodée (ou Lugol) colore l'amidon en bleu-noir.", f: "svt-6" },
        { q: "La bandelette-test devient verte. Cela signifie…", c: ["absence de glucose", "présence de glucose (test positif)", "présence d'amidon", "que la bandelette est périmée"], r: 1, e: "Bandelette jaune = pas de glucose ; verte = glucose.", f: "svt-6" },
        { q: "L'eau iodée reste jaune (orangée). Cela signifie…", c: ["présence d'amidon", "absence d'amidon", "présence de glucose", "présence d'enzyme"], r: 1, e: "Tube 2 en fin d'expérience : jaune, absence d'amidon.", f: "svt-6" },
        { q: "L'amylase transforme…", c: ["le glucose en amidon", "l'amidon en glucose", "les protéines en acides gras", "l'eau en sang"], r: 1, e: "Conclusion du TP.", f: "svt-6" },
        { q: "Où trouve-t-on l'amylase utilisée dans le TP ?", c: ["Dans l'estomac", "Dans la salive", "Dans le sang", "Dans le gros intestin"], r: 1, e: "Solution de digestion : amylase salivaire.", f: "svt-5" },
        { q: "À quelle température la solution de digestion est-elle active ?", c: ["0 °C", "20 °C", "37 °C", "100 °C"], r: 2, e: "Placée à 37 °C (bain-marie) pendant 20 minutes.", f: "svt-5" },
        { q: "Combien de temps dure la digestion dans le TP ?", c: ["4 heures", "20 minutes", "2 minutes", "12 heures"], r: 1, e: "20 minutes à 37 °C.", f: "svt-5" },
        { q: "Que contient le tube 1 ?", c: ["Pain + eau", "Pain + eau + amylase", "Eau seule", "Amylase seule"], r: 0, e: "Tube 1 : pain + eau (le témoin).", f: "svt-6" },
        { q: "Que contient le tube 2 ?", c: ["Pain + eau", "Pain + eau + amylase", "Glucose + eau", "Eau iodée seule"], r: 1, e: "Tube 2 : pain + eau + amylase.", f: "svt-6" },
        { q: "Quelle est la seule différence entre les tubes 1 et 2 ?", c: ["La température", "La présence d'amylase", "La quantité de pain", "La couleur du tube"], r: 1, e: "Interprétation : la seule différence est la présence ou non d'amylase.", f: "svt-6" },
        { q: "Au début de l'expérience, les bandelettes des deux tubes sont…", c: ["vertes", "jaunes : pas de glucose", "bleu-noir", "rouges"], r: 1, e: "Tableau : début, bandelettes jaunes (test négatif) dans les deux tubes.", f: "svt-6" },
        { q: "Après 20 min, dans le tube 2…", c: ["l'amidon a disparu et le glucose est apparu", "l'amidon est toujours là, pas de glucose", "il n'y a plus rien", "le pain a grossi"], r: 0, e: "Eau iodée jaune (plus d'amidon) et bandelette verte (glucose).", f: "svt-6" },
        { q: "Après 20 min, dans le tube 1…", c: ["l'amidon est toujours présent et il n'y a pas de glucose", "le glucose est apparu", "l'amidon a disparu", "tout est devenu vert"], r: 0, e: "Sans amylase, rien ne change.", f: "svt-6" },
        { q: "Dans la représentation simplifiée, l'amidon est dessiné comme…", c: ["une longue chaîne : molécule trop grosse pour être absorbée", "un petit hexagone seul", "un cercle", "une flèche"], r: 0, e: "Schéma : la chaîne (amidon) est coupée par l'enzyme en petits morceaux (glucose).", f: "svt-6" },
        { q: "Pourquoi l'amidon doit-il être transformé en glucose ?", c: ["Le glucose est assez petit pour passer dans le sang et apporter l'énergie aux muscles", "Le glucose est plus joli", "L'amidon est toxique", "Pour faire des excréments"], r: 0, e: "Représentation simplifiée + conclusion : molécule assez petite pour être assimilée.", f: "svt-6" }
      ]
    },
    {
      titre: "L'intestin grêle et sa modélisation",
      questions: [
        { q: "Quelle est la longueur de l'intestin grêle ?", c: ["50 cm", "1 m", "5 à 7 m", "50 m"], r: 2, e: "Situation-problème du TP : entre 5 et 7 mètres.", f: "svt-8" },
        { q: "Comment un intestin aussi long tient-il dans l'abdomen ?", c: ["Il est replié sur lui-même", "Il est enroulé autour des os", "Il est très fin comme un fil", "Il est dans les jambes"], r: 0, e: "Modélisation : les cartons enfilés se plient ; déplié, l'intestin est très long.", f: "svt-8" },
        { q: "Dans la modélisation, que représente le carton de rouleau de papier toilette ?", c: ["L'intestin", "L'estomac", "Un nutriment", "Le sang"], r: 0, e: "Étape 3 : « Le carton représente l'intestin ».", f: "svt-8" },
        { q: "Que représente la feuille pliée en accordéon ?", c: ["Les replis de la paroi interne", "Les aliments", "Les dents", "Le sang"], r: 0, e: "La feuille pliée dans le carton modélise les replis internes.", f: "svt-8" },
        { q: "Que remarque-t-on à l'intérieur du carton avec la feuille ?", c: ["Il n'est pas lisse : il est plein de replis, ce qui augmente la surface", "Il est vide", "Il est plus court", "Il est mouillé"], r: 0, e: "Réponse de l'élève sur la fiche.", f: "svt-8" },
        { q: "Surface du carton lisse : 114 cm². Surface avec la feuille : 294,5 cm². Quelle est la bonne comparaison ?", c: ["294,5 cm² < 114 cm²", "294,5 cm² > 114 cm²", "294,5 cm² = 114 cm²", "on ne peut pas comparer"], r: 1, e: "Sur la fiche, le signe était écrit à l'envers : 294,5 est plus grand que 114.", f: "svt-8" },
        { q: "Les replis multiplient la surface par environ…", c: ["1,1", "2,6", "10", "100"], r: 1, e: "294,5 ÷ 114 ≈ 2,6.", f: "svt-8" },
        { q: "À quoi sert le fil de laine dans la modélisation ?", c: ["À relier les cartons pour former un long intestin qu'on peut déplier", "À attacher la feuille", "À mesurer la température", "À représenter le sang"], r: 0, e: "Étapes 4 et 5 : enfiler les cartons sur le fil puis le tirer pour le déplier.", f: "svt-8" },
        { q: "Pourquoi une grande surface interne est-elle utile ?", c: ["Plus de nutriments peuvent passer dans le sang en même temps", "Pour stocker les excréments", "Pour faire plus de bruit", "Elle ne sert à rien"], r: 0, e: "Une grande surface d'échange facilite l'absorption.", f: "svt-8" },
        { q: "Modéliser, c'est…", c: ["représenter un organe avec un objet simple pour mieux le comprendre", "opérer un vrai intestin", "dessiner un paysage", "mesurer un élève"], r: 0, e: "Compétence du TP : représenter et modéliser l'intestin grêle avec du matériel concret.", f: "svt-8" },
        { q: "Quel matériel n'a PAS été utilisé dans la modélisation ?", c: ["Cartons de rouleaux", "Feuilles", "Fil de laine et ruban adhésif", "Eau iodée"], r: 3, e: "L'eau iodée sert au TP sur l'amidon, pas à la modélisation.", f: "svt-8" },
        { q: "Un intestin de 6 m pour un élève de 1,50 m : il est environ… fois plus long que l'élève.", c: ["2", "4", "6", "10"], r: 1, e: "6 ÷ 1,5 = 4.", f: "svt-8" },
        { q: "La paroi intestinale est…", c: ["très épaisse", "très fine", "en os", "imperméable"], r: 1, e: "Bilan : la paroi intestinale, très fine, comprend de très nombreux replis.", f: "svt-9" },
        { q: "Les replis de la paroi interne de l'intestin grêle s'appellent…", c: ["des capillaires", "des villosités", "des enzymes", "des dents"], r: 1, e: "Bilan : de très nombreux replis appelés villosités.", f: "svt-9" },
        { q: "Les villosités augmentent…", c: ["la surface d'échange", "la longueur des dents", "la taille de l'estomac", "la quantité d'amidon"], r: 0, e: "Elles augmentent la surface d'échange et facilitent l'absorption.", f: "svt-9" }
      ]
    },
    {
      titre: "Villosités, absorption et passage dans le sang",
      questions: [
        { q: "L'absorption intestinale, c'est…", c: ["le passage des nutriments de l'intestin grêle dans le sang", "la mastication", "la fabrication de la salive", "l'évacuation des excréments"], r: 0, e: "Bilan : absorbés par les cellules intestinales, ils passent dans le sang.", f: "svt-9" },
        { q: "Après l'absorption, les nutriments passent…", c: ["dans l'air", "dans le sang, par les capillaires", "dans les os", "dans l'estomac"], r: 1, e: "Les capillaires de chaque villosité recueillent les nutriments.", f: "svt-9" },
        { q: "Une fois dans le sang, les nutriments sont…", c: ["distribués aux organes", "rejetés par l'anus", "transformés en amidon", "stockés dans l'estomac"], r: 0, e: "Bilan : distribués aux organes.", f: "svt-9" },
        { q: "À la fin de la digestion, l'amidon devient…", c: ["du glucose", "des acides aminés", "des acides gras", "de l'eau iodée"], r: 0, e: "N.B. de la fiche.", f: "svt-9" },
        { q: "À la fin de la digestion, les protéines deviennent…", c: ["du glucose", "des acides aminés", "des acides gras", "des vitamines"], r: 1, e: "N.B. de la fiche.", f: "svt-9" },
        { q: "À la fin de la digestion, les lipides (graisses) deviennent…", c: ["des acides gras", "du glucose", "des acides aminés", "de l'amidon"], r: 0, e: "N.B. de la fiche.", f: "svt-9" },
        { q: "Les capillaires sont…", c: ["de tout petits vaisseaux sanguins", "des replis de l'estomac", "des enzymes", "des dents"], r: 0, e: "Sur le schéma, les capillaires parcourent l'intérieur de chaque villosité.", f: "svt-9" },
        { q: "Le sang qui ENTRE dans la villosité est…", c: ["riche en nutriments", "pauvre en nutriments", "plein d'amidon", "plein d'excréments"], r: 1, e: "Schéma des zooms : sang pauvre en nutriments à l'entrée.", f: "svt-9" },
        { q: "Le sang qui SORT de la villosité est…", c: ["riche en nutriments", "pauvre en nutriments", "sans eau", "bleu"], r: 0, e: "Schéma : sang sortant avec nutriments (riche en nutriments).", f: "svt-9" },
        { q: "Dans la séquence de zooms, on passe de l'intestin entier à…", c: ["une villosité, puis ses capillaires", "l'estomac, puis la bouche", "une dent, puis un os", "le cœur"], r: 0, e: "Zooms : intestin coupé → villosité → capillaires.", f: "svt-9" },
        { q: "Sur la coupe de l'intestin, les replis se trouvent…", c: ["sur la paroi externe", "sur la paroi interne", "à l'extérieur du ventre", "dans le sang"], r: 1, e: "Légendes de la coupe : paroi interne (plissée) et paroi externe.", f: "svt-9" },
        { q: "Dans le schéma « Passage des nutriments », où sont les nutriments avant l'absorption ?", c: ["Dans la cavité intestinale", "Dans le cœur", "Dans les capillaires seulement", "Dans le gros intestin"], r: 0, e: "Légendes : cavité intestinale, nutriments, absorption.", f: "svt-9" },
        { q: "Quel site permet d'observer une villosité en 3D ?", c: ["Le lien Sketchfab de la fiche", "La vidéo de Réaumur", "Le site de Nathan", "Aucun"], r: 0, e: "Fiche « Villosités en 3D » : lien Sketchfab.", f: "svt-9" },
        { q: "Les villosités facilitent l'absorption parce que…", c: ["elles augmentent la surface d'échange et leur paroi est très fine", "elles broient les aliments", "elles produisent de l'amylase", "elles bouchent l'intestin"], r: 0, e: "Bilan : paroi très fine + nombreux replis = grande surface d'échange.", f: "svt-9" },
        { q: "Que deviennent les aliments digérés mais NON utilisés ?", c: ["Ils passent dans le gros intestin et forment les excréments", "Ils passent tous dans le sang", "Ils remontent dans l'estomac", "Ils disparaissent"], r: 0, e: "Légende du schéma : trajet des aliments digérés et non utilisés par l'organisme, jusqu'à l'anus.", f: "svt-3" }
      ]
    }
  ],
  exercices: [
    {
      titre: "Légender et colorier le trajet d'une pomme",
      enonce: "<p>Ouvre le schéma « Le devenir des aliments dans l'appareil digestif » (Schémas utiles).</p><p>1. Recopie et complète les légendes 1 à 6.<br>2. Range dans l'ordre du trajet : intestin grêle, bouche, anus, estomac, gros intestin, œsophage.<br>3. Cite les deux glandes digestives légendées sur le schéma. Les aliments passent-ils dedans ?<br>4. Explique, en 3 phrases, la différence entre « trajet des aliments » et « absorption des nutriments ».</p>",
      correction: "<p>1. 1 bouche, 2 œsophage, 3 estomac, 4 intestin grêle, 5 gros intestin, 6 anus.</p><p>2. Bouche → œsophage → estomac → intestin grêle → gros intestin → anus.</p><p>3. Le foie et le pancréas. Non : ce sont des glandes ; elles déversent leurs sucs digestifs dans le tube, mais les aliments n'y passent pas.</p><p>4. Le trajet des aliments, c'est leur passage dans le tube digestif, de la bouche à l'anus. L'absorption, c'est le passage des nutriments de l'intestin grêle dans le sang. Les nutriments quittent donc le tube digestif au niveau de l'intestin grêle, alors que les restes non utilisés continuent jusqu'à l'anus.</p>"
    },
    {
      titre: "Rédiger : l'expérience de Réaumur",
      enonce: "<p>À l'aide du schéma de l'expérience de Réaumur :</p><p>1. Décris l'expérience en 3 étapes.<br>2. Pourquoi Réaumur protège-t-il la viande dans un tube en fer blanc ?<br>3. Pourquoi le tube est-il ouvert aux deux bouts ?<br>4. Rédige la réponse à la question : « Montrer que les aliments ne subissent pas uniquement une action mécanique. » (commence par « J'observe que… », puis « Or… », puis « Donc… »).</p>",
      correction: "<p>1. On place un morceau de viande dans un tube en fer blanc ouvert aux deux extrémités ; une buse avale le tube ; 12 à 24 h après, elle rejette le tube.</p><p>2. Le tube empêche toute action mécanique (écrasement, brassage) sur la viande.</p><p>3. Pour que les sucs digestifs puissent atteindre la viande.</p><p>4. J'observe que la viande a perdu de la matière alors que le tube est intact. Or le tube l'a protégée de toute action mécanique. Donc la viande a subi une autre action, une <strong>action chimique</strong> : les aliments ne subissent pas uniquement une action mécanique.</p>"
    },
    {
      titre: "Spallanzani : témoin et facteur variable",
      enonce: "<p>1. Dans l'expérience de Spallanzani, quel tube est le témoin ? Quel est le facteur variable ?<br>2. Quels paramètres sont identiques dans les deux tubes ? (cite-en au moins 3)<br>3. Interprète le résultat en une phrase.<br>4. Un élève propose de mettre le tube B à 20 °C et le tube A à 37 °C. Pourquoi son expérience ne permettrait-elle pas de conclure ?</p>",
      correction: "<p>1. Le tube A (viande + eau) est le témoin. Le facteur variable est la présence de suc gastrique.</p><p>2. Même morceau de viande, même quantité d'eau, même température (37 °C), même durée (4 heures).</p><p>3. La viande ne change d'aspect qu'en présence de suc gastrique : le suc gastrique transforme chimiquement la viande en substances plus simples.</p><p>4. Il y aurait <strong>deux</strong> différences (suc gastrique et température) : on ne saurait pas laquelle explique le résultat. On ne fait varier qu'un seul facteur à la fois.</p>"
    },
    {
      titre: "Compte-rendu : et le riz ?",
      enonce: "<p>Valentin veut savoir si le riz (riche en amidon) peut lui aussi lui donner de l'énergie. Rédige un compte-rendu complet :</p><p>1. Le problème.<br>2. Ton hypothèse.<br>3. Le protocole : contenu des tubes, conditions (température, durée), tests utilisés.<br>4. Les résultats attendus si ton hypothèse est juste (présente-les dans un tableau : début / fin, tube 1 / tube 2).<br>5. La conclusion.</p>",
      correction: "<p>1. Problème : comment le riz peut-il apporter de l'énergie à Valentin ?</p><p>2. Hypothèse : l'amidon du riz est transformé en glucose par l'amylase.</p><p>3. Tube 1 : riz + eau (témoin). Tube 2 : riz + eau + amylase. Bain-marie à 37 °C pendant 20 minutes. Tests : eau iodée (amidon) et bandelette-test (glucose), au début et à la fin.</p><p>4. Début : tubes 1 et 2 bleu-noir à l'eau iodée, bandelettes jaunes. Fin : tube 1 bleu-noir et bandelette jaune ; tube 2 jaune à l'eau iodée (plus d'amidon) et bandelette verte (glucose).</p><p>5. L'amylase transforme l'amidon du riz en glucose, qui passe dans le sang et fournit l'énergie nécessaire aux muscles de Valentin.</p>"
    },
    {
      titre: "Des aliments aux nutriments",
      enonce: "<p>1. Recopie et complète le tableau : <em>Amidon → … ; Protéines → … ; Lipides (graisses) → …</em><br>2. Pour chacun de ces aliments, dis s'il apporte surtout de l'amidon, des protéines ou des lipides : pâtes, viande, beurre, pain, blanc d'œuf, huile.<br>3. Explique pourquoi un aliment doit être digéré avant de pouvoir être utilisé par les muscles.</p>",
      correction: "<p>1. Amidon → <strong>glucose</strong> ; protéines → <strong>acides aminés</strong> ; lipides → <strong>acides gras</strong>.</p><p>2. Pâtes et pain : amidon. Viande et blanc d'œuf : protéines. Beurre et huile : lipides.</p><p>3. Les molécules des aliments sont trop grosses pour traverser la paroi de l'intestin. La digestion les découpe en nutriments assez petits pour passer dans le sang, qui les distribue aux organes, dont les muscles.</p>"
    },
    {
      titre: "Expliquer le rôle d'une villosité",
      enonce: "<p>Ouvre les schémas « 3 zooms successifs » et « Passage des nutriments dans le sang ».</p><p>1. Décris la séquence des zooms : que voit-on dans chacune des 3 images ?<br>2. Recopie les légendes du schéma du passage des nutriments.<br>3. Compare le sang qui entre et le sang qui sort de la villosité. Explique la différence.<br>4. Pourquoi a-t-on besoin de très nombreuses villosités ? Utilise le mot « surface ».</p>",
      correction: "<p>1. Image 1 : l'intestin coupé, avec sa paroi externe et sa paroi interne plissée. Image 2 : une villosité, un repli de la paroi interne, entourée de nutriments. Image 3 : l'intérieur de la villosité, parcouru de capillaires sanguins.</p><p>2. Cavité intestinale, nutriments, villosité intestinale, capillaires, absorption, paroi interne, sang entrant, sang sortant avec nutriments.</p><p>3. Le sang entrant est pauvre en nutriments ; le sang sortant est riche en nutriments, car les nutriments ont traversé la paroi très fine de la villosité pour passer dans les capillaires : c'est l'absorption.</p><p>4. Plus il y a de villosités, plus la <strong>surface</strong> d'échange entre l'intestin et le sang est grande : beaucoup de nutriments peuvent passer dans le sang en peu de temps.</p>"
    }
  ]
};
