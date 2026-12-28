// Contenu de départ. Une ligne = identifiant | pulaar | pluriel | français
// Les corrections faites dans le Studio sont gardées à part et passent devant ces lignes.
const THEMES = [
    ["salut", "Salutations", "Salminaango", `
paix|jam||paix
bonjour-matin|Jam waali?||Bonjour (le matin) : as-tu passé la nuit en paix ?
bonjour-jour|Jam ñalli?||Bonjour (dans la journée)
bonsoir|Jam hiiri?||Bonsoir
reponse|Jam tan.||En paix seulement (réponse)
sante|Aɗa selli?||Es-tu en bonne santé ?
merci|A jaaraama||Merci
bienvenue|Bismilla||Bienvenue
nom-question|Hol no mbiyete-ɗaa?||Comment t'appelles-tu ?
a-demain|Haa jango||À demain
oui|eey||oui
non|alaa||non`],
    ["famille", "Famille et personnes", "Ɓesngu", `
mere|neene||mère
pere|baaba||père
femme|debbo|rewɓe|femme
homme|gorko|worɓe|homme
enfant|suka|sukaaɓe|enfant, jeune
fils|ɓiɗɗo|ɓiɓɓe|fils, fille
jumeaux|funeeɓe||jumeaux
ami|sehil|sehilaaɓe|ami
hote|koɗo|hoɓɓe|hôte, étranger
personne|neɗɗo|yimɓe|personne, être humain
enseignant|jannginoowo|jannginooɓe|enseignant
eleve|janngoowo|janngooɓe|élève
cultivateur|demoowo|remooɓe|cultivateur
berger|gaynaako|aynaaɓe|berger
pecheur|cubballo|subalɓe|pêcheur
soignant|cafroowo|safrooɓe|soignant, médecin
famille|ɓesngu||famille
nom|innde|inɗe|nom`],
    ["corps", "Corps humain", "Ɓandu", `
corps|ɓandu|ɓalli|corps
tete|hoore|ko'e|tête
oeil|yitere|gite|œil
oreille|nofru|noppi|oreille
nez|hinere|kine|nez
bouche|hunuko|kunuɗe|bouche
dent|ñiire|ñiiƴe|dent
langue|ɗemngal|ɗemɗe|langue
cou|daande|daaɗe|cou
main|junngo|juuɗe|main, bras
doigt|feɗeendu|peɗeeli|doigt
ventre|reedu|deedi|ventre
pied|koyngal|koyɗe|jambe, pied
dos|keeci||dos
coeur|ɓernde|ɓerɗe|cœur
sang|ƴiiƴam||sang
os|ƴiyal|ƴiye|os
peau|nguru|guri|peau`],
    ["animaux", "Animaux", "Jawdi e kulle", `
vache|nagge|na'i|vache
taureau|ngaari|ga'i|taureau
chevre|mbeewa|be'i|chèvre
mouton|mbaalu|baali|mouton
cheval|puccu|pucci|cheval
ane|mbabba|bamɗi|âne
chameau|ngelooba|gelooɗi|chameau
chien|rawaandu|dawaaɗi|chien
chat|ullundu|ulluɗi|chat
poule|gertogal|gertooɗe|poule
oiseau|sonndu|colli|oiseau
poisson|liingu|liɗɗi|poisson
serpent|mboddi|bolle|serpent
hyene|fowru|pobbi|hyène
lievre|wojere|bojji|lièvre
lion|mbaroodi|barooɗi|lion
elephant|ñiiwa|ñiiɓi|éléphant
singe|waandu|baaɗi|singe
abeille|ñaaku|ñaaki|abeille
moustique|ɓowngu|ɓowɗi|moustique`],
    ["nature", "Nature et temps qu'il fait", "Ladde", `
eau|ndiyam||eau
soleil|naange||soleil
lune|lewru|lebbi|lune, mois
etoile|hoodere|koode|étoile
terre|leydi|leyɗeele|terre, pays
fleuve|maayo|maaje|fleuve
marigot|caangol|caalli|marigot, ruisseau
pluie|toɓo||pluie
vent|henndu|keni|vent
feu|jaayngol||feu
arbre|lekki|leɗɗe|arbre
herbe|huɗo||herbe
feuille|haako||feuilles, verdure
racine|ɗaɗol|ɗaɗi|racine
graine|awdi||semence, graine
pierre|haayre|kaaƴe|pierre
brousse|ladde||brousse
champ|ngesa|gese|champ
saison-pluies|ndunngu||saison des pluies
saison-seche|ceeɗu||saison sèche
saison-froide|dabbunde||saison froide
froid|jaangol||froid
chaleur|nguleeki||chaleur`],
    ["maison", "Maison, village, école", "Galle e wuro", `
case|suudu|cuuɗi|case, chambre
maison|galle|galleeji|maison, concession
village|wuro|gure|village
porte|damal|dame|porte
lit|leeso|leece|lit
calebasse|horde|kore|calebasse
marche|luumo|luumooji|marché
chemin|laawol|laabi|chemin
pirogue|laana|laaɗe|pirogue
houe|jalo|jale|houe
livre|deftere|defte|livre
ecole|duɗal|duɗe|école
etude|jannde||étude, enseignement
savoir|ganndal|gannde|savoir, science
argent|kaalis||argent (monnaie)`],
    ["nourriture", "Nourriture", "Ñamri", `
repas|ñamri||nourriture
lait|kosam||lait
mil|gawri||mil
riz|maaro||riz
couscous|lacciri||couscous de mil
viande|teew||viande
sel|lamɗam||sel
huile|nebam||beurre, huile
pain|mburu||pain
the|ataaye||thé
cola|goro||noix de cola`],
    ["nombres", "Nombres", "Limooje", `
1|go'o||un (1)
2|ɗiɗi||deux (2)
3|tati||trois (3)
4|nay||quatre (4)
5|joy||cinq (5)
6|jeegom||six (6)
7|jeeɗiɗi||sept (7)
8|jeetati||huit (8)
9|jeenay||neuf (9)
10|sappo||dix (10)
20|noogaas||vingt (20)
30|cappanɗe tati||trente (30)
100|teemedere||cent (100)
1000|ujunere||mille (1000)`],
    ["jours", "Jours et temps", "Balɗe", `
lundi|altine||lundi
mardi|talaata||mardi
mercredi|alarba||mercredi
jeudi|alkamiisa||jeudi
vendredi|aljumaa||vendredi
samedi|aset||samedi
dimanche|alet||dimanche
aujourdhui|hannde||aujourd'hui
hier|hanki||hier
demain|jango||demain
maintenant|jooni||maintenant
nuit|jamma||nuit
journee|ñalawma||journée`],
    ["mois", "Mois de l'année", "Lebbi", `
janvier|siilo||janvier
fevrier|colte||février
mars|mbooy||mars
avril|seeɗto||avril
mai|duujal||mai
juin|korse||juin
juillet|morso||juillet
aout|juko||août
septembre|siilto||septembre
octobre|yarkomaa||octobre
novembre|jolal||novembre
decembre|bowte||décembre
semaine|yontere|jonte|semaine
annee|hitaande|duuɓi|année`],
    ["verbes", "Verbes", "Golle", `
manger|ñaamde||manger
boire|yarde||boire
dormir|ɗaanaade||dormir
se-reveiller|finde||se réveiller
aller|yahde||aller
venir|arde||venir
courir|dogde||courir
sasseoir|jooɗaade||s'asseoir
se-lever|ummaade||se lever
entrer|naatde||entrer
sortir|yaltude||sortir
parler|haalde||parler
entendre|nande||entendre
voir|yiyde||voir
regarder|ndaarde||regarder
lire|janngude||étudier, lire
ecrire|winndude||écrire
enseigner|jannginde||enseigner
savoir-v|anndude||savoir, connaître
comprendre|faamde||comprendre
compter|limde||compter
demander|naamnaade||demander, questionner
repondre|jaabaade||répondre
donner|rokkude||donner
aider|wallude||aider
cultiver|remde||cultiver
cuisiner|defde||cuisiner
laver|lootde||laver
acheter|soodde||acheter
vendre|yeeyde||vendre
chanter|yimde||chanter
rire|jalde||rire
pleurer|woyde||pleurer
respirer|foofde||respirer
etre-sain|sellude||être en bonne santé`]
];
// lettre | mot exemple (identifiant ci-dessus, ou pulaar=français)
const LETTERS = `a|awdi=semence
b|baaba=père
mb|mbaalu=mouton
ɓ|ɓernde=cœur
c|caangol=marigot
d|debbo=femme
nd|ndiyam=eau
ɗ|ɗemngal=langue
e|eey=oui
f|fowru=hyène
g|gorko=homme
ng|ngaari=taureau
h|hoore=tête
i|innde=nom
j|junngo=main
nj|njawdi=bélier
k|kosam=lait
l|lekki=arbre
m|maayo=fleuve
n|nagge=vache
ñ|ñiiwa=éléphant
ŋ|ŋatde=mordre
o|oo=celui-ci
p|puccu=cheval
r|rawaandu=chien
s|suudu=case
t|toɓo=pluie
u|ullundu=chat
w|wuro=village
y|yitere=œil
ƴ|ƴiiƴam=sang
'|go'o=un`;
const LESSONS = [
    { id: "corps", fr: "Le corps humain", pl: "Ɓandu neɗɗo", fig: "body", L: [
            ["Ɓernde ina dogna ƴiiƴam e nder ɓandu.", "Le cœur fait circuler le sang dans le corps."],
            ["Jofe ina ƴetta henndu so neɗɗo foofii.", "Les poumons prennent l'air quand on respire."],
            ["Gite ina njiya.", "Les yeux voient."],
            ["Noppi ina nana.", "Les oreilles entendent."],
            ["Ñiiƴe ina ƴakka ñamri.", "Les dents mordent la nourriture."],
            ["Ñamri ina yaha e reedu.", "La nourriture va dans le ventre."]
        ],
        q: ["Quel organe fait circuler le sang ?", ["ɓernde", "reedu", "hinere"]] },
    { id: "plante", fr: "La plante", pl: "Lekki", fig: "plant", L: [
            ["Ɗaɗi ina njara ndiyam e nder leydi.", "Les racines boivent l'eau dans le sol."],
            ["Haako ina jaɓa naange.", "Les feuilles reçoivent le soleil."],
            ["Awdi ina fuɗa so heɓii ndiyam.", "La graine germe si elle reçoit de l'eau."],
            ["Lekki ina rokka ɓiɓɓe.", "L'arbre donne des fruits."]
        ],
        q: ["Quelle partie de la plante absorbe l'eau du sol ?", ["ɗaɗi", "haako", "ɓiɓɓe"]] },
    { id: "eau", fr: "L'eau et ses états", pl: "Ndiyam", L: [
            ["Ndiyam ko nguurndam.", "L'eau, c'est la vie."],
            ["Naange ina wulna ndiyam.", "Le soleil chauffe l'eau."],
            ["So ndiyam wulii, ɗam wontat cuurki.", "Quand l'eau bout, elle devient vapeur."],
            ["So ndiyam ɓuuɓii no feewi, ɗam wontat galaas.", "Quand l'eau devient très froide, elle devient glace."]
        ],
        q: ["Que devient l'eau quand elle bout ?", ["cuurki", "galaas", "leydi"]] },
    { id: "hygiene", fr: "Hygiène et paludisme", pl: "Laaɓal e cellal", L: [
            ["Lootu juuɗe maa hade maa ñaamde.", "Lave-toi les mains avant de manger."],
            ["Yaru ndiyam laaɓɗam.", "Bois de l'eau propre."],
            ["Ɓowngu ina addana neɗɗo jontinooje.", "Le moustique transmet le paludisme à l'homme."],
            ["Ɗaano e nder arkille.", "Dors sous une moustiquaire."],
            ["So a sellaani, yah to cafroowo.", "Si tu es malade, va chez un soignant."]
        ],
        q: ["Quel animal transmet le paludisme ?", ["ɓowngu", "ñaaku", "rawaandu"]] },
    { id: "ciel", fr: "Soleil, Terre et Lune", pl: "Naange, leydi e lewru", L: [
            ["Naange ina rokka annoore e nguleeki.", "Le Soleil donne la lumière et la chaleur."],
            ["Leydi ina yiiloo naange.", "La Terre tourne autour du Soleil."],
            ["Lewru ina yiiloo leydi.", "La Lune tourne autour de la Terre."],
            ["Naange ko hoodere mawnde.", "Le Soleil est une grande étoile."]
        ],
        q: ["Autour de quoi la Terre tourne-t-elle ?", ["naange", "lewru", "maayo"]] },
    { id: "matiere", fr: "Lourd, léger, flotter", pl: "Teddeendi", L: [
            ["Haayre ina teddi.", "La pierre est lourde."],
            ["Haako ina hoyi.", "La feuille est légère."],
            ["Haayre ina yoola e ndiyam.", "La pierre coule dans l'eau."],
            ["Laana ina wuuwa dow ndiyam.", "La pirogue flotte sur l'eau."]
        ],
        q: ["Qu'est-ce qui coule dans l'eau ?", ["haayre", "haako", "laana"]] }
];
const PROVERBS = [
    ["neddo", "Neɗɗo ko bandum.", "L'être humain, c'est son prochain : personne ne vit seul."],
    ["munal", "Muñal defat haayre.", "La patience cuit la pierre : avec le temps, on vient à bout de tout."],
    ["leggal", "Leggal ina ɓooya e ndiyam, kono wontataa nooro.", "Un bois peut rester longtemps dans l'eau, il ne devient pas crocodile : on reste qui on est."]
];
const TALES = [
    { id: "conte-puits", pl: "Wojere e Fowru", fr: "Le lièvre et l'hyène au puits", lines: [
            ["", "Une année de grande sécheresse, les animaux creusèrent un puits ensemble."],
            ["", "Seule l'hyène refusa de travailler. « Je suis trop forte pour creuser », dit-elle."],
            ["", "Quand l'eau arriva, l'hyène fut la première à venir boire."],
            ["", "Le lièvre était assis au bord. « Bois, dit-il, mais réponds d'abord : quel est le nom de chacun de ceux qui ont creusé ? »"],
            ["", "L'hyène n'en connaissait aucun, car elle n'était jamais venue."],
            ["", "Le lendemain, elle prit la houe et agrandit le puits jusqu'au soir."],
            ["", "Alors tous l'appelèrent par son nom et lui tendirent la calebasse."]
        ] }
];
// Textes des menus : ils se corrigent aussi dans le Studio.
const MENUS = [
    ["home", "Jaɓɓorgo", "Accueil"], ["read", "Janngu", "Lire"], ["dict", "Saggitorde", "Dictionnaire"],
    ["sci", "Ganndal", "Sciences"], ["tale", "Taali", "Contes"],
    ["letters", "Alkule", "Alphabet"], ["ex", "Ekkorɗe", "Exercices"], ["prov", "Tinndi", "Proverbes"], ["tales", "Taali", "Contes"]
];
