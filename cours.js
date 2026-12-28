// Syllabaire, orthographe, grammaire, conjugaison, textes.
// Étapes du syllabaire : lettres nouvelles, puis phrases à lire (pulaar | français).
const STEPS = [
    ["Les voyelles", "a e i o u", ""],
    ["m, b, t", "m b t", "Baaba am.|Mon père."],
    ["l, n, d", "l n d", "Neene am ina naata.|Ma mère entre."],
    ["s, r, k", "s r k", "Neene ina loota suka.|Mère lave l'enfant."],
    ["g, w, y", "g w y", "Gaynaako ina yara kosam.|Le berger boit du lait."],
    ["h, f, j", "h f j", "Suka ina fija.|L'enfant joue.\nSuka ina jala.|L'enfant rit.\nBaaba ina yaha.|Père s'en va."],
    ["c, p", "c p", "Cafroowo arii.|Le soignant est venu."],
    ["ɓ et ɗ", "ɓ ɗ", "Suka ina ɗaanoo.|L'enfant dort.\nToɓo ina toɓa.|La pluie tombe."],
    ["ƴ, ñ, ŋ", "ƴ ñ ŋ", "Suka ina ñaama teew.|L'enfant mange de la viande.\nÑaaku ina diwa.|L'abeille vole."],
    ["mb, nd, ng, nj", "mb nd ng nj", "Mbaalu ina ñaama huɗo.|Le mouton mange de l'herbe.\nNgelooba ina yara ndiyam.|Le chameau boit de l'eau."],
    ["Le coup de gorge '", "'", "Go'o e go'o ko ɗiɗi.|Un et un font deux.\nGaynaako ina yarna na'i.|Le berger fait boire les vaches."],
    ["Les lettres doublées", "", "Debbo ina sooda nebam.|La femme achète de l'huile.\nSukaaɓe ina njannga.|Les enfants étudient.\nPuccu ina doga.|Le cheval court.\nJannginoowo ina winnda.|L'enseignant écrit."]
];
// identifiant, partie, titre, explication, exemples (pulaar | français)
const CARDS = [
    ["o1", "orth", "b ou ɓ, d ou ɗ, y ou ƴ", "Les lettres crochues sont d'autres sons, pas une décoration. Oublier le crochet, c'est écrire un autre mot.", "baaba|père\nɓandu|corps\ndebbo|femme\nɗemngal|langue\nyitere|œil\nƴiiƴam|sang"],
    ["o2", "orth", "Voyelle courte ou longue", "Quand la voyelle dure longtemps, on l'écrit deux fois : aa, ee, ii, oo, uu.", "suka|enfant\nsuudu|case\nhoore|tête\nlaawol|chemin"],
    ["o3", "orth", "La consonne doublée", "Quand on appuie sur la consonne, on l'écrit deux fois.", "debbo|femme\npuccu|cheval\nnagge|vache\nlekki|arbre"],
    ["o4", "orth", "mb, nd, ng, nj", "Au début du mot, on écrit mb, nd, ng, nj. Au milieu, quand on entend un son appuyé, on double le n ou le m : nnd, nng, nnj, mmb.", "ndiyam|eau\nngaari|taureau\nhannde|aujourd'hui\njunngo|main\nwinndude|écrire"],
    ["o5", "orth", "ñ et ŋ", "On écrit ñ, jamais « gn ». La lettre ŋ se prononce au fond de la gorge.", "ñaamde|manger\nñiiwa|éléphant\nŋatde|mordre"],
    ["o6", "orth", "Le coup de gorge '", "L'apostrophe marque un petit arrêt de la voix entre deux voyelles.", "go'o|un\nna'i|vaches\nko'e|têtes"],
    ["o7", "orth", "c, j et g", "c se lit « tch », j se lit « dj », g est toujours dur comme dans « gare ». Le pulaar n'utilise pas q, v, x ni z.", "caangol|marigot\njango|demain\ngite|yeux"],
    ["o8", "orth", "Majuscule et ponctuation", "On met une majuscule au début de la phrase et aux noms propres. La phrase finit par un point ou un point d'interrogation.", "Baaba arii.|Père est venu.\nHol to njahat-ɗaa?|Où vas-tu ?"],
    ["g1", "gram", "Un ou plusieurs", "Au pluriel, la fin du nom change, et souvent sa première lettre aussi. Il faut apprendre chaque nom avec son pluriel.", "suudu, cuuɗi|une case, des cases\nnagge, na'i|une vache, des vaches\ndebbo, rewɓe|une femme, des femmes\ndeftere, defte|un livre, des livres"],
    ["g2", "gram", "Les classes de noms", "Le pulaar n'a pas de masculin ni de féminin. Chaque nom appartient à une classe, et un petit mot de classe le suit.", "debbo o|la femme\nrewɓe ɓe|les femmes\nnagge nge|la vache\npuccu ngu|le cheval\nsuudu ndu|la case\ndeftere nde|le livre\nlaawol ngol|le chemin\ngertogal ngal|la poule\nlekki ki|l'arbre\nmbabba ba|l'âne\nndiyam ɗam|l'eau\nna'i ɗi|les vaches\ndefte ɗe|les livres"],
    ["g3", "gram", "La première lettre qui change", "Du singulier au pluriel, certaines lettres s'échangent : f et p, h et k, s et c, w et b, r et d, y et g.", "fowru, pobbi|hyène, hyènes\nhoore, ko'e|tête, têtes\nsuudu, cuuɗi|case, cases\nwaandu, baaɗi|singe, singes\nreedu, deedi|ventre, ventres\nyitere, gite|œil, yeux"],
    ["g4", "gram", "Je, tu, il…", "Il y a deux « nous » : en compte la personne à qui l'on parle, min ne la compte pas.", "mi yahii|je suis parti\na yahii|tu es parti\no yahii|il ou elle est parti(e)\nen njahii|nous sommes partis (toi aussi)\nmin njahii|nous sommes partis (sans toi)\non njahii|vous êtes partis\nɓe njahii|ils ou elles sont partis"],
    ["g5", "gram", "Mon, ton, son…", "Le mot qui dit à qui est la chose se place après le nom.", "baaba am|mon père\ndeftere maa|ton livre\nsuudu makko|sa case\ngalle men|notre maison (à nous tous)\ngalle amen|notre maison (sans toi)\ngalle mon|votre maison\ngalle maɓɓe|leur maison"],
    ["g6", "gram", "Dire ce que c'est : ko", "Le mot ko présente une personne ou une chose, là où le français dit « est ».", "Baaba am ko demoowo.|Mon père est cultivateur.\nƊum ko deftere.|C'est un livre.\nNdiyam ko nguurndam.|L'eau, c'est la vie."],
    ["g7", "gram", "Poser une question", "La question commence par hol, suivi d'un petit mot : mo (qui), ko (quoi), to (où), no (comment).", "Hol mo arii?|Qui est venu ?\nHol ko woni ɗoo?|Qu'est-ce qu'il y a ici ?\nHol to njahat-ɗaa?|Où vas-tu ?\nHol no mbiyete-ɗaa?|Comment t'appelles-tu ?"],
    ["g8", "gram", "Dire non", "La fin du verbe change : -aani pour ce qui n'a pas eu lieu, -ataa pour ce qui n'aura pas lieu.", "Mi yahaani.|Je ne suis pas parti.\nMi yahataa.|Je n'irai pas.\nMi alaa kaalis.|Je n'ai pas d'argent."],
    ["g9", "gram", "Compter les choses et les gens", "Le nombre se place après le nom. Pour les personnes, il finit par -o.", "cuuɗi ɗiɗi|deux cases\ndefte tati|trois livres\nrewɓe ɗiɗo|deux femmes\nworɓe tato|trois hommes"],
    ["g10", "gram", "L'ordre de la phrase", "Comme en français : qui, puis l'action, puis la chose.", "Suka ina yara kosam.|L'enfant boit du lait.\nNeene ina defa maaro.|Mère cuisine du riz.\nMi soodii mburu.|J'ai acheté du pain."],
    ["g11", "gram", "Dire où", "Ces mots se placent avant le nom.", "e nder suudu|dans la case\ndow lekki|sur l'arbre\nles lekki|sous l'arbre\nsara maayo|près du fleuve\ncaggal galle|derrière la maison"]
];
// Nom du dictionnaire et mot de classe (pour l'exercice)
const CLASSES = "debbo o,gorko o,suka o,sehil o,nagge nge,naange nge,ngaari ndi,gawri ndi,leydi ndi,mboddi ndi,puccu ngu,liingu ngu,ñaaku ngu,ɓowngu ngu,suudu ndu,rawaandu ndu,ullundu ndu,fowru ndu,waandu ndu,reedu ndu,lewru ndu,hoore nde,yitere nde,deftere nde,hoodere nde,ñiire nde,gertogal ngal,koyngal ngal,ɗemngal ngal,duɗal ngal,laawol ngol,caangol ngol,ɗaɗol ngol,lekki ki,mbabba ba,mbeewa ba,ngelooba ba,ñiiwa ba,ndiyam ɗam,kosam ɗam,lamɗam ɗam,nebam ɗam,junngo ngo,wuro ngo,laana ka";
const TEXTS = [
    ["tx-galle", "Galle amen", "Notre maison", "Innde am ko Demmba.|Je m'appelle Demba.\nBaaba am ko demoowo.|Mon père est cultivateur.\nNeene am ina defa lacciri.|Ma mère cuisine du couscous.\nSehil am ina fija.|Mon ami joue.\nGalle amen ina sara maayo.|Notre maison est près du fleuve."],
    ["tx-dudal", "Duɗal", "L'école", "Hannde ko altine.|Aujourd'hui, c'est lundi.\nSukaaɓe njahii duɗal.|Les enfants sont allés à l'école.\nJannginoowo ina winnda.|L'enseignant écrit.\nSukaaɓe ina njannga.|Les enfants lisent.\nMbeɗe yiɗi jannde.|J'aime l'étude."],
    ["tx-ndunngu", "Ndunngu", "La saison des pluies", "Ndunngu arii.|La saison des pluies est arrivée.\nToɓo ina toɓa.|La pluie tombe.\nBaaba yahii ngesa.|Père est allé au champ.\nO remii gawri.|Il a cultivé du mil.\nNa'i ina ñaama huɗo.|Les vaches mangent de l'herbe."],
    ["tx-maayo", "Maayo", "Le fleuve", "Cubballo ina yaha maayo.|Le pêcheur va au fleuve.\nLaana ina dow ndiyam.|La pirogue est sur l'eau.\nO heɓii liɗɗi ɗiɗi.|Il a eu deux poissons.\nO yeeyii liɗɗi luumo.|Il a vendu les poissons au marché."]
];
const TENSES = [["done", "Fait", "L'action est faite : mi yahii, je suis parti."], ["now", "En train", "L'action se passe maintenant : mbeɗe yaha, je pars."], ["next", "À venir", "L'action viendra : mi yahat, je partirai."], ["not", "Pas fait", "L'action n'a pas eu lieu : mi yahaani."], ["never", "Ne fera pas", "L'action n'aura pas lieu : mi yahataa."]];
const PERS = [["mi", "mbeɗe", "je"], ["a", "aɗa", "tu"], ["o", "omo", "il, elle"], ["en", "eɗen", "nous (toi aussi)"], ["min", "emin", "nous (sans toi)"], ["on", "oɗon", "vous"], ["ɓe", "eɓe", "ils, elles"]];
MENUS.push(["syl", "Jokku alkule", "Syllabaire"], ["words", "Kelme", "Former des mots"], ["sent", "Konnguɗi", "Écrire des phrases"], ["orth", "Binndi", "Orthographe"], ["gram", "Celluka", "Grammaire"], ["conj", "Golle", "Conjugaison"], ["texts", "Binndanɗe", "Lire des textes"], ["note", "Kaye am", "Mon cahier"]);
