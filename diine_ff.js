// Version 5.0 : Diine e pulaar. Kala diiɗol ina jokki e diiɗol farayse gonngol e diine.js.
const DIINE_FF = `
@foi-piliers
Seedaade: reweteeɗo alaa so wonaa Alla, Muhammadu (JKM) ko Nelaaɗo mum.
Juulde: juulɗeele joy ñalnde kala.
Asakal: rokkude geɓal e jawdi mum hitaande kala, so ndi yettiima keerol ngol diine haɓɓi.
Hoorde lewru koorka.
Hajjoyde Makka, laawol gootol e nguurndam, wonande jom mbaawka.
@foi-iman
Goonɗinde Alla Gooto, mo alaa denndidiiɗo.
Goonɗinde malaykaaji mum.
Goonɗinde defte mum: Tawreeta, Jabuura, Linjiila, Quraana.
Goonɗinde nelaaɓe mum, gila e Aadama haa e Muhammadu (JKM), cakkitiiɗo annabaaɓe ɓee.
Goonɗinde ñalnde sakkitiinde: ummital, ñaawoore, aljanna e jaynge.
Goonɗinde ko Alla hoddiri, ɗum e weli walla ɗum e muusi.
@foi-ihsan
Ko rewde Alla hono no aɗa yiya mo: so a yiyaani mo, kanko omo yiye.
Lislaam, goonɗinal e moƴƴere: Nelaaɗo (JKM) faccirii ɗi Jibiriilu, nde o ari e mbaadi neɗɗo, o naamnii mo.
@foi-shahada
Mi seediima reweteeɗo alaa so wonaa Alla, mi seediima Muhammadu ko Nelaaɗo Alla.
@foi-doit
Farillaaji ɗii ina mbaɗɗii juulɗo kellifaaɗo, jom hakkille. Sukaaɓe ina ekkinee juulde gila e duuɓi jeeɗiɗi, e yurmeende.
Farilla: gaɗɗo ɗum ina yoɓee, accuɗo ɗum ina jogii bakkaat.
Sunna: ko Nelaaɗo (JKM) waɗatnoo, o janngini. Ko yiɗaa (manduub): ina moƴƴi waɗde, accuɗo alaa bakkaat.
Ko dagii (halal), ko añaa (makruuh), ko harmi (haram): ɗum ko darnde golle goɗɗe ɗee.
@foi?
Doosɗe lislaam ko jelu?|Joy|Nay|Jeeɗiɗi
Hol mo woni cakkitiiɗo annabaaɓe ɓee?|Muhammadu (JKM)|Muusaa|Iisaa
@purete-eau
Ndiyam salligi ina foti laaɓde, won no ummorii nii: toɓo, woyndu, maayo, geec, robine. Goobol mum, dakmayeeki mum e luuɓeendi mum mbaylataako.
Ndiyam ɗam huunde laaɓnde wayli (kosam, saabunnde, ataaye) ina laaɓi, kono salligortaake. Ɗam soɓe wayli nafataa heen.
Ndiyam ɗam nokku mum wayli (leydi, lamɗam, huɗo) ina moƴƴi, ina salligoree.
Soɓeeji itteteeɗi e ɓandu, comci e nokku juulde: coofe, kuudi, ƴiiƴam dogoowam, tuure mbayliinde, mbabba-tugal.
Caggal taarorde, neɗɗo ina laɓɓinoroo ndiyam e junngo nano. So ndiyam alaa, kaaƴe walla kaayit. Naatir koyngal nanal, yaltir ñaamal.
Hoto bonnu ndiyam, hay so aɗa woni sara maayo.
@purete-wudu
Waɗ anniya e ɓernde maa, wii: Bismilla.
Lootu juuɗe maa ɗiɗi haa e jokkorɗe, laabi tati.
Wuyƴo hunuko maa, laabi tati.
Foof ndiyam seeɗa e hinere maa, fiiƴto, laabi tati.
Lootu yeeso maa fof, gila dow tiinde haa e waare, gila e nofru haa e nofru, laabi tati.
Lootu junngo maa ñaamo haa e fooɗoondu, laabi tati, naatnu ndiyam hakkunde peɗeeli. Refti nano.
Momtir juuɗe leppuɗe hoore maa fof, gila tiinde haa e keeci daande, ndutto-ɗaa to tiinde. Laawol gootol.
Momtu noppi maa, nder e boowal, e ndiyam kesam.
Lootu koyngal maa ñaamal haa e kolɓule, sooccu njaaɓirgal e hakkunde peɗeeli. Refti nanal.
So a gasnii, seedo.
@purete-farilla
Anniya, nde lootataa yeeso maa ndee.
Lootde yeeso.
Lootde juuɗe haa e pooɗooli.
Momtude hoore fof.
Lootde koyɗe haa e kolɓule.
Sooccirde tergal kala junngo.
Jokkondirde golle ɗee, hoto juutnu dartagol.
@purete-sunnaw
Lootde juuɗe haa e jokkorɗe e fuɗɗoode; wuyƴaade hunuko; foofde ndiyam e hinere, fiiƴtaade.
Ruttude juuɗe gila keeci daande haa to tiinde; momtude noppi; ƴettande ɗi ndiyam kesam.
Rewnude terɗe ɗee e laawol mum en.
Ko moƴƴi kadi: wiide Bismilla, fuɗɗoraade ñaamo, soccaade, lootde laabi ɗiɗi walla tati, famɗinde ndiyam. Ko ɓuri laabi tati ina añaa.
So a yejjitii farilla, ciftor-ɗaa ko juutaani, lootu tergal ngal e ko rewi heen koo. So juutii, lootu tergal ngal tan, juultu ko njuulno-ɗaa koo.
@purete-annule
Kala ko yalti e laabi ɗiɗi ɗii: coofe, kuudi, henndu, e ndiyameeje goɗɗe.
Ɗoyngol teddungol, faɗɗagol, mandilgol, majjude hakkille.
Memrude neɗɗo weltaare; memrude farji mum nder newre walla nder peɗeeli.
Sikkitaade so aɗa jogii salligi walla a alaa: to malikiyankooɓe, salligito.
Yaltude diine lislaam.
Ko firtataa salligi: ƴiiƴam yaltuɗam, tuutde, ñaamde, jalde, taƴde cegene walla sukundu.
Mo alaa salligi juulataa, taarotaako Kaaba, memataa Quraana.
@purete-ghusl
Ina waɗɗii caggal renndugol jom suudu e jom galle, so maniiyu yaltirii weltaare (hay e koyɗol), so ƴiiƴam lewru taƴii, so ƴiiƴam ɓesnugol taƴii.
Farillaaji: anniya, lootde ɓandu fof, sooccude ɓandu fof, jokkondirde, naatnude ndiyam haa e ɗaɗi sukundu.
No waɗirtee: lootu juuɗe maa, ittu soɓe, salligo, yuppu ndiyam e hoore laabi tati, lootu bannge ñaamo, refti bannge nano.
Ina moƴƴi walla ina jeyaa e sunna ñalnde aljumaa, ñalɗi juulɗeele ɗiɗi, e hade ihraam.
Debbo mo ƴiiƴam lewru mum arii juulataa, hoortaa. O yoɓtaa juulɗeele ɗee, kono omo yoɓa balɗe koorka.
@purete-tayammum
Fadu haa waktu juulde naata, ɗaɓɓu ndiyam tawo.
Waɗ anniya juulde, wii: Bismilla.
Fawu juuɗe maa ɗiɗi e leydi laaɓndi, ceenal walla haayre, laawol gadanol.
Momtu yeeso maa fof.
Fawtu juuɗe maa e leydi, laawol ɗiɗaɓol.
Momtir junngo nano junngo ñaamo, momtir ñaamo nano, haa e pooɗooli, e hakkunde peɗeeli.
Juul ɗoon e ɗoon.
@purete-regletay
Ina dagii so ndiyam alaa, so ndiyam yarteeɗam tan heddii, so ndiyam ina addana neɗɗo ñawu walla ina ɓeyda ngu, walla so ɗaɓɓude ndiyam ina yaltina waktu juulde.
Farillaaji: anniya, leydi laaɓndi, fawde juuɗe laawol gadanol, momtude yeeso, momtude juuɗe haa e jokkorɗe, jokkondirde, naatgol waktu, juulde ɗoon e ɗoon.
Sunnaaji: fawde juuɗe laawol ɗiɗaɓol, momtude haa e pooɗooli, rewnude golle e laawol mum en.
Ina lomtoo salligi, ina lomtoo kadi lootogal mawngal.
Taamamuuji gooto ko juulde farilla wootere tan. Naafilaaji ina mbaawi rewde heen. So farilla goɗɗo arii, waɗtu taamamuuji.
Kala ko firtata salligi ina firta ɗum. Ndiyam keɓaaɗam hade juulde ina firta ɗum. So a juulii haa a gasnii, juulde ndee ina moƴƴi.
Mo gaañiiɗo walla mo haɓɓaaɗo ina momtira ɗoon junngo leppungo, loota ko heddii koo.
@purete?
Farillaaji salligi ko jelu to malikiyankooɓe?|Jeeɗiɗi|Nay|Sappo
Juulɗeele farilla jelu njuulirtee taamamuuji gooto?|Wootere tan|Joy|Juulɗeele ñalawma fof
Hol ko lootetee haa e pooɗooli?|Juuɗe|Koyɗe|Yeeso
@priere-heures
Juulde|Rakaaji, daande|Waktu
Fajiri|2, daande toownde|Gila weetii haa naange fuɗa
Sallifanaa|4, daande lesre|So naange ooñiima hakkunde ñalawma
Takkusaan|4, daande lesre|So mbeelu huunde fotii e juuteendi mum (ko waasi limde mbeelu hakkunde ñalawma)
Futuro|3, daande toownde e 2 gadane|So naange mutii tan
Geeƴe|4, daande toownde e 2 gadane|So boɗeewol asamaan hiirnaange majjii
@priere-conditions
Won juulɗo, kellifaaɗo, jom hakkille; debbo: waas jogaade ƴiiƴam lewru walla ƴiiƴam ɓesnugol.
Waktu naata.
Jogaade salligi (walla lootogal mawngal, walla taamamuuji).
Ɓandu, comci e nokku laaɓa.
Suddaade: gorko, gila wuddu haa e koppi (ko ɓuri moƴƴude: walabe kadi); debbo, ɓandu mum fof so wonaa yeeso e juuɗe.
Huccude Qibla, Kaaba. To Moritani e Senegaal, ko fuɗnaange.
@priere-pasapas
Daro, huccu Qibla, waɗ anniya juulde ndee e ɓernde maa.
Toownu juuɗe maa, wii: Allaahu akbar.
Janngu Faatiha. To malikiyankooɓe, Bismilla haaltataake e daande toownde nder juulde farilla.
E rakaaji ɗiɗi gadani ɗii, janngu heen simoore walla aayeeje seeɗa.
Turo, keeci foccitoo, juuɗe ngona e koppi, wii: Subhaana rabbiyal aziimi.
Ummito, wii: Sami'allaahu liman hamidah, refti: Rabbanaa wa lakal hamdu.
Sujju: tiinde, hinere, juuɗe, koppi e peɗeeli koyɗe ngona e leydi, wii: Subhaana rabbiyal a'laa.
Jooɗo seeɗa, sujjito laawol ɗiɗaɓol. Rakaa gooto gasii.
Ummo, waɗ rakaa ɗiɗaɓo oo hono nii.
Caggal rakaa ɗiɗaɓo oo, jooɗo, jangu tahiyaatu.
So rakaaji ko tati walla nay, ummo, timmin keddiiɗi ɗii e Faatiha tan, e daande lesre.
So a yettiima cakkital, jooɗo, jangu tahiyaatu, juul e dow Nelaaɗo (JKM), ñaago Alla.
Salmin: Assalaamu alaykum, laawol gootol, yeeso maa huccita ñaamo.
@priere-farillaj
Anniya; Allaahu akbar gadanal, aɗa darii.
Faatiha, wonande imaam e juulɗo gooto; daraade nde o janngata nde.
Turaade, ummitaade.
Sujjuɗe ɗiɗi e dow tiinde, ummitaade hakkunde majje.
Jooɗaade ngam salminaango, salminde.
Deeƴde seeɗa e darnde kala, foccitaade, rewnude golle e laawol mum en.
Mo ina rewi imaam: waɗde anniya rewde mo, hoto adoo mo.
So farilla ŋakkii, waɗtaaka, juulde ndee moƴƴaani.
@priere-sunnaj
Noddinaango juulde renndaande, e iqaama.
Simoore caggal Faatiha e rakaaji ɗiɗi gadani, daraade ngam janngude nde.
Janngirde daande toownde walla lesre, no juulde ndee foti nii.
Allaahu akbar ko waasi wonde gadanal, e Sami'allaahu liman hamidah.
Tahiyaatu gadano e ɗiɗaɓo, e jooɗaade ngam mum.
Ko moƴƴi: toownude juuɗe e Allaahu akbar gadanal, wiide aamiin, subhaana e turgol e sujjannde, e qunuut e daande lesre to fajiri, hade turaade e rakaa ɗiɗaɓo.
@priere-textes
Yettoore ina woodani Alla, Joom winndere, Jom yurmeende, Jurumɗeero, Joom ñalnde ñaawoore. Ko aan tan min ndewata, ko e maa tan min njiilata ballal. Feewnu min e laawol pooccingol, laawol ɓe neeminɗaa ɓee, wonaa ɓe tikkanɗaa, wonaa majjuɓe.
Salminaaji ina ngoodani Alla, golle laaɓɗe ina ngoodani Alla, konnguɗi moƴƴi e juulɗeele ina ngoodani Alla. Jam won e maa, aan Annabi, e yurmeende Alla e barkeeji mum. Jam won e amen e jiyaaɓe Alla moƴƴuɓe. Mi seediima reweteeɗo alaa so wonaa Alla gooto, mo alaa denndidiiɗo; mi seediima Muhammadu ko jiyaaɗo mum e nelaaɗo mum.
@priere-annulej
Haalde e tewde, jaleede toownde, ñaamde walla yarde.
Firtaade salligi.
Accude farilla e tewde, walla ɓeydude rakaa, turgol walla sujjannde e tewde.
Woppude Qibla, walla waɗde golle keewɗe ɗe njeyaaka e juulde.
Woppude anniya juulde.
@priere-autres
Aljumaa: rakaaji 2 e daande toownde caggal khutbaaji ɗiɗi, e renndaande, nder jumaa. Ina lomtoo sallifanaa. Ina waɗɗii gorko kellifaaɗo, koɗɗo, celluɗo.
Saf'i e witri: rakaaji 2, refti 1, caggal geeƴe. Witri ko sunna tiiɗɗo.
Rakaaji 2 koyɗi hade juulde fajiri.
Juulɗeele ɗiɗi (koorka e taaske): rakaaji 2, noddinaango alaa. E gadano: takbiir 7, gadanal ngal limaama heen; e ɗiɗaɓo: takbiir 5 caggal ummagol. Khutba ina rewa heen.
Juulde maayɗo: ina daree, turgol alaa, sujjannde alaa. Anniya, takbiir 4 e ñaagaade maayɗo oo, refti salminde.
Taraawiih e koorka, juulde ñaagaade toɓo, juulde nde naange walla lewru nanngaa.
Ɗatal kiloomeeteruuji 80 walla ko ɓuri: juulɗeele rakaaji 4 mbontat 2. Ɗannotooɗo mo anniyi jooɗaade balɗe 4 timmuɗe walla ko ɓuri, ina timmina.
Ñawɗo: so waawaa daraade, ina juula ina jooɗii; so waawaa, ina lelii, ina joofna hoore. Juulde yantataa so hakkille ina heddii.
Waktuuji ɗi naafila añaa: caggal fajiri haa naange toowa, caggal takkusaan haa naange muta.
@priere?
Futuro ko rakaaji jelu?|Tati|Ɗiɗi|Nay
Hol ko janngetee e rakaa kala?|Faatiha|Tahiyaatu|Seedaade
Mande ɗannotooɗo juulata takkusaan rakaaji 2?|Gila kiloomeeteruuji 80|So o yaltii galle tan|Abada
@repare-principe
Sujjannde yejjitere (sujuud sahwi) ko sujjuɗe ɗiɗi, so a yejjitii huunde walla a ɓeydii huunde ko aan tewaani.
So a yejjitii sunna (ko ŋakki): sujjuɗe ɗiɗi HADE salminde. Ina wiyee qabli.
So a ɓeydii huunde (ko ɓurti): sujjuɗe ɗiɗi CAGGAL salminde. Ina wiyee ba'di.
So a yejjitii, a ɓeydii, e juulde wootere: HADE salminde.
Feewnitde ndee ko sunna. Ina feewnita sunnaaji, feewnitataa farillaaji abada.
@repare-comment
Hade salminde (qabli): gasnu tahiyaatu, sujju laabi ɗiɗi e takbiir, janngu tahiyaatu kadi, salmin.
Caggal salminde (ba'di): salmin, sujju laabi ɗiɗi e takbiir, janngu tahiyaatu, salmintu.
@repare-cas
Mi…|Hol ko mi waɗata
Mi yejjitii simoore caggal Faatiha|Feewnit HADE salminde
Mi yejjitii tahiyaatu gadano, mi dariima|Mi ruttotaako jooɗaade. Feewnit HADE salminde
Mi yejjitii tahiyaatu gadano, kono juuɗe am e koppi am ina e leydi tawo|Mi jooɗtoo. Feewnitgol alaa
Mi janngirii daande lesre ɗo daande toownde foti|Feewnit HADE salminde
Mi janngirii daande toownde ɗo daande lesre foti|Feewnit CAGGAL salminde
Mi yejjitii takbiiruuji ɗiɗi walla ko ɓuri (ko wonaa gadanal)|Feewnit HADE salminde
Mi yejjitii takbiir gooto|Hay huunde
Mi yejjitii qunuut walla subhaana|Hay huunde: wonaa sunna tiiɗɗo
Mi ɓeydii rakaa e yejjitere|Mi daroo nde mi siftori tan. Feewnit CAGGAL salminde
Mi sikkitiima: rakaaji 3 walla 4?|Mi lima ko ɓuri famɗude (3), mi ɓeyda rakaa. Feewnit CAGGAL salminde
Mi haalii seeɗa e yejjitere|Feewnit CAGGAL salminde
Mi yejjitii Faatiha, turgol walla sujjannde|Feewnitde yonaani: mi waɗta ko ŋakki koo, walla rakaa oo fof
Sikke ina ara e am sahaa kala|Mi faalaaka heen, mi jokka. Feewnit CAGGAL salminde
@repare-oublirep
So a yejjitii feewnitde hade salminde: waɗ nde nde ciftor-ɗaa, so juutaani. So juutii, nde yantii; kono so ko sabu sunnaaji tati walla ko ɓuri, juultu juulde ndee.
So a yejjitii feewnitde caggal salminde: waɗ nde nde ciftor-ɗaa kala, hay so ɓooyii.
Mo ina rewi imaam, yejjiti sunna, alaa ko feewnitata: imaam ina roondoo ɗum. Kono farillaaji ko o waɗooji hoore makko.
So imaam juumii, wii: Subhaanallaah. So o feewnitii, feewnitdu e makko.
@repare-retard
Naat e juulde ndee ɗoon e ɗoon, e darnde nde imaam woni ndee.
A heɓii rakaa oo so a turiima hade imaam ummitaade.
So imaam salminii, ummo, yoɓ rakaaji ɗi keɓaano-ɗaa ɗii, e janngo no ɗi mbaynoo nii.
@repare-rattraper
Ɗaaniiɗo walla jejjituɗo ina juula nde fini walla siftori, waktu kala.
Juulde ina yoɓee no wayno nii: limoore rakaaji wootere, daande wootere.
Ɗe njoɓee e laawol mum en. So ɗe keewaani (4 walla ko famɗi), ɗe adoo juulde waktu ndee.
So ɗe keewii (lebbi, duuɓi), yoɓ ñalnde kala ko mbaaw-ɗaa, hoto dartu, ñaago Alla yaafuya.
Debbo yoɓtaa juulɗeele balɗe ƴiiƴam lewru mum.
@repare?
Mi yejjitii simoore. Mande mi feewnitta?|Hade salminde|Caggal salminde|Mi feewnitataa
Mi ɓeydii rakaa e yejjitere. Mande mi feewnitta?|Caggal salminde|Hade salminde|Mi feewnitataa
Mi anndaa so mi waɗii rakaaji 3 walla 4. Mi lima…|3|4|Mi fuɗɗitoo
@jeune-regles
Koorka ko lewru jeenayaɓuru. Ina fuɗɗoo so lewru yiyaama, walla so balɗe 30 lewru ɓaawowru nduu timmii.
Ina waɗɗii juulɗo kellifaaɗo, jom hakkille, celluɗo, mo ɗannaaki.
Hoorde ko gila fajiri haa naange muta.
Anniya ina waɗee jamma, hade fajiri. To malikiyankooɓe, anniya gooto e fuɗɗoode lewru nduu ina yona; so taƴii (ɗatal, ñawu, ƴiiƴam lewru), anniyo kadi.
@jeune-casse
Ñaamde, yarde, simmude, e kala ko yettii reedu, naatiri hunuko, hinere walla nofru.
Renndugol jom suudu e jom galle, e yaltinde maniiyu e tewde.
Tuutnaade e tewde.
Ƴiiƴam lewru walla ƴiiƴam ɓesnugol, hay so arii seeɗa hade naange mutde.
Woppude anniya koorka.
@jeune-cassepas
Tuure ariinde e hoore mum, so hay huunde moɗtaaka heen.
Lootaade, soccaade, moɗde tuute mum.
Mbuubu, punndi laawol walla conndi naatɗi ko a yiɗaani.
Koyɗol jamma walla ñalawma. Weetde a lootaaki lootogal mawngal: looto, jokku koorka maa.
Lekkiiji, pikkiiji, toɓɓe: naamno ceerno maa e cafroowo maa.
@jeune-excuse
Neɗɗo|Ko fawii mo
Ñawɗo mo tijjaa sellude|Yoɓ balɗe ɗee
Ɗannotooɗo (kiloomeeteruuji 80 walla ko ɓuri)|Yoɓ balɗe ɗee
Debbo mo ƴiiƴam lewru walla ɓesnuɗo kesɗo|O hoortaa. Yoɓ balɗe ɗee
Debbo jom reedu kulanɗo hoore mum walla ɓiyum|Yoɓ balɗe ɗee
Debbo muyninoowo kulanɗo ɓiyum|Yoɓ balɗe ɗee, ñamminaa miskiino gooto ñalnde kala
Nayeejo mawɗo, ñawɗo mo sellataa|Yoɓgol alaa. Ina moƴƴi ñamminde miskiino gooto ñalnde kala
Suka|Hay huunde. Omo ekkinee seeɗa seeɗa
@jeune-repjeune
Yoɓde: ñalawma e ñalawma, hade koorka garooru.
Mo ñaami e yejjitere nder koorka ina jokka hoorde ñalnde heen. To malikiyankooɓe, omo yoɓa ñalawma oo. O alaa bakkaat.
Mo taƴi ñalawma koorka e tewde, tawi alaa sabaabu, ina yoɓa ñalawma oo, waɗa heen kaffaara.
Kaffaara, suɓo: ñamminde miskineeɓe 60 (muddo gooto neɗɗo kala, ɗum woni newe ɗiɗi keewɗe), walla hoorde lebbi ɗiɗi jokkondirɗi. Deftere ndee siftinii kadi rimɗinde maccuɗo: hannde maccungaagu ina harmi.
Mo leelni yoɓgol haa koorka goɗɗo ari, tawi alaa sabaabu, ina ɓeyda heen ñamminde miskiino gooto ñalawma kala.
@jeune-mieux
Suuhoor: ñaamde seeɗa hade fajiri. Taƴude law nde naange muti tan, e tamarooje walla ndiyam.
Janngude Quraana, juulde taraawiih, sakkaade, noddude hooruɓe taƴa.
Reende ɗemngal mum: fenaande alaa, ñohre alaa, duko alaa.
Ɗaɓɓude jamma laylatul qadri e jammaaji sappo cakkitiiɗi, teeŋti jammaaji teelɗi.
@jeune-fitr
Ina fawii juulɗo kala, mawɗo e tokooso. Jom galle ina rokkana ɓe o ñamminta ɓee.
Foti: saa'i gooto neɗɗo kala, ɗum woni mudduuji nay, ina wona kilooji 2,5 e ñamri leydi ndii (gawri, maaro, bele, tamarooje).
Ina rokkee miskineeɓe subaka juulde, hade juulde ndee. Ina waawi rokkeede ñalawma walla balɗe ɗiɗi ko adii.
@jeune-autresjours
Ko moƴƴi: balɗe 6 e lewru sawwaal, ñalnde Arafat wonande mo wonaani e hajju, ñalnde dewo, altine e alkamiisa, balɗe 3 e lewru kala.
Ko harmi: ñalnde juulde koorka e ñalnde taaske, e balɗe ɗiɗi garooje caggal taaske.
@jeune?
Laabi jelu anniya waɗetee to malikiyankooɓe, so taƴaani?|Laawol gootol e fuɗɗoode lewru|Waktu kala|Abada
Ɗannotooɗo mo hooraani ina foti…|Yoɓde balɗe ɗee|Hay huunde|Hoorde lebbi ɗiɗi
Muddo koorka ina rokkee…|Hade juulde ñalnde juulde|Lewru caggal mum|Hakkunde koorka
@zakat-quidoit
Juulɗo kala mo jawdi mum yettii keerol (nisaab).
Kaalis, kaŋŋe, njulaagu e jawdi mbaadi: caggal hitaande lewru timmunde.
Ndema: ñalnde ndema oo soñaa, fadataake hitaande.
Galle mo koɗ-ɗaa, comci, oto mo naftorto-ɗaa limtaaka heen.
@zakat-argentz
Jawdi|Keerol|Ko rokketee
Kaŋŋe|Dinaruuji 20, ina wona garamuuji 85|2,5 %
Kaalis (njamndi)|Dirhamuuji 200, ina wona garamuuji 595|2,5 %
Kaalis kaayit, konte, marsandiis|Coggu keerol dow ngol|2,5 %, ɗum woni 25 e 1 000 kala
@zakat-vaches
Limoore na'i|Ko rokketee
1 haa 29|Hay huunde
30 haa 39|Ñalbi 1 duuɓi 2, naatndi e hitaande tataɓere
40 haa 59|Nagge 1 duuɓi 3, naatnge e hitaande nayaɓere
60 haa 69|Ñalbi 2 duuɓi 2
70 haa 79|Ñalbi 1 duuɓi 2 e nagge 1 duuɓi 3
80 haa 89|Na'i 2 duuɓi 3
Ko ɓuri ɗoon|30 kala: ñalbi 1. 40 kala: nagge 1
@zakat-moutons
Limoore|Ko rokketee
1 haa 39|Hay huunde
40 haa 120|1
121 haa 200|2
201 haa 399|3
400 haa 499|4
Ko ɓuri ɗoon|1 e teemedere kala
@zakat-chameaux
Limoore|Ko rokketee
1 haa 4|Hay huunde
5 haa 9|Mbaalu walla mbeewa 1
10 haa 14|Baali 2
15 haa 19|Baali 3
20 haa 24|Baali 4
25 haa 35|Ngelooba dewa 1 hitaande 1, naatnde e ɗiɗaɓere
36 haa 45|Ngelooba dewa 1 duuɓi 2
46 haa 60|Ngelooba dewa 1 duuɓi 3
61 haa 75|Ngelooba dewa 1 duuɓi 4
76 haa 90|Gelooɗi dewi 2 duuɓi 2
91 haa 120|Gelooɗi dewi 2 duuɓi 3
Ko ɓuri 120|Naamno ceerno maa
@zakat-recolte
Keerol: wasqiiji 5, ina wona kilooji 650 e gawri njoorndi (gawri, maaro, makka, bele) walla tamarooje.
Ngesa nga toɓo walla ilam maayo yarni (waalo, jeeri): geɓal sappoɓal, 10 %.
Ngesa nga tampere walla kaalis yarni (motopompe, woyndu): feccere sappoɓal, 5 %.
@zakat-recoit
Fedde jeetati ɗe Quraana siftini (simoore 9, aaya 60): waasɓe, miskineeɓe, renndinooɓe asakal, ɓe ɓerɗe mum en ɗaɓɓetee, rimɗinde halfaaɓe, jom en ñamaale, laawol Alla, ɗannotooɗo ŋakkanaaɗo.
Rokkataake ɓe njamiraɗaa ñamminde: jinnaaɓe maa, ɓiɓɓe maa, jom suudu maa. Ñamminir ɓe jawdi maa.
Banndiraaɓe woɗɗuɓe waasɓe (bappaaño, denɗi) ina mbaawi heɓde nde.
@zakat?
Gila na'i jelu asakal fawii?|30|10|100
E kaalis, hol ko rokketee?|2,5 %|10 %|25 %
Ngesa waalo nga ilam yarni ina rokka…|Geɓal sappoɓal|Feccere|Hay huunde
@hajj-qui
Juulɗo kellifaaɗo, jom hakkille, baawɗo: cellal, kaalis ɗatal, laawol kisngol, e ko o accanta ɓesngu makko.
Laawol gootol e nguurndam. Ruttaade heen ko golle moƴƴe.
Ñamlataake, ñaagotaako ngam yahde.
Ina waɗee e lewru taaske, gila ñalnde 8 haa ñalnde 13.
@hajj-pil
Ihraam: anniya naatde e hajju.
Yahde hakkunde Safaa e Marwa, laabi 7 (sa'yi).
Wonde Arafat ñalnde 9, ñiiɓa ɗoon haa jamma naata, caggal naange mutde.
Taaraade Kaaba laabi 7 caggal Arafat (tawaaf ifaada).
@hajj-ihram
Ina naatee e nokku kaɓɓaaɗo (miiqaat). Wonande ummoriiɓe Afrik hirnaange, ko Juhfa, sara Raabig. E laana diwoowa, neɗɗo ina heblo ko adii, naata e ihraam nde o rewi dow nokku oo. Adotooɓe Madiina ina naatira Zul-Hulayfa.
Lootaade, juulde rakaaji ɗiɗi, waɗde anniya, refti wiide talbiya.
Gorko ina ɓoornoo bagiiji ɗiɗi ɗi ñootaaka, e paɗe. Debbo ina jogii comci mum, yeeso e juuɗe ina peeñi.
Laabi tati: hajju tan (ifraad, ko ɓuri moƴƴude to malikiyankooɓe), umra refti hajju (tamattu'), ɗiɗi ɗee fof (qiraan). Ɗiɗi cakkitiiɗe ɗee ina ɗaɓɓi hirsude.
@hajj-interd
Comci ñootaaɗi e suddude hoore (wonande gorko).
Urnaade, femmbaade walla taƴde sukundu, taƴde cegene.
Raddude walla warde jawdi ladde (so wonaa bonnooje: mboddi, yahre, doombru).
Haɓɓude dewgal, e renndugol jom suudu e jom galle. Hade Arafat, ɗum ina bonna hajju.
Dukde e haalde konnguɗi bonɗi.
Mo femmbii, urnii walla ɓoornii ko ñootaa ina soodtoo, suɓoo: hoorde balɗe 3, ñamminde miskineeɓe 6, walla hirsude mbaalu.
@hajj-jours
Ñalawma|Ko waɗetee
Nde njettii-ɗaa|Taaraade Kaaba laabi 7, rakaaji 2, ndiyam Zamzam, laabi 7 hakkunde Safaa e Marwa
8 lewru taaske|Yahde Minaa, juulde ɗoon, waalaade ɗoon
9 lewru taaske|Arafat: ñaagaade Alla gila kikiiɗe haa naange muta. Refti waalaade Muzdalifa
10 (taaske)|Weddaade kaaƴe 7 e jamra mawnde, hirsude so ina fawii, femmbaade walla taƴde sukundu, taaraade Kaaba laabi 7 (ifaada)
11 e 12|To Minaa: caggal hakkunde ñalawma, kaaƴe 7 e jamra kala e tati ɗee
13|Hono nii, wonande keddiiɗo
Nde yaltataa|Taaraade laabi 7 baynondiral
@hajj-oublih
Doosgal ŋakkii: hirsude lomtotaako ngal. Mo daraaki Arafat alaa hajju hitaande heen.
Ko waɗɗinoo ŋakkii (weddaade kaaƴe, waalaade Minaa, naatde e ihraam to miiqaat…): hirsu jawdi.
@hajj-omra
Ina waɗee e hitaande ndee fof. To malikiyankooɓe, ko sunna tiiɗɗo, laawol gootol e nguurndam.
Doosɗe tati: ihraam, taaraade Kaaba laabi 7, laabi 7 hakkunde Safaa e Marwa. Refti femmbaade walla taƴde sukundu.
Juuraade jumaa Nelaaɗo (JKM) to Madiina, salminde mo, ko golle moƴƴe sanne. Wonaa doosgal hajju.
@hajj-talbiya
Mi noottiima, aan Alla, mi noottiima. Mi noottiima, a alaa denndidiiɗo, mi noottiima. Yettoore, neema e laamu ko aan jeyi. A alaa denndidiiɗo.
@hajj?
Hol to neɗɗo foti wonde ñalnde 9 lewru taaske?|To Arafat|To Madiina|To Safaa
Laabi jelu Kaaba taaretee?|7|3|10
Hajju ina waɗɗii…|Laawol gootol e nguurndam, so mbaawka ina woodi|Hitaande kala|Duuɓi joy kala
@mariage-pilm
Gorko e debbo mbaawɓe resondirde (ƴeew: « Ɓe dewgal haɗi »).
Wali debbo oo: baaba mum, ɓiyum gorko, banndum gorko, walla banndiraaɗo bannge baaba, juulɗo, kellifaaɗo, jom hakkille.
Teŋe, ɗe debbo oo jeyi.
Konnguɗi ɗii: wali ina rokka dewgal, gorko ina jaɓa, e haala laaɓtungal, keerol waktu alaa.
Seedeeji ɗiɗi nuunɗuɗi, hade resondirɓe hoɗdude.
@mariage-accord
Debbo ina naamnee miijo mum. Nelaaɗo (JKM) wii: hoto resnu debbo tawa naamnaaka. O rokkii suɓngo debbo mo resnaa ko yiɗaani.
Dewgal ina hollitee, suuɗetaake. Ñamri ina waɗee (waliima).
Winndinee dewgal ngal to laamu: sariya leydi ndii ina haɓɓi duuɓi e kaayitaaji. Ɗum ina reena debbo e sukaaɓe.
Ko adii: suɓo diine e jikku moƴƴo. Hoto ɗaɓɓu debbo mo goɗɗo fodaa.
@mariage-dot
Ko ɓuri famɗude to malikiyankooɓe: nayaɓal dinaar kaŋŋe (ina wona garaam 1 kaŋŋe), walla dirhamuuji 3 kaalis. Keerol toowngol alaa, kono teŋe koyɗe ɓuri moƴƴude.
Ko debbo oo tan jeyi ɗe, wonaa ɓesngu mum. Omo waawi yaafaade heen, so ko e muuyo mum.
Ɗe ina mbaawi yoɓeede ɗoon e ɗoon, walla geɓal heen ina leelnee.
So seerndu arii hade ɓe hoɗdude, debbo oo ina jogii feccere teŋe kaɓɓaaɗe ɗee.
@mariage-interdits
Sabu ƴiiƴam: yumma e maama, ɓiyum debbo e taaniraaɗo, banndiraaɗo debbo, gogoo e yummiraaɗo, ɓiy banndum.
Sabu kosam: debbo muyninɗo suka e duuɓi mum ɗiɗi gadani ina wonta yumma mum kosam. Endam ƴiiƴam ko harmini ɗum, endam kosam ina harmina ɗum. To malikiyankooɓe, hay seeɗa ina yona.
Sabu dewgal: yumma jom suudu maa, ɓiy jom suudu maa so on koɗdii, jom suudu baaba maa, jom suudu ɓiya.
Banndiraaɓe rewɓe ɗiɗo e sahaa gooto, walla debbo e gogoo mum walla yummiraaɗo mum.
Debbo gonɗo e dewgal, walla debbo gonɗo e edda tawo.
Dewgal waktu kaɓɓaaɗo (mut'a) e wostondirgol rewɓe ɗiɗo tawa teŋe alaa (sigaar) ina harmi.
@mariage-droits
Ko fawii gorko: ñamri, comci, hoɗorde, e jikku moƴƴo.
Debbo ina jogii jawdi mum: kaalis mum e jawle mum ko kanko jeyi.
Ɓe ɗiɗo fof ina poti teddinondirde, nuunɗude, muñde, nehde sukaaɓe. So luural arii, mawɗo ɓesngu kala ina naata heen.
Nelaaɗo (JKM) wii: ɓurɗo moƴƴude e mon ko ɓurɗo moƴƴande ɓesngu mum.
Gorko ina waawi jogaade rewɓe nay, so nuunɗii hakkunde maɓɓe: ko ɓe ñaamata, hoɗorde, jammaaji. So o huli waasde nuunɗude, gooto tan (Quraana 4:3).
@mariage-divorce
Ko ɗum ko dagii ko ɓuri añeede. Ina eteree tawo nanondirde.
Laawol moƴƴol: seerndu wootere tan, tawa ƴiiƴam lewru alaa, tawa ɓe ndenndaani gila ƴiiƴam ɗam taƴi. Gorko ina waawi ruttude jom suudu mum nder edda, caggal laawol gadanol e ɗiɗaɓol.
Caggal tataɓol ngol, o waawaa ruttude mo, so wonaa debbo oo waɗii dewgal goonga e goɗɗo, ngal gasi.
Debbo ina waawi ɗaɓɓude seerndu e yoɓde (khul'), walla to ñaawoowo so o tooñaama.
Sukaaɓe ina njogii jojjanɗe mum en: baaba ina ñammina ɓe, yumma ina adoo jogaade ɓe.
@mariage-idda
Ngonka|Juuteendi
Ceeraaɗo mo ƴiiƴam lewru mum ina ara|Laaɓalaaji 3
Ceeraaɗo mo ƴiiƴam lewru mum arataa|Lebbi 3
Jom reedu (ceeraaɗo walla mo gorko mum maayi)|Haa o ɓesna
Mo gorko mum maayi|Lebbi 4 e balɗe 10
Ceeraaɗo hade hoɗdude|Edda alaa
@mariage?
Hol jeyɗo teŋe?|Debbo oo|Baaba makko|Wuro ngoo
Debbo mo gorko mum maayi, mo alaa reedu, ina fada…|Lebbi 4 e balɗe 10|Lebbi 3|Hitaande
Seedeeji jelu poti?|Ɗiɗi|Alaa|Sappo
@heritage-avant
Ruttude ko maayɗo oo jeyaano: kaɓirɗe luɓaaɗe, jawle kalfinaaɗe, tolomaaji.
Yoɓde surgol, ko ɓurtaani.
Yoɓde ñamaale mum, teŋe ɗe jom suudu yoɓaaka ina heen.
Rokkude wasiya mum: tataɓal ko heddii tan, wonaa donoowo, so wonaa donooɓe heddiiɓe njaɓii.
Feccude ko heddii koo fof hakkunde donooɓe.
@heritage-parts
Donoowo|Geɓal mum
Gorko|1/2 so debbo oo alaa ɓiɓɓe; 1/4 so omo jogii
Jom suudu (walla jom suudu en fof)|1/4 so gorko oo alaa ɓiɓɓe; 1/8 so omo jogii
Yumma|1/3; kono 1/6 so ɓiɓɓe ina ngoodi, walla banndiraaɓe ɗiɗo walla ko ɓuri
Baaba|1/6 so ɓiɗɗo gorko ina woodi; 1/6 e ko heddii so ko ɓiɓɓe rewɓe tan; ko heddii koo fof so ɓiɓɓe ngalaa
Ɓiɗɗo debbo gooto|1/2
Ɓiɓɓe rewɓe ɗiɗo walla ko ɓuri, ɓiɗɗo gorko alaa|2/3 kamɓe fof
Ɓiɓɓe worɓe e rewɓe|Ko heddii koo. Gorko ina heɓa geɓe rewɓe ɗiɗo
Banndiraaɗo debbo gooto, baaba gooto yumma gooto|1/2, so ɓiɓɓe ngalaa, baaba alaa, banndiraaɗo gorko alaa
Banndiraaɓe rewɓe ɗiɗo walla ko ɓuri|2/3, e ngonka hee kanka
Banndiraaɓe worɓe e rewɓe|Ko heddii koo, so ɓiɗɗo gorko alaa, baaba alaa. Gorko ina heɓa geɓe rewɓe ɗiɗo
Banndiraaɗo bannge yumma tan|1/6; so ɓe keewii 1/3, geɓe potɗe, so ɓiɓɓe, baaba e maama gorko ngalaa
Maama debbo|1/6, so yumma alaa
@heritage-animaux
Jawle ɗee ina peccee hono kaalis nii: ko geɓe ɗee gootum. Na'i, baali, be'i, gelooɗi, pucci, bamɗi e gertooɗe, fof ina ndonee.
Coggal ngal ina limee yeeso donooɓe ɓee fof. Jawle ɗe woɗɓe kalfini ina ndutta e jom mum en.
Ina ceerndee leñol e leñol, refti duuɓi, gorko walla debbo, e cellal: nagge ɓireteenge fotaani e ñalbi.
Ina waɗanee jawdi kala coggu, e yimɓe annduɓe luumo. Ina waɗee geɓe potɗe coggu, no jojjanɗe ɗee poti nii. Urɓa ina waawi waɗeede.
So geɓal yanii e feccere jawdi, donoowo gooto ina ƴetta jawdi ndii, yoɓa heddiiɓe ko ɓurti koo; walla ndi yeeyee, kaalis oo feccee.
Kosam, ɓikkoy jibinaaɗe caggal maayde, e kaalis ko yeeyaa, ko donooɓe ɓee fof njeyi, no geɓe mum en poti nii.
Ɓiɓɓe rewɓe, jom suudu e yumma ina njogii hakke e jawdi e leydi hono worɓe nii. Jogaade ɗum hakkunde worɓe tan ko tooñange.
@heritage-biens
Huunde fof ina naata e ndonu: kaalis, konte, kaŋŋe, galle, leydi, ngesa, oto, motopompe, laana, telefoŋ, kaɓirɗe galle, marsandiis, e ñamaale ɗe maayɗo oo rewatnoo woɗɓe.
Kaalis ina feccee ɗoon e ɗoon, no geɓe ɗee poti nii.
Galle, ngesa walla oto: ina waɗanee coggu. Ina yeeyee, feccee; walla donoowo gooto ina soodta geɓe woɗɓe ɓee; walla ina jogodee, ko ɗum addata koo feccee.
Hay gooto ƴettataa hade feccude. Geɓe sukaaɓe ina ndeenanee ɓe, e juuɗe neɗɗo nuunɗuɗo.
Peccee law, mbinndee, e ceerno walla ñaawoowo, e seedeeji.
@heritage-exemples
Gorko maayi, accii jom suudu, ɓiɓɓe worɓe 2, ɓiɓɓe rewɓe 3 e na'i 24 potɗi coggu. Jom suudu: 1/8, ko na'i 3. Heddii na'i 21 e geɓe 7: na'i 6 gorko kala, na'i 3 debbo kala.
Debbo maayi, accii gorko mum, yumma mum, ɓiɗɗo gorko, ɓiɗɗo debbo e 360 000 MRU. Gorko: 1/4, ko 90 000. Yumma: 1/6, ko 60 000. Heddii 210 000: 140 000 ɓiɗɗo gorko oo, 70 000 ɓiɗɗo debbo oo.
Gorko maayi, accii jom suudu, baaba mum, ɓiɓɓe rewɓe 2 e baali 24 potɗi coggu. Ɓiɓɓe rewɓe: 2/3, ko baali 8 gooto kala. Jom suudu: 1/8, ko 3. Baaba: 1/6 e ko heddii, ko 5.
@heritage-exclus
Mo wari neɗɗo oo e tewde.
Hakkunde juulɗo e mo wonaa juulɗo, ndonu alaa. Wasiya ina waawi rokkeede.
Ɓadiiɗo ina haɗa goɗɗuɗo: ɓiɗɗo gorko ina haɗa taaniraaɗo e banndiraaɓe; baaba ina haɗa banndiraaɓe e maama gorko; yumma ina haɗa maamaaji rewɓe.
Gorko, jom suudu, baaba, yumma, ɓiɗɗo gorko e ɓiɗɗo debbo: donoowo goɗɗo haɗataa ɓe abada.
Suka nehaaɗo walla kalfinaaɗo ronataa. Ina rokkee nde neɗɗo oo ina wuuri, walla e wasiya haa tataɓal.
So geɓe ɗee ɓurtii ko woodi koo, ɗe fof ina ustee e ustu gooto ('awl).
@heritage?
Gorko maayi, accii ɓiɓɓe. Hol geɓal jom suudu mum?|1/8|1/4|1/2
Hol ko yoɓetee hade feccude?|Ñamaale|Ñamri juulde|Hay huunde
Mbar ɓiɓɓe rewɓe ina ndona jawdi mbaadi?|Eey, hono kaalis nii|Alaa, abada|Gertooɗe tan
@vie-jikku
Haalde goonga, timminde ahdi, ruttude ko halfinaa.
Salminde: Assalaamu alaykum. Jaabaade salminaango ina waɗɗii.
Ɗaɓɓude yamiroore hade naatde galle neɗɗo.
Muñde, yaafaade, lesɗinde daande, yettude.
Ɗaɓɓude ganndal, worɓe e rewɓe fof.
@vie-famillev
Ɗowtaade jinnaaɓe mum e ko moƴƴi, wallude ɓe nde ɓe nayii, ñaagande ɓe caggal maayde. Nelaaɗo (JKM) wii laabi tati « yumma maa », refti « baaba maa ».
Jokkude enɗam, hay e mo taƴi ɗum.
Hoto tooñ koɗdiiɗo maa, juulɗo walla mo wonaa juulɗo, feccu e mum.
Jaɓɓaade koɗo, yuurnaade ñawɗo, wallude alyatiimu e debbo mo gorko mum maayi.
Moƴƴande jawle: ñammin ɗe, hoto roondin ɗe ko ɓurti, hoto fiy ɗe tawa alaa sabaabu.
@vie-manger
Wii Bismilla, ñaamir junngo ñaamo, ñaam ko woni yeeso maa, gasnir Alhamdu lillaahi. Hoto bonnu ñamri.
Ko harmi: mbabba-tugal, ƴiiƴam, jawdi maayndi nde hirsaaka, jawdi hirsanaandi ko wonaa Alla, sangara e kala ko mandilta.
Liingu ina dagii, hay so tawaama ko maayngu.
Mo hulata maayde sabu heege ina waawi ñaamde ko harmi, ko yona tan.
@vie-egorger
Juulɗo jom hakkille ina ƴetta paaka belka, ɗo jawle goɗɗe njiyataa.
Lelnu jawdi ndii e bannge nano, huccitin ndi Qibla, e yurmeende.
Wii: Bismilla, Allaahu akbar.
Taƴ yeeso daande: konngol e ɗaɗi ɗiɗi daande ɗii, laawol gootol, hoto ittu junngo maa hade gasde.
Fadu haa ndi maaya no feewi, hade maa huttude ndi.
Ngelooba ina yuwee e les daande (nahr).
@vie-fetes
Taaske ko sunna tiiɗɗo wonande jom mbaawka. Ina hirsee caggal juulde, caggal nde imaam hirsi, ñalnde heen walla balɗe ɗiɗi garooje, ñalawma.
Duuɓi: mbaalu hitaande 1, mbeewa naatba e hitaande ɗiɗaɓere, nagge duuɓi 3, ngelooba duuɓi 5. Wonaa bumndi yitere wootere, wonaa laƴoori, wonaa ñawndi, wonaa foondi sanne.
Ñaamee heen, ndokkee heen, cakkee heen waasɓe. Hoto njeeyee heen hay huunde, hay nguru nguu.
Denaaɓo (aqiiqa): ñalnde jeeɗiɗaɓere, mbaalu gooto ina hirsanee suka oo, debbo walla gorko; ina rokkee innde moƴƴere, sadak ina sakkee.
@vie-argentv
Heɓirde nguura mum golle laaɓtuɗe ko rewde Alla.
Ko harmi: wujjude, fuuntude e peesol walla e moƴƴeendi, njeenaari ñaawoore, fijirde kaalis.
Riba ina harmi: ñamlude ngam heɓde ko ɓuri ko rokkuno-ɗaa.
Hollu ellaaji ko njeeyataa. Hoto yeey ko a jeyaani.
Winndu ñamaale, e seedeeji (Quraana 2:282). Yoɓ e waktu, fadu mo alaa.
@vie-langue
Denndinde Alla e goɗɗum.
Warde neɗɗo. Quraana wii: mo wari mo alaa bakkaat ina waya hono mo wari yimɓe fof (5:32).
Yeddude jinnaaɓe, fende, seedaade fenaande.
Jeenude, wujjude, yarde sangara walla dorog, ñaamde jawdi alyatiimu.
Ñohde, jalkitde, naatnude luural, yawde neɗɗo sabu ɓesngu mum, goobol mum walla golle mum: neɗɗo ɓurdataa goɗɗo so wonaa e kulol Alla.
Mo waɗi ko boni ina tuuba: accude, mettiteede, fellitde waasde ruttaade heen, ruttude ko ƴetti.
@vie-mort
Sara mo ina maaya, wii e daande lesre: Laa ilaaha illallaahu.
So o maayii, uddu gite makko, suddu ɓandu nduu, yoɓ law ñamaale makko.
Lootirde ɓandu nduu ndiyam, laabi teelɗi: worɓe ina loota worɓe, rewɓe ina loota rewɓe. Resondirɓe ina mbaawi lootondirde.
Kasannde: saawde ɓandu nduu bagi daneejo laaɓɗo.
Juulde maayɗo: takbiir 4, ñaagaade, salminde.
Ubbude mo e bannge ñaamo, huccita Qibla, law.
Duwanaade ɓesngu nguu, addande ɓe ñamri. Gonɗi ina dagii, kono wullude e fiyde hoore mum haɗaama.
@vie?
Ñalnde honnde denaaɓo waɗetee?|Ñalnde jeeɗiɗaɓere|Ñalnde adannde|Ñalnde cappanɗe nayaɓere
Ñamlude 1 000, ɗaɓɓude 1 200 ko…|Harmuɗum: ko riba|Dagiiɗum|Ko yiɗaa
Nelaaɗo (JKM) siftinii laabi tati…|Yumma|Laamɗo|Koɗdiiɗo
@prophete-avantp
E teeminannde jeegaɓere, Makka ko wuro njulaagu nder ladde. Kaaba, mo Ibraahiima e ɓiyum Ismaa'iila mahi, ina taaraa sanamuuji.
Leƴƴi ɗii ina kaɓa. Lohɓe, rewɓe, alyatiimeeɓe e maccuɓe njogaaki hakkeeji keewɗi. Won heen ina ubba ɓiɓɓe mum en rewɓe ina nguuri.
Leñol tiiɗngol, Quraysa, ina reena Kaaba, ina yuɓɓina njulaagu. Nelaaɗo (JKM) ko e leñol ngol jeyaa, galle Banuu Haasim.
@prophete-naissance
O jibinaa ko Makka, hitaande Ñiiwa, hedde 570, ñalnde altine e lewru rabii'ul awwal; ñalnde 12 ɓuri anndeede. Hitaande heen, konu Abraha arii e ñiiwa ngam yirbinde Kaaba, Alla haɗi ɗum.
Baaba makko, Abdallaa, maayi hade makko jibineede. Yumma makko ko Aaminata bintu Wahb. Maama makko, Abdul Muttalib, inni mo Muhammadu.
Haliimata, jeyaaɗo e Banuu Sa'd, muynini mo, nehi mo to ladde e duuɓi makko gadani.
Nde o heɓi duuɓi 6, yumma makko maayi Abwaa, nde ɓe ngarti Madiina. Ummu Aymana nawi mo Makka.
Maama makko ƴetti mo, maayi nde o heɓi duuɓi 8. Caggal ɗuum, bappaaño makko Abuu Taalib nehi mo.
@prophete-jeunessep
E cukaagu makko o durii baali, hono annabaaɓe heewɓe. Nde o wonti suka gorko, o ɗanndii e bappaaño makko to Siri ngam njulaagu.
O tawtoraama nanondiral Fuduul, ngal reenata tooñaaɓe. O wiyetee ko Al-Amiin, koolaaɗo.
Khadiijata, julanke teddinaaɗo, halfini mo njulaagu mum. Nuunɗal makko weli ɗum, o ɗaɓɓi mo dewgal. Omo jogii duuɓi 25; Khadiijata ina jogii 40, e haala ɓuraaka anndeede.
Hedde duuɓi 35, o haɗi hare hakkunde leƴƴi ɗii: ngam ruttude Haayre ɓaleere to nokku mum, o fawi nde e bagi, mawɓe leƴƴi ɗii fof ndokkondiri ɗum.
@prophete-revelation
O rewaani sanamuuji. Omo yiɗi teeltaade to fammbeere Hiraa', sara Makka.
Nde o heɓi duuɓi 40, jamma gooto e koorka, hitaande 610, malayka Jibiriilu feeñani mo, wii mo: « Jangu! ». Ɗuum woni aayeeje gadane Quraana (simoore 96).
O hooti omo siña. Khadiijata suddi mo, deeƴni ɓernde makko, nawi mo to denɗum Waraqata, oon anndi ko o annabiijo.
Adiiɓe goonɗinde: Khadiijata, denɗi makko Aliyu, Zayd ɓiy Haarisa, e sehil makko Abuu Bakri.
Hedde duuɓi 3, o noddi yimɓe to lislaam e suturo, nder galle Al-Arqam.
@prophete-mecque
Alla yamiri mo noddude yimɓe e peeñal. O ƴeeŋi waande Safaa, o reentini yimɓe makko. Bappaaño makko Abuu Lahab salii.
Mawɓe Quraysa njalkiti mo, refti ɓe leɓti lohɓe. Bilaal lelnaa e ceenal gulngal, haayre ina e ɓernde mum, omo wiya: « Gooto! ». Abuu Bakri soodi mo, rimɗini mo.
Sumayyata e gorko mum Yaasir mbaraa e leptuɗe: ko ɓeen ngoni adiiɓe maayde sabu lislaam.
Hedde 615, juulɓe feri to Abisiini, to Najaasi, laamɗo kerecee'en nuunɗuɗo, reeni ɓe.
Hamjata, bappaaño makko, refti Umar ɓiy Khattaab, naati lislaam; juulɓe njuuli to Kaaba.
Quraysa uddi galle makko e nokku gooto, haɗi yeeyande ɓe, hedde duuɓi 3. Ɓe ñaami haako.
@prophete-tristesse
Hedde 619, e hitaande wootere, o waasi bappaaño makko Abuu Taalib, deenoowo mo, e Khadiijata, jom suudu makko, balloowo mo.
O yahi Taa'if ngam noddude yimɓe. Ɓe ndiiwi mo e kaaƴe, koyɗe makko tuufi ƴiiƴam. O huɗaani ɓe: omo tijjii ɓiɓɓe maɓɓe ngoonɗina.
@prophete-miraj
E jamma gooto, o nawaa gila Makka haa Qudsu (israa), ɗo o juuldi e annabaaɓe, refti o ƴeeŋnaa kammuuli (mi'raaj).
Ko ɗoon juulɗeele joy ɗee mbaɗɗinaa: cappanɗe joy tawo, refti joy, e njoɓdi cappanɗe joy.
Quraysa jali. Abuu Bakri wii: « So o wiyii ɗum, ko goonga ». Gila ndeen o wiyetee ko As-Siddiiq, goonɗinɗo.
@prophete-hijra
Yimɓe Yasriba kawri e makko e hajju, ahdi rewde mo e reende mo: ɗum woni ahdiiji ɗiɗi Aqaba.
E hitaande 622, juulɓe feri seeɗa seeɗa. Quraysa felliti warde mo. Aliyu ɗaanii e leeso makko, kanko o yaltidi jamma e Abuu Bakri.
Ɓe cuuɗii jammaaji tati nder fammbeere Sawr. Asmaa'u, ɓiy Abuu Bakri, ina addana ɓe ñamri.
O yettii Qubaa, ɗo o mahi jumaa gadano oo, refti Yasriba, ngo wonti Madiina, wuro Nelaaɗo. Hitaande juulɓe fuɗɗorii ko hitaande heen.
@prophete-medine
O mahdi jumaa makko e sahabaaɓe makko, e juuɗe makko. Bilaal ina noddina juulde.
O waɗi musidal hakkunde feruɓe ummoriiɓe Makka (muhaajiruun) e yimɓe Madiina (ansaar), feccuɓe galleeji mum en e jawdi mum en.
O winndini nanondiral hakkunde hoɗɓe ɓee, juulɓe e yahuudu'en, ngam hoɗdude e reenondirde.
E hitaande ɗiɗaɓere, Qibla iwi Qudsu, wonti Kaaba; hoorde koorka waɗɗinaa.
@prophete-batailles
Badr (hitaande 2, 624): juulɓe hedde 313 poolii worɓe Quraysa hedde 1 000. Won e nanngaaɓe coottitii janngingol sukaaɓe janngude.
Uhud (hitaande 3, 625): fiyooɓe laañe woppi nokku mum en law, poolgu nguu majji. Hamjata waraa, Nelaaɗo (JKM) gaañaa e yeeso.
Ngaska (hitaande 5, 627): konu mawngu taarii Madiina. E miijo Salmaana Paarisiyanke, ɓe ngasi ngaska. Henndu e jaangol ndiiwi konu nguu.
To Madiina, luure hakkunde juulɓe e leƴƴi tati yahuudu'en, tuumaaɗi firtude nanondiral, cakkitii: ɗiɗi heen ndiiwaa; caggal Ngaska, ñaawoore sattunde yani e tataɓol ngol, Banuu Qurayza.
Yamirooje makko e hare: hoto waree rewɓe, sukaaɓe, nayeeɓe walla diineyankooɓe, hoto njamfee.
@prophete-paix
E hitaande jeegaɓere (628), o fokkiti umra e sahabaaɓe hedde 1 400, kaɓirɗe hare ngalaa. Quraysa haɗi ɓe to Hudaybiya.
O siifi jam duuɓi sappo, ɗam nanndi e caɗeele e juulɓe. Quraana inniri ɗum poolgu laaɓtungu: e jam hee, yimɓe heewɓe naati lislaam.
O neldi ɓatakuuji to laamɓe: Roomu, Paaris, Misra, Abisiini.
Hitaande 7: Khaybar heɓaa, refti ɓe mbaɗi umra leelnaaɗo oo. Hitaande 8: hare Mu'ta, ɗo Zayd, Jaafar e Abdallaa ɓiy Rawaaha maayi.
@prophete-conquete
Leñol gondungol e Quraysa firti jam oo. E koorka hitaande 8 (janwiye 630), o naati Makka e yimɓe 10 000, hare famɗi heen sanne, hoore makko ina turii sabu yankinaare.
O itti sanamuuji taariiɗi Kaaba. Bilaal ƴeeŋi dow mum, noddini juulde.
Ɓe ndiiwnoo mo, haɓi mo, o wii ɓe: « Njehee, on ndimɗii ». Ɗum ko yaafuya mawɗo.
Caggal ɗuum, hare Hunayn, refti ɗatal Tabuuk (hitaande 9). Leƴƴi Arab neldi nelaaɓe, naati lislaam.
@prophete-adieu
E hitaande sappoɓere (632), o waɗi hajju makko gooto caggal ferngo, e yimɓe heewɓe sanne. To Arafat, o haaldi e yimɓe ɓee.
O wii: fittaandu, jawdi e teddungal neɗɗo kala ina ndeenaa; riba e yoɓtaade ƴiiƴam ngasii; moƴƴanee rewɓe.
O wii: Arab ɓuraani mo wonaa Arab, daneejo ɓuraani ɓaleejo, so wonaa e kulol Alla.
O naamnii: « Mbar mi yettinii? ». Yimɓe ɓee mbii: eey.
@prophete-deces
Nde o arti Madiina, o ñawi. O ɗaɓɓi Abuu Bakri ardoo juulde.
O maayi to jom suudu makko Aysata, ñalnde altine e rabii'ul awwal hitaande 11 (suwee 632), omo jogii duuɓi 63. Ñalnde 12 ɓuri anndeede. O ubbaa ko ɗoon, nder ko woni hannde jumaa makko.
Umar waawaano goonɗinde ɗum. Abuu Bakri wii: « Mo rewatnoo Muhammadu, Muhammadu maayii. Mo rewatnoo Alla, Alla ina wuuri, maayataa ».
O accaani kaŋŋe, o accaani laamu: o accii Quraana e sunna makko. Abuu Bakri wonti khaliifa gadano, refti Umar, Usmaan e Aliyu.
@prophete-famillep
Ɓiɓɓe makko e Khadiijata: Al-Qaasim, Abdallaa, Zaynaba, Ruqayyata, Ummu Kulsuum e Faatimata. E Maariya: Ibraahiima. Ɓiɓɓe makko worɓe maayi ko e cukaagu.
Aliyu resi Faatimata. Ɓiɓɓe maɓɓe Hasan e Husayn ko taaniraaɓe makko, ɓe o yiɗi sanne.
Nde Khadiijata wuurnoo ndee, o resaani goɗɗo. Caggal mum: Sawdata, Aysata, Hafsata, Zaynaba bintu Khuzayma, Ummu Salamata, Zaynaba bintu Jahs, Juwayriyata, Ummu Habiibata, Safiyyata e Maymuunata. Ɓe mbiyetee ko yummiraaɓe goonɗinɓe.
@prophete-caractere
O deeƴɗo, moosoowo, jom gacce. Omo feewnita paɗe makko, omo ñoota comci makko, omo walla e golle galle.
Omo ñaama seeɗa, omo ɗaanoo e daago, omo rokka ko o jogii.
Omo fijda e sukaaɓe; nde taaniraaɗo makko ƴeeŋi e keeci makko, o juutni sujjannde ndee.
Omo reena jawle: o tikkanii mo ina tampina ngelooba mum, ina heyɗina ba.
O wii: « Alla neldi mi ko ngam timminde jikkuuji moƴƴi ».
So innde makko innaama, ina ɓeydee heen: juulde e kisal ngon e makko (JKM). Sabu teddungal, app oo natataa mo.
@prophete?
Hol ɗo Nelaaɗo (JKM) jibinaa?|Makka|Madiina|Qudsu
Hol adiiɗo goonɗinde mo?|Khadiijata|Umar|Abuu Lahab
Ferngo waɗi ko hitaande honnde?|622|570|632
`;
{ // jokkondirde pulaar e farayse
    let id = "", n = 0;
    const M = {};
    for (const l of DIINE_FF.trim().split("\n"))
        if (l[0] === "@")
            M[id = l.slice(1)] = [];
        else
            M[id].push(l);
    for (const c of DIINE) {
        for (const s of c.S) {
            const f = M[s.id] || [];
            if (s.g !== "c" && f.length !== s.L.length)
                console.error("DIINE", s.id, f.length, s.L.length);
            if (s.g === "t")
                s.P = f.map((l, i) => { var _a; const x = l.split("|"); if (x.length !== ((_a = s.L[i]) === null || _a === void 0 ? void 0 : _a.length))
                    console.error("DIINE", s.id, i); return x; });
            else if (s.g === "a")
                s.P = f;
            else
                s.L.forEach((x, i) => { if (f[i])
                    x[0] = f[i]; });
        }
        const q = M[c.id + "?"] || [];
        if (q.length !== c.Q.length)
            console.error("DIINE ?", c.id);
        c.Q.forEach((x, i) => { const [a, ...o] = q[i].split("|"); x[2] = a; x[3] = o; if (o.length !== x[1].length)
            console.error("DIINE ?", c.id, i); });
    }
}
