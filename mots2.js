// Version 9.0 : mots ajoutés. identifiant|pulaar|pluriel|français|anglais|lecture|espagnol|italien|arabe
// Un signe « = » devant un nom de thème : on complète un thème qui existe déjà.
const NEW9 = new Set();
`
@=famille
grandparent|taane|taaniraaɓe|grand-père, grand-mère|grandparent|grènnd-pè-reunt|el abuelo|il nonno|جَدّ
oncle|kaaw|kaawiraaɓe|oncle (frère de la mère)|uncle|on-keul|el tío|lo zio|خَال
tante|gogo|gogiraaɓe|tante (sœur du père)|aunt|annt|la tía|la zia|عَمَّة
grandfrere|mawniraaɗo|mawniraaɓe|grand frère, grande sœur|older brother|ol-deur bro-dheur|el hermano mayor|il fratello maggiore|أَخٌ كَبِير
petitfrere|miñiraaɗo|miñiraaɓe|petit frère, petite sœur|younger brother|yon-gueur bro-dheur|el hermano menor|il fratello minore|أَخٌ صَغِير
aine|afo||premier enfant, aîné|first child|feurst tchaïld|el primogénito|il primogenito|بِكْر
cadet|kodda|koddaaji|dernier enfant, cadet|last child|last tchaïld|el benjamín|l'ultimogenito|آخِرُ العُنْقُود
mari|jom galle||mari, chef de famille|husband|heuz-beund|el marido|il marito|زَوْج
epouse|jom suudu||épouse|wife|waïf|la esposa|la moglie|زَوْجَة
vieux|nayeejo|nayeeɓe|personne âgée|elderly person|èl-deur-li peur-seun|el anciano|l'anziano|شَيْخ
voisin|koddiiɗo|hoddiiɓe|voisin|neighbour|néï-beur|el vecino|il vicino|جَار
fille|mboomri||jeune fille|young girl|yong gueurl|la muchacha|la ragazza|فَتَاة
@metiers|Métiers|Golle yimɓe
forgeron|baylo|wayluɓe|forgeron|blacksmith|blak-smith|el herrero|il fabbro|حَدَّاد
tisserand|maabo|maabuɓe|tisserand|weaver|wi-veur|el tejedor|il tessitore|نَسَّاج
griot|gawlo|awluɓe|griot|griot|gri-o|el griot|il griot|مَدَّاح
cordonnier|sakke|sakkeeɓe|cordonnier|shoemaker|chou-méï-keur|el zapatero|il calzolaio|إِسْكَاف
boisselier|labbo|lawɓe|artisan du bois|woodworker|woud-weur-keur|el carpintero|il falegname|نَجَّار
chasseur|baañoowo|waañooɓe|chasseur|hunter|honn-teur|el cazador|il cacciatore|صَيَّادُ البَرّ
cuisinier|defoowo|defooɓe|cuisinier|cook|kouk|el cocinero|il cuoco|طَبَّاخ
couturier|ñootoowo|ñootooɓe|couturier|tailor|téï-leur|el sastre|il sarto|خَيَّاط
vendeur|jeeyoowo|yeeyooɓe|vendeur|seller|sè-leur|el vendedor|il venditore|بَائِع
acheteur|coodoowo|soodooɓe|acheteur|buyer|baï-eur|el comprador|il compratore|مُشْتَرٍ
chanteur|jimoowo|yimooɓe|chanteur|singer|sing-eur|el cantante|il cantante|مُغَنٍّ
ecrivain|binndoowo|winndooɓe|écrivain|writer|raï-teur|el escritor|lo scrittore|كَاتِب
travailleur|golloowo|gollooɓe|travailleur|worker|weur-keur|el trabajador|il lavoratore|عَامِل
juge|ñaawoowo|ñaawooɓe|juge|judge|djeudj|el juez|il giudice|قَاضٍ
marabout|ceerno|seernaaɓe|marabout, maître|religious teacher|ri-li-djeuss ti-tcheur|el maestro religioso|il maestro religioso|شَيْخُ دِين
disciple|almuudo|almuɓɓe|élève d'école coranique|student|styou-deunt|el discípulo|il discepolo|طَالِب
chef|hooreejo|hooreeɓe|chef, dirigeant|leader|li-deur|el jefe|il capo|رَئِيس
@=corps
front|tiinde|tiiɗe|front|forehead|for-hèd|la frente|la fronte|جَبِين
cheveux|sukunndu|cukuli|cheveux|hair|hèr|el pelo|i capelli|شَعْر
barbe|waare||barbe|beard|bird|la barba|la barba|لِحْيَة
levre|tonndu|toni|lèvre|lip|lip|el labio|il labbro|شَفَة
gorge|goddol||gorge|throat|thro-out|la garganta|la gola|حَلْق
epaule|walabo|balabe|épaule|shoulder|chol-deur|el hombro|la spalla|كَتِف
genou|hofru|koppi|genou|knee|nii|la rodilla|il ginocchio|رُكْبَة
cuisse|asangal||cuisse|thigh|thaï|el muslo|la coscia|فَخِذ
ongle|segene|cegeneeji|ongle|nail|néïl|la uña|l'unghia|ظُفْر
poitrine|becce||poitrine|chest|tchèst|el pecho|il petto|صَدْر
foie|heeñere|keeñe|foie|liver|li-veur|el hígado|il fegato|كَبِد
poumons|jofe||poumons|lungs|longz|los pulmones|i polmoni|رِئَة
larme|gonngol|gonɗi|larme|tear|tir|la lágrima|la lacrima|دَمْعَة
sueur|warñeende||sueur|sweat|swèt|el sudor|il sudore|عَرَق
voix|daande||voix|voice|voïss|la voz|la voce|صَوْت
talon|teppere|teppe|talon|heel|hiil|el talón|il tallone|كَعْب
@=animaux
veau|ñalel|ñalbi|veau|calf|kaf|el ternero|il vitello|عِجْل
belier|njawdi||bélier|ram|ram|el carnero|il montone|كَبْش
coq|ngori||coq|rooster|rou-steur|el gallo|il gallo|دِيك
crocodile|nooro|noodi|crocodile|crocodile|kro-ko-daïl|el cocodrilo|il coccodrillo|تِمْسَاح
hippopotame|ngabu|gabi|hippopotame|hippopotamus|hi-po-po-ta-meus|el hipopótamo|l'ippopotamo|فَرَسُ النَّهْر
lamantin|liwoogu|liwooji|lamantin|manatee|ma-na-tii|el manatí|il lamantino|خَرُوفُ البَحْر
souris|doomburu|doombi|souris|mouse|mawss|el ratón|il topo|فَأْر
grenouille|faaburu|paaɓi|grenouille, crapaud|frog|frog|la rana|la rana|ضِفْدَع
tortue|heende|keeni|tortue|tortoise|tor-teuss|la tortuga|la tartaruga|سُلَحْفَاة
gazelle|lella|lelli|gazelle|gazelle|gueu-zèl|la gacela|la gazzella|غَزَال
pigeon|foondu||pigeon, tourterelle|pigeon|pi-djeun|la paloma|il piccione|حَمَامَة
vautour|dutal|dute|vautour|vulture|vol-tcheur|el buitre|l'avvoltoio|نَسْر
pintade|jaawngal|jaawle|pintade|guinea fowl|gui-ni fawl|la pintada|la faraona|دَجَاجٌ حَبَشِيّ
scorpion|yaare|jahe|scorpion|scorpion|skor-pi-eun|el escorpión|lo scorpione|عَقْرَب
fourmi|ñuuñu|ñuuñi|fourmi|ant|ènnt|la hormiga|la formica|نَمْلَة
mouche|mbuubu|buubi|mouche|fly|flaï|la mosca|la mosca|ذُبَابَة
lezard|fallaandu|pallaaɗi|lézard|lizard|li-zeurd|el lagarto|la lucertola|سِحْلِيَّة
ver|ngilngu|gilɗi|ver|worm|weurm|el gusano|il verme|دُودَة
queue|laaci||queue|tail|téïl|la cola|la coda|ذَيْل
corne|allaadu|gallaaɗi|corne|horn|horn|el cuerno|il corno|قَرْن
oeuf|ɓoccoonde|ɓoccooɗe|œuf|egg|ègg|el huevo|l'uovo|بَيْضَة
plume|leeɓol|leeɓi|poil, plume|feather|fè-dheur|la pluma|la piuma|رِيشَة
aile|wibjo|bibje|aile|wing|wing|el ala|l'ala|جَنَاح
nid|sabbundu|cabbuli|nid|nest|nèst|el nido|il nido|عُشّ
troupeau|coggal||troupeau|herd|heurd|el rebaño|il gregge|قَطِيع
@=nature
ciel|asamaan||ciel|sky|skaï|el cielo|il cielo|سَمَاء
nuage|duulal|duule|nuage|cloud|klawd|la nube|la nuvola|سَحَاب
tonnerre|digaango||tonnerre|thunder|thonn-deur|el trueno|il tuono|رَعْد
arcenciel|timtimol||arc-en-ciel|rainbow|réïn-bo|el arcoíris|l'arcobaleno|قَوْسُ قُزَح
sable|njaareendi||sable|sand|sènnd|la arena|la sabbia|رَمْل
boue|loopal||boue|mud|mod|el barro|il fango|طِين
fumee|cuurki||fumée|smoke|smo-ouk|el humo|il fumo|دُخَان
cendre|ndoondi||cendre|ash|ach|la ceniza|la cenere|رَمَاد
ombre|mbeelu||ombre|shadow|cha-do|la sombra|l'ombra|ظِلّ
lumiere|annoore||lumière|light|laït|la luz|la luce|نُور
obscurite|niɓɓere||obscurité|darkness|dark-neuss|la oscuridad|il buio|ظَلَام
montagne|waamnde|baamle|montagne|mountain|mawn-teun|la montaña|la montagna|جَبَل
ile|duunde|duuɗe|île|island|aï-leund|la isla|l'isola|جَزِيرَة
puits|woyndu|boyli|puits|well|wèl|el pozo|il pozzo|بِئْر
lac|weendu|beeli|mare, lac|lake|léïk|el lago|il lago|بُحَيْرَة
mer|geec||mer|sea|sii|el mar|il mare|بَحْر
fleur|piindi||fleur|flower|flaw-eur|la flor|il fiore|زَهْرَة
branche|caltol|calti|branche|branch|brannch|la rama|il ramo|غُصْن
baobab|ɓokki|ɓowɗe|baobab|baobab|béï-o-bab|el baobab|il baobab|بَاوْبَاب
epine|gi'al|gi'e|épine|thorn|thorn|la espina|la spina|شَوْكَة
waalo|waalo||terre inondée par le fleuve|flooded land|flo-did lènnd|la tierra inundada|la terra inondata|أَرْضٌ مَغْمُورَة
jeeri|jeeri||terre haute, non inondée|dry land|draï lènnd|la tierra seca|la terra asciutta|أَرْضٌ جَافَّة
est|fuɗnaange||est|east|iist|el este|l'est|شَرْق
ouest|hirnaange||ouest|west|wèst|el oeste|l'ovest|غَرْب
nord|rewo||nord|north|north|el norte|il nord|شَمَال
sud|worgo||sud|south|sawth|el sur|il sud|جَنُوب
monde|aduna||monde|world|weurld|el mundo|il mondo|عَالَم
@=maison
chaise|jooɗorgal|jooɗorɗe|chaise|chair|tchèr|la silla|la sedia|كُرْسِيّ
fenetre|henorde|kenorɗe|fenêtre|window|winn-do|la ventana|la finestra|نَافِذَة
cle|caabi||clé|key|kii|la llave|la chiave|مِفْتَاح
mur|ɓalal|ɓale|mur|wall|wol|la pared|il muro|جِدَار
cour|dingiral||cour, place|yard|yard|el patio|il cortile|سَاحَة
natte|daago|daage|natte|mat|mat|la estera|la stuoia|حَصِير
couverture|suddaare|cuddaaje|couverture|blanket|blènn-kit|la manta|la coperta|غِطَاء
lampe|lampa||lampe|lamp|lèmmp|la lámpara|la lampada|مِصْبَاح
marmite|barma||marmite|pot|pot|la olla|la pentola|قِدْر
cuillere|kuddu|kudduuji|cuillère|spoon|spounn|la cuchara|il cucchiaio|مِلْعَقَة
couteau|paaka|paakaaji|couteau|knife|naïf|el cuchillo|il coltello|سِكِّين
mortier|wowru|bobi|mortier|mortar|mor-teur|el mortero|il mortaio|هَاوَن
pilon|unndugal|unnduɗe|pilon|pestle|pè-seul|la mano de mortero|il pestello|مِدَقَّة
canari|loonde|looɗe|canari (jarre à eau)|water jar|wo-teur djar|el cántaro|la giara|جَرَّة
corde|ɓoggol|ɓoggi|corde|rope|ro-oup|la cuerda|la corda|حَبْل
hache|jambere|jambeeje|hache|axe|aks|el hacha|l'ascia|فَأْس
aiguille|meselal|mesele|aiguille|needle|nii-deul|la aguja|l'ago|إِبْرَة
fil|gaarawol|gaaraaji|fil|thread|thrèd|el hilo|il filo|خَيْط
balai|pittirgal|pittirɗe|balai|broom|broum|la escoba|la scopa|مِكْنَسَة
savon|saabunnde||savon|soap|so-oup|el jabón|il sapone|صَابُون
miroir|daarorgal|daarorɗe|miroir|mirror|mi-reur|el espejo|lo specchio|مِرْآة
grenier|faawru|paabi|grenier|granary|gra-neu-ri|el granero|il granaio|مَخْزَنُ حُبُوب
hangar|caali|caaleeji|hangar, abri|shelter|chèl-teur|el cobertizo|la tettoia|سَقِيفَة
telephone|telefoŋ||téléphone|telephone|tè-leu-fo-oun|el teléfono|il telefono|هَاتِف
radio|rajo|rajooji|radio|radio|réï-dio|la radio|la radio|مِذْيَاع
voiture|oto|otooji|voiture|car|kar|el coche|la macchina|سَيَّارَة
velo|welo|welooji|vélo|bicycle|baï-si-keul|la bicicleta|la bicicletta|دَرَّاجَة
@ecrit|École et écriture|Jannde e binndol
stylo|binndirgal|binndirɗe|stylo|pen|pènn|el bolígrafo|la penna|قَلَم
cahier|kaye|kayeeji|cahier|notebook|no-out-bouk|el cuaderno|il quaderno|دَفْتَر
papier|ɗerewol|ɗereeji|feuille de papier|paper|péï-peur|el papel|la carta|وَرَق
lettre|ɓataake|ɓataakeeji|lettre, message|letter|lè-teur|la carta|la lettera|رِسَالَة
alphabet|alkulal|alkule|lettre de l'alphabet|letter|lè-teur|la letra|la lettera|حَرْف
mot|helmere|kelme|mot|word|weurd|la palabra|la parola|كَلِمَة
phrase|konngol|konnguɗi|phrase, parole|sentence|sènn-teunss|la frase|la frase|جُمْلَة
question|naamnal|naamne|question|question|kwès-tcheun|la pregunta|la domanda|سُؤَال
reponse|jaabawol||réponse|answer|ann-seur|la respuesta|la risposta|جَوَاب
journal|jaaynde|jaayɗe|journal|newspaper|nyouz-péï-peur|el periódico|il giornale|جَرِيدَة
planchette|alluwal|alluuje|planchette coranique|writing board|raï-ting bord|la tablilla|la tavoletta|لَوْح
encre|ndaha||encre|ink|ink|la tinta|l'inchiostro|حِبْر
langue|ɗemngal|ɗemɗe|langue parlée|language|lènn-gwidj|el idioma|la lingua|لُغَة
@=nourriture
sucre|suukara||sucre|sugar|chou-gueur|el azúcar|lo zucchero|سُكَّر
miel|njuumri||miel|honey|ho-ni|la miel|il miele|عَسَل
laitfrais|ɓiraaɗam||lait frais|fresh milk|frèch milk|la leche fresca|il latte fresco|لَبَنٌ طَازَج
farine|conndi||farine|flour|flaw-eur|la harina|la farina|دَقِيق
bouillie|gosi||bouillie|porridge|po-ridj|las gachas|la pappa|عَصِيدَة
mais|makka||maïs|maize|méïz|el maíz|il mais|ذُرَة
haricot|ñebbe||haricots niébé|beans|biinnz|los frijoles|i fagioli|لُوبِيَا
arachide|gerte||arachides|peanuts|pii-notss|los cacahuetes|le arachidi|فُولٌ سُودَانِيّ
patate|pataas||patate douce|sweet potato|swiit po-téï-to|la batata|la patata dolce|بَطَاطَا
tomate|tamaate||tomate|tomato|to-ma-to|el tomate|il pomodoro|طَمَاطِم
citron|limoŋ||citron|lemon|lè-meun|el limón|il limone|لَيْمُون
datte|tamarowre|tamarooje|datte|date|déït|el dátil|il dattero|تَمْر
pasteque|dende||pastèque|watermelon|wo-teur-mè-leun|la sandía|l'anguria|بِطِّيخ
fruit|ɓiɓɓe leɗɗe||fruits|fruit|frout|la fruta|la frutta|فَاكِهَة
cafe|kafe||café|coffee|ko-fi|el café|il caffè|قَهْوَة
matin|kacitaari||petit déjeuner|breakfast|brèk-feust|el desayuno|la colazione|فَطُور
midi|bottaari||déjeuner|lunch|lonntch|el almuerzo|il pranzo|غَدَاء
soir|hiraande||dîner|dinner|di-neur|la cena|la cena|عَشَاء
faim|heege||faim|hunger|honn-gueur|el hambre|la fame|جُوع
soif|ɗomka||soif|thirst|theurst|la sed|la sete|عَطَش
@habits|Vêtements et parures|Comci e cuɗaari
habit|comcol|comci|habit|clothes|klo-oudhz|la ropa|il vestito|ثَوْب
boubou|dolokke|dolokkeeji|boubou|robe|ro-oub|la túnica|la tunica|قَمِيص
pantalon|tuuba|tuubaaji|pantalon|trousers|traw-zeurz|el pantalón|i pantaloni|سِرْوَال
bonnet|kufne|kufneeji|bonnet, chapeau|hat|hat|el gorro|il berretto|قُبَّعَة
turban|meetelol|meeteli|turban|turban|teur-beunn|el turbante|il turbante|عِمَامَة
pagne|wudere|gude|pagne|wrap skirt|rap skeurt|la tela de falda|il pareo|إِزَار
foulard|musuuro||foulard|scarf|skarf|el pañuelo|il foulard|مِنْدِيل
chaussure|faɗo|paɗe|chaussure|shoe|chou|el zapato|la scarpa|حِذَاء
poche|jeyba||poche|pocket|po-kit|el bolsillo|la tasca|جَيْب
tissu|bagi||tissu|cloth|kloth|la tela|la stoffa|قُمَاش
coton|hottollo||coton|cotton|ko-teun|el algodón|il cotone|قُطْن
collier|cakka|cakkaaji|collier|necklace|nèk-leuss|el collar|la collana|قِلَادَة
bracelet|jawo|jawe|bracelet|bracelet|bréïss-leut|la pulsera|il braccialetto|سِوَار
or|kaŋŋe||or|gold|go-ould|el oro|l'oro|ذَهَب
@societe|Vie en société|Nguurndam renndo
pays|leydi|leyɗeele|pays|country|konn-tri|el país|il paese|بَلَد
lieu|nokku|nokkuuji|lieu, endroit|place|pléïss|el lugar|il luogo|مَكَان
hopital|safrirdu|cafrirɗe|hôpital, dispensaire|hospital|hos-pi-teul|el hospital|l'ospedale|مُسْتَشْفَى
medicament|safaara||médicament|medicine|mè-di-seun|la medicina|la medicina|دَوَاء
maladie|rafi|rafiiji|maladie|disease|di-ziiz|la enfermedad|la malattia|مَرَض
sante|cellal||santé|health|hèlth|la salud|la salute|صِحَّة
reunion|batu|batuuji|réunion|meeting|mii-ting|la reunión|la riunione|اِجْتِمَاع
association|fedde|pelle|association|association|a-so-si-éï-cheun|la asociación|l'associazione|جَمْعِيَّة
travail|golle||travail|work|weurk|el trabajo|il lavoro|عَمَل
loi|sariya|sariyaaji|loi|law|loo|la ley|la legge|قَانُون
guerre|wolde|bolɗe|guerre|war|wor|la guerra|la guerra|حَرْب
verite|goonga||vérité|truth|trouth|la verdad|la verità|حَقِيقَة
mensonge|fenaande|penaale|mensonge|lie|laï|la mentira|la bugia|كَذِب
culture|pinal||culture|culture|kol-tcheur|la cultura|la cultura|ثَقَافَة
progres|ɓamtaare||développement, progrès|development|di-vè-lop-meunt|el desarrollo|lo sviluppo|تَنْمِيَة
richesse|ngalu||richesse|wealth|wèlth|la riqueza|la ricchezza|ثَرْوَة
pauvrete|baasal||pauvreté|poverty|po-veur-ti|la pobreza|la povertà|فَقْر
force|doole||force|strength|strènngth|la fuerza|la forza|قُوَّة
amitie|sehilaagal||amitié|friendship|frènd-chip|la amistad|l'amicizia|صَدَاقَة
peur|kulol||peur|fear|fir|el miedo|la paura|خَوْف
patience|muñal||patience|patience|péï-cheunss|la paciencia|la pazienza|صَبْر
honte|gacce||honte|shame|chéïm|la vergüenza|la vergogna|عَيْب
esprit|hakkille||esprit, intelligence|mind|maïnd|la mente|la mente|عَقْل
education|nehdi||éducation|upbringing|op-brinn-ging|la educación|l'educazione|تَرْبِيَة
prix|coggu||prix|price|praïss|el precio|il prezzo|ثَمَن
commerce|njulaagu||commerce|trade|tréïd|el comercio|il commercio|تِجَارَة
dette|ñamaande|ñamaale|dette|debt|dèt|la deuda|il debito|دَيْن
cadeau|dokkal|dokke|cadeau, don|gift|guift|el regalo|il regalo|هَدِيَّة
histoire|daartol|daarti|histoire|history|his-tri|la historia|la storia|تَارِيخ
voyage|ɗannal||voyage|journey|djeur-ni|el viaje|il viaggio|سَفَر
jeu|fijo||jeu|game|guéïm|el juego|il gioco|لَعِب
chant|jimol|jimɗi|chant|song|song|la canción|la canzone|أُغْنِيَة
tambour|mbaggu|baggi|tambour|drum|drom|el tambor|il tamburo|طَبْل
luth|hoddu||luth peul|lute|lout|el laúd|il liuto|عُود
@temps|Moments et durées|Sahaaji
matin|subaka||matin|morning|mor-ning|la mañana|la mattina|صَبَاح
soir|kikiiɗe||après-midi, soir|evening|iv-ning|la tarde|la sera|مَسَاء
heure|waktu|waktuuji|heure|hour|aw-eur|la hora|l'ora|سَاعَة
minute|hojom|hojomaaji|minute|minute|mi-nit|el minuto|il minuto|دَقِيقَة
moment|sahaa|sahaaji|moment|moment|mo-meunt|el momento|il momento|وَقْت
avanthier|hecci-hanki||avant-hier|the day before yesterday|dheu déï bi-for yès-teur-déï|anteayer|l'altro ieri|أَوَّلَ أَمْس
apresdemain|faɗɗi-jango||après-demain|the day after tomorrow|dheu déï af-teur tou-mo-ro|pasado mañana|dopodomani|بَعْدَ غَد
toujours|sahaa kala||toujours|always|ol-wéïz|siempre|sempre|دَائِمًا
jamais|abada||jamais|never|nè-veur|nunca|mai|أَبَدًا
tot|law||tôt|early|eur-li|temprano|presto|بَاكِرًا
debut|fuɗɗoode||début|beginning|bi-gui-ning|el comienzo|l'inizio|بِدَايَة
fin|gasirde||fin|end|ènnd|el fin|la fine|نِهَايَة
andernier|rowani||l'année dernière|last year|last yir|el año pasado|l'anno scorso|العَامَ المَاضِي
siecle|teeminannde|teeminanɗe|siècle|century|sènn-tcheu-ri|el siglo|il secolo|قَرْن
@=nombres
11|sappo e go'o||onze (11)|eleven|i-lè-veun|once|undici|أَحَدَ عَشَر
12|sappo e ɗiɗi||douze (12)|twelve|twèlv|doce|dodici|اِثْنَا عَشَر
15|sappo e joy||quinze (15)|fifteen|fif-tiinn|quince|quindici|خَمْسَةَ عَشَر
40|cappanɗe nay||quarante (40)|forty|for-ti|cuarenta|quaranta|أَرْبَعُون
50|cappanɗe joy||cinquante (50)|fifty|fif-ti|cincuenta|cinquanta|خَمْسُون
60|cappanɗe jeegom||soixante (60)|sixty|siks-ti|sesenta|sessanta|سِتُّون
70|cappanɗe jeeɗiɗi||soixante-dix (70)|seventy|sè-veunn-ti|setenta|settanta|سَبْعُون
80|cappanɗe jeetati||quatre-vingts (80)|eighty|éï-ti|ochenta|ottanta|ثَمَانُون
90|cappanɗe jeenay||quatre-vingt-dix (90)|ninety|naïnn-ti|noventa|novanta|تِسْعُون
200|teemedde ɗiɗi||deux cents (200)|two hundred|tou honn-dreud|doscientos|duecento|مِائَتَان
premier|gadano||premier|first|feurst|primero|primo|أَوَّل
deuxieme|ɗiɗaɓo||deuxième|second|sè-keund|segundo|secondo|ثَانٍ
troisieme|tataɓo||troisième|third|theurd|tercero|terzo|ثَالِث
dernier|cakkitiiɗo||dernier|last|last|último|ultimo|أَخِير
moitie|feccere||moitié|half|haf|la mitad|la metà|نِصْف
@religion|Religion|Diine
dieu|Alla||Dieu|God|god|Dios|Dio|الله
prophete|nelaaɗo|nelaaɓe|prophète, envoyé|prophet|pro-fit|el profeta|il profeta|نَبِيّ
coran|Quraana||Coran|Quran|ko-rann|el Corán|il Corano|قُرْآن
priere|juulde||prière|prayer|prèr|la oración|la preghiera|صَلَاة
mosquee|jumaa|jumaaji|mosquée|mosque|mosk|la mezquita|la moschea|مَسْجِد
ablution|salligi||ablution|ablution|a-blou-cheun|la ablución|l'abluzione|وُضُوء
jeune|hoorde||jeûne|fasting|fas-ting|el ayuno|il digiuno|صَوْم
aumone|sadak||aumône|charity|tcha-ri-ti|la limosna|l'elemosina|صَدَقَة
invocation|duwaawu|duwaawuuji|invocation, prière pour quelqu'un|supplication|so-pli-kéï-cheun|la súplica|la supplica|دُعَاء
benediction|barke||bénédiction|blessing|blè-sing|la bendición|la benedizione|بَرَكَة
paradis|aljanna||paradis|paradise|pa-reu-daïss|el paraíso|il paradiso|جَنَّة
foi|goonɗinal||foi|faith|féïth|la fe|la fede|إِيمَان
musulman|juulɗo|juulɓe|musulman|Muslim|mouz-lim|el musulmán|il musulmano|مُسْلِم
muezzin|noddinoowo|noddinooɓe|muezzin|muezzin|mou-è-zinn|el almuédano|il muezzin|مُؤَذِّن
@etats|Comment c'est|No wayi
grand|mawnude||être grand|to be big|tou bi big|ser grande|essere grande|كَبُرَ
petit|famɗude||être petit|to be small|tou bi smol|ser pequeño|essere piccolo|صَغُرَ
long|juutde||être long|to be long|tou bi long|ser largo|essere lungo|طَالَ
court|raɓɓiɗde||être court|to be short|tou bi chort|ser corto|essere corto|قَصُرَ
lourd|teddude||être lourd|to be heavy|tou bi hè-vi|ser pesado|essere pesante|ثَقُلَ
leger|hoyde||être léger|to be light|tou bi laït|ser ligero|essere leggero|خَفَّ
chaud|wulde||être chaud|to be hot|tou bi hot|estar caliente|essere caldo|سَخُنَ
froid|ɓuuɓde||être froid|to be cold|tou bi ko-ould|estar frío|essere freddo|بَرَدَ
sec|yoorde||être sec|to be dry|tou bi draï|estar seco|essere secco|جَفَّ
dur|tiiɗde||être dur, être cher|to be hard|tou bi hard|ser duro|essere duro|صَلُبَ
agreable|welde||être bon, agréable|to be nice|tou bi naïss|ser agradable|essere piacevole|لَذَّ
amer|haaɗde||être amer|to be bitter|tou bi bi-teur|ser amargo|essere amaro|مَرَّ
plein|heewde||être plein, nombreux|to be full|tou bi foul|estar lleno|essere pieno|اِمْتَلَأَ
beau|yooɗde||être beau|to be beautiful|tou bi byou-ti-foul|ser hermoso|essere bello|حَسُنَ
propre|laaɓde||être propre|to be clean|tou bi kliinn|estar limpio|essere pulito|نَظُفَ
sale|tunwude||être sale|to be dirty|tou bi deur-ti|estar sucio|essere sporco|اِتَّسَخَ
vieux|naywude||être vieux|to be old|tou bi old|ser viejo|essere vecchio|شَاخَ
fatigue|tampude||être fatigué|to be tired|tou bi taïrd|estar cansado|essere stanco|تَعِبَ
loin|woɗɗude||être loin|to be far|tou bi far|estar lejos|essere lontano|بَعُدَ
proche|ɓadaade||être proche|to be near|tou bi nir|estar cerca|essere vicino|قَرُبَ
rapide|yaawde||être rapide|to be fast|tou bi fast|ser rápido|essere veloce|أَسْرَعَ
blanc|rawnude||être blanc|to be white|tou bi waït|ser blanco|essere bianco|اِبْيَضَّ
noir|ɓawlude||être noir|to be black|tou bi blak|ser negro|essere nero|اِسْوَدَّ
rouge|wojjude||être rouge|to be red|tou bi rèd|ser rojo|essere rosso|اِحْمَرَّ
content|weltaade||être content|to be happy|tou bi ha-pi|estar contento|essere contento|فَرِحَ
riche|alɗude||être riche|to be rich|tou bi ritch|ser rico|essere ricco|غَنِيَ
@=verbes
attendre|fadde||attendre|to wait|tou wéït|esperar|aspettare|اِنْتَظَرَ
appeler|noddude||appeler|to call|tou kol|llamar|chiamare|نَادَى
apporter|addude||apporter|to bring|tou bring|traer|portare|أَحْضَرَ
prendre|ƴettude||prendre|to take|tou téïk|tomar|prendere|أَخَذَ
faire|waɗde||faire, mettre|to do|tou dou|hacer|fare|فَعَلَ
dire|wiyde||dire|to say|tou séï|decir|dire|قَالَ
ouvrir|udditde||ouvrir|to open|tou o-peun|abrir|aprire|فَتَحَ
fermer|uddude||fermer|to close|tou klo-ouz|cerrar|chiudere|أَغْلَقَ
commencer|fuɗɗaade||commencer|to start|tou start|empezar|cominciare|بَدَأَ
finir|gasnude||finir, terminer|to finish|tou fi-nich|terminar|finire|أَنْهَى
chercher|yiylaade||chercher|to look for|tou louk for|buscar|cercare|بَحَثَ
trouver|yiytude||trouver, retrouver|to find|tou faïnd|encontrar|trovare|وَجَدَ
perdre|majjinde||perdre|to lose|tou louz|perder|perdere|أَضَاعَ
aimer|yiɗde||aimer, vouloir|to like|tou laïk|querer|volere|أَحَبَّ
envoyer|neldude||envoyer|to send|tou sènnd|enviar|inviare|أَرْسَلَ
accepter|jaɓde||accepter|to accept|tou ak-sèpt|aceptar|accettare|قَبِلَ
refuser|salaade||refuser|to refuse|tou ri-fyouz|negarse|rifiutare|رَفَضَ
travailler|gollaade||travailler|to work|tou weurk|trabajar|lavorare|عَمِلَ
jouer|fijde||jouer|to play|tou pléï|jugar|giocare|لَعِبَ
danser|amde||danser|to dance|tou dannss|bailar|ballare|رَقَصَ
sauter|diwde||sauter|to jump|tou djommp|saltar|saltare|قَفَزَ
tomber|yande||tomber|to fall|tou fol|caer|cadere|سَقَطَ
monter|ƴeeŋde||monter|to climb|tou klaïmm|subir|salire|صَعِدَ
descendre|jippaade||descendre|to go down|tou go-ou dawn|bajar|scendere|نَزَلَ
rentrer|hootde||rentrer chez soi|to go home|tou go-ou ho-oum|volver a casa|tornare a casa|عَادَ إِلَى البَيْت
revenir|artude||revenir|to come back|tou komm bak|volver|ritornare|رَجَعَ
arriver|yettaade||arriver|to arrive|tou eu-raïv|llegar|arrivare|وَصَلَ
voyager|ɗannaade||voyager|to travel|tou tra-veul|viajar|viaggiare|سَافَرَ
suivre|rewde||suivre|to follow|tou fo-lo|seguir|seguire|تَبِعَ
rencontrer|hawrude||se rencontrer|to meet|tou miit|encontrarse|incontrarsi|اِلْتَقَى
arreter|daraade||s'arrêter, être debout|to stop|tou stop|pararse|fermarsi|وَقَفَ
porter|roondaade||porter sur la tête, se charger|to carry|tou ka-ri|cargar|portare un carico|حَمَلَ
shabiller|ɓoornaade||s'habiller|to get dressed|tou guèt drèst|vestirse|vestirsi|لَبِسَ
couper|taƴde||couper|to cut|tou kot|cortar|tagliare|قَطَعَ
casser|helde||casser|to break|tou bréïk|romper|rompere|كَسَرَ
attacher|haɓɓude||attacher|to tie|tou taï|atar|legare|رَبَطَ
tirer|fooɗde||tirer|to pull|tou poul|tirar|tirare|جَرَّ
jeter|weddaade||jeter|to throw|tou thro-ou|lanzar|gettare|رَمَى
frapper|fiide||frapper|to hit|tou hit|golpear|colpire|ضَرَبَ
mordre|ŋatde||mordre|to bite|tou baït|morder|mordere|عَضَّ
piler|unnde||piler|to pound|tou pawnd|machacar|pestare|دَقَّ
griller|juɗde||griller|to grill|tou gril|asar|grigliare|شَوَى
puiser|ƴoogde||puiser|to draw water|tou dro wo-teur|sacar agua|attingere|اِسْتَقَى
traire|ɓirde||traire|to milk|tou milk|ordeñar|mungere|حَلَبَ
garder|aynude||garder les animaux|to herd|tou heurd|pastorear|pascolare|رَعَى
semer|aawde||semer|to sow|tou so-ou|sembrar|seminare|بَذَرَ
recolter|soñde||récolter|to harvest|tou har-vist|cosechar|raccogliere|حَصَدَ
pecher|awde||pêcher|to fish|tou fich|pescar|pescare|صَادَ
balayer|fittude||balayer|to sweep|tou swiip|barrer|spazzare|كَنَسَ
coudre|ñootde||coudre|to sew|tou so-ou|coser|cucire|خَاطَ
construire|mahde||construire|to build|tou bild|construir|costruire|بَنَى
creuser|asde||creuser|to dig|tou dig|cavar|scavare|حَفَرَ
payer|yoɓde||payer|to pay|tou péï|pagar|pagare|دَفَعَ
partager|feccude||partager|to share|tou chèr|compartir|dividere|قَسَمَ
penser|miijaade||penser|to think|tou think|pensar|pensare|فَكَّرَ
oublier|yejjitde||oublier|to forget|tou for-guèt|olvidar|dimenticare|نَسِيَ
souvenir|siftorde||se souvenir|to remember|tou ri-mèmm-beur|recordar|ricordare|تَذَكَّرَ
croire|goonɗinde||croire|to believe|tou bi-liiv|creer|credere|آمَنَ
mentir|fende||mentir|to lie|tou laï|mentir|mentire|كَذَبَ
prier|juulde||prier|to pray|tou préï|rezar|pregare|صَلَّى
jeuner|hoorde||jeûner|to fast|tou fast|ayunar|digiunare|صَامَ
remercier|yettude||remercier|to thank|tou thènk|agradecer|ringraziare|شَكَرَ
saluer|salminde||saluer|to greet|tou griit|saludar|salutare|سَلَّمَ
expliquer|faccirde||expliquer|to explain|tou iks-pléïnn|explicar|spiegare|شَرَحَ
ecouter|heɗaade||écouter|to listen|tou li-seun|escuchar|ascoltare|اِسْتَمَعَ
toucher|memde||toucher|to touch|tou totch|tocar|toccare|لَمَسَ
gouter|meeɗde||goûter|to taste|tou téïst|probar|assaggiare|ذَاقَ
avaler|moɗde||avaler|to swallow|tou swa-lo|tragar|inghiottire|بَلَعَ
tousser|ɗojjude||tousser|to cough|tou kof|toser|tossire|سَعَلَ
naitre|jibineede||naître|to be born|tou bi born|nacer|nascere|وُلِدَ
vivre|wuurde||vivre|to live|tou liv|vivir|vivere|عَاشَ
mourir|maayde||mourir|to die|tou daï|morir|morire|مَاتَ
epouser|resde||épouser|to marry|tou ma-ri|casarse|sposare|تَزَوَّجَ
reposer|fooftaade||se reposer|to rest|tou rèst|descansar|riposare|اِسْتَرَاحَ
selaver|lootaade||se laver|to wash oneself|tou woch wann-sèlf|lavarse|lavarsi|اِغْتَسَلَ
nager|lummbaade||nager, traverser l'eau|to swim|tou swimm|nadar|nuotare|سَبَحَ
cacher|suuɗaade||se cacher|to hide|tou haïd|esconderse|nascondersi|اِخْتَبَأَ
voler|wujjude||voler, dérober|to steal|tou stiil|robar|rubare|سَرَقَ
gagner|heɓde||obtenir, gagner|to get|tou guèt|conseguir|ottenere|نَالَ
changer|waylude||changer|to change|tou tchéïndj|cambiar|cambiare|غَيَّرَ
choisir|suɓaade||choisir|to choose|tou tchouz|elegir|scegliere|اِخْتَارَ
montrer|hollude||montrer|to show|tou cho-ou|mostrar|mostrare|أَرَى
essayer|etaade||essayer|to try|tou traï|intentar|provare|حَاوَلَ
pouvoir|waawde||pouvoir|to be able|tou bi éï-beul|poder|potere|اِسْتَطَاعَ
devoir|fotde||devoir|must|most|deber|dovere|وَجَبَ
garderchose|mooftude||garder, ranger|to keep|tou kiip|guardar|conservare|حَفِظَ
tracer|diidde||tracer|to draw a line|tou dro eu laïnn|trazar|tracciare|رَسَمَ
allumer|huɓɓude||allumer|to light|tou laït|encender|accendere|أَشْعَلَ
eteindre|ñifde||éteindre|to put out|tou pout awt|apagar|spegnere|أَطْفَأَ
soigner|safrude||soigner|to treat|tou triit|curar|curare|عَالَجَ
mesurer|fonndude||mesurer|to measure|tou mè-jeur|medir|misurare|قَاسَ
corriger|feewnude||corriger, réparer|to repair|tou ri-pèr|corregir|correggere|أَصْلَحَ
`.trim().split("\n").reduce((T, l) => {
    if (l[0] === "@") {
        if (l[1] === "=")
            return THEMES.find(t => t[0] === l.slice(2));
        const [i, fr, pl] = l.slice(1).split("|"), t = [i, fr, pl, ""];
        THEMES.push(t);
        FF[fr] = pl;
        return t;
    }
    const [i, pl, p, fr, en, enL, es, it, ar] = l.split("|"), id = T[0] + "-" + i;
    NEW9.add(id);
    T[3] = (T[3].trim() + `\n${i}|${pl}|${p}|${fr}`).trim();
    LGW[id] = { en, enL, es, it, ar };
    return T;
}, null);
// Proverbes relevés dans des sources écrites en pulaar (janngu.com, pulaar.org, Persée)
PROVERBS.push(["savoir", "So a anndii a anndaa, a anndan; so a anndaa a anndaa, a anndataa.", "Si tu sais que tu ne sais pas, tu sauras ; si tu ne sais pas que tu ne sais pas, tu ne sauras pas."], ["nehdi", "Nehdi ko damal ganndal.", "La bonne éducation est la porte du savoir."], ["cellal", "Cellal ko afo ngalu.", "La santé est l'aînée de la richesse : elle passe avant."], ["mawdo", "Mawɗo ko faawru ganndal.", "L'ancien est un grenier de savoir."], ["demngal", "Ɗemngal ko gaño joom mum.", "La langue est l'ennemie de son maître : attention à ce qu'on dit."], ["fenaande", "Fenaande ina roƴa, goonga hirnda heɓtoo ɗum haa daɗtoo.", "Le mensonge part tôt ; la vérité part le soir, le rattrape et le dépasse."], ["luggeendi", "Luggeendi tinndol alaa ɗo haaɗi.", "La profondeur d'un proverbe n'a pas de limite."], ["golle", "Golle moƴƴe ɓuri haala.", "Les bonnes actions valent mieux que les paroles."], ["bamtaare", "Ko muñal addata ɓamtaare.", "C'est la patience qui apporte le progrès."]);
// Devinettes nouvelles, écrites pour l'application (pas des devinettes anciennes)
RIDDLES.push(["koode", "Jamma ina njalta, ñalawma ina cuuɗoo.", "Elles sortent la nuit et se cachent le jour.", "koode : les étoiles"], ["laana", "Ina yaha dow ndiyam, yoolotaako.", "Elle va sur l'eau et ne coule pas.", "laana : la pirogue"], ["langue", "Ina haala sahaa kala, kono yaltataa galle mum.", "Elle parle tout le temps, mais elle ne sort pas de sa maison.", "ɗemngal : la langue"], ["deftere", "Alaa hunuko, kono ina janngina yimɓe.", "Il n'a pas de bouche, mais il enseigne les gens.", "deftere : le livre"], ["laawol", "Ina yaha haa wuro, kono ummotaako.", "Il va jusqu'au village, mais il ne se lève pas.", "laawol : le chemin"], ["henndu", "Ina dogga, ina haala, kono yiyotaako.", "Il court, il parle, mais on ne le voit pas.", "henndu : le vent"], ["feu", "Ina ñaama leɗɗe, kono yarataa ndiyam.", "Il mange du bois, mais il ne boit pas d'eau.", "jaayngol : le feu"], ["gite", "Ko ɗiɗi, ina njiya huunde fof, kono njiyondirtaa.", "Ils sont deux, ils voient tout, mais ils ne se voient pas.", "gite : les yeux"], ["nagge", "Ina ñaama huɗo, ina rokka kosam.", "Elle mange de l'herbe et donne du lait.", "nagge : la vache"], ["abeille", "Ina rokka njuumri, kono ina fiɗa.", "Elle donne du miel, mais elle pique.", "ñaaku : l'abeille"], ["lekki", "Ina darii jamma e ñalawma, jooɗotaako.", "Il est debout nuit et jour, il ne s'assoit pas.", "lekki : l'arbre"], ["porte", "Yimɓe ina naata, yimɓe ina njalta, kono dirataa.", "Les gens entrent, les gens sortent, mais elle ne s'en va pas.", "damal : la porte"], ["ombre", "Ina rewi e am, kono haalataa.", "Elle me suit, mais elle ne parle pas.", "mbeelu : l'ombre"], ["nom", "Ko aan jeyi ɗum, kono yimɓe ɓuri ma haalde ɗum.", "C'est à toi, mais les autres le disent plus que toi.", "innde : le nom"], ["houe", "Ina rema ngesa, kono ñaamataa gawri.", "Elle cultive le champ, mais elle ne mange pas de mil.", "jalo : la houe"], ["doigts", "Ko sappo, ina ngollida sahaa kala.", "Ils sont dix et travaillent toujours ensemble.", "peɗeeli : les doigts"], ["moustique", "Ina famɗi, kono ina haɗa mawɓe ɗaanaade.", "Il est petit, mais il empêche les grands de dormir.", "ɓowngu : le moustique"]);
DIALOGS.push(["dl-galle", "famille-mere", "To galle", "À la maison", "Neene, mi arii.|Maman, je suis arrivé.\nBismilla. Aɗa heyɗi?|Bienvenue. As-tu faim ?\nEey, mbeɗe heyɗi.|Oui, j'ai faim.\nLootu juuɗe maa tawo.|Lave-toi d'abord les mains.\nMi lootii ɗe.|Je les ai lavées.\nJooɗo, ñaam.|Assieds-toi, mange.\nÑamri ndii ina weli. A jaaraama, neene.|Le repas est bon. Merci, maman."], ["dl-tel", "maison-telephone", "E telefoŋ", "Au téléphone", "Jam ñalli?|Bonjour.\nJam tan. Hol mo haalata?|En paix. Qui parle ?\nKo miin, Demmba.|C'est moi, Demba.\nHol to ngon-ɗaa?|Où es-tu ?\nMbeɗe woni to luumo.|Je suis au marché.\nHol nde ngartataa?|Quand reviens-tu ?\nKikiiɗe. Haa yeeso.|Ce soir. À tout à l'heure."], ["dl-route", "maison-chemin", "E laawol", "En route", "Jam ñalli? Hol to duɗal woni?|Bonjour. Où est l'école ?\nRew laawol ngol, refti a firloo ñaamo.|Suis la route, puis tourne à droite.\nIna woɗɗi?|C'est loin ?\nAlaa, woɗɗaani.|Non, ce n'est pas loin.\nA jaaraama.|Merci.\nYah e jam.|Va en paix."], ["dl-champ", "nature-champ", "To ngesa", "Au champ", "Baaba, hol ko ndematen hannde?|Papa, que cultivons-nous aujourd'hui ?\nNdematen ko gawri.|Nous cultivons du mil.\nToɓo ina ara?|Est-ce que la pluie vient ?\nEey, duule ina ɓawli.|Oui, les nuages sont noirs.\nMi addii jalo maa.|J'ai apporté ta houe.\nMoƴƴi. Ngollen.|C'est bien. Travaillons."], ["dl-betail", "animaux-vache", "E coggal", "Près du troupeau", "Hol to na'i ɗii ngoni?|Où sont les vaches ?\nIna ngoni ladde.|Elles sont en brousse.\nNa'i ɗii njarii?|Les vaches ont-elles bu ?\nEey, njarii to maayo.|Oui, elles ont bu au fleuve.\nNa'i jelu?|Combien de vaches ?\nNa'i noogaas.|Vingt vaches.\nƁiren kosam.|Trayons le lait."]);
