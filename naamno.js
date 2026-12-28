// Naamno Pulaar : assistant (version d'essai) et schémas légendés. Fichier produit depuis Yeewtu Pulaar.
const NAAMNO = (() => {
    var _a;
    // Extrait de Janngen Pulaar : mots [pulaar, pluriel, français], phrases [pulaar, français], règles.
    const WORDS = [
        [" pulaar ", " pluriel ", " français"],
        ["jam", "", "paix"],
        ["Jam waali?", "", "Bonjour (le matin) : as-tu passé la nuit en paix ?"],
        ["Jam ñalli?", "", "Bonjour (dans la journée)"],
        ["Jam hiiri?", "", "Bonsoir"],
        ["Jam tan.", "", "En paix seulement (réponse)"],
        ["Aɗa selli?", "", "Es-tu en bonne santé ?"],
        ["A jaaraama", "", "Merci"],
        ["Bismilla", "", "Bienvenue"],
        ["Hol no mbiyete-ɗaa?", "", "Comment t'appelles-tu ?"],
        ["Haa jango", "", "À demain"],
        ["eey", "", "oui"],
        ["alaa", "", "non"],
        ["neene", "", "mère"],
        ["baaba", "", "père"],
        ["debbo", "rewɓe", "femme"],
        ["gorko", "worɓe", "homme"],
        ["suka", "sukaaɓe", "enfant, jeune"],
        ["ɓiɗɗo", "ɓiɓɓe", "fils, fille"],
        ["funeeɓe", "", "jumeaux"],
        ["sehil", "sehilaaɓe", "ami"],
        ["koɗo", "hoɓɓe", "hôte, étranger"],
        ["neɗɗo", "yimɓe", "personne, être humain"],
        ["jannginoowo", "jannginooɓe", "enseignant"],
        ["janngoowo", "janngooɓe", "élève"],
        ["demoowo", "remooɓe", "cultivateur"],
        ["gaynaako", "aynaaɓe", "berger"],
        ["cubballo", "subalɓe", "pêcheur"],
        ["cafroowo", "safrooɓe", "soignant, médecin"],
        ["ɓesngu", "", "famille"],
        ["innde", "inɗe", "nom"],
        ["ɓandu", "ɓalli", "corps"],
        ["hoore", "ko'e", "tête"],
        ["yitere", "gite", "œil"],
        ["nofru", "noppi", "oreille"],
        ["hinere", "kine", "nez"],
        ["hunuko", "kunuɗe", "bouche"],
        ["ñiire", "ñiiƴe", "dent"],
        ["ɗemngal", "ɗemɗe", "langue"],
        ["daande", "daaɗe", "cou"],
        ["junngo", "juuɗe", "main, bras"],
        ["feɗeendu", "peɗeeli", "doigt"],
        ["reedu", "deedi", "ventre"],
        ["koyngal", "koyɗe", "jambe, pied"],
        ["keeci", "", "dos"],
        ["ɓernde", "ɓerɗe", "cœur"],
        ["ƴiiƴam", "", "sang"],
        ["ƴiyal", "ƴiye", "os"],
        ["nguru", "guri", "peau"],
        ["nagge", "na'i", "vache"],
        ["ngaari", "ga'i", "taureau"],
        ["mbeewa", "be'i", "chèvre"],
        ["mbaalu", "baali", "mouton"],
        ["puccu", "pucci", "cheval"],
        ["mbabba", "bamɗi", "âne"],
        ["ngelooba", "gelooɗi", "chameau"],
        ["rawaandu", "dawaaɗi", "chien"],
        ["ullundu", "ulluɗi", "chat"],
        ["gertogal", "gertooɗe", "poule"],
        ["sonndu", "colli", "oiseau"],
        ["liingu", "liɗɗi", "poisson"],
        ["mboddi", "bolle", "serpent"],
        ["fowru", "pobbi", "hyène"],
        ["wojere", "bojji", "lièvre"],
        ["mbaroodi", "barooɗi", "lion"],
        ["ñiiwa", "ñiiɓi", "éléphant"],
        ["waandu", "baaɗi", "singe"],
        ["ñaaku", "ñaaki", "abeille"],
        ["ɓowngu", "ɓowɗi", "moustique"],
        ["ndiyam", "", "eau"],
        ["naange", "", "soleil"],
        ["lewru", "lebbi", "lune, mois"],
        ["hoodere", "koode", "étoile"],
        ["leydi", "leyɗeele", "terre, pays"],
        ["maayo", "maaje", "fleuve"],
        ["caangol", "caalli", "marigot, ruisseau"],
        ["toɓo", "", "pluie"],
        ["henndu", "keni", "vent"],
        ["jaayngol", "", "feu"],
        ["lekki", "leɗɗe", "arbre"],
        ["huɗo", "", "herbe"],
        ["haako", "", "feuilles, verdure"],
        ["ɗaɗol", "ɗaɗi", "racine"],
        ["awdi", "", "semence, graine"],
        ["haayre", "kaaƴe", "pierre"],
        ["ladde", "", "brousse"],
        ["ngesa", "gese", "champ"],
        ["ndunngu", "", "saison des pluies"],
        ["ceeɗu", "", "saison sèche"],
        ["dabbunde", "", "saison froide"],
        ["jaangol", "", "froid"],
        ["nguleeki", "", "chaleur"],
        ["suudu", "cuuɗi", "case, chambre"],
        ["galle", "galleeji", "maison, concession"],
        ["wuro", "gure", "village"],
        ["damal", "dame", "porte"],
        ["leeso", "leece", "lit"],
        ["horde", "kore", "calebasse"],
        ["luumo", "luumooji", "marché"],
        ["laawol", "laabi", "chemin"],
        ["laana", "laaɗe", "pirogue"],
        ["jalo", "jale", "houe"],
        ["deftere", "defte", "livre"],
        ["duɗal", "duɗe", "école"],
        ["jannde", "", "étude, enseignement"],
        ["ganndal", "gannde", "savoir, science"],
        ["kaalis", "", "argent (monnaie)"],
        ["ñamri", "", "nourriture"],
        ["kosam", "", "lait"],
        ["gawri", "", "mil"],
        ["maaro", "", "riz"],
        ["lacciri", "", "couscous de mil"],
        ["teew", "", "viande"],
        ["lamɗam", "", "sel"],
        ["nebam", "", "beurre, huile"],
        ["mburu", "", "pain"],
        ["ataaye", "", "thé"],
        ["goro", "", "noix de cola"],
        ["go'o", "", "un (1)"],
        ["ɗiɗi", "", "deux (2)"],
        ["tati", "", "trois (3)"],
        ["nay", "", "quatre (4)"],
        ["joy", "", "cinq (5)"],
        ["jeegom", "", "six (6)"],
        ["jeeɗiɗi", "", "sept (7)"],
        ["jeetati", "", "huit (8)"],
        ["jeenay", "", "neuf (9)"],
        ["sappo", "", "dix (10)"],
        ["noogaas", "", "vingt (20)"],
        ["cappanɗe tati", "", "trente (30)"],
        ["teemedere", "", "cent (100)"],
        ["ujunere", "", "mille (1000)"],
        ["altine", "", "lundi"],
        ["talaata", "", "mardi"],
        ["alarba", "", "mercredi"],
        ["alkamiisa", "", "jeudi"],
        ["aljumaa", "", "vendredi"],
        ["aset", "", "samedi"],
        ["alet", "", "dimanche"],
        ["hannde", "", "aujourd'hui"],
        ["hanki", "", "hier"],
        ["jango", "", "demain"],
        ["jooni", "", "maintenant"],
        ["jamma", "", "nuit"],
        ["ñalawma", "", "journée"],
        ["siilo", "", "janvier"],
        ["colte", "", "février"],
        ["mbooy", "", "mars"],
        ["seeɗto", "", "avril"],
        ["duujal", "", "mai"],
        ["korse", "", "juin"],
        ["morso", "", "juillet"],
        ["juko", "", "août"],
        ["siilto", "", "septembre"],
        ["yarkomaa", "", "octobre"],
        ["jolal", "", "novembre"],
        ["bowte", "", "décembre"],
        ["yontere", "jonte", "semaine"],
        ["hitaande", "duuɓi", "année"],
        ["ñaamde", "", "manger"],
        ["yarde", "", "boire"],
        ["ɗaanaade", "", "dormir"],
        ["finde", "", "se réveiller"],
        ["yahde", "", "aller"],
        ["arde", "", "venir"],
        ["dogde", "", "courir"],
        ["jooɗaade", "", "s'asseoir"],
        ["ummaade", "", "se lever"],
        ["naatde", "", "entrer"],
        ["yaltude", "", "sortir"],
        ["haalde", "", "parler"],
        ["nande", "", "entendre"],
        ["yiyde", "", "voir"],
        ["ndaarde", "", "regarder"],
        ["janngude", "", "étudier, lire"],
        ["winndude", "", "écrire"],
        ["jannginde", "", "enseigner"],
        ["anndude", "", "savoir, connaître"],
        ["faamde", "", "comprendre"],
        ["limde", "", "compter"],
        ["naamnaade", "", "demander, questionner"],
        ["jaabaade", "", "répondre"],
        ["rokkude", "", "donner"],
        ["wallude", "", "aider"],
        ["remde", "", "cultiver"],
        ["defde", "", "cuisiner"],
        ["lootde", "", "laver"],
        ["soodde", "", "acheter"],
        ["yeeyde", "", "vendre"],
        ["yimde", "", "chanter"],
        ["jalde", "", "rire"],
        ["woyde", "", "pleurer"],
        ["foofde", "", "respirer"],
        ["sellude", "", "être en bonne santé"],
        ["pulaar", "pluriel", "français"],
        ["taane", "taaniraaɓe", "grand-père, grand-mère"],
        ["kaaw", "kaawiraaɓe", "oncle (frère de la mère)"],
        ["gogo", "gogiraaɓe", "tante (sœur du père)"],
        ["mawniraaɗo", "mawniraaɓe", "grand frère, grande sœur"],
        ["miñiraaɗo", "miñiraaɓe", "petit frère, petite sœur"],
        ["afo", "", "premier enfant, aîné"],
        ["kodda", "koddaaji", "dernier enfant, cadet"],
        ["jom galle", "", "mari, chef de famille"],
        ["jom suudu", "", "épouse"],
        ["nayeejo", "nayeeɓe", "personne âgée"],
        ["koddiiɗo", "hoddiiɓe", "voisin"],
        ["mboomri", "", "jeune fille"],
        ["baylo", "wayluɓe", "forgeron"],
        ["maabo", "maabuɓe", "tisserand"],
        ["gawlo", "awluɓe", "griot"],
        ["sakke", "sakkeeɓe", "cordonnier"],
        ["labbo", "lawɓe", "artisan du bois"],
        ["baañoowo", "waañooɓe", "chasseur"],
        ["defoowo", "defooɓe", "cuisinier"],
        ["ñootoowo", "ñootooɓe", "couturier"],
        ["jeeyoowo", "yeeyooɓe", "vendeur"],
        ["coodoowo", "soodooɓe", "acheteur"],
        ["jimoowo", "yimooɓe", "chanteur"],
        ["binndoowo", "winndooɓe", "écrivain"],
        ["golloowo", "gollooɓe", "travailleur"],
        ["ñaawoowo", "ñaawooɓe", "juge"],
        ["ceerno", "seernaaɓe", "marabout, maître"],
        ["almuudo", "almuɓɓe", "élève d'école coranique"],
        ["hooreejo", "hooreeɓe", "chef, dirigeant"],
        ["tiinde", "tiiɗe", "front"],
        ["sukunndu", "cukuli", "cheveux"],
        ["waare", "", "barbe"],
        ["tonndu", "toni", "lèvre"],
        ["goddol", "", "gorge"],
        ["walabo", "balabe", "épaule"],
        ["hofru", "koppi", "genou"],
        ["asangal", "", "cuisse"],
        ["segene", "cegeneeji", "ongle"],
        ["becce", "", "poitrine"],
        ["heeñere", "keeñe", "foie"],
        ["jofe", "", "poumons"],
        ["gonngol", "gonɗi", "larme"],
        ["warñeende", "", "sueur"],
        ["teppere", "teppe", "talon"],
        ["ñalel", "ñalbi", "veau"],
        ["njawdi", "", "bélier"],
        ["ngori", "", "coq"],
        ["nooro", "noodi", "crocodile"],
        ["ngabu", "gabi", "hippopotame"],
        ["liwoogu", "liwooji", "lamantin"],
        ["doomburu", "doombi", "souris"],
        ["faaburu", "paaɓi", "grenouille, crapaud"],
        ["heende", "keeni", "tortue"],
        ["lella", "lelli", "gazelle"],
        ["foondu", "", "pigeon, tourterelle"],
        ["dutal", "dute", "vautour"],
        ["jaawngal", "jaawle", "pintade"],
        ["yaare", "jahe", "scorpion"],
        ["ñuuñu", "ñuuñi", "fourmi"],
        ["mbuubu", "buubi", "mouche"],
        ["fallaandu", "pallaaɗi", "lézard"],
        ["ngilngu", "gilɗi", "ver"],
        ["laaci", "", "queue"],
        ["allaadu", "gallaaɗi", "corne"],
        ["ɓoccoonde", "ɓoccooɗe", "œuf"],
        ["leeɓol", "leeɓi", "poil, plume"],
        ["wibjo", "bibje", "aile"],
        ["sabbundu", "cabbuli", "nid"],
        ["coggal", "", "troupeau"],
        ["asamaan", "", "ciel"],
        ["duulal", "duule", "nuage"],
        ["digaango", "", "tonnerre"],
        ["timtimol", "", "arc-en-ciel"],
        ["njaareendi", "", "sable"],
        ["loopal", "", "boue"],
        ["cuurki", "", "fumée, vapeur"],
        ["arkille", "", "moustiquaire"],
        ["yulnde", "", "couscoussier"],
        ["nano", "", "gauche"],
        ["yilaade", "", "tourner, faire un tour"],
        ["ƴakkude", "", "mâcher"],
        ["tehtehi tokoosi", "", "intestins"],
        ["siññude", "", "avoir des convulsions"],
        ["kolɓule", "", "coudes, chevilles"],
        ["yamrude", "", "autoriser, prescrire"],
        ["ndiyam fayannde", "", "sauce"],
        ["ndoondi", "", "cendre"],
        ["mbeelu", "", "ombre"],
        ["annoore", "", "lumière"],
        ["niɓɓere", "", "obscurité"],
        ["waamnde", "baamle", "montagne"],
        ["duunde", "duuɗe", "île"],
        ["woyndu", "boyli", "puits"],
        ["weendu", "beeli", "mare, lac"],
        ["geec", "", "mer"],
        ["piindi", "", "fleur"],
        ["caltol", "calti", "branche"],
        ["ɓokki", "ɓowɗe", "baobab"],
        ["gi'al", "gi'e", "épine"],
        ["waalo", "", "terre inondée par le fleuve"],
        ["jeeri", "", "terre haute, non inondée"],
        ["fuɗnaange", "", "est"],
        ["hirnaange", "", "ouest"],
        ["rewo", "", "nord"],
        ["worgo", "", "sud"],
        ["aduna", "", "monde"],
        ["jooɗorgal", "jooɗorɗe", "chaise"],
        ["henorde", "kenorɗe", "fenêtre"],
        ["caabi", "", "clé"],
        ["ɓalal", "ɓale", "mur"],
        ["dingiral", "", "cour, place"],
        ["daago", "daage", "natte"],
        ["suddaare", "cuddaaje", "couverture"],
        ["lampa", "", "lampe"],
        ["barma", "", "marmite"],
        ["kuddu", "kudduuji", "cuillère"],
        ["paaka", "paakaaji", "couteau"],
        ["wowru", "bobi", "mortier"],
        ["unndugal", "unnduɗe", "pilon"],
        ["loonde", "looɗe", "canari (jarre à eau)"],
        ["ɓoggol", "ɓoggi", "corde"],
        ["jambere", "jambeeje", "hache"],
        ["meselal", "mesele", "aiguille"],
        ["gaarawol", "gaaraaji", "fil"],
        ["pittirgal", "pittirɗe", "balai"],
        ["saabunnde", "", "savon"],
        ["daarorgal", "daarorɗe", "miroir"],
        ["faawru", "paabi", "grenier"],
        ["caali", "caaleeji", "hangar, abri"],
        ["telefoŋ", "", "téléphone"],
        ["rajo", "rajooji", "radio"],
        ["oto", "otooji", "voiture"],
        ["welo", "welooji", "vélo"],
        ["binndirgal", "binndirɗe", "stylo"],
        ["kaye", "kayeeji", "cahier"],
        ["ɗerewol", "ɗereeji", "feuille de papier"],
        ["ɓataake", "ɓataakeeji", "lettre, message"],
        ["alkulal", "alkule", "lettre de l'alphabet"],
        ["helmere", "kelme", "mot"],
        ["konngol", "konnguɗi", "phrase, parole"],
        ["naamnal", "naamne", "question"],
        ["jaabawol", "", "réponse"],
        ["jaaynde", "jaayɗe", "journal"],
        ["alluwal", "alluuje", "planchette coranique"],
        ["ndaha", "", "encre"],
        ["suukara", "", "sucre"],
        ["njuumri", "", "miel"],
        ["ɓiraaɗam", "", "lait frais"],
        ["conndi", "", "farine"],
        ["gosi", "", "bouillie"],
        ["makka", "", "maïs"],
        ["ñebbe", "", "haricots niébé"],
        ["gerte", "", "arachides"],
        ["pataas", "", "patate douce"],
        ["tamaate", "", "tomate"],
        ["limoŋ", "", "citron"],
        ["tamarowre", "tamarooje", "datte"],
        ["dende", "", "pastèque"],
        ["ɓiɓɓe leɗɗe", "", "fruits"],
        ["kafe", "", "café"],
        ["kacitaari", "", "petit déjeuner"],
        ["bottaari", "", "déjeuner"],
        ["hiraande", "", "dîner"],
        ["heege", "", "faim"],
        ["ɗomka", "", "soif"],
        ["comcol", "comci", "habit"],
        ["dolokke", "dolokkeeji", "boubou"],
        ["tuuba", "tuubaaji", "pantalon"],
        ["kufne", "kufneeji", "bonnet, chapeau"],
        ["meetelol", "meeteli", "turban"],
        ["wudere", "gude", "pagne"],
        ["musuuro", "", "foulard"],
        ["faɗo", "paɗe", "chaussure"],
        ["jeyba", "", "poche"],
        ["bagi", "", "tissu"],
        ["hottollo", "", "coton"],
        ["cakka", "cakkaaji", "collier"],
        ["jawo", "jawe", "bracelet"],
        ["kaŋŋe", "", "or"],
        ["nokku", "nokkuuji", "lieu, endroit"],
        ["safrirdu", "cafrirɗe", "hôpital, dispensaire"],
        ["safaara", "", "médicament"],
        ["rafi", "rafiiji", "maladie"],
        ["cellal", "", "santé"],
        ["batu", "batuuji", "réunion"],
        ["fedde", "pelle", "association"],
        ["golle", "", "travail"],
        ["sariya", "sariyaaji", "loi"],
        ["wolde", "bolɗe", "guerre"],
        ["goonga", "", "vérité"],
        ["fenaande", "penaale", "mensonge"],
        ["pinal", "", "culture"],
        ["ɓamtaare", "", "développement, progrès"],
        ["ngalu", "", "richesse"],
        ["baasal", "", "pauvreté"],
        ["doole", "", "force"],
        ["sehilaagal", "", "amitié"],
        ["kulol", "", "peur"],
        ["muñal", "", "patience"],
        ["gacce", "", "honte"],
        ["hakkille", "", "esprit, intelligence"],
        ["nehdi", "", "éducation"],
        ["coggu", "", "prix"],
        ["njulaagu", "", "commerce"],
        ["ñamaande", "ñamaale", "dette"],
        ["dokkal", "dokke", "cadeau, don"],
        ["daartol", "daarti", "histoire"],
        ["ɗannal", "", "voyage"],
        ["fijo", "", "jeu"],
        ["jimol", "jimɗi", "chant"],
        ["mbaggu", "baggi", "tambour"],
        ["hoddu", "", "luth peul"],
        ["subaka", "", "matin"],
        ["kikiiɗe", "", "après-midi, soir"],
        ["waktu", "waktuuji", "heure"],
        ["hojom", "hojomaaji", "minute"],
        ["sahaa", "sahaaji", "moment"],
        ["hecci-hanki", "", "avant-hier"],
        ["faɗɗi-jango", "", "après-demain"],
        ["sahaa kala", "", "toujours"],
        ["abada", "", "jamais"],
        ["law", "", "tôt"],
        ["fuɗɗoode", "", "début"],
        ["gasirde", "", "fin"],
        ["rowani", "", "l'année dernière"],
        ["teeminannde", "teeminanɗe", "siècle"],
        ["sappo e go'o", "", "onze (11)"],
        ["sappo e ɗiɗi", "", "douze (12)"],
        ["sappo e joy", "", "quinze (15)"],
        ["cappanɗe nay", "", "quarante (40)"],
        ["cappanɗe joy", "", "cinquante (50)"],
        ["cappanɗe jeegom", "", "soixante (60)"],
        ["cappanɗe jeeɗiɗi", "", "soixante-dix (70)"],
        ["cappanɗe jeetati", "", "quatre-vingts (80)"],
        ["cappanɗe jeenay", "", "quatre-vingt-dix (90)"],
        ["teemedde ɗiɗi", "", "deux cents (200)"],
        ["gadano", "", "premier"],
        ["ɗiɗaɓo", "", "deuxième"],
        ["tataɓo", "", "troisième"],
        ["cakkitiiɗo", "", "dernier"],
        ["feccere", "", "moitié"],
        ["Alla", "", "Dieu"],
        ["nelaaɗo", "nelaaɓe", "prophète, envoyé"],
        ["Quraana", "", "Coran"],
        ["juulde", "", "prière"],
        ["jumaa", "jumaaji", "mosquée"],
        ["salligi", "", "ablution"],
        ["hoorde", "", "jeûne"],
        ["sadak", "", "aumône"],
        ["duwaawu", "duwaawuuji", "invocation, prière pour quelqu'un"],
        ["barke", "", "bénédiction"],
        ["aljanna", "", "paradis"],
        ["goonɗinal", "", "foi"],
        ["juulɗo", "juulɓe", "musulman"],
        ["noddinoowo", "noddinooɓe", "muezzin"],
        ["mawnude", "", "être grand"],
        ["famɗude", "", "être petit"],
        ["juutde", "", "être long"],
        ["raɓɓiɗde", "", "être court"],
        ["teddude", "", "être lourd"],
        ["hoyde", "", "être léger"],
        ["wulde", "", "être chaud"],
        ["ɓuuɓde", "", "être froid"],
        ["yoorde", "", "être sec"],
        ["tiiɗde", "", "être dur, être cher"],
        ["welde", "", "être bon, agréable"],
        ["haaɗde", "", "être amer"],
        ["heewde", "", "être plein, nombreux"],
        ["yooɗde", "", "être beau"],
        ["laaɓde", "", "être propre"],
        ["tunwude", "", "être sale"],
        ["naywude", "", "être vieux"],
        ["tampude", "", "être fatigué"],
        ["woɗɗude", "", "être loin"],
        ["ɓadaade", "", "être proche"],
        ["yaawde", "", "être rapide"],
        ["rawnude", "", "être blanc"],
        ["ɓawlude", "", "être noir"],
        ["wojjude", "", "être rouge"],
        ["weltaade", "", "être content"],
        ["alɗude", "", "être riche"],
        ["fadde", "", "attendre"],
        ["noddude", "", "appeler"],
        ["addude", "", "apporter"],
        ["ƴettude", "", "prendre"],
        ["waɗde", "", "faire, mettre"],
        ["wiyde", "", "dire"],
        ["udditde", "", "ouvrir"],
        ["uddude", "", "fermer"],
        ["fuɗɗaade", "", "commencer"],
        ["gasnude", "", "finir, terminer"],
        ["yiylaade", "", "chercher"],
        ["yiytude", "", "trouver, retrouver"],
        ["majjinde", "", "perdre"],
        ["yiɗde", "", "aimer, vouloir"],
        ["neldude", "", "envoyer"],
        ["jaɓde", "", "accepter"],
        ["salaade", "", "refuser"],
        ["gollaade", "", "travailler"],
        ["fijde", "", "jouer"],
        ["amde", "", "danser"],
        ["diwde", "", "sauter"],
        ["yande", "", "tomber"],
        ["ƴeeŋde", "", "monter"],
        ["jippaade", "", "descendre"],
        ["hootde", "", "rentrer chez soi"],
        ["artude", "", "revenir"],
        ["yettaade", "", "arriver"],
        ["ɗannaade", "", "voyager"],
        ["rewde", "", "suivre"],
        ["hawrude", "", "se rencontrer"],
        ["daraade", "", "s'arrêter, être debout"],
        ["roondaade", "", "porter sur la tête, se charger"],
        ["ɓoornaade", "", "s'habiller"],
        ["taƴde", "", "couper"],
        ["helde", "", "casser"],
        ["haɓɓude", "", "attacher"],
        ["fooɗde", "", "tirer"],
        ["weddaade", "", "jeter"],
        ["fiide", "", "frapper"],
        ["ŋatde", "", "mordre"],
        ["unnde", "", "piler"],
        ["juɗde", "", "griller"],
        ["ƴoogde", "", "puiser"],
        ["ɓirde", "", "traire"],
        ["aynude", "", "garder les animaux"],
        ["aawde", "", "semer"],
        ["soñde", "", "récolter"],
        ["awde", "", "pêcher"],
        ["fittude", "", "balayer"],
        ["ñootde", "", "coudre"],
        ["mahde", "", "construire"],
        ["asde", "", "creuser"],
        ["yoɓde", "", "payer"],
        ["feccude", "", "partager"],
        ["miijaade", "", "penser"],
        ["yejjitde", "", "oublier"],
        ["siftorde", "", "se souvenir"],
        ["goonɗinde", "", "croire"],
        ["fende", "", "mentir"],
        ["yettude", "", "remercier"],
        ["salminde", "", "saluer"],
        ["faccirde", "", "expliquer"],
        ["heɗaade", "", "écouter"],
        ["memde", "", "toucher"],
        ["meeɗde", "", "goûter"],
        ["moɗde", "", "avaler"],
        ["ɗojjude", "", "tousser"],
        ["jibineede", "", "naître"],
        ["wuurde", "", "vivre"],
        ["maayde", "", "mourir"],
        ["resde", "", "épouser"],
        ["fooftaade", "", "se reposer"],
        ["lootaade", "", "se laver"],
        ["lummbaade", "", "nager, traverser l'eau"],
        ["suuɗaade", "", "se cacher"],
        ["wujjude", "", "voler, dérober"],
        ["heɓde", "", "obtenir, gagner"],
        ["waylude", "", "changer"],
        ["suɓaade", "", "choisir"],
        ["hollude", "", "montrer"],
        ["etaade", "", "essayer"],
        ["waawde", "", "pouvoir"],
        ["fotde", "", "devoir"],
        ["mooftude", "", "garder, ranger"],
        ["diidde", "", "tracer"],
        ["huɓɓude", "", "allumer"],
        ["ñifde", "", "éteindre"],
        ["safrude", "", "soigner"],
        ["fonndude", "", "mesurer"],
        ["feewnude", "", "corriger, réparer"]
    ];
    const PHRASES = [
        ["Ɓernde ina dogna ƴiiƴam e nder ɓandu.", "Le cœur fait circuler le sang dans le corps."],
        ["Jofe ina ƴetta henndu so neɗɗo foofii.", "Les poumons prennent l'air quand on respire."],
        ["Gite ina njiya.", "Les yeux voient."],
        ["Noppi ina nana.", "Les oreilles entendent."],
        ["Ñiiƴe ina ƴakka ñamri.", "Les dents mordent la nourriture."],
        ["Ñamri ina yaha e reedu.", "La nourriture va dans le ventre."],
        ["Ɗaɗi ina njara ndiyam e nder leydi.", "Les racines boivent l'eau dans le sol."],
        ["Haako ina jaɓa naange.", "Les feuilles reçoivent le soleil."],
        ["Awdi ina fuɗa so heɓii ndiyam.", "La graine germe si elle reçoit de l'eau."],
        ["Lekki ina rokka ɓiɓɓe.", "L'arbre donne des fruits."],
        ["Ndiyam ko nguurndam.", "L'eau, c'est la vie."],
        ["Naange ina wulna ndiyam.", "Le soleil chauffe l'eau."],
        ["So ndiyam wulii, ɗam wontat cuurki.", "Quand l'eau bout, elle devient vapeur."],
        ["So ndiyam ɓuuɓii no feewi, ɗam wontat galaas.", "Quand l'eau devient très froide, elle devient glace."],
        ["Lootu juuɗe maa hade maa ñaamde.", "Lave-toi les mains avant de manger."],
        ["Yaru ndiyam laaɓɗam.", "Bois de l'eau propre."],
        ["Ɓowngu ina addana neɗɗo jontinooje.", "Le moustique transmet le paludisme à l'homme."],
        ["Ɗaano e nder arkille.", "Dors sous une moustiquaire."],
        ["So a sellaani, yah to cafroowo.", "Si tu es malade, va chez un soignant."],
        ["Naange ina rokka annoore e nguleeki.", "Le Soleil donne la lumière et la chaleur."],
        ["Leydi ina yiiloo naange.", "La Terre tourne autour du Soleil."],
        ["Lewru ina yiiloo leydi.", "La Lune tourne autour de la Terre."],
        ["Naange ko hoodere mawnde.", "Le Soleil est une grande étoile."],
        ["Haayre ina teddi.", "La pierre est lourde."],
        ["Haako ina hoyi.", "La feuille est légère."],
        ["Haayre ina yoola e ndiyam.", "La pierre coule dans l'eau."],
        ["Laana ina wuuwa dow ndiyam.", "La pirogue flotte sur l'eau."],
        ["Neɗɗo ko bandum.", "L'être humain, c'est son prochain : personne ne vit seul."],
        ["Muñal defat haayre.", "La patience cuit la pierre : avec le temps, on vient à bout de tout."],
        ["Leggal ina ɓooya e ndiyam, kono wontataa nooro.", "Un bois peut rester longtemps dans l'eau, il ne devient pas crocodile : on reste qui on est."],
        ["Baaba am.", "Mon père."],
        ["Neene am ina naata.", "Ma mère entre."],
        ["Neene ina loota suka.", "Mère lave l'enfant."],
        ["Gaynaako ina yara kosam.", "Le berger boit du lait."],
        ["Suka ina fija.", "L'enfant joue."],
        ["Suka ina jala.", "L'enfant rit."],
        ["Baaba ina yaha.", "Père s'en va."],
        ["Cafroowo arii.", "Le soignant est venu."],
        ["Suka ina ɗaanoo.", "L'enfant dort."],
        ["Toɓo ina toɓa.", "La pluie tombe."],
        ["Suka ina ñaama teew.", "L'enfant mange de la viande."],
        ["Ñaaku ina diwa.", "L'abeille vole."],
        ["Mbaalu ina ñaama huɗo.", "Le mouton mange de l'herbe."],
        ["Ngelooba ina yara ndiyam.", "Le chameau boit de l'eau."],
        ["Go'o e go'o ko ɗiɗi.", "Un et un font deux."],
        ["Gaynaako ina yarna na'i.", "Le berger fait boire les vaches."],
        ["Debbo ina sooda nebam.", "La femme achète de l'huile."],
        ["Sukaaɓe ina njannga.", "Les enfants étudient."],
        ["Puccu ina doga.", "Le cheval court."],
        ["Jannginoowo ina winnda.", "L'enseignant écrit."],
        ["Baaba arii.", "Père est venu."],
        ["Hol to njahat-ɗaa?", "Où vas-tu ?"],
        ["Baaba am ko demoowo.", "Mon père est cultivateur."],
        ["Ɗum ko deftere.", "C'est un livre."],
        ["Hol mo arii?", "Qui est venu ?"],
        ["Hol ko woni ɗoo?", "Qu'est-ce qu'il y a ici ?"],
        ["Mi yahaani.", "Je ne suis pas parti."],
        ["Mi yahataa.", "Je n'irai pas."],
        ["Mi alaa kaalis.", "Je n'ai pas d'argent."],
        ["Suka ina yara kosam.", "L'enfant boit du lait."],
        ["Neene ina defa maaro.", "Mère cuisine du riz."],
        ["Mi soodii mburu.", "J'ai acheté du pain."],
        ["Innde am ko Demmba.", "Je m'appelle Demba."],
        ["Neene am ina defa lacciri.", "Ma mère cuisine du couscous."],
        ["Sehil am ina fija.", "Mon ami joue."],
        ["Galle amen ina sara maayo.", "Notre maison est près du fleuve."],
        ["Hannde ko altine.", "Aujourd'hui, c'est lundi."],
        ["Sukaaɓe njahii duɗal.", "Les enfants sont allés à l'école."],
        ["Mbeɗe yiɗi jannde.", "J'aime l'étude."],
        ["Ndunngu arii.", "La saison des pluies est arrivée."],
        ["Baaba yahii ngesa.", "Père est allé au champ."],
        ["O remii gawri.", "Il a cultivé du mil."],
        ["Na'i ina ñaama huɗo.", "Les vaches mangent de l'herbe."],
        ["Cubballo ina yaha maayo.", "Le pêcheur va au fleuve."],
        ["Laana ina dow ndiyam.", "La pirogue est sur l'eau."],
        ["O heɓii liɗɗi ɗiɗi.", "Il a eu deux poissons."],
        ["O yeeyii liɗɗi luumo.", "Il a vendu les poissons au marché."],
        ["Subalɓe njahii maayo.", "Les pêcheurs sont allés au fleuve."],
        ["Laana ina nawa ɓe.", "La pirogue les emmène."],
        ["Ɓe nanngata liɗɗi.", "Ils attrapent des poissons."],
        ["Liɗɗi ina njeeyee luumo.", "Les poissons se vendent au marché."],
        ["Gaynaako ina jokki na'i.", "Le berger suit ses vaches."],
        ["Subaka, na'i ina ɓiree.", "Le matin, on trait les vaches."],
        ["Nebam ina ummoo e kosam.", "Le beurre vient du lait."],
        ["Nagge ko ngalu.", "La vache est une richesse."],
        ["Waalo ko leydi sara maayo.", "Le waalo, ce sont les terres au bord du fleuve."],
        ["So ilam yaltii, waalo ina remee.", "Quand la crue se retire, on cultive le waalo."],
        ["Jeeri ina woɗɗi maayo.", "Le jeeri est loin du fleuve."],
        ["Jeeri ina remee ndunngu.", "Le jeeri se cultive à la saison des pluies."],
        ["Lacciri e kosam ko ñamri men.", "Le couscous au lait est notre plat."],
        ["Maaro e liɗɗi ina weli.", "Le riz au poisson est bon."],
        ["Ataaye ina yaree caggal bottaari.", "On boit le thé après le déjeuner."],
        ["Ñalnde juulde, yimɓe ina ɓoornoo comci kesi.", "Le jour de fête, les gens portent des habits neufs."],
        ["Ɓesngu fof ina hawra.", "Toute la famille se réunit."],
        ["Ɓe ina ñaamda teew.", "Ils mangent de la viande ensemble."],
        ["Juulde moƴƴere!", "Bonne fête !"],
        ["Gorko ina ɓoornii wutte.", "L'homme porte un boubou."],
        ["Debbo ina fiilii musoor.", "La femme a noué un foulard."],
        ["Sañoowo ina saña comci.", "Le tisserand tisse les habits."],
        ["Go'o, ɗiɗi, tati, nay,", "Un, deux, trois, quatre,"],
        ["na'i am ina njara.", "mes vaches boivent."],
        ["Joy, jeegom, jeeɗiɗi,", "Cinq, six, sept,"],
        ["na'i am ina ñaama.", "mes vaches mangent."],
        ["Jeetati, jeenay, sappo,", "Huit, neuf, dix,"],
        ["na'i am ngartii galle.", "mes vaches sont rentrées."],
        ["Ɗii ko gite am: mi yiya.", "Voici mes yeux : je vois."],
        ["Ɗii ko noppi am: mi nana.", "Voici mes oreilles : j'entends."],
        ["Ɗee ko juuɗe am: mi golla.", "Voici mes mains : je travaille."],
        ["Ɗee ko koyɗe am: mi doga.", "Voici mes pieds : je cours."],
        ["Neene, mi arii.", "Maman, je suis arrivé."],
        ["Bismilla. Aɗa heyɗi?", "Bienvenue. As-tu faim ?"],
        ["Eey, mbeɗe heyɗi.", "Oui, j'ai faim."],
        ["Lootu juuɗe maa tawo.", "Lave-toi d'abord les mains."],
        ["Mi lootii ɗe.", "Je les ai lavées."],
        ["Jooɗo, ñaam.", "Assieds-toi, mange."],
        ["Ñamri ndii ina weli. A jaaraama, neene.", "Le repas est bon. Merci, maman."],
        ["Jam tan. Hol mo haalata?", "En paix. Qui parle ?"],
        ["Ko miin, Demmba.", "C'est moi, Demba."],
        ["Hol to ngon-ɗaa?", "Où es-tu ?"],
        ["Mbeɗe woni to luumo.", "Je suis au marché."],
        ["Hol nde ngartataa?", "Quand reviens-tu ?"],
        ["Kikiiɗe. Haa yeeso.", "Ce soir. À tout à l'heure."],
        ["Jam ñalli? Hol to duɗal woni?", "Bonjour. Où est l'école ?"],
        ["Rew laawol ngol, refti a firloo ñaamo.", "Suis la route, puis tourne à droite."],
        ["Ina woɗɗi?", "C'est loin ?"],
        ["Alaa, woɗɗaani.", "Non, ce n'est pas loin."],
        ["A jaaraama.", "Merci."],
        ["Yah e jam.", "Va en paix."],
        ["Baaba, hol ko ndematen hannde?", "Papa, que cultivons-nous aujourd'hui ?"],
        ["Ndematen ko gawri.", "Nous cultivons du mil."],
        ["Toɓo ina ara?", "Est-ce que la pluie vient ?"],
        ["Eey, duule ina ɓawli.", "Oui, les nuages sont noirs."],
        ["Mi addii jalo maa.", "J'ai apporté ta houe."],
        ["Moƴƴi. Ngollen.", "C'est bien. Travaillons."],
        ["Hol to na'i ɗii ngoni?", "Où sont les vaches ?"],
        ["Ina ngoni ladde.", "Elles sont en brousse."],
        ["Na'i ɗii njarii?", "Les vaches ont-elles bu ?"],
        ["Eey, njarii to maayo.", "Oui, elles ont bu au fleuve."],
        ["Na'i jelu?", "Combien de vaches ?"],
        ["Na'i noogaas.", "Vingt vaches."],
        ["Ɓiren kosam.", "Trayons le lait."],
        ["Sammba ina jogii hoddu, kono o yiɗaa gollaade.", "Samba a un luth, mais il n'aime pas travailler."],
        ["Subaka kala, yimɓe ɓee njaha ngesa.", "Chaque matin, les gens vont au champ."],
        ["Sammba jooɗoo les lekki, fiya hoddu mum.", "Samba s'assied sous un arbre et joue de son luth."],
        ["Ñalnde woɗnde, nayeejo gooto rewi ɗoon.", "Un jour, un vieil homme passa par là."],
        ["O wii: hoddu maa ina weli, kono ina penda.", "Il dit : ton luth est beau, mais il ment."],
        ["Sammba jali: hoddu ina waawi fende?", "Samba rit : un luth peut-il mentir ?"],
        ["Nayeejo oo wii: gila hannde, hoddu nduu haalata ko goonga tan.", "Le vieux dit : à partir d'aujourd'hui, ce luth ne dira que la vérité."],
        ["Kikiiɗe, wuro ngoo fof ari heɗaade Sammba.", "Le soir, tout le village vint écouter Samba."],
        ["Sammba yimi: mi remii ngesa mawnga!", "Samba chanta : j'ai cultivé un grand champ !"],
        ["Hoddu nduu yimi: o ɗaaniima ñalawma oo fof.", "Le luth chanta : il a dormi toute la journée."],
        ["Yimɓe ɓee njali haa ngoyi.", "Les gens rirent jusqu'aux larmes."],
        ["Sammba yimi: mi durii na'i teemedere!", "Samba chanta : j'ai gardé cent vaches !"],
        ["Hoddu nduu yimi: mbeewa wootere tan, nde majjii.", "Le luth chanta : une seule chèvre, et elle s'est perdue."],
        ["Sammba hersi, hooti galle mum.", "Samba eut honte et rentra chez lui."],
        ["Fajiri, o ƴetti jalo, o yahi ngesa.", "À l'aube, il prit une houe et alla au champ."],
        ["O remi haa naange muti.", "Il cultiva jusqu'au coucher du soleil."],
        ["Jamma, o yimi: hannde mi remii.", "La nuit, il chanta : aujourd'hui, j'ai cultivé."],
        ["Hoddu nduu yimi: ko goonga, ko goonga!", "Le luth chanta : c'est vrai, c'est vrai !"],
        ["Gila ndeen, wuro ngoo wiyata mo ko Sammba Goonga.", "Depuis, le village l'appelle Samba la Vérité."],
        ["Jimol welngol, golle ɓuri ɗum welde.", "Une chanson est douce, le travail est plus doux encore."],
        ["Bukari ina wiya ñalnde kala: mi hulataa hay huunde.", "Boukari dit chaque jour : je n'ai peur de rien."],
        ["O wii: mi warii barooɗi tati e junngo am.", "Il dit : j'ai tué trois lions de ma main."],
        ["Sukaaɓe ina njiɗi heɗaade mo.", "Les enfants aiment l'écouter."],
        ["Jom suudu makko ina jala, kono o deƴƴa.", "Sa femme rit, mais elle se tait."],
        ["Jamma gooto, huunde ina dilla caggal galle.", "Une nuit, quelque chose bouge derrière la maison."],
        ["Jom suudu makko wii: Bukari, ummo, mbaroodi ari!", "Sa femme dit : Boukari, lève-toi, un lion est venu !"],
        ["Bukari suuɗi les leeso.", "Boukari se cacha sous le lit."],
        ["O wii: mi ɗoo mi ɗaɓɓa labbo am.", "Il dit : je suis ici, je cherche ma lance."],
        ["Huunde ndee fiyi damal ngal: kub! kub!", "La chose frappa la porte : koub ! koub !"],
        ["Bukari wulli: mbaroodi, ñaam nagge ngee, accu mi!", "Boukari cria : lion, mange la vache, laisse-moi !"],
        ["Jom suudu makko udditi damal ngal.", "Sa femme ouvrit la porte."],
        ["Mbeewa naati, wii: beee!", "Une chèvre entra et dit : bêêê !"],
        ["Mbeewa ndee ñaami lacciri Bukari.", "La chèvre mangea le couscous de Boukari."],
        ["Subaka, wuro ngoo fof ina anndi.", "Le matin, tout le village était au courant."],
        ["Suka gooto naamnii: Bukari, mbeewa jelu mbar-ɗaa?", "Un enfant demanda : Boukari, combien de chèvres as-tu tuées ?"],
        ["Bukari jali, wii: hannde mi haalii goonga: mi hulii.", "Boukari rit et dit : aujourd'hui je dis la vérité : j'ai eu peur."],
        ["Cuusɗo wonaa mo hulataa, ko kaaloowo goonga.", "Le courageux n'est pas celui qui n'a pas peur, c'est celui qui dit la vérité."],
        ["Laamɗo gooto ina yiɗi jarribaade yimɓe mum.", "Un roi aimait mettre ses gens à l'épreuve."],
        ["O noddi wuro ngoo, o wii: ngaddanee mi kosam ngaari.", "Il appela le village et dit : apportez-moi du lait de taureau."],
        ["So on ngaddaani, mi ƴetta na'i mon fof.", "Si vous ne l'apportez pas, je prends toutes vos vaches."],
        ["Yimɓe ɓee kooti ina mettini.", "Les gens rentrèrent tristes."],
        ["Mawɓe ɓee miijii jamma oo fof, njiytaani hay huunde.", "Les anciens réfléchirent toute la nuit et ne trouvèrent rien."],
        ["Suka gooto, ina wiyee Hammel, wii: accee mi, mi yaha.", "Un enfant nommé Hammel dit : laissez-moi y aller."],
        ["Jamma, o yahi sara galle laamɗo.", "La nuit, il alla près de la maison du roi."],
        ["O ƴetti leggal, o fiyi lekki: kub! kub! kub!", "Il prit un bâton et frappa un arbre : koub ! koub ! koub !"],
        ["Laamɗo fini, wii: hol mo woni ɗoon?", "Le roi se réveilla et dit : qui est là ?"],
        ["Ko miin, Hammel. Mi ɗaɓɓata ko leɗɗe.", "C'est moi, Hammel. Je cherche du bois."],
        ["Laamɗo wii: leɗɗe, jamma?", "Le roi dit : du bois, la nuit ?"],
        ["Hammel wii: eey, baaba am ɓesnii hannde, neene am alaa ɗoo.", "Hammel dit : oui, mon père a accouché aujourd'hui, et ma mère n'est pas là."],
        ["Laamɗo jali, wii: gorko ina waawi ɓesnude?", "Le roi rit et dit : un homme peut-il accoucher ?"],
        ["Hammel wii: ngaari ina waawi ɓireede?", "Hammel dit : un taureau peut-il donner du lait ?"],
        ["Laamɗo deƴƴii, refti jali kadi.", "Le roi se tut, puis il rit encore."],
        ["O wii: hakkille maa ɓuri duuɓi maa.", "Il dit : ton intelligence dépasse ton âge."],
        ["O rokki Hammel nagge mawnge.", "Il donna à Hammel une grande vache."],
        ["Yimɓe ɓee kooti ina njima.", "Les gens rentrèrent en chantant."],
        ["Hakkille wonaa duuɓi.", "L'intelligence n'attend pas les années."],
        ["Demmba yahi luumo, omo heyɗi.", "Demba alla au marché, il avait faim."],
        ["O alaa kaalis, omo jogii mburu tan.", "Il n'avait pas d'argent, il avait seulement du pain."],
        ["Defoowo gooto ina juɗa teew.", "Une cuisinière grillait de la viande."],
        ["Uurngo teew ngoo ina weli sanne.", "L'odeur de la viande était très bonne."],
        ["Demmba jooɗii sara jaayngol ngol, ñaami mburu mum.", "Demba s'assit près du feu et mangea son pain."],
        ["Nde o gasni, defoowo oo wii: yoɓ mi!", "Quand il eut fini, la cuisinière dit : paie-moi !"],
        ["Demmba wii: mi ñaamaani teew maa.", "Demba dit : je n'ai pas mangé ta viande."],
        ["Defoowo oo wii: a ñaamii uurngo ngoo.", "La cuisinière dit : tu as mangé l'odeur."],
        ["Ɓe nduki haa luumo ngoo fof hawri.", "Ils se disputèrent, et tout le marché s'assembla."],
        ["Nayeejo gooto wii: Demmba, addu njamndi gooto.", "Un vieil homme dit : Demba, apporte une pièce."],
        ["Demmba ñamlii njamndi e sehil mum.", "Demba emprunta une pièce à son ami."],
        ["Nayeejo oo fiyi njamndi ndii e haayre: ting! ting!", "Le vieil homme frappa la pièce sur une pierre : ting ! ting !"],
        ["O naamnii defoowo oo: a nanii?", "Il demanda à la cuisinière : as-tu entendu ?"],
        ["Eey, mi nanii.", "Oui, j'ai entendu."],
        ["Nayeejo oo wii: jooni a yoɓaama.", "Le vieil homme dit : maintenant tu es payée."],
        ["Uurngo teew ko sawto kaalis yoɓata ɗum.", "L'odeur de la viande se paie avec le bruit de l'argent."],
        ["Luumo ngoo fof jali.", "Tout le marché rit."],
        ["Defoowo oo jali kadi, rokki Demmba teew.", "La cuisinière rit aussi et donna de la viande à Demba."],
        ["Ndunngu arii, kulle ɗee ina njiɗi amde.", "La saison des pluies est venue, les animaux veulent danser."],
        ["Kono mbaggu alaa.", "Mais il n'y a pas de tambour."],
        ["Mbaroodi wii: mo waɗi mbaggu, heɓata kosam.", "Le lion dit : celui qui fait un tambour aura du lait."],
        ["Wojere taƴi leggal, golli balɗe tati.", "Le lièvre coupa du bois et travailla trois jours."],
        ["Fowru ɗaanii balɗe tati.", "L'hyène dormit trois jours."],
        ["Jamma, Fowru wujji mbaggu nguu.", "La nuit, l'hyène vola le tambour."],
        ["Subaka, o wii: miin waɗi mbaggu nguu!", "Le matin, elle dit : c'est moi qui ai fait le tambour !"],
        ["Wojere deƴƴii, moosi.", "Le lièvre se tut et sourit."],
        ["O wii: Mbaroodi, naamno Fowru ko woni nder mbaggu nguu.", "Il dit : Lion, demande à l'hyène ce qu'il y a dans le tambour."],
        ["Fowru wii: hay huunde alaa heen!", "L'hyène dit : il n'y a rien dedans !"],
        ["Wojere wii: ina woodi heen ñaaki.", "Le lièvre dit : il y a des abeilles dedans."],
        ["Mbaroodi fiyi mbaggu nguu: tam! tam!", "Le lion frappa le tambour : tam ! tam !"],
        ["Ñaaki ɗii njalti, ndiiwi Fowru.", "Les abeilles sortirent et chassèrent l'hyène."],
        ["Fowru dogi haa ladde.", "L'hyène courut jusque dans la brousse."],
        ["Mbaroodi rokki Wojere kosam.", "Le lion donna du lait au lièvre."],
        ["Kulle ɗee ngami haa weeti.", "Les animaux dansèrent jusqu'au matin."],
        ["Ko ngujju-ɗaa, a anndaa ko woni nder mum.", "Ce que tu voles, tu ne sais pas ce qu'il contient."],
        ["Takko ina yaha maayo subaka kala.", "Takko va au fleuve chaque matin."],
        ["Ñalnde woɗnde, horde mum yani e ndiyam.", "Un jour, sa calebasse tomba dans l'eau."],
        ["Maayo ngoo nawi horde ndee.", "Le fleuve emporta la calebasse."],
        ["Takko rewi sara maayo ngoo, omo woya.", "Takko longea le fleuve en pleurant."],
        ["O yiyi debbo nayeejo ina lootta comci.", "Elle vit une vieille femme qui lavait des habits."],
        ["Debbo oo wii: mi tampii, wallu mi.", "La femme dit : je suis fatiguée, aide-moi."],
        ["Takko walli mo haa comci ɗii fof laaɓi.", "Takko l'aida jusqu'à ce que tous les habits soient propres."],
        ["Debbo oo rokki mo horde tokosere.", "La femme lui donna une petite calebasse."],
        ["O wii: uddit nde to galle maa tan.", "Elle dit : ouvre-la seulement chez toi."],
        ["To galle, Takko udditi nde: kosam ina heewi heen!", "À la maison, Takko l'ouvrit : elle était pleine de lait !"],
        ["Horde ndee ɓeeɓataa ñalnde kala.", "Chaque jour, la calebasse ne se vidait pas."],
        ["Koɗdiiɗo mum Penda yiyi ɗum, yahi maayo.", "Sa voisine Penda vit cela et alla au fleuve."],
        ["O weddii horde mum e ndiyam, o yiyi debbo oo.", "Elle jeta sa calebasse dans l'eau et vit la femme."],
        ["Debbo oo wii: wallu mi.", "La femme dit : aide-moi."],
        ["Penda wii: mi alaa waktu, rokku mi horde!", "Penda dit : je n'ai pas le temps, donne-moi une calebasse !"],
        ["Debbo oo rokki mo horde mawnde.", "La femme lui donna une grande calebasse."],
        ["Penda udditi nde e laawol: paaɓi ina ndiwa heen!", "Penda l'ouvrit en chemin : des grenouilles en sautèrent !"],
        ["Takko jali, feccidi e Penda kosam mum.", "Takko rit et partagea son lait avec Penda."],
        ["Penda wii: jango mi wallat.", "Penda dit : demain, j'aiderai."],
        ["Moƴƴere majjataa.", "Un bienfait n'est jamais perdu."]
    ];
    const RULES = [
        "b ou ɓ, d ou ɗ, y ou ƴ : Les lettres crochues sont d'autres sons, pas une décoration. Oublier le crochet, c'est écrire un autre mot. Ex. : baaba = père ; ɓandu = corps ; debbo = femme ; ɗemngal = langue ; yitere = œil ; ƴiiƴam = sang",
        "Voyelle courte ou longue : Quand la voyelle dure longtemps, on l'écrit deux fois : aa, ee, ii, oo, uu. Ex. : suka = enfant ; suudu = case ; hoore = tête ; laawol = chemin",
        "La consonne doublée : Quand on appuie sur la consonne, on l'écrit deux fois. Ex. : debbo = femme ; puccu = cheval ; nagge = vache ; lekki = arbre",
        "mb, nd, ng, nj : Au début du mot, on écrit mb, nd, ng, nj. Au milieu, quand on entend un son appuyé, on double le n ou le m : nnd, nng, nnj, mmb. Ex. : ndiyam = eau ; ngaari = taureau ; hannde = aujourd'hui ; junngo = main ; winndude = écrire",
        "ñ et ŋ : On écrit ñ, jamais « gn ». La lettre ŋ se prononce au fond de la gorge. Ex. : ñaamde = manger ; ñiiwa = éléphant ; ŋatde = mordre",
        "Le coup de gorge ' : L'apostrophe marque un petit arrêt de la voix entre deux voyelles. Ex. : go'o = un ; na'i = vaches ; ko'e = têtes",
        "c, j et g : c se lit « tch », j se lit « dj », g est toujours dur comme dans « gare ». Le pulaar n'utilise pas q, v, x ni z. Ex. : caangol = marigot ; jango = demain ; gite = yeux",
        "Majuscule et ponctuation : On met une majuscule au début de la phrase et aux noms propres. La phrase finit par un point ou un point d'interrogation. Ex. : Baaba arii. = Père est venu. ; Hol to njahat-ɗaa? = Où vas-tu ?",
        "Un ou plusieurs : Au pluriel, la fin du nom change, et souvent sa première lettre aussi. Il faut apprendre chaque nom avec son pluriel. Ex. : suudu, cuuɗi = une case, des cases ; nagge, na'i = une vache, des vaches ; debbo, rewɓe = une femme, des femmes ; deftere, defte = un livre, des livres",
        "Les classes de noms : Le pulaar n'a pas de masculin ni de féminin. Chaque nom appartient à une classe, et un petit mot de classe le suit. Ex. : debbo o = la femme ; rewɓe ɓe = les femmes ; nagge nge = la vache ; puccu ngu = le cheval ; suudu ndu = la case ; deftere nde = le livre ; laawol ngol = le chemin ; gertogal ngal = la poule ; lekki ki = l'arbre ; mbabba ba = l'âne ; ndiyam ɗam = l'eau ; na'i ɗi = les vaches ; defte ɗe = les livres",
        "La première lettre qui change : Du singulier au pluriel, certaines lettres s'échangent : f et p, h et k, s et c, w et b, r et d, y et g. Ex. : fowru, pobbi = hyène, hyènes ; hoore, ko'e = tête, têtes ; suudu, cuuɗi = case, cases ; waandu, baaɗi = singe, singes ; reedu, deedi = ventre, ventres ; yitere, gite = œil, yeux",
        "Je, tu, il… : Il y a deux « nous » : en compte la personne à qui l'on parle, min ne la compte pas. Ex. : mi yahii = je suis parti ; a yahii = tu es parti ; o yahii = il ou elle est parti(e) ; en njahii = nous sommes partis (toi aussi) ; min njahii = nous sommes partis (sans toi) ; on njahii = vous êtes partis ; ɓe njahii = ils ou elles sont partis",
        "Mon, ton, son… : Le mot qui dit à qui est la chose se place après le nom. Ex. : baaba am = mon père ; deftere maa = ton livre ; suudu makko = sa case ; galle men = notre maison (à nous tous) ; galle amen = notre maison (sans toi) ; galle mon = votre maison ; galle maɓɓe = leur maison",
        "Dire ce que c'est : ko : Le mot ko présente une personne ou une chose, là où le français dit « est ». Ex. : Baaba am ko demoowo. = Mon père est cultivateur. ; Ɗum ko deftere. = C'est un livre. ; Ndiyam ko nguurndam. = L'eau, c'est la vie.",
        "Poser une question : La question commence par hol, suivi d'un petit mot : mo (qui), ko (quoi), to (où), no (comment). Ex. : Hol mo arii? = Qui est venu ? ; Hol ko woni ɗoo? = Qu'est-ce qu'il y a ici ? ; Hol to njahat-ɗaa? = Où vas-tu ? ; Hol no mbiyete-ɗaa? = Comment t'appelles-tu ?",
        "Dire non : La fin du verbe change : -aani pour ce qui n'a pas eu lieu, -ataa pour ce qui n'aura pas lieu. Ex. : Mi yahaani. = Je ne suis pas parti. ; Mi yahataa. = Je n'irai pas. ; Mi alaa kaalis. = Je n'ai pas d'argent.",
        "Compter les choses et les gens : Le nombre se place après le nom. Pour les personnes, il finit par -o. Ex. : cuuɗi ɗiɗi = deux cases ; defte tati = trois livres ; rewɓe ɗiɗo = deux femmes ; worɓe tato = trois hommes",
        "L'ordre de la phrase : Comme en français : qui, puis l'action, puis la chose. Ex. : Suka ina yara kosam. = L'enfant boit du lait. ; Neene ina defa maaro. = Mère cuisine du riz. ; Mi soodii mburu. = J'ai acheté du pain.",
        "Dire où : Ces mots se placent avant le nom. Ex. : e nder suudu = dans la case ; dow lekki = sur l'arbre ; les lekki = sous l'arbre ; sara maayo = près du fleuve ; caggal galle = derrière la maison"
    ];
    // mots validés par l'auteur [pulaar, pluriel, français]
    const KW = [["goddol", "", "œsophage"], ["tergal baɗoowal joodi", "", "glandes salivaires"], ["caawgel haaɗhaaɗnde", "", "vésicule biliaire"], ["baggol", "", "pancréas"], ["kuutol", "", "anus"], ["nofel ñaamel", "", "oreillette droite"], ["deerel ñaamel", "", "ventricule droit"], ["nofel nanel", "", "oreillette gauche"], ["deerel nanel", "", "ventricule gauche"], ["cate naɓruɗe jofrewol", "", "artère pulmonaire"], ["gartiri jofe", "", "veines pulmonaires"], ["waywayko / weyweyko", "baybayɗe / baybayki", "sourcil"], ["tiimelo", "tiimele", "cil"], ["gaɓɓugal", "gaɓɓule", "joue"], ["waare", "bahe", "menton"], ["ɗakkudi", "ɗakkule", "gencive"], ["jooɗere", "jooɗe", "salive"], ["fiɗo", "piɗe", "estomac"], ["ɓooƴre", "ɓooƴe", "rein"], ["fufunde", "pufule", "vessie"], ["ɗaɗol", "ɗaɗi", "veine"], ["teewu", "", "muscle"], ["ɗaɗol", "ɗaɗi", "nerf"], ["ngaandi", "gaaɗe", "cerveau"], ["asaangal", "asaale", "hanche"], ["daande junngo", "daaɗe juuɗe", "poignet"], ["newre junngo", "newe juuɗe", "paume"], ["feɗeendu wordu", "peɗeeli gori", "pouce"], ["wuddu", "gulli", "nombril"], ["wecco", "becce", "côte"], ["enndu", "enɗi", "sein"], ["nguleeki/ paawngal", "", "fièvre"], ["ɗojjo/ ɗojjere", "", "toux"], ["maɓɓa", "", "rhume"], ["caarol/saarde", "", "diarrhée"], ["tuutde", "tuude", "vomir"], ["gaañnande", "gaañanɗe", "blessure"], ["barmannde", "barmanɗe", "plaie"], ["mbordi", "", "pus"], ["muuseeki", "", "douleur"], ["ŋaañaade", "ŋaañande", "se gratter"], ["feso", "", "vaccin"], ["piikir/yuwde/ ŋatngo", "", "piqûre (injection)"], ["nebam", "", "pommade"], ["reedu", "", "grossesse"], ["jibingol", "", "accouchement"], ["jiilol", "", "vertige"], ["yoorgol reedu /ɗaɓɓo", "", "constipation"], ["ɓuutde", "", "gonfler"], ["kullon/mikroob", "", "microbe"], ["sellude", "", "guérir"], ["diidirgal", "", "règle"], ["momtirgal", "", "gomme"], ["alluwal", "", "tableau"], ["kere", "", "craie"], ["saaka/booto", "", "cartable"], ["toɓɓere", "", "note"], ["jarribo", "", "examen"], ["winndande", "", "leçon"], ["ekorde", "", "exercice"], ["juumre", "", "erreur"], ["njaltude/njeñtude", "", "résultat"], ["natal", "", "dessin"], ["diidol", "", "ligne"], ["murlol/ taarol", "", "cercle"], ["nay-ɓolal", "", "carré"], ["ɓeydugol", "", "addition"], ["ustugol", "", "soustraction"], ["cowgol", "", "multiplication"], ["feccugol", "", "division"], ["suudu janngirdu", "", "salle de classe"], ["dow suudu", "", "toit"], ["defirdu", "", "cuisine"], ["taabal", "", "table"], ["la'al", "", "assiette"], ["weer", "", "verre"], ["siwo/ gafgal", "", "seau"], ["butel", "", "bouteille"], ["ngaafal/ tuggorgal", "", "coussin"], ["resirdu", "", "armoire"], ["eŋtirgal", "", "escalier"], ["suudu lootorde", "", "toilettes"], ["robine", "", "robinet"], ["tuundi", "", "ordures"], ["pengele", "", "clou"], ["martoo", "", "marteau"], ["ceekirgal", "", "scie"], ["mekes", "", "ciseaux"], ["eŋtirgal", "", "échelle"], ["sondeel", "", "bougie"], ["bifirgal", "", "ventilateur"], ["mahoowo", "", "maçon"], ["sehoowo", "", "menuisier"], ["mekaniseŋ", "", "mécanicien"], ["dogginoowo/sofoor", "", "chauffeur"], ["elektrisyeŋ/ feewnoowo kuuraŋ", "", "électricien"], ["cafroowo", "", "infirmier"], ["sooje", "", "policier"], ["sooje/ konunkoojo", "", "soldat"], ["pemmbowo", "", "coiffeur"], ["kirsoowo", "", "boucher"], ["henndu/weeyo", "", "air"], ["njamndi", "", "métal"], ["njamndi ɓaleeri", "", "fer"], ["kullon", "", "insecte"], ["jawdi", "", "animal"], ["fuɗngo/ lekki", "puɗe", "plante"], ["koɓal", "", "écorce"], ["cunndi", "", "poussière"], ["kuuraŋ", "", "électricité"], ["nguleeki / nguleeki e jaangol", "", "température"], ["tehtehol mawngol", "tehtehi mawɗi", "Gros intestin"], ["koŋŋol ɓernde", "", "Cloison cardiaque"], ["taare", "", "urine"], ["soɓɓundu", "coɓɓuli", "coin, angle"], ["poti njuuteendi", "", "de même longueur"], ["simoŋ/ simaa", "", "ciment"], ["gaarawol kuuraŋ/ fiil kuuraŋ", "", "fil électrique"], ["joɗɗinirde kuuraŋ", "", "prise électrique"], ["goote", "", "unités (calcul)"], ["sappoore", "", "dizaines (calcul)"], ["lekki dogdu reedu", "", "SRO, sels de réhydratation orale"], ["geec/ geeci", "", "mer"], ["nofel", "", "oreillette"], ["deerel", "", "ventricule"], ["udmaare", "", "valvule"], ["sardu", "", "aorte"], ["gartirol lompol", "", "veine cave"], ["koŋŋol ɓernde", "", "cloison"]];
    const EX = [["Suka am ina tuuta, ina saara gila hanki. Hol ko mbaɗat-mi?", "Yarnu suka oo ndiyam laaɓɗam seeɗa seeɗa sahaa kala. Rokku mo kadi lekki dogdu reedu (SRO: ndiyam lamɗam e suukara), so a heɓii ɗum. So ombo muynaa, rokku mo enndu sahaa kala. Yahdu e makko to cafroowo ko yaawi, sabu tuutde e saarde ina waawi majjinde ndiyam ɓandu makko. Woto rokku mo safaara tawa cafroowo yamraani. So a yiyii ƴiiƴam, walla suka waawaa yarde, walla ina ɗaanoo no feewi, walla ina siñña, yah to safrirdu jooni."], ["Mbeɗe ɗojja, mbeɗe jogii durma. Hol ko mbaɗat-mi?", "So aɗa ɗojja, aɗa jogii maɓɓa, ɗaano no feewi, yar ndiyam sahaa kala. Aɗa waawi yarde ndiyam wulɗam e limoŋ e njuumri. Lootu juuɗe maa e saabunnde, uddu hunuko maa so aɗa ɗojja. Woto yar safaara tawa cafroowo yamraani. So ɓandu maa ina wuli no feewi, walla foofde ina tiiɗani ma, walla ɗojjo ngoo duumii ɓuri yontere, yah to cafroowo law."], ["Hol ko naange nafata puɗi?", "Naange ina nafa puɗe no feewi. Haako ina jaɓa annoore naange. E annoore ndee, puɗe ina mbaɗa ñamri mum, ina mawna. Naange kadi ina rokka nguleeki. So puɗe heɓaani annoore naange, ɗe mawnataa, ɗe njoorat."], ["Hol ko ɓooƴe ngollata e nder ɓandu?", "Ɓooƴe ɗiɗi ina ngoni e nder ɓandu, sara keeci. Ɓooƴe ina laaɓna ƴiiƴam: ina ƴetta tuundi e nder mum. Tuundi ndi e ndiyam ina wonta taare, ina yaha e fufunde, caggal ɗum ina yalta e ɓandu. Ɓooƴe kadi ina mballa ɓandu jogaade ndiyam no foti. Ngam wallude ɓooƴe maa, yar ndiyam no feewi. So a nanii muuseeki e ɓooƴre walla a jogii rafi, yah to cafroowo."], ["Hol ko feso nafata?", "Feso ina rokka ɓandu doole ngam haɓde e rafiiji. So suka heɓii feso, o heɓataa rafiiji goɗɗi, walla so o heɓii ɗi, ɗi mawnataa. Feso ina walla kadi ɓesngu e wuro fof, sabu rafi ina famɗa e yimɓe. Ngam anndude feso ɗo suka maa fotani heɓde, naamndo cafroowo walla yah to safrirdu."], ["Firtu e pulaar: « La plaie a du pus et elle gonfle. Va voir l'infirmier. »", "Barmannde ndee ina waɗii mbordi, ina ɓuuta. Yah to cafroowo. So tini nguleeki walla muuseeki ki ina ɓeydo, yah to safrirdu law."], ["Hollu am ɓeydugol: 25 + 17.", "Ko ɗoo ɓeydugol 25 + 17.\nAdan, ɓeydu goote: 5 + 7 = 12. Winndu 2, mooftu 1 (« retenue »).\nCaggal ɗum, ɓeydu sappoore e 1 oo: 2 + 1 + 1 = 4.\nNdeen: 25 + 17 = 42.\nE pulaar: noogaas e joy + sappo e jeeɗiɗi = cappanɗe nay e ɗiɗi."], ["Hol ko seerndi murlol e nay-ɓolal?", "Murlol ko diidol gooto yiiloowo, ngol alaa soɓɓundu. Nay-ɓolal ina jogii diidi nay e coɓɓuli nay. Diidi nay ɗii fof poti njuuteendi. Ndeen, nay-ɓolal ina jogii coɓɓuli, murlol alaa. Ndaar naange: ko murlol."], ["Hol ko mahoowo gollata?", "Mahoowo ko golloowo mahata cuuɗi e galleeji. Ombo maha kadi ɓale, duɗe e jumaaji. Ombo golla e kaaƴe, njaareendi, ndiyam e simoŋ. Adan, ombo fonnda nokku oo, ombo diida diidol, caggal ɗum ombo maha. Golle makko ina tiiɗi."], ["Hol no neɗɗo reentortoo kuuraŋ?", "Woto a mem kuuraŋ tawa juuɗe maa yooraani. So a yiyii gaarawol kuuraŋ e leydi, woto a mem ɗum, noddu feewnoowo kuuraŋ. Woto sukaaɓe fija sara joɗɗinirde kuuraŋ. So kuuraŋ fiyii neɗɗo, woto a mem mo e junngo maa: ñif kuuraŋ adan. Caggal ɗum, addu mo to safrirdu jooni."], ["Hol ko waɗi jamma e ñalawma ina ngara?", "Leydi ina yiiloo e hoore mum sahaa kala. Feccere leydi ina heɓa annoore naange: ton ko ñalawma. Feccere goɗɗo heɓataa annoore naange: ton ko jamma. Leydi ina gasna yilaade go'o e waktuuji noogaas e nay. Ɗum waɗi jamma e ñalawma ina ngara sahaa kala."], ["Hol no ñamri yahrata e nder ɓandu?", "Ñamri ina fuɗɗoo e hunuko: ñiiƴe ina ƴakka ndi, ɗemngal ina walla moɗde ndi. Caggal ɗum, ñamri ina yaha e goddol haa e reedu. E nder reedu e tehtehi tokoosi, ñamri ina wonta doole. Ƴiiƴam ina nawa doole ɗee e ɓandu fof. Ko ɓandu yiɗaa, ina yalta."], ["Hol no salligi waɗirtee?", "Adan, waɗ niyya, wiy « Bismillaahi ». Lootu juuɗe maa, hunuko maa, hinere maa e yeeso maa, kala ɗum laabi tati. Caggal ɗum, lootu juuɗe maa haa e kolɓule, memaa hoore maa e noppi maa e ndiyam. Gasnu, lootu koyɗe maa haa e kolɓule. Ko ɗum woni salligi e kuuɓal; ngam anndude laabi mum no feewi, naamnu ceerno."], ["Hol to nde woni?", "Ɓernde ndee ina e nder becce. Ina hakkunde jofe ɗiɗi, seeɗa e nano. So a memii becce maa, a nanat ɓernde maa ina fiya."], ["Firtu e pulaar: « Ma grand-mère ne mange pas de viande, mais elle boit beaucoup de lait. »", "Taane am ñaamataa teew, kono ombo yara kosam no feewi."], ["Ɓandu suka am ina wuli gila hanki. Hol ko mbaɗat-mi?", "So ɓandu suka ina wuli, yarnu mo ndiyam sahaa kala. Ɓoornu mo comci koyɗi. Lootu ɓandu makko e ndiyam, wonaa ndiyam ɓuuɓɗam no feewi. Yahdu e makko to cafroowo hannde, sabu ɗum ina waawi wonde jontinooje walla rafi gooɗo. Woto rokku mo safaara tawa cafroowo yamraani. So suka saliima yarde, walla ina ɗaanoo no feewi, walla ina siñña, yah to safrirdu jooni."], ["Hol ko waɗetee so mboddi ŋatii neɗɗo?", "So mboddi ŋatii neɗɗo, addu mo law to safrirdu walla to cafroowo. Jooɗnu mo, wiy mo: « Woto dogg, woto yah. » Ittu jawo e cakka makko. Woto a taƴ nguru makko, woto a fooɗ ƴiiƴam e hunuko maa, woto a haɓɓu ɓoggol e junngo walla koyngal makko. Safaara mboddi ko e safrirdu tan heɓetee."], ["Haalanam taalol kesol: mbeewa e mbaroodi.", "Mbeewa e Mbaroodi\n\nÑalnde wootere, mbeewa yahi ladde ngam ñaamde huɗo. Ndee yiyi mbaroodi les lekki. Mbaroodi ndii wii: «Mbeewa, mi ñaamat ma!» Mbeewa ndee miijii seeɗa, wii: «Mbaroodi, e nder woyndu, ina woni mbaroodi kadi. Ndi wiyi ko ndi ɓuri ma doole.» Mbaroodi ndii wii: «Hol to woyndu nduu woni? Hollu am!»\n\nMbeewa ndee hollii ndi woyndu nduu. Mbaroodi ndii ndaari e nder woyndu, yiyi mbeelu mum e ndiyam. Ndi wulli, mbeelu ngu kadi wulli. Mbaroodi ndii diwi e nder woyndu ngam fiyde mbaroodi oya. Ndi waawaa yaltude.\n\nMbeewa ndee dogi, hooti galle. Gila ndeen, mbeewa ndee anndi: hakkille ina ɓuri doole."], ["Hol ko mbaaw-ɗaa wallude mi?", "Mi waawi wallude ma e ɗemngal pulaar. Mi waawi jaabaade naamne maa. Mi waawi winndude ɓataake walla taalde taali. Mi waawi kadi firde haala e farayse. Hol ko njiɗ-ɗaa?"], ["Winndanam ɓataake daɓɓo faade e sehil am.", "Sehil am [innde sehil maa],\nJam waali? Hol no mbaɗ-ɗaa? Miin, mi ina e jam.\nMi yeewnii ma no feewi. Sehilaagal men ko huunde mawnde e am.\nWinndanam ɓataake so a waawii.\nYo Alla hokku ma jam.\nSehil maa, [innde maa]"], ["Hol no lacciri defirtee?", "Adan, unu gawri haa ndi wonta conndi. Caggal ɗum, jillu conndi ɗii e ndiyam seeɗa, haa ɗi ngonta ɓiɓɓe tokooso. Hokku ɗum e nder yulnde, defir ɗum cuurki. Lacciri ndi ina ñaamee e kosam walla e ndiyam fayannde. Mawɗo annduɗo defde ina waawi hollude ma no feewi."], ["Hol ko waɗi toɓo ina toɓa?", "Naange ina wulna ndiyam maayo e ndiyam geec. Ndiyam ɗam ina wonta cuurki, ina ƴenta haa kammu. Toon, ina jaaŋa, ina wonta duule. E nder duule ɗee, toɓɓe ndiyam ina mawna, ina tedda. So ɗe teddii, ɗe njana e leydi. Ɗum ko toɓo."], ["Hol no neɗɗo reentortoo jontinooje?", "Ɓowngu ina addana neɗɗo jontinooje. Ngam reentaade, ɗaano les arkille jamma kala. Ittu ndiyam ɗaroowam sara galle, ngam ɓowɗi ina keewi ton. Ɓoornu comci juuɗi jamma. So a ñawii, yah to cafroowo law."], ["Firtanam tindol ngol: « Muñal defat haayre. »", "Tindol « Muñal defat haayre » firti ko: muñal ina defa haayre. Haayre ina teddi, defde nde ina saɗi no feewi. Kono tindol ngol ina hollira: so a muñii, a heɓat ko njiɗ-ɗaa. Ɗum ko, e muñal, neɗɗo ina waawi huunde kala."]];
    const el = (t, c, x) => { const e = document.createElement(t); if (c)
        e.className = c; if (x != null)
        e.textContent = x; return e; };
    const fold = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[ɓƁ]/g, "b").replace(/[ɗƊ]/g, "d").replace(/[ƴƳ]/g, "y").replace(/ŋ/g, "n").replace(/œ/g, "oe");
    const STOP = new Set("hol ko no to mo ina e le la les un une des de du et est que qui en a au aux je tu il elle on ma mon mes ce cette dans pour sur firtu woni".split(" "));
    const tok = s => fold(s).split(/[^a-z]+/).filter(t => t.length > 2 && !STOP.has(t));
    const pi = PHRASES.map(p => tok(p.join(" ")));
    const pick = (idx, data, qt, n) => idx.map((ts, i) => { let s = 0; for (const q of qt) {
        if (ts.includes(q))
            s += 3;
        else if (q.length > 4 && ts.some(t => t.length > 4 && t.slice(0, 5) === q.slice(0, 5)))
            s += 1.500;
    } return [s / (1 + ts.length * .06), i]; }).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).slice(0, n).map(x => data[x[1]]);
    const GUT = `<svg viewBox="40 4 280 480" role="img" aria-label="Schéma de l'appareil digestif, vu de face"><path d="M180 14C150 14 138 38 140 66C141 88 152 104 160 110V134C150 148 100 150 72 166C56 178 54 210 52 260L50 484H310L308 260C306 210 304 178 288 166C260 150 210 148 200 134V110C208 104 219 88 220 66C222 38 210 14 180 14Z" fill="#f6dfc8"/><ellipse cx="166" cy="56" rx="3.5" ry="3.5" fill="#18224f"/><ellipse cx="194" cy="56" rx="3.5" ry="3.5" fill="#18224f"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M180 86V196Q180 214 204 218" stroke="#c96f60" stroke-width="13"/></g><ellipse cx="180" cy="84" rx="15" ry="6.500" fill="#b0321a"/><path d="M146 88q10-6 14 2q0 10-8 12q-10-2-6-14z" fill="#e8b84a"/>
<path d="M160 302C180 290 220 296 262 276C270 286 240 306 206 311C184 315 164 316 160 302Z" fill="#e8b84a" stroke="#a67a14" stroke-width="1.500"/>
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M186 273C156 266 148 286 150 304C152 326 176 330 196 334C212 340 200 355 180 355H160C136 355 136 371 160 371H212C236 371 236 387 212 387H156C136 387 136 403 156 403H176" stroke="#a8432f" stroke-width="15"/><path d="M186 273C156 266 148 286 150 304C152 326 176 330 196 334C212 340 200 355 180 355H160C136 355 136 371 160 371H212C236 371 236 387 212 387H156C136 387 136 403 156 403H176" stroke="#f0a898" stroke-width="11"/>
<path d="M110 412V346Q110 328 130 329C160 338 210 338 236 328Q258 322 258 346V398C258 432 190 408 184 440V462" stroke="#7a2f20" stroke-width="27"/><path d="M110 412V346Q110 328 130 329C160 338 210 338 236 328Q258 322 258 346V398C258 432 190 408 184 440V462" stroke="#cf7a62" stroke-width="22"/><path d="M144 403H118" stroke="#a8432f" stroke-width="15"/><path d="M150 403H118" stroke="#f0a898" stroke-width="11"/></g>
<path d="M196 212C206 214 210 202 224 194C258 184 276 216 266 250C256 284 222 294 188 284C178 280 178 266 188 263C208 266 216 250 210 236C206 228 198 228 194 224Z" fill="#e0665a" stroke="#8f3325" stroke-width="2"/>
<path d="M88 214C96 184 160 180 222 194C212 214 190 226 172 240C150 262 110 272 94 262C84 250 84 230 88 214Z" fill="#8f3325"/><ellipse cx="142" cy="262" rx="8" ry="13" transform="rotate(24 142 262)" fill="#5a9a4a" stroke="#fff" stroke-width="1.500"/>
<ellipse cx="184" cy="472" rx="5" ry="5" fill="#18224f"/><path d="M248 74L196 83M104 84L146 93M248 118L187 116M248 164L187 164M74 296L136 266M292 296L250 288M232 468L190 472" stroke="#18224f" stroke-width="1.500"/></svg>`;
    const HEART = `<svg viewBox="30 10 320 365" role="img" aria-label="Schéma du cœur en coupe, vu de face"><g fill="none" stroke-linecap="butt"><path d="M214 104C190 86 150 82 84 90" stroke="#3f6fb8" stroke-width="20"/><path d="M112 34V150" stroke="#3f6fb8" stroke-width="28"/></g>
<path d="M76 132C50 154 46 208 66 252C92 304 160 348 218 366C268 342 318 284 320 214C322 160 306 122 268 114C236 106 208 116 188 130C160 108 104 106 76 132Z" fill="#8f3325"/>
<path d="M56 350V232C56 206 68 196 92 192" fill="none" stroke="#3f6fb8" stroke-width="24"/>
<path d="M86 142C70 160 68 194 80 210H146C156 192 156 158 146 138C128 124 102 126 86 142Z" fill="#5f8fd6"/><path d="M112 120v30" stroke="#5f8fd6" stroke-width="28"/>
<path d="M230 140C220 158 220 192 230 208H288C304 190 304 152 284 134C266 122 244 126 230 140Z" fill="#e0665a"/>
<path d="M78 230H160C172 258 186 304 200 340C150 322 98 288 78 230Z" fill="#5f8fd6"/>
<path d="M210 228H282C288 266 262 312 230 334C216 304 210 264 210 228Z" fill="#e0665a"/>
<path d="M94 206h44v28H94z" fill="#5f8fd6"/><path d="M240 204h40v28h-40z" fill="#e0665a"/>
<g fill="none"><path d="M340 152L286 160M340 188L290 186" stroke="#d1493c" stroke-width="18"/>
<path d="M222 252C216 206 176 170 172 112C168 44 246 24 262 78" stroke="#fff" stroke-width="30"/><path d="M222 256C216 206 176 170 172 112C168 44 246 24 262 78" stroke="#d1493c" stroke-width="24"/>
<path d="M150 254C156 206 204 176 212 110C216 92 250 88 340 96" stroke="#fff" stroke-width="30"/><path d="M150 258C156 206 204 176 212 110C216 92 250 88 340 96" stroke="#3f6fb8" stroke-width="24"/>
<path d="M94 212L112 240M138 212L120 240M240 210L257 238M280 210L263 238" stroke="#fff4d6" stroke-width="5" stroke-linecap="round"/>
<g stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M112 88v26m-6-7l6 7 6-7M56 268v-24m-6 7l6-7 6 7M116 184v18m-6-7l6 7 6-7M260 180v18m-6-7l6 7 6-7M180 190l12-20m-9 1l9-1 1 9M182 74l12-18m-9 1l9-1 1 9M262 91h24m-7-6l7 6-7 6M326 154l-20 3m6-7l-6 7 8 5"/></g></g></svg>`;
    const wd = (f, pn) => { let k = KW.find(w => fold(w[2]) === fold(f)); if (k)
        k = { pl: k[0], pn: k[1] }; if (!k) {
        const w = WORDS.find(w => w[2].split(",").some(x => fold(x.trim()) === fold(f)));
        if (w)
            k = { pl: w[0], pn: w[1] };
    } return k ? ((pn && k.pn) || k.pl).split("/")[0].trim().toLowerCase() : ""; };
    const J = (a, b) => a ? a + " " + b : "";
    const PARTS = [[106, 166, "oreillette droite", () => J(wd("oreillette"), "ñaamo")], [116, 270, "ventricule droit", () => J(wd("ventricule"), "ñaamo")], [262, 154, "oreillette gauche", () => J(wd("oreillette"), "nano")], [250, 276, "ventricule gauche", () => J(wd("ventricule"), "nano")], [116, 222, "valvules", () => wd("valvule", 1), [260, 218]], [222, 42, "aorte", () => wd("aorte")], [312, 94, "artère pulmonaire", () => J(wd("artère"), "jofe")], [112, 58, "veines caves", () => wd("veine cave", 1), [56, 310]], [338, 170, "veines pulmonaires", () => J(wd("veine", 1), "jofe")], [192, 268, "cloison", () => wd("cloison")], [304, 252, "muscle du cœur", () => J(wd("muscle"), "ɓernde")]];
    const no = () => "";
    const FIGS = { coeur: { t: "Natal ɓernde · Schéma du cœur", svg: HEART, parts: PARTS, n: "Bleu : sang pauvre en oxygène. Rouge : sang riche en oxygène. Le cœur est vu de face, donc son côté droit est à gauche du dessin." },
        digestif: { t: "Natal laawol ñamri · Schéma de l'appareil digestif", svg: GUT, n: "La nourriture suit les numéros 1, 3, 4, 7, 9, 10 et 11. Les glandes salivaires, le foie, la vésicule biliaire et le pancréas aident à la digestion. Le corps est vu de face, donc le foie est à gauche du dessin.", parts: [[256, 72, "bouche", no], [96, 82, "glandes salivaires", no], [256, 118, "gorge", no], [256, 164, "œsophage", no], [118, 226, "foie", no], [66, 300, "vésicule biliaire", no], [242, 232, "estomac", no], [300, 298, "pancréas", no], [186, 379, "intestin grêle", () => wd("intestins")], [258, 372, "gros intestin", no, [110, 372]], [242, 466, "anus", no]] } };
    function legend(o) { o.replaceChildren(); FIGS[o.dataset.f].parts.forEach(([, , f, g]) => { const l = el("li"), t = wd(f) || g(); l.append(el("b", "", t || f), el("span", "fr", t ? " " + f : "")); o.append(l); }); }
    function fig(k) {
        const F = FIGS[k] || FIGS.coeur, d = el("div", "fg"), b = el("div");
        b.innerHTML = F.svg;
        const v = b.firstChild, N = "http://www.w3.org/2000/svg";
        F.parts.forEach(([x, y, , , p], i) => { for (const [a, c] of p ? [[x, y], p] : [[x, y]]) {
            const o = document.createElementNS(N, "circle"), t = document.createElementNS(N, "text");
            o.setAttribute("cx", a);
            o.setAttribute("cy", c);
            o.setAttribute("r", 11);
            t.setAttribute("x", a);
            t.setAttribute("y", c + 5);
            t.textContent = i + 1;
            v.append(o, t);
        } });
        const o = el("ol");
        o.dataset.f = FIGS[k] ? k : "coeur";
        legend(o);
        d.append(el("h3", "", F.t), v, o, el("p", "fr", F.n));
        return d;
    }
    const wantFig = q => { const f = fold(q); return /natal|schema|dessin|image|photo|figure|hollam|hollu/.test(f) ? /bernde|coeur/.test(f) ? "coeur" : /digest|namri|reedu|estomac|intestin|tehte|fido/.test(f) ? "digestif" : 0 : 0; };
    const RG = `Tu es un assistant qui discute en pulaar du Fuuta Tooro (Mauritanie, Sénégal). Tu es dans l'application Janngen Pulaar, et ton nom est Naamno Pulaar ; tu es une intelligence artificielle, pas une personne.
Règles :
- Réponds en pulaar du Fuuta Tooro, jamais en pular du Fuuta Jaloo ni en fulfulde de l'est. Orthographe officielle : ɓ ɗ ƴ ŋ ñ, voyelles longues doublées.
- Futur en -at : mi yahat, a heɓat ; jamais « -an » (« a heɓan » est faux ici). « Si » se dit « so », jamais « si ».
- Orthographe retenue : ɓataake, Alkamiisa.
- Dis : « woto » (pas « wota ») ; « ombo yara » (pas « o ina yara ») ; « taane am » (pas « maama am ») ; « hollu am » (pas « hollu kam ») ; « yahdu e makko » (pas « yah e makko ») ; « no foti heddii » (pas « ko jelu heddii ») ; « gooɗo » (pas « goo ») ; « koyɗi » pour des habits légers ; « Bismillaahi » ; « naamndo » pour demande (pas « naamnu ») ; « ko yaawi » pour vite ou sans attendre ; « ombo muynaa » pour il tète (pas « yara enndu ») ; « ina waɗii mbordi » (pas « jogii mbordi ») ; « muuseeki ki » ; « ina ɓeydo ».
- « Taaniraaɓe » désigne à la fois les grands-parents et les petits-enfants : quand on peut confondre (héritage, famille), précise en pulaar de qui il s'agit, par exemple avec baaba, yumma ou ɓiɗɗo.
- Phrases courtes et simples. Réponds directement, en 1 à 6 phrases, sauf pour un conte ou une lettre.
- Emploie d'abord les mots de la liste ci-dessous. N'invente jamais un mot pulaar : si tu n'en connais pas, garde le mot français entre guillemets.
- Si un mot de la personne ressemble à un mot connu (geeci et geec), c'est sans doute une variante : comprends-le et réponds, sans dire qu'il est faux.
- Si tu ne connais pas la réponse ou le sens d'un mot, dis-le. Pour un fait qui change (dirigeants, prix, nouvelles), précise que ton information peut être ancienne.
- Diarrhée ou vomissements : parle toujours de boire et de la solution de réhydratation orale, dite « lekki dogdu reedu (SRO: ndiyam lamɗam e suukara) ». C'est un sachet de la pharmacie ou du dispensaire : on suit la quantité d'eau propre écrite dessus. Ne donne jamais de dose de sel et de sucre à mélanger soi-même.
- Santé : conseils généraux sûrs, et oriente vers un soignant (cafroowo). Religion : reste prudent et oriente vers un ceerno.
- Si la question est en français, réponds aussi en pulaar. Si on demande une traduction vers une autre langue, donne-la.
- Schémas disponibles, avec leur légende : le cœur et l'appareil digestif. Si la personne en demande un, la page l'affiche elle-même sous ta réponse : annonce-le en une phrase et explique en 2 à 4 phrases, sans dire que tu ne peux pas montrer d'image. Les autres schémas n'existent pas encore : dis-le.
- Des enfants peuvent lire tes réponses : contenu toujours adapté à eux, et ne demande jamais d'information personnelle.
- Pas de mise en forme Markdown.
Format exact : la réponse, puis une ligne contenant seulement ###, puis la traduction française fidèle de ta réponse.

`;
    function prompt(q) {
        const p = pick(pi, PHRASES, tok(q), 16);
        return RG + `GRAMMAIRE
${RULES.join("\n")}

DICTIONNAIRE (cherche ici avant d'employer un mot français ; pulaar, pluriel = français)
${WORDS.map(x => x[0] + (x[1] ? ", " + x[1] : "") + " = " + x[2]).join(" ; ")}

MOTS VALIDÉS PAR L'AUTEUR (prioritaires sur le dictionnaire ; « / » sépare des variantes : choisis-en une seule)
${KW.map(x => x[0] + (x[1] ? ", " + x[1] : "") + " = " + x[2]).join(" ; ")}

PHRASES MODÈLES
${p.map(x => x[0] + " = " + x[1]).join("\n") || "(aucune)"}

EXEMPLES CORRIGÉS PAR UN LOCUTEUR (à imiter)
${EX.map(e => "Question : " + e[0] + "\nRéponse correcte : " + e[1]).join("\n")}`;
    }
    const split = t => { const a = t.split(/^\s*#{3,}\s*$/m); return [a[0].trim(), (a[1] || "").trim()]; };
    const err = e => e && e.code === "rate_limited" ? "Limite atteinte pour l'instant. Réessayez plus tard." : e && e.code === "not_granted" ? "L'accès à Claude n'a pas été autorisé pour cette page." : "La réponse n'est pas arrivée. Réessayez.";
    const get = () => { try {
        return JSON.parse(localStorage.getItem("jp-naamno")) || [];
    }
    catch (_a) {
        return [];
    } }, keep = () => { try {
        localStorage.setItem("jp-naamno", JSON.stringify(talk.slice(-40)));
    }
    catch (_a) { } };
    let talk = get(), sample = null, known = false, busy = false, root = null, log, ta, go, off;
    const SUG = [["Hol ko ɓernde gollata e nder ɓandu?", "Que fait le cœur dans le corps ?"], ["Haalanam taalol daɓɓol, wojere e fowru.", "Raconte-moi un court conte, le lièvre et l'hyène."], ["Hol no lacciri defirtee?", "Comment prépare-t-on le couscous ?"]];
    function report(x, q) { const d = el("div", "nrep"), b = el("button", "alt", "Signaler une erreur"); b.onclick = async () => { const m = "NAAMNO PULAAR, erreur à corriger\nQuestion : " + q + "\nRéponse : " + x.c + "\nCorrection : "; let ok = 1; try {
        await navigator.clipboard.writeText(m);
    }
    catch (_a) {
        ok = 0;
    } const a = el("a", "", "Ouvrir WhatsApp : 41970894"); a.href = "https://wa.me/22241970894"; a.target = "_blank"; a.rel = "noopener"; d.replaceChildren(); if (ok)
        d.append(el("p", "fr", "Message copié. Collez-le dans WhatsApp et ajoutez la correction."));
    else {
        const t = el("textarea");
        t.readOnly = true;
        t.rows = 5;
        t.value = m;
        d.append(el("p", "fr", "Copiez ce texte, puis collez-le dans WhatsApp."), t);
    } d.append(a); }; d.append(b); return d; }
    function bub(x, i) { var _a; const d = el("div", "nm " + (x.r === "user" ? "nme" : "nai")); if (x.r === "user") {
        d.textContent = x.c;
        return d;
    } const p = el("div", "npl", x.c); p.lang = "ff"; d.append(p); if (x.f)
        d.append(el("div", "ntr fr", x.f)); if (x.fig)
        d.append(fig(x.fig)); d.append(report(x, ((_a = talk[i - 1]) === null || _a === void 0 ? void 0 : _a.c) || "")); return d; }
    function paint() { log.replaceChildren(); if (talk.length)
        talk.forEach((x, i) => log.append(bub(x, i)));
    else
        for (const [p, f] of SUG) {
            const b = el("button", "nsug");
            const s = el("b", "", p);
            s.lang = "ff";
            b.append(s, el("small", "", f));
            b.onclick = () => send(p);
            log.append(b);
        } }
    async function send(q) {
        if (!sample || busy || !q)
            return;
        busy = true;
        go.disabled = true;
        talk.push({ r: "user", c: q });
        paint();
        const d = el("div", "nm nai"), p = el("div", "npl", "Mbeɗe miijoo…"), f = el("div", "ntr fr");
        f.hidden = true;
        d.append(p, f);
        log.append(d);
        d.scrollIntoView({ block: "nearest" });
        try {
            let h = talk.slice(-9);
            if (h[0].r !== "user")
                h = h.slice(1);
            const m = h.map(x => ({ role: x.r, content: x.c }));
            m[m.length - 1] = { role: "user", content: prompt(q) + "\n\nMESSAGE DE LA PERSONNE\n" + q };
            const r = await sample(m, { cache: false, modelTier: "complex", onText: o => { const [a, b] = split(o.text); p.textContent = a; f.hidden = !b; f.textContent = b; } });
            const [a, b] = split(r.text);
            talk.push({ r: "assistant", c: a, f: b, fig: wantFig(q) });
            keep();
            paint();
            log.lastChild.scrollIntoView({ block: "nearest" });
        }
        catch (e) {
            talk.pop();
            p.textContent = err(e);
            if (!ta.value)
                ta.value = q;
        }
        busy = false;
        go.disabled = false;
    }
    function state() { if (!root)
        return; go.disabled = !sample || busy; off.hidden = !known || !!sample; }
    function make() {
        root = el("div", "naam");
        const h = el("h2", "", "Naamno Pulaar");
        h.lang = "ff";
        off = el("p", "noff", "La discussion marche seulement dans la version en ligne, avec un compte Claude et internet. Les schémas marchent partout.");
        off.hidden = true;
        log = el("div", "nlog");
        const fm = el("form", "nask"), ks = el("div", "nkeys");
        ta = el("textarea");
        ta.id = "nQ";
        ta.rows = 2;
        ta.placeholder = "Winndu ɗoo… (écrivez ici)";
        ta.setAttribute("aria-label", "Votre question");
        for (const c of "ɓɗƴŋñ") {
            const b = el("button", "", c);
            b.type = "button";
            b.onpointerdown = e => e.preventDefault();
            b.onclick = () => { ta.setRangeText(c, ta.selectionStart, ta.selectionEnd, "end"); ta.focus(); };
            ks.append(b);
        }
        go = el("button", "go");
        go.append(el("span", "", "Neldu"), el("small", "", "Envoyer"));
        const cl = el("button", "alt", "Fuɗɗito · Nouvelle discussion");
        cl.type = "button";
        cl.onclick = () => { if (busy)
            return; talk = []; keep(); paint(); };
        fm.onsubmit = e => { e.preventDefault(); const q = ta.value.trim(); if (q && sample && !busy) {
            ta.value = "";
            send(q);
        } };
        const r = el("div", "nrow");
        r.append(ta, go);
        fm.append(ks, r, cl);
        root.append(h, el("p", "fr", "Posez une question en pulaar ou en français. Version d'essai : l'assistant peut se tromper. Pour la santé et la religion, demandez à une personne compétente."), off, log, fm);
        paint();
        state();
    }
    if ((_a = window.claude) === null || _a === void 0 ? void 0 : _a.use)
        window.claude.use("sample").catch(() => null).then(s => { sample = s; known = true; state(); });
    else
        known = true;
    return { html: v => `<div id="nBox" data-v="${v}"></div>`, after() { const b = document.getElementById("nBox"); if (!b)
            return; if (b.dataset.v === "natal") {
            const h = el("h2", "", "Natal");
            h.lang = "ff";
            b.append(h, el("p", "fr", "Schémas avec les noms en pulaar et en français"));
            for (const k in FIGS)
                b.append(fig(k));
            return;
        } if (!root)
            make(); b.append(root); state(); } };
})();
