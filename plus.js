// Version 2.1 : consignes parlées, contes, dialogues, devinettes.
const SAY = [
    ["img", "Heɗo, memu natal ngal.", "Écoutez, puis touchez l'image"],
    ["read", "Janngu, memu natal ngal.", "Lisez, puis touchez l'image"],
    ["mix", "Jokkondir alkule ɗee.", "Combinez les lettres"],
    ["vow", "Janngu.", "Court ou long"],
    ["join", "Mahu helmere nde.", "Formez le mot"],
    ["sent", "Janngu konngol ngol.", "Lisez la phrase"],
    ["trace", "Rewnu feɗeendu maa e alkulal ngal.", "Suivez la lettre avec le doigt"],
    ["cnt", "Limu.", "Comptez"],
    ["add", "Ɓeydu, limu.", "Additionnez"],
    ["coin", "Limu kaalis oo.", "Comptez l'argent"],
    ["right", "Ko goonga!", "C'est juste"],
    ["wrong", "Fuɗɗito.", "Pas encore. Essayez de nouveau."],
    ["done", "Moƴƴi!", "Leçon finie"]
];
TALES.length = 0;
TALES.push({ id: "conte-puits", pl: "Wojere e Fowru", fr: "Le lièvre et l'hyène au puits", lines: [
        ["Hitaande wootere, toɓo alaa.", "Une année, il n'y eut pas de pluie."],
        ["Kulle ɗee ngasii woyndu.", "Les animaux creusèrent un puits."],
        ["Fowru saliima gollaade.", "L'hyène refusa de travailler."],
        ["Ndiyam arii. Fowru arii yarde.", "L'eau arriva. L'hyène vint boire."],
        ["Wojere wii mo: hol mo asi woyndu nduu?", "Le lièvre lui dit : qui a creusé ce puits ?"],
        ["Fowru deƴƴii.", "L'hyène se tut."],
        ["Jango mum, fowru gollii haa hiiri.", "Le lendemain, l'hyène travailla jusqu'au soir."],
        ["Kulle ɗee ndokkii ndu ndiyam.", "Alors les animaux lui donnèrent de l'eau."]
    ] }, { id: "conte-pecheur", pl: "Demmba e liingu", fr: "Demba et le poisson", lines: [
        ["Demmba ko cubballo.", "Demba est pêcheur."],
        ["Subaka, o yahii maayo.", "Un matin, il alla au fleuve."],
        ["O nanngii liingu gootu.", "Il attrapa un poisson."],
        ["Liingu wii: accu mi, mi mawna.", "Le poisson dit : laisse-moi grandir."],
        ["Demmba accii ngu.", "Demba le laissa partir."],
        ["Hitaande aroore, liɗɗi keewii e maayo.", "L'année suivante, le fleuve était plein de poissons."],
        ["Muñal ko jawdi.", "La patience est une richesse."]
    ] }, { id: "conte-vache", pl: "Nagge Kummba", fr: "La vache de Koumba", lines: [
        ["Kummba ina jogii nagge.", "Koumba a une vache."],
        ["Hannde, nagge majjii.", "Aujourd'hui, la vache s'est perdue."],
        ["Kummba ƴeewii ladde fof.", "Koumba regarda dans toute la brousse."],
        ["Sehilaaɓe mum mballii mo.", "Ses amis l'aidèrent."],
        ["Ɓe njiyii nagge les lekki.", "Ils virent la vache sous un arbre."],
        ["Kummba rokkii ɓe kosam.", "Koumba leur donna du lait."]
    ] });
const DIALOGS = [
    ["dl-marche", "maison-marche", "Luumo", "Au marché", "Jam waali?|As-tu passé la nuit en paix ?\nJam tan.|En paix seulement.\nMbeɗe yiɗi maaro.|Je voudrais du riz.\nHol no foti?|Combien ?\nKilooji ɗiɗi.|Deux kilos.\nMaaro ina heewi. Ƴeew.|Il y a beaucoup de riz. Regarde.\nIna tiiɗi, ustu seeɗa.|C'est cher, baisse un peu.\nMi ustii.|J'ai baissé le prix.\nA jaaraama.|Merci."],
    ["dl-soin", "corps-coeur", "To cafroowo", "Chez le soignant", "Hol ko muusata?|Qu'est-ce qui fait mal ?\nHoore am ina muusa.|J'ai mal à la tête.\nƁandu maa ina wuli?|As-tu de la fièvre ?\nEey, gila hanki.|Oui, depuis hier.\nJooɗo, mi ƴeewa.|Assieds-toi, que je regarde.\nA jaaraama.|Merci."],
    ["dl-ecole", "maison-ecole", "To duɗal", "À l'école", "Hol no mbiyete-ɗaa?|Comment t'appelles-tu ?\nInnde am ko Aysata.|Je m'appelle Aïssata.\nHol to njeyaa-ɗaa?|D'où viens-tu ?\nMi jeyaa ko Tessem.|Je suis de Tessem.\nAɗa yiɗi janngude?|Aimes-tu étudier ?\nEey, mbeɗe yiɗi sanne.|Oui, beaucoup.\nNaat, jooɗo.|Entre, assieds-toi."]
];
// question | français | réponse
const RIDDLES = [
    ["eau", "Ina yaha kono alaa koyɗe.", "Elle marche, mais elle n'a pas de pieds.", "ndiyam : l'eau"],
    ["soleil", "Subaka ina ara, kikiiɗe ina yaha.", "Il vient le matin, il part le soir.", "naange : le soleil"],
    ["pluie", "Ina woya kono alaa gite.", "Elle pleure, mais elle n'a pas d'yeux.", "toɓo : la pluie"]
];
MENUS.push(["cal", "Balɗe e lebbi", "Jours et mois"], ["trace", "Winndu alkule", "Tracer les lettres"], ["calc", "Limoore", "Calcul"], ["dlg", "Yeewtere", "Dialogues"], ["ridd", "Cifti", "Devinettes"]);
