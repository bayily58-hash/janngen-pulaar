// Version 10 : niveaux, révision espacée, tableau de bord, certificats, prononciation, conversations, variantes, réglages.
DIALOGS.push(["dl-oto", "maison-voiture", "E oto", "Dans la voiture", "Jam waali. Oto oo ina yaha Bogge?|Bonjour. Cette voiture va à Boghé ?\nEey, ina yaha. Naat.|Oui, elle y va. Monte.\nHol no foti?|C'est combien ?\nUgiyyaaji teemedere.|Cent ouguiyas.\nMande njahaten?|Quand partons-nous ?\nJooni jooni. Jooɗo.|Tout de suite. Assieds-toi.\nA jaaraama. Mi jippoto ko to luumo.|Merci. Je descends au marché."], ["dl-wuro", "maison-village", "E nder wuro", "Au village", "Assalaamu aleykum.|Que la paix soit sur vous.\nWa aleykum salaam. Bismilla maa.|Et sur toi la paix. Bienvenue.\nHol no wuro ngoo wayi?|Comment va le village ?\nJam tan, Alla jaaraama.|En paix, Dieu merci.\nHol no yimɓe ɓee mbaɗi?|Comment vont les gens ?\nFof ina e jam. Jooɗo, yar ndiyam.|Tous vont bien. Assieds-toi, bois de l'eau.\nA jaaraama, maama.|Merci, grand-père."], ["dl-besngu", "famille-enfant", "Besngu am", "Ma famille", "Hol no besngu maa foti?|Combien êtes-vous dans ta famille ?\nMin njeeɗiɗo.|Nous sommes sept.\nHol to baaba maa gollotoo?|Où travaille ton père ?\nBaaba am ko demoowo.|Mon père est cultivateur.\nNeene maa ne?|Et ta mère ?\nNeene am ina yeeya kosam to luumo.|Ma mère vend du lait au marché.\nMoƴƴi. Salmin-am ɓe.|C'est bien. Salue-les pour moi."]);
const ALIASFR = { yeux: "œil", maman: "mère", papa: "père", pere: "père", bebe: "enfant", gamin: "enfant", garcon: "fils", copain: "ami", docteur: "médecin soignant", medecin: "soignant", instituteur: "enseignant", professeur: "enseignant", prof: "enseignant", auto: "voiture", automobile: "voiture", bagnole: "voiture", bicyclette: "vélo", ecolier: "élève", etudiant: "élève", habitation: "maison", concession: "maison", hutte: "case", chambre: "case", bateau: "pirogue", barque: "pirogue", route: "chemin", piste: "chemin", fric: "argent", monnaie: "argent", boeuf: "vache taureau", zebu: "vache", poulet: "poule", crapaud: "grenouille", lapin: "lièvre", moutons: "mouton", brebis: "mouton", boisson: "boire", bouffe: "repas", nourriture: "repas manger", plat: "repas", vetement: "habit", chemise: "boubou habit", culotte: "pantalon", soulier: "chaussure", sandale: "chaussure", portable: "téléphone", crayon: "stylo", bic: "stylo", dispensaire: "hôpital", mur: "mur", forcer: "force", bavarder: "parler", discuter: "parler", causer: "parler", etudier: "lire", apprendre: "lire étude", vouloir: "aimer", desirer: "aimer", marcher: "aller", partir: "aller", salut: "bonjour", coucou: "bonjour", chef: "chef", imam: "marabout", pasteur: "berger", eleveur: "berger", paysan: "cultivateur", agriculteur: "cultivateur", soir: "soir", kid: "enfant" };
const VARS = [["Aller", "yahde", "yahugol", "yahugo"], ["Manger", "ñaamde", "ñaamugol", "nyaamugo"], ["Lire, étudier", "janngude", "jangugol", "jangugo"], ["Écrire", "winndude", "windugol", "windugo"], ["L'eau", "ndiyam", "ndiyan", "ndiyam"], ["Le lait", "kosam", "kosan", "kosam"], ["Aujourd'hui", "hannde", "hande", "hande"]];
const NIV = [
    ["A1", "Fuɗɗoode", "Débutant : lire les lettres, saluer, nommer ce qu'on voit.", { s: [0, 12], w: ["salut", "famille", "nombres", "corps", "animaux"], d: ["dl-galle"], x: ["fr"] }],
    ["A2", "Ɓeydaari", "Élémentaire : se débrouiller à la maison, au marché, en route.", { w: ["maison", "nourriture", "jours", "mois", "temps", "nature", "habits", "ecrit"], d: ["dl-tel", "dl-route", "dl-oto"], x: ["pl", "gap", "plu"] }],
    ["B1", "Hakkunde", "Intermédiaire : comprendre un petit texte, parler de son travail.", { w: ["verbes", "etats", "metiers"], d: ["dl-champ", "dl-betail", "dl-wuro", "dl-besngu"], r: 1, x: ["con", "cla"] }],
    ["B2", "Dow", "Avancé : lire les contes et les sciences, écrire son propre texte.", { w: ["societe", "religion"], t: 1, l: 1, n: 40, x: ["con"] }]
];
/* le dialogue du marché, chez le soignant et à l'école étaient là avant : on les retrouve par leur titre */
for (const [f, i] of [["Au marché", 1], ["À l'école", 0], ["Chez le soignant", 1]]) {
    const d = DIALOGS.find(x => x[3] === f);
    if (d)
        NIV[i][3].d.push(d[0]);
}
function initSuivi(X) {
    const { E, all, kids, esc, two, pic, ico, til, line, store, raw, draw, toast, play, fx, party, cowFor, mark, top0, SPK, norm, mix, one, parts, spk, kidName, streak, STEPS, setTab, home, logo, sound, conjE, verbs, newQuiz } = X;
    const $ = i => document.getElementById(i), Z = { v: "" }, D = document.getElementById("dlg"), DAY = 864e5, day = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / DAY);
    const hd = (p, f, b) => `<h1 class="ttl"><span lang="ff">${p}</span><small>${f}</small></h1>${b || ""}`, sec = (p, f, h) => `<section class="blk w-ja"><div class="hd"><h2><span lang="ff">${p}</span> <small>${f}</small></h2></div>${h}</section>`;
    const theme = t => THEMES.find(x => x[0] === t), W = t => all("w").filter(e => e.pl && e.fr && (!t || e.t === t));
    /* ---------- mémoire : un mot su revient après 1, 2, 4, 8, 16 puis 32 jours ---------- */
    const GAP = [0, 1, 2, 4, 8, 16, 32], srs = () => store("srs") || {};
    function memo(id, ok) { if (!id || E(id).k !== "w")
        return; const m = srs(), c = m[id] || [0, 0, 0, 0]; c[2]++; if (ok) {
        if (c[1] <= day() || !c[0])
            c[0] = Math.min(6, c[0] + 1);
        c[1] = day() + GAP[c[0]];
    }
    else {
        c[3]++;
        c[0] = Math.max(0, Math.min(c[0] - 2, 1));
        c[1] = day();
    } m[id] = c; store("srs", m); }
    const known = t => { const m = srs(); return W(t).filter(e => { var _a; return ((_a = m[e.id]) === null || _a === void 0 ? void 0 : _a[0]) >= 1; }); }, solid = () => { const m = srs(); return W().filter(e => { var _a; return ((_a = m[e.id]) === null || _a === void 0 ? void 0 : _a[0]) >= 3; }); };
    const due = () => { const m = srs(), d = day(); return W().filter(e => m[e.id] && m[e.id][1] <= d).sort((a, b) => m[a.id][0] - m[b.id][0] || m[b.id][3] - m[a.id][3]); };
    const hard = () => { const m = srs(); return W().filter(e => { var _a; return ((_a = m[e.id]) === null || _a === void 0 ? void 0 : _a[3]) >= 2 && m[e.id][0] < 3; }).sort((a, b) => m[b.id][3] - m[a.id][3]); };
    /* ---------- choses faites et temps ---------- */
    const did = k => (store("fait") || {})[k], fait = (k, v = 1) => { const f = store("fait") || {}; if (!(f[k] >= v)) {
        f[k] = v;
        store("fait", f);
    } };
    let act = Date.now();
    for (const e of ["pointerdown", "keydown", "scroll"])
        addEventListener(e, () => act = Date.now(), { passive: true, capture: true });
    const ymd = (n = 0) => { const d = new Date(); d.setDate(d.getDate() - n); return d.toLocaleDateString("sv"); };
    setInterval(() => { const a = document.querySelector("audio"); if (document.hidden || Date.now() - act > 9e4 && !(a && !a.paused))
        return; const t = store("temps") || {}, k = ymd(); t[k] = (t[k] || 0) + 15; const K = Object.keys(t).sort(); while (K.length > 90)
        delete t[K.shift()]; store("temps", t); }, 15000);
    const mins = n => Math.round(((store("temps") || {})[ymd(n)] || 0) / 60), total = () => Math.round(Object.values(store("temps") || {}).reduce((a, b) => a + b, 0) / 60), dur = m => m < 60 ? m + " min" : Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0");
    /* ---------- exemples : phrases de l'application qui contiennent le mot ---------- */
    let IX = null, SG = "";
    const words = s => String(s).toLowerCase().replace(/[’ʼ]/g, "'").split(/[^a-zɓɗƴŋñ']+/).filter(Boolean);
    function index() { const S = ["g", "s", "f", "p", "i"].flatMap(all).concat(["r", "d", "v", "t", "m"].flatMap(all).flatMap(kids)).filter(e => e.pl && e.fr && words(e.pl).length > 2 && words(e.pl).length < 13), g = S.length + "|" + S.map(e => e.pl).join("").length; if (IX && g === SG)
        return IX; SG = g; IX = new Map(); for (const e of S)
        for (const w of new Set(words(e.pl))) {
            const a = IX.get(w) || [];
            a.push(e);
            IX.set(w, a);
        } return IX; }
    function exemples(e, n = 2) { const I = index(), F = new Set(); for (const t of [e.pl, e.p])
        if (t && !/\s/.test(t)) {
            const w = words(t)[0];
            for (const x of I.get(w) || [])
                F.add(x);
        }
        else if (t) {
            const q = words(t).join(" ");
            for (const x of I.get(words(t)[0]) || [])
                if ((" " + words(x.pl).join(" ") + " ").includes(" " + q + " "))
                    F.add(x);
        } return [...F].sort((a, b) => a.pl.length - b.pl.length).filter((x, i, A) => A.findIndex(y => y.pl === x.pl) === i).slice(0, n); }
    const gras = (s, e) => { const T = [e.pl, e.p].filter(Boolean).flatMap(words); return String(s).split(/([^A-Za-zÀ-ÿƁɓƊɗƳƴŊŋÑñ'’]+)/).map(x => T.includes(x.toLowerCase().replace("’", "'")) ? `<mark>${esc(x)}</mark>` : esc(x)).join(""); };
    const exHtml = (e, n = 2) => { const L = exemples(e, n); return L.length ? `<div class="exs"><h3>${two("Yeruuji", "Exemples")}</h3>${L.map(x => `<div class="item"><div><b lang="ff">${gras(x.pl, e)}</b><span class="fr">${esc(x.fr)}</span></div>${spk(x)}</div>`).join("")}</div>` : ""; };
    /* ---------- recherche : tolère les fautes, les accents, b pour ɓ, les articles et d'autres langues ---------- */
    const pli = s => norm(s).replace(/(.)\1+/g, "$1").replace(/[^a-z0-9 \u0600-\u06ff]/g, " ").replace(/\s+/g, " ").trim();
    function lev(a, b, mx) { if (Math.abs(a.length - b.length) > mx)
        return 9; let p = Array.from({ length: b.length + 1 }, (_, i) => i); for (let i = 1; i <= a.length; i++) {
        const c = [i];
        for (let j = 1; j <= b.length; j++)
            c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
        p = c;
    } return p[b.length]; }
    const cle = {};
    const keys = e => { var _a; const g = e.pl + "|" + e.p + "|" + e.fr; if (((_a = cle[e.id]) === null || _a === void 0 ? void 0 : _a.g) === g)
        return cle[e.id]; const T = LGW[e.id] || {}; return cle[e.id] = { g, ff: [e.pl, e.p].filter(Boolean).map(pli), fr: e.fr.replace(/\([^)]*\)/g, " ").split(/,/).map(pli).filter(Boolean), l: [T.en, T.es, T.it].filter(Boolean).map(x => pli(x.replace(/^(to|the|el|la|los|las|il|lo|i|gli|le|l')\s*/i, ""))), ar: (T.ar || "").replace(/[\u064b-\u0652\u0670]/g, "") }; };
    /* à l'oreille : « lekol » → école, « dokter » → docteur */
    const pho = x => pli(x).replace(/eau|au/g, "o").replace(/ph/g, "f").replace(/qu|q|ck/g, "k").replace(/c(?![eih])/g, "k").replace(/c(?=[ei])/g, "s").replace(/eur\b/g, "er").replace(/y/g, "i").replace(/(.)h/g, "$1").replace(/e?s?\b/g, "").replace(/(.)\1+/g, "$1").trim();
    function cherche(q, th) {
        var _a, _b;
        const L = W(th);
        let n = pli(q.replace(/^\s*((les?|la|une?|des?|du)\s+|[ld]['’]\s*)(?=\S)/i, ""));
        const ar = /[\u0600-\u06ff]/.test(q) ? q.trim().replace(/[\u064b-\u0652\u0670]/g, "") : "";
        if (!n && !ar)
            return { R: L, near: 0 };
        const al = ((_a = ALIASFR[n]) === null || _a === void 0 ? void 0 : _a.split(" ").map(pli)) || [], sg = n.length > 3 ? n.replace(/[sx]$/, "") : n, score = e => { const k = keys(e); if (ar)
            return k.ar === ar ? 100 : k.ar.includes(ar) ? 50 : 0; if (k.ff.includes(n))
            return 100; if (k.fr.includes(n) || k.fr.includes(sg))
            return 98; if (al.length && k.fr.some(x => al.includes(x)))
            return 90; if (k.ff.some(x => x.startsWith(n)))
            return 80; if (k.fr.some(x => x.startsWith(n)))
            return 78; if (k.fr.some(x => (" " + x).includes(" " + n)))
            return 70; if (k.l.includes(n))
            return 65; if (n.length > 2 && [...k.ff, ...k.fr].some(x => x.includes(n)))
            return 50; return 0; };
        let R = L.map(e => [score(e), e]).filter(x => x[0]).sort((a, b) => b[0] - a[0]);
        if (R.length)
            return { R: R.filter(x => R[0][0] < 90 || x[0] > 50).map(x => x[1]), near: 0 };
        if (n.length < 3)
            return { R: [], near: 0 };
        const v = [pho(n), pho(n.replace(/^l(?=[aeiou])/, ""))], kA = Object.keys(ALIASFR).find(k => v.includes(pho(k))), aA = kA ? ALIASFR[kA].split(" ").map(pli) : [];
        R = L.filter(e => { const k = keys(e); return k.fr.some(x => v.includes(pho(x)) || aA.includes(x)); });
        if (R.length)
            return { R, near: 1 };
        const mx = n.length < 5 ? 1 : 2;
        R = L.map(e => { const k = keys(e); return [Math.min(...[...k.ff, ...k.fr, ...k.l].flatMap(x => [x, ...x.split(" ").filter(y => y.length > 3)]).map(x => lev(n, x, mx))), e]; }).filter(x => x[0] <= mx).sort((a, b) => a[0] - b[0]);
        const b = (_b = R[0]) === null || _b === void 0 ? void 0 : _b[0];
        return { R: R.filter(x => x[0] === b).slice(0, 12).map(x => x[1]), near: 1 };
    }
    /* ---------- correction expliquée ---------- */
    const SONS = { "ɓ": "ɓ : la voix part vers l'intérieur, lèvres fermées. Comparez : b sort comme en français.", "ɗ": "ɗ : la langue touche le haut des dents et la voix part vers l'intérieur. d sort comme en français.", "ƴ": "ƴ : un y serré, dit vers l'intérieur. y se dit comme dans « yeux ».", "ŋ": "ŋ : le son de la fin de « parking », dans le nez.", "ñ": "ñ : comme « gn » dans « agneau »." };
    function corrige(m, q, a) {
        const ok = a === q.good, e = E(q.e.id).pl ? E(q.e.id) : q.e, all1 = W();
        let why = "", autre = "";
        if (m === "gap") {
            const c = SONS[q.good] || SONS[a];
            why = `Il faut <b lang="ff">${esc(q.good)}</b> dans <b lang="ff">${esc(e.pl)}</b>.${c ? " " + esc(c) : ""}`;
            if (!ok) {
                const t = q.ask.replace("_", a), x = all1.find(w => w.pl === t);
                autre = x ? `« ${esc(t)} » existe aussi, mais veut dire « ${esc(x.fr)} ».` : `« ${esc(t)} » n'est pas dans le dictionnaire de l'application.`;
            }
        }
        else if (m === "plu") {
            const x = all1.find(w => w.p === a);
            why = `Un : <b lang="ff">${esc(e.pl)}</b>. Plusieurs : <b lang="ff">${esc(e.p || q.good)}</b>. En pulaar, le début et la fin du mot peuvent changer au pluriel.`;
            if (!ok && x)
                autre = `« ${esc(a)} » est le pluriel de « ${esc(x.pl)} » (${esc(x.fr)}).`;
        }
        else if (m === "cla") {
            const same = CLASSES.split(",").map(x => x.split(" ")).filter(x => x[1] === q.good && x[0] !== q.ask.split(" ")[0]).slice(0, 3).map(x => x[0] + " " + x[1]);
            why = `On dit <b lang="ff">${esc(q.e.pl)}</b>. Le mot de classe suit toujours le nom et s'accorde avec lui.`;
            if (same.length)
                autre = `Même classe : <span lang="ff">${esc(same.join(", "))}</span>.`;
        }
        else if (m === "con") {
            const T = TENSES.find(t => q.e.fr.toLowerCase().endsWith(t[1].toLowerCase()));
            why = `<b lang="ff">${esc(q.e.pl)}</b>. ${T ? esc(T[1] + " : " + T[2]) : ""}`;
            if (!ok)
                autre = `« ${esc(a)} » est une autre forme du même verbe : elle va avec une autre personne ou un autre temps.`;
        }
        else {
            const x = all1.find(w => w.pl === a || w.fr === a);
            why = `<b lang="ff">${esc(e.pl)}</b> veut dire « ${esc(e.fr)} ».${e.p ? ` Pluriel : <b lang="ff">${esc(e.p)}</b>.` : ""}`;
            if (!ok && x)
                autre = m === "fr" || x.fr === a ? `« ${esc(x.fr)} » se dit <b lang="ff">${esc(x.pl)}</b>.` : `<b lang="ff">${esc(x.pl)}</b> veut dire « ${esc(x.fr)} ».`;
        }
        return `<div class="cor ${ok ? "ok" : "no"}" role="status"><p class="ct">${ico(ok ? "rCheck" : "ArrowsClockwise")}${ok ? two("Moƴƴi!", "Juste !") : two("Wonaa ɗum.", "Ce n'est pas ça.")}${e.id ? spk(e) : ""}</p>${ok ? "" : `<p><s>${esc(a)}</s> → <b>${esc(q.good)}</b></p>`}<div class="cb">${e.id && pic(e.id) && !["con"].includes(m) ? `<div class="cp">${pic(e.id)}</div>` : ""}<div><p>${why}</p>${autre ? `<p>${autre}</p>` : ""}${!ok && one(e) && ["fr", "pl", "ear", "gap", "rev"].includes(m) ? `<p>Lisez par morceaux : <b lang="ff">${esc(X.syll(e.pl).join(" · "))}</b></p>` : ""}</div></div>${["fr", "pl", "ear", "rev", "gap", "plu"].includes(m) && e.id ? exHtml(e, 1) : ""}</div>`;
    }
    /* ---------- séance de mots : nouveaux ou à revoir ---------- */
    const q4 = (e, f, pool) => { const seen = new Set([e[f]]), o = [e[f]]; for (const x of [...mix(W(e.t)), ...mix(pool || W())])
        if (o.length < 4 && !seen.has(x[f]) && x.pl !== e.pl && x.fr !== e.fr) {
            seen.add(x[f]);
            o.push(x[f]);
        } return mix(o); };
    function seance(t) { let L; if (t === "due")
        L = due().slice(0, 12);
    else if (t === "dur")
        L = hard().slice(0, 10);
    else {
        const m = srs();
        L = W(t).filter(e => !m[e.id]).slice(0, 7);
        if (!L.length)
            L = due().filter(e => e.t === t).slice(0, 10);
        if (!L.length)
            L = mix(W(t)).slice(0, 10);
    } if (!L.length)
        return toast("Rien à revoir pour le moment."); const m = srs(), neuf = L.filter(e => !m[e.id]); Z.r = { t, neuf, k: 0, L: [...L], qs: mix(L).map((e, i) => { const f = i % 2 ? "pl" : "fr"; return { e, f, ask: f === "fr" ? e.pl : e.fr, good: e[f], opts: q4(e, f) }; }), i: 0, n: 0, a: null, bad: [] }; go(neuf.length ? "carte" : "rev"); }
    function carteV() { const r = Z.r, e = E(r.neuf[r.k].id); return `<p>${two("Kelme kese " + (r.k + 1) + " / " + r.neuf.length, "Nouveaux mots")}</p><div class="bar"><i style="width:${(r.k + 1) / r.neuf.length * 100}%"></i></div><div class="flash">${pic(e.id) ? `<div class="field">${pic(e.id, 150)}</div>` : ""}<div class="wrow"><b lang="ff">${esc(e.pl)}</b>${spk(e)}</div><p>${esc(e.fr)}${e.p ? ` · pluriel : <b lang="ff">${esc(e.p)}</b>` : ""}</p></div>${one(e) ? parts(e.pl) : ""}${exHtml(e, 1)}<div class="row" style="justify-content:space-between;margin-top:18px"><button class="alt" data-a="mok" data-v="-1" ${r.k ? "" : "disabled"}>${two("Caggal", "Avant")}</button><button class="go" data-a="mok" data-v="1">${r.k + 1 < r.neuf.length ? two("Yeeso", "Suivant") : two("Naamne", "Questions")}</button></div>`; }
    function revV() {
        const r = Z.r, q = r.qs[r.i];
        if (!q)
            return `<div class="card" style="text-align:center"><p class="big">${r.n} / ${r.tot}</p><p>${r.bad.length ? two("Kelme ɗee ngartat ko ɓooyaani.", "Les mots ratés reviendront bientôt : " + r.bad.map(e => e.pl).join(", ") + ".") : two("Moƴƴi! Kelme ɗee fof nganndaama.", "Très bien ! Tous ces mots sont sus. Ils reviendront dans quelques jours.")}</p><div class="row" style="justify-content:center;margin-top:14px">${theme(r.t) && W(r.t).some(e => !srs()[e.id]) ? `<button class="go" data-a="mos" data-v="${r.t}">${two("Kelme goɗɗe", "D'autres mots")}</button>` : due().length ? `<button class="go" data-a="mos" data-v="due">${two("Jokku", "Continuer à réviser")}</button>` : ""}<button class="alt" data-a="mo" data-v="${theme(r.t) ? "niv" : "rv"}">${two("Gasii", "Terminer")}</button></div></div>`;
        return `<p>${two(`Naamnal ${r.i + 1} e nder ${r.qs.length}`, `Question ${r.i + 1} sur ${r.qs.length}`)}</p><div class="bar"><i style="width:${r.i / r.qs.length * 100}%"></i></div><div class="row" style="margin-top:10px"><h2 style="flex:1" ${q.f === "fr" ? 'lang="ff"' : ""}>${esc(q.ask)}</h2>${q.f === "fr" || r.a !== null ? spk(E(q.e.id)) : ""}</div><div class="opts">${q.opts.map(o => `<button data-a="mor" data-v="${esc(o)}" ${q.f === "pl" ? 'lang="ff"' : ""} class="${r.a !== null ? o === q.good ? "ok" : o === r.a ? "no" : "" : ""}">${esc(o)}</button>`).join("")}</div>${r.a !== null ? corrige("rev", q, r.a) + `<p style="margin-top:14px"><button class="go" data-a="mon">${two("Yeeso", "Continuer")}</button></p>` : ""}`;
    }
    function rvV() {
        const d = due(), h = hard(), m = srs(), n = Object.keys(m).length, B = [["1", [0, 1]], ["2", [2]], ["3", [3]], ["4", [4]], ["5", [5, 6]]].map(([l, b]) => [l, W().filter(e => m[e.id] && b.includes(m[e.id][0])).length]), mx = Math.max(1, ...B.map(b => b[1])), nx = Object.values(m).map(c => c[1]).filter(x => x > day()).sort((a, b) => a - b)[0];
        return hd("Fuɗɗito", "Révision intelligente") + `<p style="margin-top:10px">${two("Helmere nde a anndi ina arta caggal balɗe: 1, 2, 4, 8, 16, 32. Nde a yejjiti ina arta law.", "Un mot que vous savez revient après 1, 2, 4, 8, 16 puis 32 jours. Un mot oublié revient tout de suite.")}</p>
    <button class="next nxt2" data-a="mos" data-v="due" ${d.length ? "" : "disabled"}><i>${d.length}</i><span><b lang="ff">${d.length ? "Kelme fuɗɗiteteeɗe hannde" : "Alaa ko fuɗɗitetee hannde"}</b><small>${d.length ? "mots à revoir aujourd'hui" : n ? "Rien à revoir aujourd'hui." + (nx ? " Prochaine révision : " + (nx - day() === 1 ? "demain." : "dans " + (nx - day()) + " jours.") : "") : "Apprenez d'abord des mots dans « Mes niveaux »."}</small></span></button>
    ${n ? sec("Ko siftoraa", "Votre mémoire", `<div class="bx" role="img" aria-label="${B.map(b => "étape " + b[0] + " : " + b[1] + " mots").join(", ")}">${B.map(([l, c]) => `<div><b>${c}</b><i style="height:${Math.max(4, c / mx * 90)}px"></i><small>${l}</small></div>`).join("")}</div><p class="fr">De 1 (nouveau) à 5 (bien su).</p>`) : ""}
    ${h.length ? sec("Kelme caɗtuɗe", "Vos mots difficiles", h.slice(0, 8).map(e => X.mot(e)).join("") + `<p style="margin-top:12px"><button class="go" data-a="mos" data-v="dur">${two("Ekko kelme ɗee", "S'entraîner sur ces mots")}</button></p>`) : ""}`;
    }
    /* ---------- niveaux ---------- */
    const nMots = x => x.trim() ? x.trim().split(/\s+/).length : 0;
    function unites(k) {
        const o = NIV[k][3], U = [];
        if (o.s) {
            const n = (store("steps") || []).length;
            U.push({ ic: "TextAa", pl: "Laawol janngude", fr: "Les 12 leçons de lecture", n, of: STEPS.length, a: "tab", v: "learn" });
        }
        for (const t of o.w) {
            const T = theme(t), L = W(t);
            U.push({ ic: "Cards", pl: T[2], fr: "Mots : " + T[1].toLowerCase(), n: known(t).length, of: L.length, but: .8, a: "mos", v: t });
        }
        for (const d of o.d || []) {
            const e = E(d);
            if (e.pl)
                U.push({ ic: "ChatsCircle", pl: e.pl, fr: "Conversation : " + e.fr.toLowerCase(), n: did("c-" + d) ? 1 : 0, of: 1, a: "moc", v: d });
        }
        if (o.r) {
            const L = all("r");
            U.push({ ic: "Article", pl: "Binndanɗe", fr: "Lire les textes", n: L.filter(e => did("r-" + e.id)).length, of: L.length, a: "sub", v: "texts" });
        }
        if (o.t) {
            const L = all("t"), h = store("herd") || [];
            U.push({ ic: "Campfire", pl: "Taali", fr: "Lire 5 contes jusqu'au bout", n: Math.min(5, L.filter(e => h.includes("t-" + e.id)).length), of: 5, a: "cat", v: "t" });
        }
        if (o.l)
            U.push({ ic: "Flask", pl: "Ganndal", fr: "Les leçons de sciences", n: LESSONS.filter(l => did("l-" + l.id)).length, of: LESSONS.length, a: "cat", v: "s" });
        if (o.n) {
            const b = Math.max(0, ...(store("notes") || []).map(x => nMots(x.x || "")));
            U.push({ ic: "PenNib", pl: "Winndu binndanɗe maa", fr: `Écrire un texte de ${o.n} mots`, n: Math.min(b, o.n), of: o.n, a: "sub", v: "note" });
        }
        const XN = { fr: "trouver le sens", pl: "trouver le mot", gap: "la lettre qui manque", plu: "le pluriel", cla: "le mot de classe", con: "la conjugaison" };
        for (const x of o.x)
            U.push({ ic: "Exam", pl: "Ekkorde", fr: "Exercice : " + XN[x] + ", 7 sur 10", n: Math.min(7, did("x-" + x) || 0), of: 7, a: "mox", v: x });
        for (const u of U) {
            u.p = Math.min(1, u.n / (u.of * (u.but || 1)));
            u.ok = u.p >= .999;
        }
        return U;
    }
    const pct = k => { const U = unites(k); return Math.round(U.reduce((s, u) => s + u.p, 0) / U.length * 100); }, passe = k => (store("tests") || {})[NIV[k][0]], cour = () => { const i = NIV.findIndex((_, k) => !passe(k)); return i < 0 ? 3 : i; };
    const anneau = (p, t) => `<span class="ann" style="--p:${p}"><b>${t}</b></span>`;
    function nivV() { return hd("Tolnooji am", "Mes niveaux") + `<p class="fr" style="margin-top:8px">Quatre étapes propres à l'application, sur le modèle A1 à B2. Tout reste ouvert : vous pouvez commencer où vous voulez.</p>${NIV.map(([c, pl, fr], k) => { const t = passe(k); return `<button class="nvc ${k === cour() ? "now" : ""}" data-a="mok2" data-v="${k}">${anneau(pct(k), c)}<span><b lang="ff">${pl}</b><small>${fr}</small><small class="pc">${pct(k)} %${t ? `, test réussi : ${t.n}/${t.of}` : ""}</small></span>${ico(t ? "rCheck" : "rCaretRight", "ch")}</button>`; }).join("")}`; }
    function niv1V() {
        const k = Z.k, [c, pl, fr] = NIV[k], U = unites(k), t = passe(k);
        return `<div class="row" style="margin-top:14px">${anneau(pct(k), c)}<div style="flex:1">${hd(pl, fr)}</div></div><div class="lst">${U.map(u => `<button class="line w-ja" data-a="${u.a}" data-v="${esc(u.v)}">${til(u.ic)}<span><b lang="ff">${esc(u.pl)}</b><small>${esc(u.fr)}</small><span class="bar mini"><i style="width:${Math.round(u.p * 100)}%"></i></span></span><span class="qt">${u.ok ? ico("rCheck") : `${u.n}/${Math.ceil(u.of * (u.but || 1))}`}</span></button>`).join("")}</div>
    <div class="card"><h3>${two("Jarribo tolno " + c, "Test du niveau " + c)}</h3><p>${two("Naamne 20. Heɓ 14 ngam seedantaagal.", "20 questions. Il en faut 14 justes pour avoir le certificat.")}</p>${t ? `<p>Meilleur résultat : <b>${t.n} / ${t.of}</b>, le ${t.d.split("-").reverse().join("/")}</p>` : ""}<div class="row" style="margin-top:12px"><button class="go" data-a="mot" data-v="${k}">${t ? two("Fuɗɗito", "Refaire le test") : two("Fuɗɗo", "Commencer le test")}</button>${t ? `<button class="alt" data-a="moz" data-v="${k}">${two("Seedantaagal am", "Mon certificat")}</button>` : ""}</div></div>`;
    }
    /* ---------- test : la correction vient à la fin ---------- */
    function newTest(k) {
        const o = NIV[k][3], P = o.w.flatMap(t => W(t)), ws = mix(P), Q = [];
        const add = (e, f) => Q.push({ m: f, e, ask: f === "fr" ? e.pl : e.fr, good: e[f], opts: q4(e, f, P) });
        const nw = [14, 9, 7, 7][k];
        for (let i = 0; i < nw; i++)
            add(ws[i], i % 2 ? "pl" : "fr");
        const L = (k === 3 ? all("t").flatMap(kids).concat(all("s"), all("p")) : (o.d || []).flatMap(d => kids(E(d))).concat(k === 2 ? all("r").flatMap(kids) : [])).filter(e => e.pl && e.fr && words(e.pl).length > 1 && e.fr.length < 130), sL = mix(L);
        const ns = [6, 6, 7, 10][k];
        for (const e of sL.slice(0, ns)) {
            const s = new Set([e.fr]);
            for (const x of mix(L))
                if (s.size < 4)
                    s.add(x.fr);
            Q.push({ m: "phr", e, ask: e.pl, good: e.fr, opts: mix([...s]) });
        }
        const ex = k === 1 ? [["plu", 3], ["gap", 2]] : k === 2 ? [["con", 4], ["cla", 2]] : k === 3 ? [["con", 3]] : [];
        for (const [m, n] of ex)
            for (const q of newQuiz(m, 1).slice(0, n))
                Q.push(Object.assign(Object.assign({}, q), { m }));
        Z.t = { k, Q: mix(Q).slice(0, 20), i: 0, R: [] };
        go("test");
    }
    function testV() {
        const t = Z.t, q = t.Q[t.i];
        if (q)
            return `<p>${two(`Jarribo ${NIV[t.k][0]}: ${t.i + 1} e nder ${t.Q.length}`, `Test ${NIV[t.k][0]} : question ${t.i + 1} sur ${t.Q.length}`)}</p><div class="bar"><i style="width:${t.i / t.Q.length * 100}%"></i></div><h2 style="margin-top:14px" ${q.m === "pl" ? "" : 'lang="ff"'}>${esc(q.ask)}</h2><p class="fr">${q.hint ? esc(q.hint) : q.m === "pl" ? "Comment le dit-on en pulaar ?" : "Que veut dire cette phrase ou ce mot ?"}</p><div class="opts">${q.opts.map(o => `<button data-a="mota" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
        const n = t.R.filter((a, i) => a === t.Q[i].good).length, ok = n >= 14, F = t.Q.map((q, i) => [q, t.R[i]]).filter(([q, a]) => a !== q.good);
        return `<div class="card" style="text-align:center">${anneau(Math.round(n / t.Q.length * 100), n + "/" + t.Q.length)}<p style="margin-top:10px">${ok ? two("Moƴƴi! A heɓii tolno " + NIV[t.k][0] + ".", "Bravo ! Le niveau " + NIV[t.k][0] + " est réussi.") : two("Heddii seeɗa. Fuɗɗito ko a yejjiti koo.", "Il manque " + (14 - n) + " point" + (14 - n > 1 ? "s" : "") + ". Revoyez les corrections, puis refaites le test.")}</p><div class="row" style="justify-content:center;margin-top:14px">${ok ? `<button class="go" data-a="moz" data-v="${t.k}">${two("Seedantaagal am", "Mon certificat")}</button>` : `<button class="go" data-a="mot" data-v="${t.k}">${two("Fuɗɗito", "Refaire le test")}</button>`}<button class="alt" data-a="mok2" data-v="${t.k}">${two("Tolno ngoo", "Retour au niveau")}</button></div></div>${F.length ? `<h2 style="margin-top:24px">${two("Peewnugol", "Vos erreurs, corrigées")}</h2>${F.map(([q, a]) => q.m === "phr" ? `<div class="cor no"><p><b lang="ff">${esc(q.ask)}</b></p><p><s>${esc(a)}</s></p><p>→ <b>${esc(q.good)}</b></p></div>` : corrige(q.m, q, a)).join("")}` : ""}`;
    }
    /* ---------- certificat ---------- */
    async function certif(k) {
        var _a, _b, _c, _d;
        const t = passe(k), nom = store("nomc") || (kidName() === "Moi" ? "" : kidName()), c = document.createElement("canvas"), w = c.width = 1600, h = c.height = 1130, g = c.getContext("2d");
        await Promise.all([(_b = (_a = document.fonts) === null || _a === void 0 ? void 0 : _a.load) === null || _b === void 0 ? void 0 : _b.call(_a, '700 60px Andika', "ɓɗ"), (_d = (_c = document.fonts) === null || _c === void 0 ? void 0 : _c.load) === null || _d === void 0 ? void 0 : _d.call(_c, '400 40px Andika', "ɓɗ")].filter(Boolean)).catch(() => 0);
        g.fillStyle = "#fff";
        g.fillRect(0, 0, w, h);
        g.fillStyle = "#0b4f56";
        g.fillRect(0, 0, w, 70);
        g.fillRect(0, h - 70, w, 70);
        g.fillRect(0, 0, 70, h);
        g.fillRect(w - 70, 0, 70, h);
        const los = (x, y, f) => { g.fillStyle = f; g.beginPath(); g.moveTo(x, y - 20); g.lineTo(x + 15, y); g.lineTo(x, y + 20); g.lineTo(x - 15, y); g.fill(); };
        let i = 0;
        for (let x = 35; x <= w - 35; x += 45) {
            los(x, 35, i % 2 ? "#ffc93c" : "#fff");
            los(x, h - 35, i++ % 2 ? "#ffc93c" : "#fff");
        }
        for (let y = 80; y < h - 60; y += 45) {
            los(35, y, i % 2 ? "#ffc93c" : "#fff");
            los(w - 35, y, i++ % 2 ? "#ffc93c" : "#fff");
        }
        g.strokeStyle = "#ffc93c";
        g.lineWidth = 6;
        g.strokeRect(82, 82, w - 164, h - 164);
        const T = (s, y, f, col = "#18224f", b = 700) => { let z = f; do {
            g.font = `${b} ${z}px Andika,sans-serif`;
            z -= 2;
        } while (g.measureText(s).width > w - 260 && z > 20); g.fillStyle = col; g.textAlign = "center"; g.fillText(s, w / 2, y); };
        const im = new Image();
        await new Promise(r => { im.onload = im.onerror = r; im.src = logo(); });
        if (im.width) {
            g.save();
            g.beginPath();
            g.arc(w / 2, 205, 92, 0, 7);
            g.clip();
            g.drawImage(im, w / 2 - 92, 113, 184, 184);
            g.restore();
        }
        T("Seedantaagal", 390, 88, "#0b4f56");
        T("Certificat d'apprentissage du pulaar", 442, 36, "#5a6284", 400);
        T("Ngal seedtanii ko", 520, 34, "#18224f", 400);
        T(nom || "…", 625, 96, "#b0432b");
        g.fillStyle = "#ffc93c";
        g.fillRect(w / 2 - 330, 652, 660, 6);
        T(`Tolno ${NIV[k][0]} : ${NIV[k][1]}`, 745, 62);
        T(`a réussi le test du niveau ${NIV[k][0]} de Janngen Pulaar, avec ${t.n} bonnes réponses sur ${t.of}`, 800, 34, "#18224f", 400);
        const d = t.d.split("-").reverse().join("/");
        g.textAlign = "left";
        g.fillStyle = "#18224f";
        g.font = "700 34px Andika,sans-serif";
        g.fillText("Ñalngu : " + d, 170, 930);
        g.font = "400 26px Andika,sans-serif";
        g.fillText("Date", 170, 966);
        g.textAlign = "right";
        g.font = "700 34px Andika,sans-serif";
        g.fillText("Brahim Mamadou Ly", w - 170, 930);
        g.font = "400 26px Andika,sans-serif";
        g.fillText("Concepteur de l'application, 41970894", w - 170, 966);
        T("Attestation de l'application, sans valeur de diplôme officiel.", 1022, 24, "#5a6284", 400);
        return c;
    }
    const certV = () => { const k = Z.k, nom = store("nomc") || (kidName() === "Moi" ? "" : kidName()); return hd("Seedantaagal", "Certificat du niveau " + NIV[k][0]) + `<label for="cN" style="display:block;margin-top:14px;font-weight:700">${two("Innde winndeteende", "Nom à écrire sur le certificat")}</label><input id="cN" maxlength="40" value="${esc(nom)}" autocomplete="name"><div id="cI" class="cert" aria-live="polite"></div><div class="row" style="margin-top:14px"><button class="go" data-a="mozs">${two("Neldu walla mooftu", "Partager ou enregistrer")}</button></div><p class="fr" style="margin-top:8px">${(NA === null || NA === void 0 ? void 0 : NA.partagerImage) ? "" : "Sinon, gardez le doigt appuyé sur l'image pour l'enregistrer."}</p>`; };
    let cC = null, cT;
    const dessine = async () => { const k = Z.k; if (!$("cI"))
        return; const c = await certif(k); if (!$("cI") || Z.v !== "cert")
        return; cC = c; $("cI").innerHTML = `<img alt="Certificat ${NIV[k][0]}" src="${c.toDataURL("image/png")}">`; };
    const NA = window.JanngenAndroid;
    /* ---------- tableau de bord ---------- */
    function bordV() {
        const T = store("tests") || {}, m = Array.from({ length: 7 }, (_, i) => mins(6 - i)), mx = Math.max(10, ...m), J = i => ["D", "L", "M", "M", "J", "V", "S"][new Date(Date.now() - (6 - i) * DAY).getDay()], lg = Object.values(store("lg") || {}).reduce((s, a) => s + a.length, 0), nl = (store("steps") || []).length + LESSONS.filter(l => did("l-" + l.id)).length + lg, f = store("fait") || {}, XN = { fr: "Sens", pl: "Mot", gap: "Lettre", plu: "Pluriel", cla: "Classe", con: "Conjugaison", ear: "Écoute" }, sc = Object.keys(XN).filter(x => f["x-" + x]), st = streak();
        const c = (n, pl, fr) => `<div><b>${n}</b><span lang="ff">${pl}</span><small>${fr}</small></div>`;
        return hd("Ko mi janngi" + (kidName() === "Moi" ? "" : ", " + esc(kidName())), "Mon tableau de bord") + `<div class="chf">${c(known().length, "Kelme janngaaɗe", "mots appris")}${c(solid().length, "Kelme tiiɗɗe", "mots bien sus")}${c(nl, "Janndeeji gasɗi", "leçons finies")}${c(st, "Balɗe jokkondirɗe", "jours de suite")}${c(dur(total()), "Waktu jannde", "temps, 90 jours")}${c((store("herd") || []).length, "Na'i", "vaches gagnées")}</div>
    ${sec("Yontere ndee", "Minutes par jour", `<div class="bx" role="img" aria-label="${m.map((x, i) => J(i) + " " + x + " minutes").join(", ")}">${m.map((x, i) => `<div class="${i === 6 ? "auj" : ""}"><b>${x || ""}</b><i style="height:${Math.max(3, x / mx * 90)}px"></i><small>${J(i)}</small></div>`).join("")}</div>`)}
    ${sec("Tolnooji", "Niveaux", `<div class="nvr">${NIV.map(([n], k) => `<button data-a="mok2" data-v="${k}">${anneau(pct(k), n)}<small>${T[n] ? T[n].n + "/" + T[n].of : pct(k) + " %"}</small></button>`).join("")}</div>`)}
    ${sc.length ? sec("Poɗɗe", "Meilleurs scores aux exercices", sc.map(x => `<div class="sco"><span>${XN[x]}</span><span class="bar mini"><i style="width:${f["x-" + x] * 10}%"></i></span><b>${f["x-" + x]}/10</b></div>`).join("")) : ""}
    <div class="lst" style="margin-top:18px">${line("mo", "rv", "ArrowsClockwise", "Fuɗɗito", due().length + " mots à revoir", "w-ja")}${line("mok2", cour(), "GraduationCap", "Tolno " + NIV[cour()][0], "Continuer mon niveau", "w-ja")}</div>`;
    }
    /* ---------- conversation : on choisit sa réponse ---------- */
    function convV() { return hd("Yeewtu", "Conversations en pulaar") + `<p style="margin-top:8px">${two("Kuutorgal ngal ina haala, aan a suɓoo jaabawol.", "L'application parle, vous choisissez la bonne réponse.")}</p><div class="cards">${all("d").map((d, i) => { var _a; return `<button class="card2 ${i % 3 ? "t1" : "t0"}" data-a="moc" data-v="${esc(d.id)}">${pic(((_a = DIALOGS.find(x => x[0] === d.id)) === null || _a === void 0 ? void 0 : _a[1]) || "famille-homme", 90)}<b lang="ff">${esc(d.pl)}</b><span>${esc(d.fr)}</span>${did("c-" + d.id) ? `<i class="dot">${ico("rCheck")}</i>` : ""}</button>`; }).join("")}</div>`; }
    function choix() { const c = Z.c, l = c.K[c.i]; c.a = null; if (!l || c.i % 2 === 0)
        return c.o = null; const s = new Map([[l.pl, l]]), ne = words(l.pl).length; for (const x of mix(all("d").filter(d => d.id !== c.id).flatMap(d => kids(d).filter((_, i) => i % 2))))
        if (s.size < 3 && !s.has(x.pl) && Math.abs(words(x.pl).length - ne) < 4 && !c.K.some(y => y.pl === x.pl))
            s.set(x.pl, x); c.o = mix([...s.values()]); }
    function chatV() {
        var _a;
        const c = Z.c, d = E(c.id), fin = c.i >= c.K.length, bub = (l, i) => `<div class="${i % 2 ? "b" : "a"}"><div><b lang="ff">${esc(l.pl)}</b>${c.tr[i] || i % 2 ? `<span>${esc(l.fr)}</span>` : `<button class="trd" data-a="motr" data-v="${i}">${two("Firo", "Traduire")}</button>`}</div>${l.au ? spk(l) : ""}</div>`;
        return hd(esc(d.pl), esc(d.fr)) + `<div class="talk">${c.K.slice(0, c.i).map(bub).join("")}</div>${fin ? `<div class="card" style="text-align:center"><p>${c.bad ? two("Yeewtere ndee gasii.", `Conversation finie, avec ${c.bad} erreur${c.bad > 1 ? "s" : ""}.`) : two("Moƴƴi! Alaa juumre.", "Très bien ! Aucune erreur.")}</p><div class="row" style="justify-content:center;margin-top:12px"><button class="go" data-a="moc" data-v="${esc(c.id)}">${two("Fuɗɗito", "Recommencer")}</button><button class="alt" data-a="mo" data-v="conv">${two("Yeewtere wonnde", "Autre conversation")}</button></div></div>` : c.o ? `<p style="margin-top:14px"><b>${two("Hol ko njaabotoɗaa?", "Que répondez-vous ?")}</b></p><div class="opts">${c.o.map(l => { var _a, _b, _c; return `<button data-a="moca" data-v="${esc(l.pl)}" class="${((_a = c.no) === null || _a === void 0 ? void 0 : _a.includes(l.pl)) ? "no" : ""}" ${((_b = c.no) === null || _b === void 0 ? void 0 : _b.includes(l.pl)) ? "disabled" : ""}><b lang="ff">${esc(l.pl)}</b>${c.aide || ((_c = c.no) === null || _c === void 0 ? void 0 : _c.includes(l.pl)) ? `<small class="tr">${esc(l.fr)}</small>` : ""}</button>`; }).join("")}</div>${((_a = c.no) === null || _a === void 0 ? void 0 : _a.length) ? `<div class="cor no" role="status"><p>${two("Ngol jaabawol yahdaani e naamnal ngal.", "Cette réponse ne va pas avec ce qu'on vient de dire : « " + c.K[c.i - 1].fr + " »")}</p></div>` : ""}<p style="margin-top:12px"><button class="alt" data-a="moai">${two("Hollu firooji", c.aide ? "Cacher les traductions" : "Montrer les traductions")}</button></p>` : ""}`;
    }
    const avance = () => { const c = Z.c; while (c.i < c.K.length && c.i % 2 === 0) {
        const l = c.K[c.i];
        c.i++;
        if (l.au)
            play(l.id);
        break;
    } c.no = []; choix(); if (c.i >= c.K.length) {
        mark();
        fait("c-" + c.id);
        if (cowFor("c-" + c.id)) {
            party();
            toast("Conversation finie. Vous avez gagné une vache !");
        }
    } };
    /* ---------- prononciation ---------- */
    const avecSon = () => W().filter(e => e.au), H = { id: "", r: null, st: null, u: null, res: null, T: {} };
    function direV() {
        const S = avecSon(), L = S.length ? S : W().filter(e => pic(e.id));
        if (!H.id || !E(H.id).pl)
            H.id = (due().find(e => L.includes(e)) || L[0]).id;
        const e = E(H.id), r = H.res;
        return hd("Haal, refti nana", "Prononcer et comparer") + `<div class="flash">${pic(e.id) ? `<div class="field">${pic(e.id, 130)}</div>` : ""}<div class="wrow"><b lang="ff">${esc(e.pl)}</b></div><p>${esc(e.fr)}</p></div>${one(e) ? parts(e.pl) : ""}
    <div class="hbtn"><button class="alt" data-a="play" data-v="${esc(e.id)}" ${e.au ? "" : "disabled"}>${SPK}${two("Yeru", "Le modèle")}</button><button class="mic ${H.r ? "live" : ""}" data-a="moh" aria-label="${H.r ? "Arrêter" : "Enregistrer ma voix"}">${H.r ? "■" : MIC}</button><button class="alt" data-a="mohp" ${H.u ? "" : "disabled"}>${SPK}${two("Daande am", "Ma voix")}</button></div><p style="text-align:center" class="fr">${H.r ? two("Haal jooni. Ñoƴƴu kadi ngam dartinde.", "Parlez maintenant, puis touchez encore pour arrêter.") : two("Ñoƴƴu boɗeejum ngam, haal helmere ndee.", "Touchez le bouton rouge et dites le mot.")}</p>
    ${r ? `<div class="cor ${r.c}" role="status">${r.h}</div>` : ""}${e.au ? "" : `<p class="warn">${two("Helmere ndee alaa daande yeru tawo.", "Ce mot n'a pas encore de modèle enregistré : vous pouvez vous écouter, mais l'application ne peut pas comparer.")}</p>`}
    <div class="row" style="justify-content:space-between;margin-top:18px"><button class="alt" data-a="mohn" data-v="-1">${two("Caggal", "Avant")}</button><span>${S.length ? L.findIndex(x => x.id === e.id) + 1 + " / " + L.length : ""}</span><button class="go" data-a="mohn" data-v="1">${two("Yeeso", "Suivant")}</button></div>`;
    }
    const MIC = '<svg viewBox="0 0 256 256" aria-hidden="true"><path d="M128 176a48 48 0 0 0 48-48V64a48 48 0 0 0-96 0v64a48 48 0 0 0 48 48Zm80-48a8 8 0 0 0-16 0 64 64 0 0 1-128 0 8 8 0 0 0-16 0 80.100 80.100 0 0 0 72 79.600V232a8 8 0 0 0 16 0v-24.400A80.100 80.100 0 0 0 208 128Z"/></svg>';
    const decode = async (b) => { const ac = new (window.AudioContext || window.webkitAudioContext)(); try {
        const a = await ac.decodeAudioData(b);
        return [a.getChannelData(0).slice(), a.sampleRate];
    }
    finally {
        ac.close();
    } };
    const modele = async (id) => { if (H.T[id])
        return H.T[id]; const d = await sound(id), t = atob(d), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++)
        u[i] = t.charCodeAt(i); const [x, sr] = await decode(u.buffer); return H.T[id] = VOIX.feat(x, sr); };
    async function juge(buf) {
        const id = H.id, e = E(id);
        let x, sr;
        try {
            [x, sr] = await decode(buf);
        }
        catch (_a) {
            return H.res = { c: "no", h: "<p>Ce son n'a pas pu être lu. Réessayez.</p>" };
        }
        const A = VOIX.feats(x, sr);
        if (!A || A.some(a => !a))
            return H.res = { c: "no", h: `<p>${two("Mi nanaani. Ɓadto mikro, haal kadi.", "On n'entend presque rien. Rapprochez-vous du micro et réessayez.")}</p>` };
        if (!e.au)
            return H.res = null;
        let M;
        try {
            M = await modele(id);
        }
        catch (_b) {
            M = null;
        }
        if (!M)
            return H.res = { c: "no", h: "<p>Le modèle n'a pas pu être lu.</p>" };
        const d = VOIX.best(A, M), O = mix(avecSon().filter(w => w.id !== id && w.pl !== e.pl)).slice(0, 6);
        let pire = 0, pr = null, pd = d;
        for (const w of O) {
            try {
                const f = await modele(w.id);
                if (!f)
                    continue;
                const q = VOIX.best(A, f);
                if (q < d) {
                    pire++;
                    if (q < pd) {
                        pd = q;
                        pr = w;
                    }
                }
            }
            catch (_c) { }
        }
        const n = d < 4.8 || O.length >= 4 && !pire && d < 5.5 ? 2 : d < 5.5 && pire < 3 ? 1 : 0, k = X.letters(e.pl.toLowerCase()).find(c => SONS[c]), dbl = /([a-zɓɗƴŋñ])\1/.exec(e.pl), lg = A[0].length / M.length;
        if (n === 2) {
            fait("h-" + id);
            mark();
        }
        H.res = { c: n === 2 ? "ok" : n ? "mid" : "no", h: `<p class="ct">${[two("Fuɗɗito, heɗo yeru nguu.", "À reprendre : écoutez le modèle, puis réessayez."), two("Ɓadiima! Heddii seeɗa.", "Vous y êtes presque."), two("Moƴƴi! Daande maa nandi e yeru.", "Très bien ! Votre voix est proche du modèle.")][n]}</p>${n < 2 ? `<ul>${k ? `<li>${esc(SONS[k])}</li>` : ""}${dbl ? `<li>« ${dbl[0]} » est doublé : tenez ce son plus longtemps.</li>` : ""}${lg > 1.5 ? "<li>Vous parlez plus lentement que le modèle.</li>" : lg < .65 ? "<li>Vous parlez plus vite que le modèle.</li>" : ""}</ul>` : ""}<p class="fr">C'est une aide, pas un juge : le bruit ou le micro peuvent la tromper. Comparez aussi avec votre oreille.</p>` };
    }
    async function micro() { if (H.r)
        return H.r.stop(); X.stop(); let st; try {
        st = await navigator.mediaDevices.getUserMedia({ audio: true });
    }
    catch (_a) {
        return toast("Micro refusé. Autorisez-le dans Réglages, Safari, Microphone, puis rouvrez l'application.");
    } const P = [], r = new MediaRecorder(st); r.ondataavailable = e => P.push(e.data); const lim = setTimeout(() => { var _a; return (_a = H.r) === null || _a === void 0 ? void 0 : _a.stop(); }, 5000); r.onstop = async () => { clearTimeout(lim); st.getTracks().forEach(t => t.stop()); H.r = null; const b = new Blob(P, { type: r.mimeType }); if (H.u)
        URL.revokeObjectURL(H.u); H.u = URL.createObjectURL(b); await juge(await b.arrayBuffer()); if (X.on("moi"))
        draw(); }; H.r = r; H.res = null; r.start(); draw(); }
    /* ---------- variantes et réglages ---------- */
    const varV = () => hd("Mbaadiiji Pulaar", "Les parlers du pulaar") + `<div class="card" style="margin-top:14px"><p>${two("Kuutorgal ngal ina janngina Pulaar Fuuta Tooro.", "L'application enseigne le pulaar du Fuuta Tooro. C'est lui la référence partout : leçons, exercices et tests.")}</p></div><p style="margin-top:14px">Ailleurs, on parle la même langue avec quelques différences régulières. Cette page aide à les reconnaître, sans les mélanger.</p><table class="tb vart"><thead><tr><th></th><th>Fuuta Tooro</th><th>Fuuta Jaloo</th><th>Adamaawa</th></tr></thead><tbody>${VARS.map(([f, a, b, c]) => `<tr><td>${f}</td><td><b lang="ff">${a}</b></td><td class="lx">${b}</td><td class="lx">${c}</td></tr>`).join("")}</tbody></table>
    <h3 style="margin-top:20px">Ce qu'on remarque</h3><ul class="pt"><li>Le verbe se termine par <b lang="ff">-de</b> au Fuuta Tooro, par <b class="lx">-gol</b> au Fuuta Jaloo et par <b class="lx">-go</b> en Adamaawa.</li><li>Les liquides se terminent par <b lang="ff">-m</b> au Fuuta Tooro et souvent par <b class="lx">-n</b> au Fuuta Jaloo.</li><li>Les lettres <b lang="ff">nn</b> et <b lang="ff">nng</b> du Fuuta Tooro sont souvent simples ailleurs.</li></ul><p class="tag" style="margin-top:14px">Page à faire relire par des locuteurs de ces régions.</p>`;
    const TA = [["Hakkunde", "Normale", 1], ["Mawnde", "Grande", 1.15], ["Mawnde sanne", "Très grande", 1.3]], taille = () => { var _a; const z = ((_a = TA[raw("taille") || 0]) === null || _a === void 0 ? void 0 : _a[2]) || 1; document.documentElement.style.setProperty("--z", z); document.documentElement.classList.toggle("gros", z > 1); };
    const regV = () => { const t = raw("taille") || 0, s = (k, a, on, p, f) => `<button class="line w-ja" data-a="${a}"><span><b lang="ff">${p}</b><small>${f}</small></span><span class="swi ${on ? "on" : ""}" role="img" aria-label="${on ? "activé" : "désactivé"}"></span></button>`; return hd("Teelte", "Réglages") + sec("Mawneeki alkule", "Taille des caractères", `<div class="tai">${TA.map(([p, f, z], i) => `<button class="${i === t ? "on" : ""}" data-a="mota2" data-v="${i}" aria-pressed="${i === t}"><b style="font-size:${20 * z}px">Aa</b>${two(p, f)}</button>`).join("")}</div>`) + sec("Mbaadi", "Affichage et son", s("n", "monu", raw("nuit"), "Mbaadi jamma", "Mode nuit") + s("m", "momu", !raw("mute"), "Hito tokosel", "Petits sons")) + sec("Janngooɓe", "Élèves", line("kids", "", "UsersThree", "Hol janngoowo?", "Changer d'élève ou en ajouter un", "w-ja")) + sec("Kuutorgal", "L'application", line("mo", "vari", "ChatText", "Mbaadiiji Pulaar", "Les parlers du pulaar", "w-ja") + line("corr", "", "PenNib", "Feewnitde kelme", "Corriger les mots", "w-ja")); };
    const VW = { "": bordV, niv: nivV, niv1: niv1V, rv: rvV, rev: revV, carte: carteV, test: testV, cert: certV, conv: convV, chat: chatV, dire: direV, vari: varV, reg: regV };
    const go = (v, x = {}) => { if (H.r && v !== "dire")
        H.r.stop(); Object.assign(Z, x, { v }); draw(); top0(); }, ouvre = (v, x) => { if (!X.on("moi")) {
        Z.src = X.org();
        setTab("moi");
    } go(v, x); };
    document.addEventListener("input", e => { if (e.target.id === "cN") {
        store("nomc", e.target.value.trim());
        clearTimeout(cT);
        cT = setTimeout(dessine, 350);
    } });
    taille();
    return {
        memo, fait, did, due, known, cherche, corrige, exHtml, exemples, pct, NIV, cour, anneau, index, seance, H, words,
        html: () => VW[Z.v](), after() { if (Z.v === "cert")
            dessine(); }, home() { Z.v = ""; if (H.r)
            H.r.stop(); },
        back() { const v = Z.v; if (v === "chat")
            go("conv");
        else if (v === "niv1")
            go("niv");
        else if (["test", "cert"].includes(v))
            go("niv1", { k: v === "test" ? Z.t.k : Z.k });
        else if (["rev", "carte"].includes(v))
            theme(Z.r.t) ? go(Z.k === undefined ? "niv" : "niv1") : go("rv");
        else
            home(); return 1; },
        A: {
            mo(v) { ouvre(v); }, mos(v) { if (!X.on("moi"))
                ouvre("rv"); seance(v); }, mok(v) { const r = Z.r; r.k += +v; if (r.k >= r.neuf.length)
                return go("rev"); draw(); top0(); },
            mor(v) { const r = Z.r; if (r.a !== null)
                return; const q = r.qs[r.i], ok = v === q.good; r.a = v; fx(ok ? "ok" : "bad"); if (!q.re) {
                r.tot = (r.tot || 0) + 1;
                memo(q.e.id, ok);
                if (ok)
                    r.n++;
            } if (!ok) {
                if (!r.bad.includes(q.e))
                    r.bad.push(q.e);
                r.qs.push(Object.assign(Object.assign({}, q), { opts: mix(q.opts), re: 1 }));
            } draw(); },
            mon() { const r = Z.r; r.i++; r.a = null; if (r.i >= r.qs.length) {
                mark();
                if (r.n >= 5)
                    cowFor("rv-" + ymd()) && (party(), toast("Séance finie. Vous avez gagné une vache !"));
            } draw(); top0(); },
            mok2(v) { ouvre("niv1", { k: +v }); }, mot(v) { newTest(+v); }, mota(v) { var _a; const t = Z.t; t.R.push(v); const q = t.Q[t.i]; if (["fr", "pl", "gap", "plu"].includes(q.m))
                memo(q.e.id, v === q.good); t.i++; if (t.i >= t.Q.length) {
                const n = t.R.filter((a, i) => a === t.Q[i].good).length, c = NIV[t.k][0], T = store("tests") || {};
                mark();
                if (n >= 14) {
                    if (!(((_a = T[c]) === null || _a === void 0 ? void 0 : _a.n) >= n)) {
                        T[c] = { n, of: t.Q.length, d: ymd() };
                        store("tests", T);
                    }
                    cowFor("test-" + c);
                    party();
                }
            } draw(); top0(); },
            moz(v) { ouvre("cert", { k: +v }); }, async mozs() { var _a; if (!cC)
                return; if (!(store("nomc") || kidName() !== "Moi")) {
                $("cN").focus();
                return toast("Écrivez d'abord votre nom.");
            } const f = "Certificat_Janngen_Pulaar_" + NIV[Z.k][0] + ".png"; if (NA === null || NA === void 0 ? void 0 : NA.partagerImage)
                return NA.partagerImage(cC.toDataURL("image/png").split(",")[1], f) || toast("Le certificat n'a pas pu être partagé."); const b = await new Promise(r => cC.toBlob(r, "image/png")), F = new File([b], f, { type: "image/png" }); try {
                if ((_a = navigator.canShare) === null || _a === void 0 ? void 0 : _a.call(navigator, { files: [F] }))
                    return await navigator.share({ files: [F] });
            }
            catch (e) {
                if (e.name === "AbortError")
                    return;
            } const a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = f; a.click(); },
            mox(v) { setTab("read"); X.sub("ex"); X.quiz(v); },
            moc(v) { const K = kids(E(v)); ouvre("chat", { c: { id: v, K, i: 0, tr: {}, bad: 0, no: [] } }); avance(); draw(); }, motr(v) { Z.c.tr[v] = 1; draw(); }, moai() { Z.c.aide = !Z.c.aide; draw(); },
            moca(v) { const c = Z.c, l = c.K[c.i]; if (v === l.pl) {
                fx("ok");
                if (l.au)
                    play(l.id);
                c.i++;
                if (c.i < c.K.length)
                    avance();
                else {
                    c.o = null;
                    avance();
                }
            }
            else {
                fx("bad");
                if (!c.no.length)
                    c.bad++;
                c.no.push(v);
            } draw(); if (v === l.pl)
                scrollTo(0, document.body.scrollHeight); },
            moh() { micro(); }, mohp() { lecteur(H.u).play().catch(() => toast("Lecture impossible.")); }, mohn(v) { const S = avecSon(), L = S.length ? S : W().filter(e => pic(e.id)), i = L.findIndex(e => e.id === H.id); H.id = L[(i + +v + L.length) % L.length].id; H.res = null; H.u = null; draw(); },
            mohd(v) { D.close(); H.id = v; H.res = null; H.u = null; ouvre("dire"); }, mota2(v) { raw("taille", +v); taille(); draw(); }, monu() { raw("nuit", raw("nuit") ? 0 : 1); X.look(); draw(); }, momu() { raw("mute", raw("mute") ? 0 : 1); if (!raw("mute"))
                fx("ok"); draw(); }
        }
    };
}
