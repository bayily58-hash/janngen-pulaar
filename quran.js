// Version 6.0 : Deftere Quraana. Texte et voix téléchargés une fois, puis lus hors ligne, verset par verset.
// Le texte n'est jamais écrit ici : il vient tel quel des sources citées à l'écran.
function initQuran({ draw, toast, esc, two, store, top0 }) {
    var _a;
    const N = [7, 286, 200, 176, 120, 165, 206, 75, 129, 109, 123, 111, 43, 52, 99, 128, 111, 110, 98, 135, 112, 78, 118, 64, 77, 227, 93, 88, 69, 60, 34, 30, 73, 54, 45, 83, 182, 88, 75, 85, 54, 53, 89, 59, 37, 35, 38, 29, 18, 45, 60, 49, 62, 55, 78, 96, 29, 22, 24, 13, 14, 11, 11, 18, 12, 12, 30, 52, 52, 44, 28, 28, 20, 56, 40, 31, 50, 40, 46, 42, 29, 19, 36, 25, 22, 17, 19, 26, 30, 20, 15, 21, 11, 8, 8, 19, 5, 8, 8, 11, 11, 8, 3, 9, 5, 4, 7, 3, 6, 3, 5, 4, 5, 6];
    const NOM = "الفاتحة|Al-Fatiha,البقرة|Al-Baqara,آل عمران|Al Imran,النساء|An-Nisa,المائدة|Al-Ma'ida,الأنعام|Al-An'am,الأعراف|Al-A'raf,الأنفال|Al-Anfal,التوبة|At-Tawba,يونس|Yunus,هود|Hud,يوسف|Yusuf,الرعد|Ar-Ra'd,إبراهيم|Ibrahim,الحجر|Al-Hijr,النحل|An-Nahl,الإسراء|Al-Isra,الكهف|Al-Kahf,مريم|Maryam,طه|Ta-Ha,الأنبياء|Al-Anbiya,الحج|Al-Hajj,المؤمنون|Al-Mu'minun,النور|An-Nur,الفرقان|Al-Furqan,الشعراء|Ash-Shu'ara,النمل|An-Naml,القصص|Al-Qasas,العنكبوت|Al-Ankabut,الروم|Ar-Rum,لقمان|Luqman,السجدة|As-Sajda,الأحزاب|Al-Ahzab,سبأ|Saba,فاطر|Fatir,يس|Ya-Sin,الصافات|As-Saffat,ص|Sad,الزمر|Az-Zumar,غافر|Ghafir,فصلت|Fussilat,الشورى|Ash-Shura,الزخرف|Az-Zukhruf,الدخان|Ad-Dukhan,الجاثية|Al-Jathiya,الأحقاف|Al-Ahqaf,محمد|Muhammad,الفتح|Al-Fath,الحجرات|Al-Hujurat,ق|Qaf,الذاريات|Adh-Dhariyat,الطور|At-Tur,النجم|An-Najm,القمر|Al-Qamar,الرحمن|Ar-Rahman,الواقعة|Al-Waqi'a,الحديد|Al-Hadid,المجادلة|Al-Mujadila,الحشر|Al-Hashr,الممتحنة|Al-Mumtahana,الصف|As-Saff,الجمعة|Al-Jumu'a,المنافقون|Al-Munafiqun,التغابن|At-Taghabun,الطلاق|At-Talaq,التحريم|At-Tahrim,الملك|Al-Mulk,القلم|Al-Qalam,الحاقة|Al-Haqqa,المعارج|Al-Ma'arij,نوح|Nuh,الجن|Al-Jinn,المزمل|Al-Muzzammil,المدثر|Al-Muddaththir,القيامة|Al-Qiyama,الإنسان|Al-Insan,المرسلات|Al-Mursalat,النبأ|An-Naba,النازعات|An-Nazi'at,عبس|Abasa,التكوير|At-Takwir,الانفطار|Al-Infitar,المطففين|Al-Mutaffifin,الانشقاق|Al-Inshiqaq,البروج|Al-Buruj,الطارق|At-Tariq,الأعلى|Al-A'la,الغاشية|Al-Ghashiya,الفجر|Al-Fajr,البلد|Al-Balad,الشمس|Ash-Shams,الليل|Al-Layl,الضحى|Ad-Duha,الشرح|Ash-Sharh,التين|At-Tin,العلق|Al-Alaq,القدر|Al-Qadr,البينة|Al-Bayyina,الزلزلة|Az-Zalzala,العاديات|Al-Adiyat,القارعة|Al-Qari'a,التكاثر|At-Takathur,العصر|Al-Asr,الهمزة|Al-Humaza,الفيل|Al-Fil,قريش|Quraysh,الماعون|Al-Ma'un,الكوثر|Al-Kawthar,الكافرون|Al-Kafirun,النصر|An-Nasr,المسد|Al-Masad,الإخلاص|Al-Ikhlas,الفلق|Al-Falaq,الناس|An-Nas".split(",").map(x => x.split("|"));
    const REC = [["warsh/warsh_yassin_al_jazaery_64kbps", "Yassin Al-Jazairi", "warsh"], ["warsh/warsh_ibrahim_aldosary_128kbps", "Ibrahim Al-Dosari", "warsh"], ["Husary_64kbps", "Mahmoud Khalil Al-Husary", "hafs"], ["Husary_Muallim_128kbps", "Al-Husary, jannginoowo (enseignant)", "hafs"], ["Abdul_Basit_Murattal_64kbps", "Abdul Basit Abdus-Samad", "hafs"], ["Minshawy_Murattal_128kbps", "Muhammad Siddiq Al-Minshawi", "hafs"], ["Alafasy_64kbps", "Mishary Rashid Alafasy", "hafs"], ["Abdurrahmaan_As-Sudais_64kbps", "Abdur-Rahman As-Sudais", "hafs"], ["Saood_ash-Shuraym_64kbps", "Saud Ash-Shuraym", "hafs"], ["Maher_AlMuaiqly_64kbps", "Maher Al-Muaiqly", "hafs"], ["Ghamadi_40kbps", "Saad Al-Ghamdi", "hafs"]];
    const B = ((_a = window.JanngenAndroid) === null || _a === void 0 ? void 0 : _a.quranSourate) ? window.JanngenAndroid : null, z = n => String(n).padStart(3, "0"), T = {}, au = lecteur.q;
    let s = 0, v = -1, on = false, dl = null, file = [], essaye = {}, url = "", next = null, jeton = 0, fois = 0, conf = false;
    const O = () => (Object.assign({ rec: REC[0][0], t: 30, x: 1 }, (store("quran") || {}))), garde = o => store("quran", Object.assign(Object.assign({}, O()), o));
    const R = () => REC.find(r => r[0] === O().rec) || REC[0], la = () => new Set(((B === null || B === void 0 ? void 0 : B.quranPresentes(R()[0])) || "").split(",").filter(Boolean).map(Number));
    const net = x => x.replace(/^\ufeff/, "").trim(), nu = x => x.normalize("NFD").replace(/[^\u0621-\u064a\u0671]/g, "").replace(/\u0671/g, "ا");
    async function texte(q) {
        var _a;
        if ((_a = T[q]) === null || _a === void 0 ? void 0 : _a.ok)
            return;
        try {
            const r = await fetch("/quran/texte/" + q + ".json");
            if (!r.ok)
                throw 0;
            const j = await r.json(), L = Array.from({ length: 114 }, () => []);
            let bis = "";
            if (q === "warsh")
                for (const a of j.quran)
                    L[a.chapter - 1][a.verse - 1] = net(a.text);
            else
                for (const x of j.data.surahs)
                    for (const a of x.ayahs)
                        L[x.number - 1][a.numberInSurah - 1] = net(a.text);
            if (L.some((l, i) => l.length !== N[i] || l.includes(undefined) || l.includes(""))) {
                B === null || B === void 0 ? void 0 : B.quranOublierTexte(q);
                throw 1;
            }
            bis = L[0][0];
            // la source hafs colle la bismillah au premier verset : on l'affiche sur sa ligne, sans rien changer aux mots
            if (q === "hafs")
                L.forEach((l, i) => { const w = l[0].split(/\s+/); if (i && i !== 8 && w.length > 4 && nu(w.slice(0, 4).join("")) === nu(bis.replace(/\s+/g, "")))
                    l[0] = w.slice(4).join(" "); });
            T[q] = { ok: 1, L, bis };
        }
        catch (e) {
            if (B && !essaye[q]) {
                essaye[q] = 1;
                T[q] = { att: 1 };
                B.quranTexte(q);
            }
            else
                T[q] = { err: e === 1 ? 2 : 1 };
        }
        draw();
    }
    const lignes = () => { const t = T[R()[2]]; if (!(t === null || t === void 0 ? void 0 : t.ok))
        return []; const l = t.L[s - 1].map((x, i) => [i + 1, x]); return s === 1 || s === 9 ? l : [[0, t.bis], ...l]; };
    const chemin = n => "/quran/voix/" + R()[0] + "/" + z(s) + "/" + (n ? z(s) + z(n) : "bismilla") + ".mp3";
    const son = async (n) => { const r = await fetch(chemin(n)); if (!r.ok)
        return B.direct(R()[0], s, n); return URL.createObjectURL(new Blob([await r.arrayBuffer()], { type: "audio/mpeg" })); };
    const marque = () => { var _a; document.querySelectorAll(".aya").forEach(a => a.classList.toggle("cur", +a.dataset.v === v)); const b = document.querySelector("[data-a=qplay]"); if (b)
        b.innerHTML = on ? two("Dartin", "Pause") : two("Heɗo", "Écouter"); if (on)
        (_a = document.querySelector(".aya.cur")) === null || _a === void 0 ? void 0 : _a.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" }); };
    async function joue(n) {
        const me = ++jeton;
        on = true;
        v = n;
        fois = 0;
        garde({ s, v: n });
        marque();
        B === null || B === void 0 ? void 0 : B.ecranAllume(true);
        try {
            const u = (next === null || next === void 0 ? void 0 : next.n) === n && next.s === s && next.r === R()[0] ? next.u : await son(n);
            if (me !== jeton)
                return;
            if (url)
                URL.revokeObjectURL(url);
            url = u;
            next = null;
            au.src = u;
            await au.play();
        }
        catch (e) {
            if (me !== jeton || (e === null || e === void 0 ? void 0 : e.name) === "AbortError")
                return;
            stop();
            toast("Sawto oo alaa ɗoo. Huɓɓu enternet walla ƴettu simoore ndee. (Voix absente : activez Internet, ou téléchargez la sourate.)");
            return;
        }
        const l = lignes(), k = l.findIndex(x => x[0] === n);
        if (l[k + 1])
            son(l[k + 1][0]).then(u => { if (me === jeton)
                next = { n: l[k + 1][0], s, r: R()[0], u };
            else
                URL.revokeObjectURL(u); }).catch(() => { });
    }
    au.addEventListener("ended", () => { if (!on)
        return; if (++fois < O().x) {
        au.currentTime = 0;
        au.play();
        return;
    } const l = lignes(), k = l.findIndex(x => x[0] === v); if (l[k + 1])
        return joue(l[k + 1][0]); stop(); v = -1; marque(); });
    function stop() { jeton++; on = false; au.pause(); if (!dl)
        B === null || B === void 0 ? void 0 : B.ecranAllume(false); marque(); }
    const suite = () => { if (!file.length) {
        dl = null;
        if (!on)
            B.ecranAllume(false);
        draw();
        return;
    } const x = file.shift(); dl = { s: x, f: 0, t: N[x - 1] + 1, reste: file.length }; B.ecranAllume(true); B.quranSourate(R()[0], x, N[x - 1]); barre(); };
    const barre = () => { const e = document.getElementById("qdl"); if (e)
        e.innerHTML = dlHtml(); };
    const dlHtml = () => dl ? `<div class="card"><p>${two(`Ina ƴettee: ${NOM[dl.s - 1][1]}${dl.reste ? `, heddii ${dl.reste}` : ""}`, `Téléchargement : ${dl.f} sur ${dl.t}${dl.reste ? `, encore ${dl.reste} sourates` : ""}`)}</p><div class="bar"><i style="width:${dl.f / dl.t * 100}%"></i></div><button class="alt" data-a="qstop">${two("Dartin", "Arrêter")}</button></div>` : "";
    window.quranSuivi = m => {
        var _a;
        if (m.t === "texte") {
            if ((_a = T[m.quel]) === null || _a === void 0 ? void 0 : _a.att) {
                T[m.quel] = null;
                if (m.ok)
                    return texte(m.quel);
                T[m.quel] = { err: 1 };
                draw();
            }
            return;
        }
        if (!dl || m.s !== dl.s || m.rec !== R()[0])
            return;
        dl.f = m.fait;
        if (!m.fin)
            return barre();
        if (m.rate) {
            file = [];
            dl = null;
            if (!on)
                B.ecranAllume(false);
            draw();
            return toast("Ƴettugol ngol gasaani. Ƴeewto ceŋgol ngol, fuɗɗito. (Téléchargement incomplet : vérifiez la connexion, puis recommencez.)");
        }
        suite();
        draw();
    };
    const choix = () => `<label for="qrec"><b>${two("Janngoowo Quraana", "Lecteur")}</b></label><select id="qrec">${[["warsh", "Warsh (warch)"], ["hafs", "Hafs"]].map(([k, n]) => `<optgroup label="${n}">${REC.filter(r => r[2] === k).map(r => `<option value="${r[0]}" ${r[0] === R()[0] ? "selected" : ""}>${esc(r[1])}</option>`).join("")}</optgroup>`).join("")}</select>`;
    const etat = () => { const q = R()[2], t = T[q]; if (t === null || t === void 0 ? void 0 : t.ok)
        return ""; if (!t) {
        T[q] = { ouvre: 1 };
        setTimeout(() => texte(q));
        return `<p>${two("Ina udditoo…", "Ouverture…")}</p>`;
    } if (t.ouvre)
        return `<p>${two("Ina udditoo…", "Ouverture…")}</p>`; return t.att ? `<div class="card"><p>${two("Binndol Quraana ina ƴettee. Laawol gootol tan.", "Téléchargement du texte. Une seule fois.")}</p></div>` : `<div class="card"><p>${two("Binndol ngol ƴettaaka. Huɓɓu enternet, fuɗɗito.", "Le texte n'a pas pu être téléchargé. Activez Internet, puis recommencez.")}</p><p style="margin-top:10px"><button class="go" data-a="qtxt">${two("Fuɗɗito", "Recommencer")}</button></p></div>`; };
    function html() {
        if (!B)
            return `<h2 lang="ff" style="margin-top:14px">Deftere Quraana</h2><p class="fr">Le Coran</p><div class="card"><p>${two("Janngude Quraana e heɗaade ɗum ko e APK telefoŋ tan woni.", "La lecture et l'écoute du Coran marchent seulement dans l'APK installé sur le téléphone Android.")}</p></div>`;
        const ici = la(), o = O();
        if (!s)
            return `<h2 lang="ff" style="margin-top:14px">Deftere Quraana</h2><p class="fr">Le Coran</p>${etat()}<div style="margin:14px 0">${choix()}</div>${o.s ? `<p style="margin:12px 0"><button class="go" data-a="qs" data-v="${o.s}">${two(`Jokku: ${NOM[o.s - 1][1]}${o.v > 0 ? ", aaya " + o.v : ""}`, "Reprendre")}</button></p>` : ""}<div id="qdl">${dlHtml()}</div>${dl || ici.size === 114 ? "" : `<p><button class="alt" data-a="qtout">${two("Ƴettu Quraana oo fof", "Télécharger tout le Coran avec cette voix")}</button></p><p class="fr" style="margin-top:6px"><span lang="ff">Ina teddi: huutoro Wi-Fi.</span> C'est lourd, de 600 Mo à 2 Go selon la voix : utilisez le Wi-Fi.</p>`}<p style="margin-top:12px">${two(`Simooreeji ɗi enternet alaa: ${ici.size} e nder 114`, "Sourates écoutables hors ligne")}</p>
  <div class="qls">${NOM.map((n, i) => `<button data-a="qs" data-v="${i + 1}"><i>${i + 1}</i><span><b>${n[1]}</b><small>${two(`Aayeeje ${N[i]}`, `${N[i]} versets`)}</small></span>${ici.has(i + 1) ? '<svg viewBox="0 0 24 24" role="img" aria-label="Hors ligne"><path d="M4 13l5 5L20 6"/></svg>' : ""}<em lang="ar" dir="rtl">${n[0]}</em></button>`).join("")}</div>${ici.size ? `<p style="margin-top:16px"><button class="alt tag" data-a="qdel">${conf ? two("Memtu ngam ittude", "Toucher encore pour supprimer") : two("Ittu sawtooji janngoowo oo", "Supprimer les sons de ce lecteur")}</button></p>` : ""}<p class="fr" style="margin-top:18px">Texte warch : Quran API (fawazahmed0). Texte hafs : Tanzil.net et Quran Academy, par AlQuran.cloud. Voix : EveryAyah.com. Les droits des enregistrements restent aux lecteurs.</p>`;
        const L = lignes(), a = ici.has(s);
        return `<div class="row" style="margin-top:14px"><div style="flex:1"><h2>${NOM[s - 1][1]}</h2><p>${two(`Simoore ${s}, aayeeje ${N[s - 1]}`, `Sourate ${s}, ${N[s - 1]} versets`)}</p></div><h2 lang="ar" dir="rtl">${NOM[s - 1][0]}</h2></div><div style="margin:12px 0">${choix()}</div>${etat()}<div id="qdl">${dlHtml()}</div>${a || (dl === null || dl === void 0 ? void 0 : dl.s) === s || file.includes(s) ? "" : `<div class="card"><p>${two("Ƴettu daande ndee laawol gootol, refti heɗo ɗum tawa enternet alaa.", "Téléchargez la voix une fois, puis écoutez-la sans Internet.")}</p><p style="margin-top:10px"><button class="go" data-a="qget" data-v="${s}">${two("Ƴettu simoore ndee", "Télécharger cette sourate")}</button></p></div>`}
  <div class="qtx" lang="ar" dir="rtl" style="font-size:${o.t}px">${L.map(([n, x]) => `<p class="aya ${n ? "" : "bis"} ${n === v ? "cur" : ""}" data-a="qaya" data-v="${n}" role="button" tabindex="0">${esc(x)}${n ? ` <span class="num">${n}</span>` : ""}</p>`).join("")}</div>
  <div class="row" style="justify-content:space-between;margin:18px 0 90px">${s > 1 ? `<button class="alt" data-a="qs" data-v="${s - 1}">${two("Caggal", "Avant")}</button>` : "<span></span>"}${s < 114 ? `<button class="alt" data-a="qs" data-v="${s + 1}">${two("Yeeso", "Suivante")}</button>` : ""}</div>
  <div class="qbar"><button class="alt" data-a="qt" data-v="-3" aria-label="Lettres plus petites">A−</button><button class="alt" data-a="qt" data-v="3" aria-label="Lettres plus grandes">A+</button><button class="go" data-a="qplay" ${L.length ? "" : "disabled"}>${on ? two("Dartin", "Pause") : two("Heɗo", "Écouter")}</button><button class="alt" data-a="qx" aria-label="Répéter chaque verset">${o.x}×</button></div>`;
    }
    document.addEventListener("change", e => { if (e.target.id !== "qrec")
        return; stop(); v = -1; file = []; if (dl) {
        B.quranArreter();
        dl = null;
    } conf = false; garde({ rec: e.target.value }); draw(); });
    document.addEventListener("keydown", e => { var _a; if (e.key === "Enter" && ((_a = e.target.classList) === null || _a === void 0 ? void 0 : _a.contains("aya")))
        e.target.click(); });
    const acts = {
        qs(x) { var _a; stop(); s = +x; v = -1; conf = false; if (s && O().s !== s)
            garde({ s, v: 0 });
        else if (s && O().v >= 0)
            v = O().v || -1; draw(); top0(); if (v > 0)
            (_a = document.querySelector(".aya.cur")) === null || _a === void 0 ? void 0 : _a.scrollIntoView({ block: "center" }); },
        qplay() { if (on)
            return stop(); const l = lignes(); if (!l.length)
            return; joue(v >= 0 && l.some(x => x[0] === v) ? v : l[0][0]); },
        qaya(x) { joue(+x); },
        qt(d) { const y = scrollY; garde({ t: Math.min(54, Math.max(21, O().t + +d)) }); draw(); scrollTo(0, y); },
        qx() { garde({ x: { 1: 3, 3: 5, 5: 1 }[O().x] || 1 }); draw(); toast(O().x === 1 ? "Aaya kala laawol gootol. (Chaque verset une fois.)" : `Aaya kala laabi ${O().x}. (Chaque verset ${O().x} fois.)`); },
        qget(x) { if (dl) {
            if (!file.includes(+x)) {
                file.push(+x);
                dl.reste = file.length;
            }
            return draw();
        } file = [+x]; suite(); draw(); },
        qtout() { const i = la(); file = N.map((_, k) => k + 1).filter(k => !i.has(k)); suite(); draw(); },
        qstop() { file = []; dl = null; B.quranArreter(); if (!on)
            B.ecranAllume(false); draw(); },
        qtxt() { const q = R()[2]; essaye[q] = 0; T[q] = null; draw(); },
        qdel() { if (!conf) {
            conf = true;
            return draw();
        } conf = false; stop(); file = []; if (dl) {
            B.quranArreter();
            dl = null;
        } B.quranSupprimer(R()[0], 0); draw(); }
    };
    return { html, stop, back() { if (!s)
            return false; acts.qs("0"); return true; }, A: acts };
}
