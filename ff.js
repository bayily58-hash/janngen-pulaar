// Version 5.0 : pulaar ina adoo, farayse ina rewa heen. Tout texte français resté seul reçoit ici son pulaar.
const FF = {};
const FFR = [];
for (const l of `
Alphabet|Alkule
Studio|Studio
Le Studio est réservé à l'auteur.|Studio oo ko jom app oo tan jeyi.
Toutes les syllabes|Jokkule ɗee fof
Toutes|Fof
Tout|Fof
La devinette du jour|Cifti hannde
Le mot du jour|Helmere hannde
Le proverbe du jour|Tindol hannde
Voir la réponse|Yiy jaabawol ngol
Fermer|Uddu
Qui apprend ?|Hol mo janngata?
Chacun garde ses leçons, ses scores et son cahier sur ce téléphone.|Gooto kala ina mooftira janndeeji mum, poɗɗe mum e kaye mum e ngol telefoŋ.
Bilan|Ko janngaa
Ajouter un prénom|Ɓeydu innde
Ajouter|Ɓeydu
Réglages|Peewnugol
Mode nuit : non|Mbaadi jamma: alaa
Mode nuit : oui|Mbaadi jamma: eey
Petits sons : oui|Sawtooji tokosi: eey
Petits sons : non|Sawtooji tokosi: alaa
Assembler|Jokkondir
Touchez les syllabes dans l'ordre|Memu jokkule ɗee e laawol mum en
Écrire le mot|Winndu helmere nde
Avec les lettres ɓ, ɗ, ƴ, ŋ, ñ sous la main|Alkule ɓ, ɗ, ƴ, ŋ, ñ ina ɗoo
qui|hol mo
action|golle
chose|huunde
Remettre en ordre|Rewnu e laawol
Touchez les mots pour former la phrase|Memu kelme ɗee, mahu konngol ngol
Écrire mes phrases|Winndu konnguɗi am
Dans votre cahier|Nder kaye maa
Compter|Limu
De 1 à 10|1 haa 10
Additionner|Ɓeydu limooje
Jusqu'à 20|Haa 20
L'argent|Kaalis
Pièces en ouguiya (MRU)|Njamndiiji ugiyya (MRU)
S'exercer : la lettre qui manque|Ekkito: alkulal ŋakkungal
S'exercer : le pluriel|Ekkito: keewɗi
S'exercer : les classes|Ekkito: helmere rewɓere innde
S'exercer : la bonne forme|Ekkito: mbaadi golle moƴƴi
b ou ɓ, d ou ɗ, y ou ƴ|b walla ɓ, d walla ɗ, y walla ƴ
Voyelle courte ou longue|Sawto daɓɓo walla juutɗo
La consonne doublée|Alkulal laabi ɗiɗi
mb, nd, ng, nj|mb, nd, ng, nj
ñ et ŋ|ñ e ŋ
Le coup de gorge '|Alkulal '
c, j et g|c, j e g
Majuscule et ponctuation|Alkulal mawngal e toɓɓere
Un ou plusieurs|Gooto walla keewɗi
Les classes de noms|Pedɗe inɗe
La première lettre qui change|Alkulal gadanal ina wayloo
Je, tu, il…|mi, a, o…
Mon, ton, son…|am, maa, makko…
Dire ce que c'est : ko|Hollitde: ko
Poser une question|Naamnaade
Dire non|Salaade
Compter les choses et les gens|Limde kulle e yimɓe
L'ordre de la phrase|Laawol konngol
Dire où|Hollitde nokku
Fait|Gasii
En train|Ina waɗee
À venir|Ina ara
Pas fait|Waɗaani
Ne fera pas|Waɗataa
Nouveau texte|Binndol kesol
Trouver le sens|Yiytu maanaa
Un mot pulaar, quatre sens|Helmere pulaar, maanaaji nay
Trouver le mot|Yiytu helmere nde
Un sens, quatre mots pulaar|Maanaa gooto, kelme pulaar nay
La lettre qui manque|Alkulal ŋakkungal
Bien écrire b ou ɓ, d ou ɗ, y ou ƴ|Winndu no feewi b walla ɓ, d walla ɗ, y walla ƴ
Le pluriel|Keewɗi
Du singulier au pluriel|Gila gooto haa keewɗi
Le mot de classe|Helmere rewɓere innde
debbo o, nagge nge, puccu ngu…|debbo o, nagge nge, puccu ngu…
La conjugaison|Mbaadiiji golle
Choisir la bonne forme|Suɓo mbaadi moƴƴi
Écouter|Heɗo
Disponible quand au moins 4 mots auront un son|Ina udditoo so kelme 4 njogiima sawto
Salutations|Salminaango
Famille et personnes|Ɓesngu
Corps humain|Ɓandu
Animaux|Jawdi e kulle
Nature et temps qu'il fait|Ladde
Maison, village, école|Galle e wuro
Nourriture|Ñamri
Nombres|Limooje
Jours et temps|Balɗe
Mois de l'année|Lebbi hitaande
Jours et mois|Balɗe e lebbi
Verbes|Golle
Memory|Natal e helmere
Retrouvez chaque mot et son image|Yiytu helmere kala e natal mum
Mot caché|Helmere suuɗiinde
Cherchez 5 mots dans la grille|Ɗaɓɓu kelme 5 nder alkule ɗee
Course|Dogdu
Le plus de mots en 60 secondes|Kelme keewɗe nder leƴƴannde wootere
Duel|Hirondiral
Deux joueurs, un seul téléphone|Fijooɓe ɗiɗo, telefoŋ gooto
Leçon finie, suivante|Jannde gasii, ƴaaɓo yeeso
Leçon finie|Jannde gasii
Copier|Nannginu
Copier le texte|Nannginu binndol ngol
Retour|Ruttu
Écrivez un prénom.|Winndu innde.
Regardez le geste.|Ndaar no winndirtee.
Voir le geste|Hollu no winndirtee
Effacer|Momtu
Effacer le dernier|Momtu cakkitiinde ndee
Arrêter|Dartin
Vérifier|Ƴeewto
Terminer|Gasnu
Supprimer|Ittu
Toucher encore pour supprimer|Memtu ngam ittude
Voir tout le texte|Yiy binndol ngol fof
Lire page par page|Jangu hello e hello
Quitter|Yaltu
Continuer|Jokku
Suivant|Yeeso
Ouvrir|Uddit
Écrivez d'abord le mot.|Winndu helmere nde tawo.
Pas encore. Essayez de nouveau.|Wonaa tawo. Fuɗɗito.
Pas encore.|Wonaa tawo.
C'est juste.|Ko goonga.
Presque : attention aux lettres crochues ou doublées.|Seeɗa heddii: ƴeew alkule kofgalaaje ɗee walla ɗe laabi ɗiɗi.
Très bon résultat. Passez à l'étape suivante.|Moƴƴi sanne. Yah yeeso.
Refaites une série pour retenir.|Fuɗɗito ngam teskaade.
Recommencer|Fuɗɗito
Rejouer|Fijto
Autres jeux|Fijooji goɗɗi
Bonne réponse.|Jaabawol moƴƴol.
La bonne réponse est en vert.|Jaabawol moƴƴol ngol ko haako.
Les voyelles|Sawtooji
ɓ et ɗ|ɓ e ɗ
Les lettres doublées|Alkule laabi ɗiɗi
Tous les mots sont trouvés|Kelme ɗee fof njiytaama
Touchez la première lettre du mot, puis la dernière.|Memu alkulal gadanal helmere nde, refti cakkitiingal ngal.
Touchez un mot, puis son image.|Memu helmere, refti natal mum.
Touchez chaque syllabe et lisez-la à voix haute.|Memu jokkel kala, janngir ngel daande toownde.
Touchez chaque morceau pour l'entendre.|Memu taƴe kala ngam nande ɗum.
Lisez à voix haute. Quand la voyelle est écrite deux fois, elle dure plus longtemps.|Janngir daande toownde. So sawto winndaama laabi ɗiɗi, ina ɓura juutde.
Retour au chemin|Ruttu to laawol
Tout écouter|Heɗo fof
Quel organe fait circuler le sang ?|Hol tergal dognata ƴiiƴam?
Quelle partie de la plante absorbe l'eau du sol ?|Hol ko yarata ndiyam leydi e lekki?
Que devient l'eau quand elle bout ?|So ndiyam wulii, ko ɗam wontata?
Quel animal transmet le paludisme ?|Hol kulel addatngel jontinooje?
Autour de quoi la Terre tourne-t-elle ?|Hol ko leydi yiilotoo?
Qu'est-ce qui coule dans l'eau ?|Hol ko yoolotoo e ndiyam?
Quel est le mot juste ?|Hol helmere moƴƴere?
Devinettes : cherchez, puis touchez pour voir la réponse.|Cifti: ɗaɓɓu, refti memu ngam yiyde jaabawol ngol.
Tout est juste. Vous avez gagné une vache !|Fof ko goonga. A heɓii nagge!
Conte fini. Vous avez gagné une vache !|Tindol gasii. A heɓii nagge!
C'est fini.|Gasii.
Rien à réviser pour le moment.|Alaa ko fuɗɗitetee jooni.
Bilan copié.|Nannginaama.
Texte copié.|Binndol nannginaama.
Bilan copié. Collez-le dans WhatsApp.|Nannginaama. Ɗakku ɗum e WhatsApp.
Texte copié. Collez-le dans WhatsApp ou ailleurs.|Binndol nannginaama. Ɗakku ɗum e WhatsApp walla nokku goɗɗo.
Copie impossible ici.|Nannginde waawaaka ɗoo.
Impossible de lire ce son pour le moment.|Sawto oo heɗotaako jooni.
Son introuvable.|Sawto oo yiytaaka.
Finissez une première leçon pour gagner votre première vache.|Gasnu jannde adannde ngam heɓde nagge maa gadane.
Questions|Naamne
Pour vérifier ce qu'on a appris|Ngam ƴeewtaade ko janngaa
Suite|Yeeso
Avant|Caggal
Fin|Gasii
Annuler|Accu
Enregistrer|Mooftu
Corriger|Feewnit
Pulaar|Pulaar
Français|Farayse
Pluriel (facultatif)|Keewɗi (so a yiɗii)
Thème|Fedde
Enregistrer ma voix|Nanngu daande am
Importer un son|Addu sawto
Vérifié|Ƴeewtaama
C'est juste|Ko goonga
Précédent|Caggal
Sans voix|Alaa daande
À vérifier|Ina ƴeewtee
D'abord|Ko adii
Mots|Kelme
Lettres|Alkule
Sciences|Ganndal
Proverbes|Tinndi
Consignes|Yamirooje
Contes, vie, dialogues|Taali, nguurndam, yeewtere
Devinettes|Cifti
Grammaire|Celluka
Explications|Paccirgol
Syllabes|Jokkule
Menus|Dame app
Vérifiez chaque texte, puis enregistrez-le avec votre voix.|Ƴeewto binndol kala, refti nanngir ɗum daande maa.
Enregistrement en série|Nanngugol jokkondirngol
Dit, mot suivant|Haalaama, helmere rewɓere
Recommencer ce mot|Fuɗɗito helmere nde
Passer|Diw
Le micro écoute|Mikoroo oo ina heɗoo
Votre logo|Logo maa
Choisir l'image|Suɓo natal
Ajouter un mot|Ɓeydu helmere
Ajouter un conte|Ɓeydu taalol
Ajouter une phrase|Ɓeydu konngol
Ajouter un proverbe|Ɓeydu tindol
Ajouter une devinette|Ɓeydu cifti
Sauvegarde et partage|Moofturde e feccude
Sauvegarder et partager|Mooftu, feccu
Ouvrir une sauvegarde|Uddit ko mooftaa
Code du Studio|Koode Studio
Enregistré.|Mooftaama.
Son enregistré.|Sawto mooftaama.
Texte sans titre|Binndol ngol alaa tiitoonde
Aucun résultat.|Hay huunde yiytaaka.
Record|Ɓurngal
Ajouter une chanson|Ɓeydu jimol
Importer la chanson|Addu jimol ngol
Enregistrer le chanteur|Nanngu yimoowo
Refaire la chanson|Fuɗɗito jimol ngol
Écouter la chanson|Heɗo jimol ngol
Écouter le conteur|Heɗo taaloowo
Auteur ou chanteur, avec son accord écrit|Yimoowo, so o jaɓii e binndol
Ajouter un texte|Ɓeydu binndol
Chaque voyelle existe en court et en long.|Sawto kala ina waawi raɓɓiɗde, ina waawi juutde.
Choisir un verbe|Suɓo golle
Choisissez une lettre, puis suivez-la avec le doigt.|Suɓo alkulal, rewnu heen feɗeendu maa.
D'abord assemblez les syllabes, puis écrivez le mot tout seul.|Jokkondir jokkule ɗee tawo, refti winndu helmere nde aan tan.
Dix questions par série. Choisissez un exercice.|Naamne sappo laawol kala. Suɓo ekkorde.
En jaune : les lettres déjà réussies.|Ko oolɗi koo ko alkule ɗe mbaaw-ɗaa.
En jaune : les sons propres au pulaar. Point vert : lettre déjà tracée.|Ko oolɗi koo ko alkule pulaar keeriiɗe. Toɓɓere haako: alkulal diidaama.
Idées pour commencer|Miijooji fuɗɗaade
Les nombres|Limooje
On dit la dizaine, puis « e », puis l'unité.|Cappanɗe ɗee adoo, refti « e », refti ko heddii koo.
On l'entend dans :|Ina nanee e:
Phrase par phrase|Konngol e konngol
Phrases à lire|Konnguɗi janngeteeɗi
Tableau en cours de relecture : une forme peut être fausse.|Alluwal ngal ina ƴeewtee tawo: juumre ina waawi wonde heen.
Texte|Binndol
Titre|Tiitoonde
Touchez une lettre pour la voir, l'écouter et la tracer.|Memu alkulal ngam yiyde ngal, nande ngal, diidde ngal.
Tous les textes|Binndanɗe ɗee fof
Tracer cette lettre|Diidu alkulal ngal
Une phrase simple suit cet ordre :|Konngol koyngol ina jokki ngol laawol:
Écrivez des phrases ou un texte en pulaar. Vos textes restent sur cet appareil.|Winndu konnguɗi walla binndol e pulaar. Binndanɗe maa ina keddoo e ngol telefoŋ.
Ajouter un dialogue|Ɓeydu yeewtere
Ajouter un exemple|Ɓeydu yeru
Ajouter une comptine|Ɓeydu jimol sukaaɓe
Ajouter une page|Ɓeydu hello
Autres exercices|Ekkorɗe goɗɗe
Importer le récit|Addu taalol ngol
Jusqu'à 15 minutes, avec l'accord de la personne. Son nom se met avec le crayon.|Haa hojomaaji 15, so jom mum jaɓii. Innde mum ina winndiree kuɗol ngol.
Parlez, puis touchez le micro pour arrêter.|Haal, refti memu mikoroo oo ngam dartinde.
Enregistrement en cours. Parlez, puis touchez « Arrêter ».|Ina nanngee jooni. Haal, refti memu « Dartin ».
Pulaar à écrire|Pulaar ina winndee
Raconté par (facultatif, avec son accord)|Kaaluɗo (so a yiɗii, so o jaɓii)
Rien à faire ici.|Golle ngalaa ɗoo.
Réponse (pulaar : français)|Jaabawol (pulaar : farayse)
Texte français : les mêmes lignes|Farayse: diiɗi gootumɗi
Texte pulaar : une phrase par ligne|Pulaar: konngol gootol e diiɗol kala
Dites le mot une fois, puis touchez le grand bouton. Le suivant arrive tout de suite.|Haal helmere nde laawol gootol, refti memu boƴƴitirgel mawngel ngel. Rewɓere nde ara ɗoon e ɗoon.
Ce son n'a pas pu être enregistré. Réessayez.|Sawto oo waawaaka nanngeede. Fuɗɗito.
Cet appareil ne permet pas de garder des textes.|Ngol telefoŋ waawaa mooftude binndanɗe.
Cherchez la réponse.|Ɗaɓɓu jaabawol ngol.
Dire avec le tam-tam|Jimdu e mbaggu
Décrivez votre maison|Sifo galle mon
Enregistrement du son…|Sawto oo ina mooftee…
Enregistrer un conteur|Nanngu taaloowo
Refaire le récit|Fuɗɗito taalol ngol
J'ai vérifié ce tableau|Mi ƴeewtii alluwal ngal
Tableau vérifié|Alluwal ƴeewtaama
Leçon suivante|Jannde rewɓere
Leçon finie|Jannde gasii
Mots avec une lettre doublée|Kelme jogiiɗe alkulal laabi ɗiɗi
Mots à lire avec les lettres déjà vues|Kelme janngeteeɗe, alkule ganndaaɗe
Partez du point bleu.|Fuɗɗoro toɓɓere bula ndee.
Partez du point.|Fuɗɗoro toɓɓere ndee.
Présentez-vous|Hollit hoore maa
Racontez votre journée|Haalan min ñalawma maa
Quel mot entendez-vous ?|Hol helmere nan-ɗaa?
Reconnaître le mot entendu|Annditde helmere nanaande
Refaites une série pour retenir ces mots.|Fuɗɗito ngam teskaade ɗee kelme.
Révision finie|Fuɗɗitagol gasii
Toucher encore|Memtu
Touchez d'abord un mot.|Memu helmere tawo.
Tout est juste du premier coup.|Fof ko goonga e laawol gadanol.
Très bien, la lettre est tracée.|Moƴƴi, alkulal ngal diidaama.
Très bon résultat. Essayez un autre exercice.|Moƴƴi sanne. Eto ekkorde woɗnde.
Vous avez hésité|Ɗo a sikkitii
Écrivez le pulaar et le français.|Winndu pulaar e farayse.
Récit gardé.|Taalol ngol mooftaama.
L'espace de stockage est plein.|Moofturde ndee heewi.
Votre logo|Logo maa
`.trim().split("\n")) {
    const i = l.indexOf("|");
    FF[l.slice(0, i)] = l.slice(i + 1);
}
const F = (re, f) => FFR.push([re, f]);
F(/^(\d+) leçons? finies?$/, m => `Janndeeji ${m[1]} gasii`);
F(/^sur (\d+)$/, m => `e nder ${m[1]}`);
F(/^(\d+) jours? de suite$/, m => `Balɗe ${m[1]} jokkondirɗe`);
F(/^(\d+)\. (.+?)( ✓)?$/, m => FF[m[2]] && FF[m[2]] !== m[2] ? `${m[1]}. ${FF[m[2]]}${m[3] || ""}` : "");
F(/^Question (\d+) sur (\d+)\.? ?(Score :)?$/, m => `Naamnal ${m[1]} e nder ${m[2]}.${m[3] ? " Poɗɗe:" : ""}`);
F(/^C'est juste :$/, () => "Ko goonga:");
F(/^Écouter la chanson : (.*)$/, m => `Heɗo jimol ngol: ${m[1]}`);
F(/^Écouter le conteur : (.*)$/, m => `Heɗo taaloowo: ${m[1]}`);
F(/^Score :$/, () => "Poɗɗe:");
F(/^Trait (\d+) sur (\d+)$/, m => `Diiɗol ${m[1]} e nder ${m[2]}`);
F(/^(\d+) essais$/, m => `Eto ${m[1]}`);
F(/^Record : (\d+) (essais|mots)$/, m => `Ɓurngal: ${m[2] === "mots" ? "kelme" : "eto"} ${m[1]}`);
F(/^(\d+) grilles finies$/, m => `Laabi ${m[1]} gasii`);
F(/^Gagné en (\d+) essais$/, m => `A heɓii e eto ${m[1]}`);
F(/^(\d+) mots justes(, nouveau record)?$/, m => `Kelme ${m[1]} moƴƴe${m[2] ? ", ɓurngal kesal" : ""}`);
F(/^Le joueur du (haut|bas) gagne$/, m => `Pijoowo ${m[1] === "haut" ? "dow" : "les"} oo heɓii`);
F(/^sur 5$/, () => "e nder 5");
F(/^Mon troupeau : (\d+) vaches?\. Chaque.*$/, m => `Coggal am: na'i ${m[1]}. Jannde kala, taalol kala walla fijo kala ina ɓeyda nagge.`);
F(/^Quel est le pluriel \? \((.*)\)$/, () => "Hol keewɗi mum?");
F(/^Quel mot de classe suit ce nom \?$/, () => "Hol helmere rewɓere innde ndee?");
F(/^Bilan de (.*)$/, m => `Ko ${m[1]} janngi`);
F(/^Avec votre voix :$/, () => "Daande maa ina heen:");
F(/^Vérifiés par vous :$/, () => "Ko ƴeewtu-ɗaa:");
F(/^(\d+) sur (\d+)$/, m => `${m[1]} e nder ${m[2]}`);
F(/^Enregistrer en série : (\d+) sons$/, m => `Nanngu jokkondirɗe: sawtooji ${m[1]}`);
F(/^(\d+) mots?$/, m => `Kelme ${m[1]}`);
F(/^(\d+) sons gardés\..*$/, m => `Sawtooji ${m[1]} mooftaama. Hoto yejjit moofturde.`);
F(/^· raconté par (.*)$/, m => `· ko ${m[1]} haali`);
const enFF = t => { if (Object.hasOwn(FF, t))
    return FF[t] === t ? "" : FF[t]; for (const [r, f] of FFR) {
    const m = t.match(r);
    if (m)
        return f(m);
} return ""; };
function ffNode(n) {
    var _a;
    const t = n.data.trim().replace(/\s+/g, " "), p = n.parentElement;
    if (!t || !p || p.closest('[lang=ff],[lang=ar],.lx,.tr,script,style,textarea,svg,#serie'))
        return;
    const f = enFF(t);
    if (!f)
        return;
    if (p.tagName === "OPTION") {
        n.data = f + " (" + t + ")";
        return;
    }
    const prev = p.previousElementSibling;
    if (((_a = prev === null || prev === void 0 ? void 0 : prev.matches) === null || _a === void 0 ? void 0 : _a.call(prev, "[lang=ff]")) && p.tagName !== "BUTTON" && prev.tagName !== "DIV")
        return;
    const a = document.createElement("span"), b = document.createElement("small");
    a.lang = "ff";
    a.textContent = f;
    b.className = "tr";
    b.textContent = t;
    n.replaceWith(a, b);
}
function ffAll(r) { if (r.nodeType === 3)
    return ffNode(r); if (r.nodeType !== 1)
    return; const w = document.createTreeWalker(r, 4), L = []; let n; while (n = w.nextNode())
    L.push(n); L.forEach(ffNode); }
new MutationObserver(M => { for (const m of M)
    m.addedNodes.forEach(x => x.isConnected && ffAll(x)); }).observe(document.body, { childList: true, subtree: true });
