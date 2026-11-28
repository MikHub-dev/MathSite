// Version : 1.0 — Préparations aux autres matières : quiz et exercices supplémentaires de LATIN.
// 6 quiz de 15 questions + 5 exercices (s'ajoutent aux 5 d'autres-matieres-evaluations.js).
// q : question ; c : choix ; r : indice de la bonne réponse ; e : explication ; f : fiche source.
window.AM_EVAL_PLUS = window.AM_EVAL_PLUS || {};
window.AM_EVAL_PLUS.latin = {
  quiz: [
    {
      titre: "La 2e déclinaison : dominus et ses terminaisons",
      questions: [
        { q: "La deuxième déclinaison comporte des noms…", c: ["féminins seulement", "masculins et neutres", "neutres seulement", "masculins, féminins et neutres"], r: 1, e: "Retenons : des noms masculins (dominus, ager) et des noms neutres (templum).", f: "latin-10" },
        { q: "Dans « dominus, i, m. », que donne le « i » ?", c: ["Le génitif singulier (domini)", "Le nominatif pluriel seulement", "Le vocatif", "Le genre"], r: 0, e: "Le dictionnaire donne le nominatif puis le génitif singulier ; le génitif en -i indique la 2e déclinaison.", f: "latin-10" },
        { q: "Quel est le radical de dominus ?", c: ["dom-", "domin-", "dominu-", "dominus-"], r: 1, e: "On enlève la terminaison du génitif (domin-i) : radical domin-.", f: "latin-10" },
        { q: "Accusatif singulier de dominus ?", c: ["domino", "dominum", "domine", "dominos"], r: 1, e: "Tableau : accusatif singulier domin-um.", f: "latin-10" },
        { q: "Vocatif singulier de dominus ?", c: ["dominus", "domine", "domini", "domino"], r: 1, e: "Les noms en -us font leur vocatif singulier en -e : « Ô maître ! » = domine.", f: "latin-10" },
        { q: "Génitif pluriel de dominus ?", c: ["dominis", "dominos", "dominorum", "domini"], r: 2, e: "Tableau : génitif pluriel domin-orum (« des maîtres »).", f: "latin-10" },
        { q: "Datif pluriel de dominus ?", c: ["dominis", "dominos", "dominorum", "domino"], r: 0, e: "Tableau : datif (et ablatif) pluriel domin-is.", f: "latin-10" },
        { q: "Accusatif pluriel de dominus ?", c: ["domini", "dominos", "dominis", "dominum"], r: 1, e: "Tableau : accusatif pluriel domin-os.", f: "latin-10" },
        { q: "La forme « domini » peut être…", c: ["génitif singulier, ou nominatif et vocatif pluriels", "seulement nominatif pluriel", "accusatif singulier", "datif pluriel"], r: 0, e: "domin-i apparaît trois fois dans le tableau : c'est le reste de la phrase (le verbe !) qui permet de choisir.", f: "latin-10" },
        { q: "La forme « domino » peut être…", c: ["datif ou ablatif singulier", "nominatif singulier", "accusatif pluriel", "génitif pluriel"], r: 0, e: "Tableau : datif et ablatif singuliers en -o.", f: "latin-10" },
        { q: "Génitif singulier de servus, i, m. (l'esclave) ?", c: ["servum", "servi", "servo", "servorum"], r: 1, e: "Même modèle que dominus : serv-i.", f: "latin-10" },
        { q: "Accusatif pluriel de amicus, i, m. (l'ami) ?", c: ["amicos", "amici", "amicis", "amicorum"], r: 0, e: "Modèle dominus : amic-os.", f: "latin-10" },
        { q: "Datif singulier de discipulus, i, m. (l'élève) ?", c: ["discipuli", "discipulum", "discipulo", "discipulis"], r: 2, e: "Modèle dominus : discipul-o (« à l'élève »).", f: "latin-10" },
        { q: "Dans quel ordre récite-t-on les cas ?", c: ["nominatif, vocatif, accusatif, génitif, datif, ablatif", "nominatif, génitif, accusatif, datif, vocatif, ablatif", "accusatif, nominatif, datif, génitif, ablatif, vocatif", "nominatif, accusatif, ablatif, datif, génitif, vocatif"], r: 0, e: "C'est l'ordre du tableau de la leçon.", f: "latin-10" },
        { q: "Quel est le génitif singulier de equus (cheval) ?", c: ["equum", "equi", "equo", "eque"], r: 1, e: "equus, i, m. se décline comme dominus : equi = « du cheval ».", f: "latin-11" }
      ]
    },
    {
      titre: "Les noms en -er et les neutres (ager, puer, templum)",
      questions: [
        { q: "Pour quelques noms de la 2e déclinaison, le nominatif et le vocatif singuliers sont en…", c: ["-us", "-er", "-um", "-a"], r: 1, e: "Retenons : puer (l'enfant), ager (le champ).", f: "latin-10" },
        { q: "Quel est le génitif singulier de ager (le champ) ?", c: ["ageri", "agri", "agrum", "agro"], r: 1, e: "ager, agri, m. : le e disparaît dès qu'on ajoute une terminaison. Radical agr-.", f: "latin-10" },
        { q: "Accusatif singulier de ager ?", c: ["agerum", "agrum", "ager", "agros"], r: 1, e: "Tableau : agr-um.", f: "latin-10" },
        { q: "Vocatif singulier de ager ?", c: ["agre", "ager", "agri", "agrum"], r: 1, e: "Les noms en -er ont le même nominatif et vocatif singuliers : ager.", f: "latin-10" },
        { q: "Génitif pluriel de ager ?", c: ["agrorum", "agerorum", "agris", "agros"], r: 0, e: "Tableau : agr-orum (« des champs »).", f: "latin-10" },
        { q: "puer, pueri, m. (l'enfant) : quel est son radical ?", c: ["pu-", "puer-", "pur-", "puere-"], r: 1, e: "Le génitif pueri garde le e : radical puer- (alors que ager, agri perd le e).", f: "latin-10" },
        { q: "Accusatif pluriel de puer ?", c: ["puros", "pueros", "pueri", "puerum"], r: 1, e: "Radical puer- + -os.", f: "latin-10" },
        { q: "Le nominatif pluriel de templum est…", c: ["templi", "templos", "templa", "templae"], r: 2, e: "Les neutres font leur nominatif, vocatif et accusatif pluriels en -a.", f: "latin-10" },
        { q: "Accusatif singulier de templum ?", c: ["templum", "templo", "templi", "templa"], r: 0, e: "Neutre : nominatif = vocatif = accusatif (templum).", f: "latin-10" },
        { q: "Génitif pluriel de templum ?", c: ["templis", "templa", "templorum", "templi"], r: 2, e: "Tableau : templ-orum (« des temples »).", f: "latin-10" },
        { q: "Datif singulier de templum ?", c: ["templo", "templum", "templi", "templis"], r: 0, e: "Tableau : templ-o, comme domin-o.", f: "latin-10" },
        { q: "Qu'ont de particulier les noms neutres ?", c: ["Nominatif, vocatif et accusatif sont identiques ; pluriel en -a à ces cas", "Ils n'ont pas de pluriel", "Ils n'ont pas de génitif", "Ils sont tous féminins"], r: 0, e: "Voir la colonne templum du tableau.", f: "latin-10" },
        { q: "donum, i, n. (le cadeau) : nominatif pluriel ?", c: ["doni", "dona", "donos", "donae"], r: 1, e: "Neutre comme templum : dona.", f: "latin-10" },
        { q: "« templa » peut être…", c: ["nominatif, vocatif ou accusatif pluriel", "génitif singulier", "datif pluriel", "ablatif singulier"], r: 0, e: "Les trois cas du neutre pluriel sont en -a.", f: "latin-10" },
        { q: "liber, libri, m. (le livre) se décline comme…", c: ["puer (garde le e)", "ager (perd le e)", "templum", "rosa"], r: 1, e: "Le génitif libri montre que le e disparaît : radical libr-, comme agr-.", f: "latin-10" }
      ]
    },
    {
      titre: "Cas et fonctions : qui fait quoi dans la phrase ?",
      questions: [
        { q: "Le nominatif est le cas…", c: ["du sujet (et de l'attribut du sujet)", "du complément d'objet direct", "du complément du nom", "du complément d'attribution"], r: 0, e: "Ex. : Filius (nominatif) spectat.", f: "latin-10" },
        { q: "L'accusatif est le cas…", c: ["du sujet", "du complément d'objet direct (COD)", "du complément du nom", "de l'apostrophe"], r: 1, e: "Ex. : spectat servum (accusatif) = regarde l'esclave.", f: "latin-10" },
        { q: "Le génitif est le cas…", c: ["du complément du nom", "du sujet", "du COD", "de l'apostrophe"], r: 0, e: "Ex. : filius domini = le fils du maître.", f: "latin-10" },
        { q: "Le datif est le cas…", c: ["du complément d'attribution (« à qui ? »)", "du sujet", "du complément du nom", "du COD"], r: 0, e: "Ex. : dant agros servis = ils donnent des champs aux esclaves.", f: "latin-10" },
        { q: "Le vocatif sert à…", c: ["appeler, interpeller quelqu'un", "indiquer le sujet", "indiquer le possesseur", "indiquer le lieu"], r: 0, e: "Ex. : « Domine ! » = « Ô maître ! ».", f: "latin-10" },
        { q: "« Filius domini spectat servum. » Quel mot est le sujet ?", c: ["filius", "domini", "spectat", "servum"], r: 0, e: "filius est au nominatif singulier.", f: "latin-10" },
        { q: "Dans la même phrase, « domini » est…", c: ["sujet", "génitif, complément du nom filius", "COD", "datif"], r: 1, e: "« Le fils DU MAÎTRE » : génitif singulier.", f: "latin-10" },
        { q: "Dans la même phrase, « servum » est…", c: ["sujet", "COD à l'accusatif", "complément du nom", "vocatif"], r: 1, e: "« regarde L'ESCLAVE » : accusatif singulier, COD.", f: "latin-10" },
        { q: "« Domini dant agros servis. » Pourquoi « domini » est-il ici un nominatif pluriel et non un génitif singulier ?", c: ["Parce que le verbe dant est au pluriel et qu'il faut un sujet", "Parce qu'il est en premier", "Parce qu'il finit par i", "Ce n'est pas possible de savoir"], r: 0, e: "dant (ils donnent) demande un sujet pluriel : domini = les maîtres.", f: "latin-10" },
        { q: "Dans « Domini dant agros servis », servis est au…", c: ["nominatif pluriel", "accusatif pluriel", "datif pluriel", "génitif singulier"], r: 2, e: "-is : datif (ou ablatif) pluriel ; ici datif, « aux esclaves ».", f: "latin-10" },
        { q: "Dans « Domini dant agros servis », agros est…", c: ["le sujet", "le COD à l'accusatif pluriel", "un génitif", "un datif"], r: 1, e: "« des champs » : ce qui est donné.", f: "latin-10" },
        { q: "Traduis : « Servum dominus spectat. »", c: ["L'esclave regarde le maître.", "Le maître regarde l'esclave.", "Les maîtres regardent l'esclave.", "L'esclave du maître regarde."], r: 1, e: "C'est la terminaison qui compte, pas l'ordre des mots : dominus (nominatif) est sujet, servum (accusatif) COD.", f: "latin-10" },
        { q: "Traduis : « Templum servus spectat. »", c: ["Le temple regarde l'esclave.", "L'esclave regarde le temple.", "L'esclave du temple regarde.", "Les temples regardent l'esclave."], r: 1, e: "servus (nominatif) est sujet ; templum (accusatif neutre) est COD.", f: "latin-11" },
        { q: "Dans « Dei templum servus spectat », dei veut dire…", c: ["les dieux", "du dieu", "au dieu", "ô dieu"], r: 1, e: "dei est génitif singulier, complément du nom templum : « le temple du dieu ».", f: "latin-11" },
        { q: "En latin, l'ordre des mots…", c: ["est libre : ce sont les terminaisons qui indiquent la fonction", "est toujours sujet-verbe-complément", "n'a aucune importance pour la traduction française", "est toujours verbe-sujet"], r: 0, e: "On repère d'abord les cas ; on remet ensuite les mots dans l'ordre français.", f: "latin-10" }
      ]
    },
    {
      titre: "Les adjectifs de la première classe : bonus, a, um",
      questions: [
        { q: "« bonus, a, um » donne les nominatifs singuliers…", c: ["masculin, féminin, neutre", "singulier, pluriel, génitif", "nominatif, accusatif, datif", "féminin, masculin, neutre"], r: 0, e: "Arbre de la leçon : bonus (masc.), bona (fém.), bonum (neutre).", f: "latin-10" },
        { q: "Les adjectifs de la première classe se déclinent avec les terminaisons de…", c: ["dominus / rosa / templum", "rex / urbs / corpus", "equus seulement", "aucune déclinaison"], r: 0, e: "Retenons : masculin comme dominus, féminin comme rosa, neutre comme templum.", f: "latin-10" },
        { q: "L'adjectif s'accorde avec le nom en…", c: ["genre, nombre et cas", "genre seulement", "nombre seulement", "longueur"], r: 0, e: "Retenons : il s'accorde en genre, en nombre et en cas.", f: "latin-10" },
        { q: "Quelle forme de bonus, a, um accorder à templum (nominatif neutre singulier) ?", c: ["bonus", "bona", "bonum", "boni"], r: 2, e: "templum bonum : neutre, singulier, nominatif.", f: "latin-10" },
        { q: "Quelle forme de magnus, a, um accorder à servos (accusatif masculin pluriel) ?", c: ["magni", "magnos", "magnis", "magnas"], r: 1, e: "Même genre, nombre et cas que servos : magnos.", f: "latin-10" },
        { q: "Quelle forme de magnus, a, um accorder à puellam (accusatif féminin singulier) ?", c: ["magnum", "magnam", "magna", "magnae"], r: 1, e: "Féminin comme rosa : accusatif singulier -am, magnam.", f: "latin-10" },
        { q: "Quelle forme de novus, a, um accorder à dona (accusatif neutre pluriel) ?", c: ["novos", "novas", "nova", "novi"], r: 2, e: "Neutre pluriel en -a : dona nova.", f: "latin-10" },
        { q: "Quelle forme de bonus, a, um accorder à dominorum (génitif masculin pluriel) ?", c: ["bonis", "bonorum", "bonos", "bonarum"], r: 1, e: "dominorum bonorum = des bons maîtres.", f: "latin-10" },
        { q: "« Multi discipuli novos libros legunt. » se traduit…", c: ["De nombreux élèves lisent de nouveaux livres.", "Les nouveaux élèves lisent beaucoup de livres.", "L'élève lit un nouveau livre.", "De nouveaux livres lisent les élèves."], r: 0, e: "Exemple de la leçon. multi s'accorde avec discipuli (sujet) ; novos avec libros (COD).", f: "latin-10" },
        { q: "Dans cette phrase, avec quel mot s'accorde « novos » ?", c: ["discipuli", "libros", "legunt", "multi"], r: 1, e: "Les deux sont à l'accusatif masculin pluriel.", f: "latin-10" },
        { q: "Dans « Puellae pulchrae sunt », l'adjectif est…", c: ["puellae", "pulchrae", "sunt", "il n'y en a pas"], r: 1, e: "pulchrae (belles) s'accorde avec puellae : nominatif pluriel féminin.", f: "latin-11" },
        { q: "pulcher, pulchra, pulchrum : au féminin singulier nominatif, on écrit…", c: ["pulchera", "pulchra", "pulchrum", "pulcher"], r: 1, e: "Comme ager, le e disparaît : pulchr-a.", f: "latin-10" },
        { q: "La forme « bona » peut être…", c: ["nominatif féminin singulier OU nominatif/accusatif neutre pluriel", "seulement masculin", "génitif pluriel", "datif singulier"], r: 0, e: "bona puella (fém. sg.) mais aussi bona templa (neutre pl.) : regarde le nom auquel l'adjectif se rapporte.", f: "latin-10" },
        { q: "Traduis : « Magni dei templum servus spectat. »", c: ["Le grand esclave regarde le temple du dieu.", "L'esclave regarde le temple du grand dieu.", "L'esclave regarde le grand temple des dieux.", "Le dieu regarde le grand temple de l'esclave."], r: 1, e: "magni s'accorde avec dei (génitif singulier masculin) : « du grand dieu ».", f: "latin-11" },
        { q: "Comment dit-on « le bon maître » (sujet) ?", c: ["dominus bonus", "dominum bonum", "domini boni", "dominus bona"], r: 0, e: "Nominatif masculin singulier pour les deux mots.", f: "latin-10" }
      ]
    },
    {
      titre: "Le verbe être et la traduction de phrases",
      questions: [
        { q: "« sumus » signifie…", c: ["ils sont", "nous sommes", "vous êtes", "je suis"], r: 1, e: "Verbe esse : sum, es, est, sumus, estis, sunt.", f: "latin-11" },
        { q: "« sunt » signifie…", c: ["il est", "nous sommes", "ils/elles sont", "tu es"], r: 2, e: "3e personne du pluriel de esse.", f: "latin-11" },
        { q: "Comment dit-on « tu es » ?", c: ["sum", "es", "est", "estis"], r: 1, e: "sum (je suis), es (tu es), est (il est).", f: "latin-11" },
        { q: "Traduis : « Estis boni. »", c: ["Ils sont bons.", "Vous êtes bons.", "Nous sommes bons.", "Tu es bon."], r: 1, e: "estis = vous êtes ; boni est attribut au nominatif pluriel masculin.", f: "latin-11" },
        { q: "Traduis : « Servus malus est. »", c: ["L'esclave est méchant.", "Les esclaves sont méchants.", "Le méchant regarde l'esclave.", "L'esclave est grand."], r: 0, e: "malus, a, um = mauvais, méchant ; attribut accordé avec servus.", f: "latin-11" },
        { q: "Traduis : « Sumus magnae. »", c: ["Nous sommes grands (garçons).", "Nous sommes grandes (filles).", "Elles sont grandes.", "Vous êtes grandes."], r: 1, e: "magnae est féminin pluriel : le sujet « nous » désigne des filles.", f: "latin-11" },
        { q: "Traduis : « Templum novum est. »", c: ["Le temple est neuf.", "Les temples sont neufs.", "Le nouveau temple regarde.", "Il y a neuf temples."], r: 0, e: "novum (neutre singulier) s'accorde avec templum.", f: "latin-11" },
        { q: "Traduis : « Deae et dei multi sunt. »", c: ["La déesse et le dieu sont grands.", "Les déesses et les dieux sont nombreux.", "Beaucoup de dieux regardent les déesses.", "Les déesses sont plus nombreuses que les dieux."], r: 1, e: "multi = nombreux ; avec un masculin et un féminin, l'adjectif se met au masculin pluriel.", f: "latin-11" },
        { q: "Comment dit-on « Les temples sont nombreux » ?", c: ["Templum multum est.", "Templa multa sunt.", "Templi multi sunt.", "Templa multae sunt."], r: 1, e: "Sujet neutre pluriel templa, adjectif au neutre pluriel multa, verbe sunt.", f: "latin-11" },
        { q: "Comment dit-on « La rue est grande » ?", c: ["Via magna est.", "Via magnus est.", "Viae magnae sunt.", "Viam magnam est."], r: 0, e: "via, ae, f. : féminin, donc magna ; verbe est.", f: "latin-11" },
        { q: "Comment dit-on « Les statues des dieux sont nouvelles » ?", c: ["Statuae deorum novae sunt.", "Statua dei nova est.", "Statuae dei novi sunt.", "Statuas deorum novas sunt."], r: 0, e: "statuae (nominatif pluriel féminin), deorum (génitif pluriel), novae (accordé avec statuae), sunt.", f: "latin-11" },
        { q: "Après le verbe être, l'attribut du sujet est au…", c: ["nominatif", "accusatif", "génitif", "datif"], r: 0, e: "Comme le sujet : Servus malus est.", f: "latin-11" },
        { q: "Traduis : « Servus spectat. »", c: ["L'esclave regarde.", "Les esclaves regardent.", "On regarde l'esclave.", "L'esclave est regardé."], r: 0, e: "servus nominatif singulier (sujet) ; spectat : 3e personne du singulier.", f: "latin-11" },
        { q: "Traduis : « Pueri dona amicis dant. »", c: ["Les enfants donnent des cadeaux aux amis.", "L'enfant donne un cadeau à l'ami.", "Les amis donnent des cadeaux aux enfants.", "Les cadeaux des enfants sont aux amis."], r: 0, e: "pueri sujet (verbe dant au pluriel), dona COD neutre pluriel, amicis datif pluriel.", f: "latin-10" },
        { q: "« spectant » est la forme de « regarder » à la…", c: ["3e personne du pluriel (ils regardent)", "1re personne du singulier", "2e personne du pluriel", "3e personne du singulier"], r: 0, e: "spectat : il regarde ; spectant : ils regardent.", f: "latin-11" }
      ]
    },
    {
      titre: "Révision : equus, 1re déclinaison et Rome",
      questions: [
        { q: "Dans la liste equo – equi – equorum – equus – eque – equum – equo, quel est l'intrus ?", c: ["eque", "equorum", "equum", "equi"], r: 1, e: "equorum est un génitif PLURIEL : il n'a rien à faire dans la déclinaison au singulier.", f: "latin-11" },
        { q: "« eque » est au…", c: ["nominatif", "vocatif", "datif", "ablatif"], r: 1, e: "Le vocatif des noms en -us est en -e : « Ô cheval ! ».", f: "latin-11" },
        { q: "Déclinaison complète de equus au singulier ?", c: ["equus, eque, equum, equi, equo, equo", "equus, equi, equo, equum, eque, equo", "equus, equum, eque, equo, equi, equo", "eque, equus, equi, equum, equo, equo"], r: 0, e: "Comme dominus : -us, -e, -um, -i, -o, -o.", f: "latin-11" },
        { q: "« puellam » est au…", c: ["nominatif singulier", "accusatif singulier", "génitif pluriel", "ablatif singulier"], r: 1, e: "puella, ae, f. : -am est l'accusatif singulier (COD).", f: "latin-11" },
        { q: "Le pluriel de « servum et puellam » est…", c: ["servi et puellae", "servos et puellas", "servis et puellis", "servorum et puellarum"], r: 1, e: "Accusatif pluriel : -os pour servus, -as pour puella.", f: "latin-11" },
        { q: "puella, rosa, dea appartiennent à la…", c: ["1re déclinaison (féminins en -a)", "2e déclinaison", "3e déclinaison", "ce sont des verbes"], r: 0, e: "rosa est le modèle des adjectifs au féminin : bona se décline comme rosa.", f: "latin-10" },
        { q: "Génitif pluriel de puella ?", c: ["puellorum", "puellarum", "puellis", "puellas"], r: 1, e: "1re déclinaison : -arum (2e déclinaison : -orum).", f: "latin-11" },
        { q: "« filio et puella » ont un seul cas en commun. Lequel ?", c: ["Nominatif", "Ablatif singulier", "Accusatif", "Génitif"], r: 1, e: "filio : datif ou ablatif ; puella : nominatif, vocatif ou ablatif. Seul l'ablatif est commun.", f: "latin-11" },
        { q: "Selon la légende, qui a fondé Rome ?", c: ["Jules César", "Romulus", "Énée", "Auguste"], r: 1, e: "Romulus, élevé avec son jumeau Rémus par une louve, fonde Rome en 753 av. J.-C. selon la tradition.", f: "latin-11" },
        { q: "Quel est le jumeau de Romulus ?", c: ["Rémus", "Énée", "Numa", "Brutus"], r: 0, e: "Romulus et Rémus, élevés par une louve selon la légende.", f: "latin-11" },
        { q: "Quel animal, selon la légende, a nourri Romulus et Rémus ?", c: ["Une louve", "Une buse", "Une chèvre", "Une ourse"], r: 0, e: "La louve (lupa) est le symbole de Rome.", f: "latin-11" },
        { q: "En quelle année la tradition place-t-elle la fondation de Rome ?", c: ["753 av. J.-C.", "1515", "476 apr. J.-C.", "44 av. J.-C."], r: 0, e: "753 avant Jésus-Christ, selon la tradition.", f: "latin-11" },
        { q: "« templa », « statuae », « via » : que voit-on dans l'image de la rue de Rome ?", c: ["Des temples, des statues et une rue", "Des chevaux et des esclaves", "Un champ et un enfant", "Une louve"], r: 0, e: "Exercice 5 de « L'origine de Rome » : templa (temples), statuae (statues), via (rue).", f: "latin-11" },
        { q: "Le code QR de la fiche « La deuxième déclinaison » mène…", c: ["aux ressources en ligne du manuel (leçon animée, exercices interactifs)", "à une vidéo sur la digestion", "au site de la mairie", "nulle part"], r: 0, e: "Bouton « Code QR-Latin » de la page Évaluations : college.nathan.fr/dixit25-26.", f: "latin-10" },
        { q: "Comment dit-on « au cheval » (datif singulier) ?", c: ["equo", "equum", "equi", "eque"], r: 0, e: "Datif singulier en -o, comme domino.", f: "latin-11" }
      ]
    }
  ],
  exercices: [
    {
      titre: "Décliner amicus et donum",
      enonce: "<p>1. Décline <em>amicus, i, m.</em> (l'ami) au singulier et au pluriel, dans l'ordre du tableau.<br>2. Décline <em>donum, i, n.</em> (le cadeau) au singulier et au pluriel.<br>3. Entoure (ou écris) les formes de <em>donum</em> qui sont identiques à plusieurs cas, et explique pourquoi.</p>",
      correction: "<p>1. Singulier : amicus, amice, amicum, amici, amico, amico. Pluriel : amici, amici, amicos, amicorum, amicis, amicis.</p><p>2. Singulier : donum, donum, donum, doni, dono, dono. Pluriel : dona, dona, dona, donorum, donis, donis.</p><p>3. donum (nom., voc., acc. sg.) et dona (nom., voc., acc. pl.) : c'est la règle des neutres. Et aussi dono (dat. et abl. sg.), donis (dat. et abl. pl.), comme pour tous les noms de la 2e déclinaison.</p>"
    },
    {
      titre: "Ager, puer, liber : garder ou perdre le e ?",
      enonce: "<p>1. Décline <em>ager, agri, m.</em> au complet (singulier et pluriel).<br>2. Décline <em>puer, pueri, m.</em> au complet.<br>3. Comment sait-on, en lisant le dictionnaire, qu'un nom en -er perd ou garde son e ?<br>4. Donne le génitif pluriel et l'accusatif pluriel de <em>liber, libri, m.</em> (le livre).</p>",
      correction: "<p>1. ager, ager, agrum, agri, agro, agro ; agri, agri, agros, agrorum, agris, agris.</p><p>2. puer, puer, puerum, pueri, puero, puero ; pueri, pueri, pueros, puerorum, pueris, pueris.</p><p>3. On regarde le génitif donné par le dictionnaire : agri (le e a disparu, radical agr-) ; pueri (le e est resté, radical puer-).</p><p>4. librorum ; libros.</p>"
    },
    {
      titre: "Analyser avant de traduire",
      enonce: "<p>Pour chaque mot en gras, donne le cas, le nombre et la fonction, puis traduis la phrase.</p><p>1. <strong>Dominus</strong> <strong>servo</strong> <strong>equum</strong> dat.<br>2. <strong>Pueri</strong> <strong>templa</strong> <strong>deorum</strong> spectant.<br>3. <strong>Amici</strong> <strong>discipulorum</strong> <strong>libros</strong> legunt.<br>4. <strong>Domine</strong>, servus bonus est.</p><p><em>Vocabulaire : do, das, dat, dant : donner ; specto : regarder ; lego, legunt : lire.</em></p>",
      correction: "<p>1. Dominus : nominatif sg., sujet ; servo : datif sg., complément d'attribution ; equum : accusatif sg., COD. « Le maître donne un cheval à l'esclave. »</p><p>2. Pueri : nominatif pl., sujet (verbe au pluriel) ; templa : accusatif pl. neutre, COD ; deorum : génitif pl., complément du nom. « Les enfants regardent les temples des dieux. »</p><p>3. Amici : nominatif pl., sujet ; discipulorum : génitif pl., complément du nom ; libros : accusatif pl., COD. « Les amis des élèves lisent des livres. »</p><p>4. Domine : vocatif sg., apostrophe. « Maître, l'esclave est bon. »</p>"
    },
    {
      titre: "Accorder bonus, magnus, novus",
      enonce: "<p>1. Décline au singulier et au pluriel le groupe <em>magnum templum</em> (le grand temple).<br>2. Accorde l'adjectif entre parenthèses : a. (bonus) dominos ; b. (novus) libri <em>(nominatif)</em> ; c. (magnus) puellae <em>(nominatif)</em> ; d. (multus) dona <em>(accusatif)</em> ; e. (pulcher) rosam.<br>3. Traduis en latin : a. le bon ami (sujet) ; b. des grands champs (COD) ; c. du nouveau temple.</p>",
      correction: "<p>1. Singulier : magnum templum, magnum templum, magnum templum, magni templi, magno templo, magno templo. Pluriel : magna templa, magna templa, magna templa, magnorum templorum, magnis templis, magnis templis.</p><p>2. a. bonos dominos ; b. novi libri ; c. magnae puellae ; d. multa dona ; e. pulchram rosam.</p><p>3. a. amicus bonus ; b. magnos agros ; c. novi templi.</p>"
    },
    {
      titre: "Thème : une journée à Rome",
      enonce: "<p>Traduis en latin (attention au cas de chaque nom et à l'accord des adjectifs) :</p><p>1. Le maître regarde le grand champ.<br>2. Les esclaves donnent des cadeaux au maître.<br>3. Le fils du maître est bon.<br>4. Les élèves lisent les livres des amis.<br>5. Les temples de Rome sont nombreux et beaux.</p><p><em>Vocabulaire : filius, ii, m. : le fils ; Roma, ae, f. : Rome ; spectat / spectant ; dat / dant ; legit / legunt ; est / sunt.</em></p>",
      correction: "<p>1. Dominus magnum agrum spectat.</p><p>2. Servi dona domino dant.</p><p>3. Filius domini bonus est.</p><p>4. Discipuli libros amicorum legunt.</p><p>5. Templa Romae multa et pulchra sunt.</p><p>(L'ordre des mots peut varier : ce sont les terminaisons qui comptent.)</p>"
    }
  ]
};
