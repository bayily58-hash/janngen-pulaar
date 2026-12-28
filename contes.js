// Version 6.1 : nouveaux contes, écrits pour l'application. "#" id|image|titre pulaar|titre français ; puis phrase pulaar|phrase française
PIC["obj-hoddu"] = '<path d="M18 74q-6-24 16-28l26-8 8 14-18 22q-14 16-32 0z" fill="#92481f"/><path d="M28 70q-2-14 12-16l16-4 4 6-12 14q-10 10-20 0z" fill="#f0b07a"/><path d="M60 46L104 16" stroke="#4a2316" stroke-width="7" stroke-linecap="round"/><path d="M32 68L102 14M36 72L106 20" stroke="#fff3c0" stroke-width="1.8"/><path d="M92 14l6 9M99 10l6 9" stroke="#c9361f" stroke-width="4" stroke-linecap="round"/>';
PIC["obj-mbaggu"] = '<path d="M30 34q0 44 14 54h32q14-10 14-54z" fill="#92481f"/><ellipse cx="60" cy="34" rx="30" ry="11" fill="#fff3c0" stroke="#4a2316" stroke-width="3"/><path d="M32 46l12 40M46 48l6 40M60 48v40M74 48l-6 40M88 46L76 86" stroke="#ffc93c" stroke-width="3"/><path d="M20 12l28 18M100 12L72 30" stroke="#4a2316" stroke-width="5" stroke-linecap="round"/>';
Object.assign(ALIAS, { hoddu: "obj-hoddu", mbaggu: "obj-mbaggu", sammba: "famille-homme", takko: "famille-femme", bukari: "famille-homme", hammel: "famille-enfant", laamɗo: "famille-pere", julanke: "famille-homme", defoowo: "famille-femme", nayeejo: "famille-pere", lacciri: "nourriture-couscous" });
const TALEIMG = {};
for (const b of `
# conte-hoddu|obj-hoddu|Sammba e hoddu mum|Samba et son luth
Sammba ina jogii hoddu, kono o yiɗaa gollaade.|Samba a un luth, mais il n'aime pas travailler.
Subaka kala, yimɓe ɓee njaha ngesa.|Chaque matin, les gens vont au champ.
Sammba jooɗoo les lekki, fiya hoddu mum.|Samba s'assied sous un arbre et joue de son luth.
Ñalnde woɗnde, nayeejo gooto rewi ɗoon.|Un jour, un vieil homme passa par là.
O wii: hoddu maa ina weli, kono ina penda.|Il dit : ton luth est beau, mais il ment.
Sammba jali: hoddu ina waawi fende?|Samba rit : un luth peut-il mentir ?
Nayeejo oo wii: gila hannde, hoddu nduu haalata ko goonga tan.|Le vieux dit : à partir d'aujourd'hui, ce luth ne dira que la vérité.
Kikiiɗe, wuro ngoo fof ari heɗaade Sammba.|Le soir, tout le village vint écouter Samba.
Sammba yimi: mi remii ngesa mawnga!|Samba chanta : j'ai cultivé un grand champ !
Hoddu nduu yimi: o ɗaaniima ñalawma oo fof.|Le luth chanta : il a dormi toute la journée.
Yimɓe ɓee njali haa ngoyi.|Les gens rirent jusqu'aux larmes.
Sammba yimi: mi durii na'i teemedere!|Samba chanta : j'ai gardé cent vaches !
Hoddu nduu yimi: mbeewa wootere tan, nde majjii.|Le luth chanta : une seule chèvre, et elle s'est perdue.
Sammba hersi, hooti galle mum.|Samba eut honte et rentra chez lui.
Fajiri, o ƴetti jalo, o yahi ngesa.|À l'aube, il prit une houe et alla au champ.
O remi haa naange muti.|Il cultiva jusqu'au coucher du soleil.
Jamma, o yimi: hannde mi remii.|La nuit, il chanta : aujourd'hui, j'ai cultivé.
Hoddu nduu yimi: ko goonga, ko goonga!|Le luth chanta : c'est vrai, c'est vrai !
Gila ndeen, wuro ngoo wiyata mo ko Sammba Goonga.|Depuis, le village l'appelle Samba la Vérité.
Jimol welngol, golle ɓuri ɗum welde.|Une chanson est douce, le travail est plus doux encore.
# conte-bukari|animaux-chevre|Bukari cuusɗo|Boukari le courageux
Bukari ina wiya ñalnde kala: mi hulataa hay huunde.|Boukari dit chaque jour : je n'ai peur de rien.
O wii: mi warii barooɗi tati e junngo am.|Il dit : j'ai tué trois lions de ma main.
Sukaaɓe ina njiɗi heɗaade mo.|Les enfants aiment l'écouter.
Jom suudu makko ina jala, kono o deƴƴa.|Sa femme rit, mais elle se tait.
Jamma gooto, huunde ina dilla caggal galle.|Une nuit, quelque chose bouge derrière la maison.
Jom suudu makko wii: Bukari, ummo, mbaroodi ari!|Sa femme dit : Boukari, lève-toi, un lion est venu !
Bukari suuɗi les leeso.|Boukari se cacha sous le lit.
O wii: mi ɗoo mi ɗaɓɓa labbo am.|Il dit : je suis ici, je cherche ma lance.
Huunde ndee fiyi damal ngal: kub! kub!|La chose frappa la porte : koub ! koub !
Bukari wulli: mbaroodi, ñaam nagge ngee, accu mi!|Boukari cria : lion, mange la vache, laisse-moi !
Jom suudu makko udditi damal ngal.|Sa femme ouvrit la porte.
Mbeewa naati, wii: beee!|Une chèvre entra et dit : bêêê !
Mbeewa ndee ñaami lacciri Bukari.|La chèvre mangea le couscous de Boukari.
Subaka, wuro ngoo fof ina anndi.|Le matin, tout le village était au courant.
Suka gooto naamnii: Bukari, mbeewa jelu mbar-ɗaa?|Un enfant demanda : Boukari, combien de chèvres as-tu tuées ?
Bukari jali, wii: hannde mi haalii goonga: mi hulii.|Boukari rit et dit : aujourd'hui je dis la vérité : j'ai eu peur.
Cuusɗo wonaa mo hulataa, ko kaaloowo goonga.|Le courageux n'est pas celui qui n'a pas peur, c'est celui qui dit la vérité.
# conte-hammel|animaux-taureau|Hammel e laamɗo|Hammel et le roi
Laamɗo gooto ina yiɗi jarribaade yimɓe mum.|Un roi aimait mettre ses gens à l'épreuve.
O noddi wuro ngoo, o wii: ngaddanee mi kosam ngaari.|Il appela le village et dit : apportez-moi du lait de taureau.
So on ngaddaani, mi ƴetta na'i mon fof.|Si vous ne l'apportez pas, je prends toutes vos vaches.
Yimɓe ɓee kooti ina mettini.|Les gens rentrèrent tristes.
Mawɓe ɓee miijii jamma oo fof, njiytaani hay huunde.|Les anciens réfléchirent toute la nuit et ne trouvèrent rien.
Suka gooto, ina wiyee Hammel, wii: accee mi, mi yaha.|Un enfant nommé Hammel dit : laissez-moi y aller.
Jamma, o yahi sara galle laamɗo.|La nuit, il alla près de la maison du roi.
O ƴetti leggal, o fiyi lekki: kub! kub! kub!|Il prit un bâton et frappa un arbre : koub ! koub ! koub !
Laamɗo fini, wii: hol mo woni ɗoon?|Le roi se réveilla et dit : qui est là ?
Ko miin, Hammel. Mi ɗaɓɓata ko leɗɗe.|C'est moi, Hammel. Je cherche du bois.
Laamɗo wii: leɗɗe, jamma?|Le roi dit : du bois, la nuit ?
Hammel wii: eey, baaba am ɓesnii hannde, neene am alaa ɗoo.|Hammel dit : oui, mon père a accouché aujourd'hui, et ma mère n'est pas là.
Laamɗo jali, wii: gorko ina waawi ɓesnude?|Le roi rit et dit : un homme peut-il accoucher ?
Hammel wii: ngaari ina waawi ɓireede?|Hammel dit : un taureau peut-il donner du lait ?
Laamɗo deƴƴii, refti jali kadi.|Le roi se tut, puis il rit encore.
O wii: hakkille maa ɓuri duuɓi maa.|Il dit : ton intelligence dépasse ton âge.
O rokki Hammel nagge mawnge.|Il donna à Hammel une grande vache.
Yimɓe ɓee kooti ina njima.|Les gens rentrèrent en chantant.
Hakkille wonaa duuɓi.|L'intelligence n'attend pas les années.
# conte-luumo|maison-marche|Uurngo teew|L'odeur de la viande
Demmba yahi luumo, omo heyɗi.|Demba alla au marché, il avait faim.
O alaa kaalis, omo jogii mburu tan.|Il n'avait pas d'argent, il avait seulement du pain.
Defoowo gooto ina juɗa teew.|Une cuisinière grillait de la viande.
Uurngo teew ngoo ina weli sanne.|L'odeur de la viande était très bonne.
Demmba jooɗii sara jaayngol ngol, ñaami mburu mum.|Demba s'assit près du feu et mangea son pain.
Nde o gasni, defoowo oo wii: yoɓ mi!|Quand il eut fini, la cuisinière dit : paie-moi !
Demmba wii: mi ñaamaani teew maa.|Demba dit : je n'ai pas mangé ta viande.
Defoowo oo wii: a ñaamii uurngo ngoo.|La cuisinière dit : tu as mangé l'odeur.
Ɓe nduki haa luumo ngoo fof hawri.|Ils se disputèrent, et tout le marché s'assembla.
Nayeejo gooto wii: Demmba, addu njamndi gooto.|Un vieil homme dit : Demba, apporte une pièce.
Demmba ñamlii njamndi e sehil mum.|Demba emprunta une pièce à son ami.
Nayeejo oo fiyi njamndi ndii e haayre: ting! ting!|Le vieil homme frappa la pièce sur une pierre : ting ! ting !
O naamnii defoowo oo: a nanii?|Il demanda à la cuisinière : as-tu entendu ?
Eey, mi nanii.|Oui, j'ai entendu.
Nayeejo oo wii: jooni a yoɓaama.|Le vieil homme dit : maintenant tu es payée.
Uurngo teew ko sawto kaalis yoɓata ɗum.|L'odeur de la viande se paie avec le bruit de l'argent.
Luumo ngoo fof jali.|Tout le marché rit.
Defoowo oo jali kadi, rokki Demmba teew.|La cuisinière rit aussi et donna de la viande à Demba.
# conte-mbaggu|obj-mbaggu|Wojere, Fowru e mbaggu|Le lièvre, l'hyène et le tambour
Ndunngu arii, kulle ɗee ina njiɗi amde.|La saison des pluies est venue, les animaux veulent danser.
Kono mbaggu alaa.|Mais il n'y a pas de tambour.
Mbaroodi wii: mo waɗi mbaggu, heɓata kosam.|Le lion dit : celui qui fait un tambour aura du lait.
Wojere taƴi leggal, golli balɗe tati.|Le lièvre coupa du bois et travailla trois jours.
Fowru ɗaanii balɗe tati.|L'hyène dormit trois jours.
Jamma, Fowru wujji mbaggu nguu.|La nuit, l'hyène vola le tambour.
Subaka, o wii: miin waɗi mbaggu nguu!|Le matin, elle dit : c'est moi qui ai fait le tambour !
Wojere deƴƴii, moosi.|Le lièvre se tut et sourit.
O wii: Mbaroodi, naamno Fowru ko woni nder mbaggu nguu.|Il dit : Lion, demande à l'hyène ce qu'il y a dans le tambour.
Fowru wii: hay huunde alaa heen!|L'hyène dit : il n'y a rien dedans !
Wojere wii: ina woodi heen ñaaki.|Le lièvre dit : il y a des abeilles dedans.
Mbaroodi fiyi mbaggu nguu: tam! tam!|Le lion frappa le tambour : tam ! tam !
Ñaaki ɗii njalti, ndiiwi Fowru.|Les abeilles sortirent et chassèrent l'hyène.
Fowru dogi haa ladde.|L'hyène courut jusque dans la brousse.
Mbaroodi rokki Wojere kosam.|Le lion donna du lait au lièvre.
Kulle ɗee ngami haa weeti.|Les animaux dansèrent jusqu'au matin.
Ko ngujju-ɗaa, a anndaa ko woni nder mum.|Ce que tu voles, tu ne sais pas ce qu'il contient.
# conte-takko|maison-calebasse|Takko e horde maayo|Takko et la calebasse du fleuve
Takko ina yaha maayo subaka kala.|Takko va au fleuve chaque matin.
Ñalnde woɗnde, horde mum yani e ndiyam.|Un jour, sa calebasse tomba dans l'eau.
Maayo ngoo nawi horde ndee.|Le fleuve emporta la calebasse.
Takko rewi sara maayo ngoo, omo woya.|Takko longea le fleuve en pleurant.
O yiyi debbo nayeejo ina lootta comci.|Elle vit une vieille femme qui lavait des habits.
Debbo oo wii: mi tampii, wallu mi.|La femme dit : je suis fatiguée, aide-moi.
Takko walli mo haa comci ɗii fof laaɓi.|Takko l'aida jusqu'à ce que tous les habits soient propres.
Debbo oo rokki mo horde tokosere.|La femme lui donna une petite calebasse.
O wii: uddit nde to galle maa tan.|Elle dit : ouvre-la seulement chez toi.
To galle, Takko udditi nde: kosam ina heewi heen!|À la maison, Takko l'ouvrit : elle était pleine de lait !
Horde ndee ɓeeɓataa ñalnde kala.|Chaque jour, la calebasse ne se vidait pas.
Koɗdiiɗo mum Penda yiyi ɗum, yahi maayo.|Sa voisine Penda vit cela et alla au fleuve.
O weddii horde mum e ndiyam, o yiyi debbo oo.|Elle jeta sa calebasse dans l'eau et vit la femme.
Debbo oo wii: wallu mi.|La femme dit : aide-moi.
Penda wii: mi alaa waktu, rokku mi horde!|Penda dit : je n'ai pas le temps, donne-moi une calebasse !
Debbo oo rokki mo horde mawnde.|La femme lui donna une grande calebasse.
Penda udditi nde e laawol: paaɓi ina ndiwa heen!|Penda l'ouvrit en chemin : des grenouilles en sautèrent !
Takko jali, feccidi e Penda kosam mum.|Takko rit et partagea son lait avec Penda.
Penda wii: jango mi wallat.|Penda dit : demain, j'aiderai.
Moƴƴere majjataa.|Un bienfait n'est jamais perdu.
`.trim().split(/^# /m).filter(Boolean)) {
    const [h, ...L] = b.trim().split("\n"), [id, img, pl, fr] = h.split("|");
    TALEIMG[id] = img;
    TALES.push({ id, pl, fr, lines: L.map(x => x.split("|")) });
}
// Jime : chansons écrites pour l'application. Les chansons d'un auteur s'ajoutent dans le Studio, avec son accord.
const SONGS = [
    ["ji-demngal", "corps-langue", "Ɗemngal am", "Ma langue", ["Ɗemngal neene am, ɗemngal am,|Langue de ma mère, ma langue,", "mi janngat maa, mi winnda maa.|je t'apprendrai, je t'écrirai.", "Baaba am haali maa,|Mon père t'a parlée,", "taane am yimi maa,|ma grand-mère t'a chantée,", "miin ne, mi reenat maa.|moi aussi, je te garderai.", "Pulaar, pulaar, ɗemngal am,|Pulaar, pulaar, ma langue,", "so mi yejjitii maa, mi majjii.|si je t'oublie, je suis perdu."]],
    ["ji-maayo", "nature-fleuve", "Maayo men", "Notre fleuve", ["Maayo, maayo, maayo men,|Fleuve, fleuve, notre fleuve,", "ndiyam maa ko nguurndam men.|ton eau est notre vie.", "Subaka, laana ina yaha,|Le matin, la pirogue s'en va,", "kikiiɗe, laana ina arta.|le soir, la pirogue revient.", "Liɗɗi e nder, na'i e sara,|Les poissons dedans, les vaches au bord,", "sukaaɓe ina njima, ina njala.|les enfants chantent et rient.", "Maayo, maayo, maayo men,|Fleuve, fleuve, notre fleuve,", "Alla reen maa, reena en.|que Dieu te garde et nous garde."]],
    ["ji-jannde", "maison-ecole", "Ngaree janngen", "Venez, apprenons", ["Ngaree, ngaree, ngaree janngen,|Venez, venez, venez, apprenons,", "worɓe e rewɓe, ngaree janngen!|hommes et femmes, venez, apprenons !", "Mo janngaani hannde,|Celui qui n'étudie pas aujourd'hui,", "jango ina naamnoo laawol.|demain demandera son chemin.", "Deftere ko sehil,|Le livre est un ami,", "kuɗol ko jalo:|le stylo est une houe :", "remen hakkille men,|cultivons notre esprit,", "coñen ganndal.|récoltons le savoir."]]
];
// Hamet Amadou Ly, avec son accord : ses vidéos s'ouvrent sur sa chaîne YouTube ; l'audio hors ligne s'importe dans le Studio.
const HAMET = [
    ["ji-hamet-jime", "Jime pulaar", "Chants et poèmes : Semmbe Joomiraaɗo, Fibnde ngondiigu, So mi yiyaaka janngo, Afrik, Darnga…", "-3f3eYs-nXQ", "16:10"],
    ["ji-hamet-darnga", "Darnga", "Poème tiré de l'album Aadi", "UVQtJa5jKtY", "2:10"],
    ["ji-hamet-tenkoobe", "Tenkooɓe", "Poème : les envahisseurs", "BoWhexGaBKk", "2:21"]
];
const HAMETTV = [["Bojal", "Le chant de bravoure des gens du goumal", "g76Zihngvis", "13:43"], ["Gumalaa", "Origine et sens d'un chant des Seɓɓe", "mjQgqGfl8Ms", "16 min"], ["Saawaali", "Le chant des Lawɓe", "wcmt9fIboGE", "6:34"], ["Yeelaa", "Le chant que les Awluɓe tiennent des Seɓɓe", "AZq-nHSwoVQ", "17 min"], ["Pekaan", "Le chant des pêcheurs", "2aZ0mFOzX8Q", "30 min"]];
