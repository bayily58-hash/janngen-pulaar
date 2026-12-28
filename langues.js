// Ɗemɗe : apprendre d'autres langues et traduire. Contenu : langues_mots.js
const LANGS = {
    fr: { pl: "Farayse", fr: "Français", s: "é", tag: "fr-FR" }, ar: { pl: "Arab", fr: "Arabe", s: "ع", tag: "ar-SA" }, en: { pl: "Engele", fr: "Anglais", s: "th", tag: "en-GB" },
    es: { pl: "Espaañ", fr: "Espagnol", s: "ñ", tag: "es-ES" }, it: { pl: "Itaali", fr: "Italien", s: "gli", tag: "it-IT" }, ff: { pl: "Pulaar", fr: "Pulaar", s: "ɗ" }
};
/* ---------- lecture à la française ---------- */
const lireNoms = { amadou: "Amadou", nouakchott: "Nwakchott", nuakchot: "Nwakchott", zanzara: "dzanndzara", kilo: "kilo", web: "wèb", taxi: "taksi", hotel: "otèl" };
const finir = r => r.replace(/([aeéèiouy])n(?=[^aeéèiouyngh]|$)/g, "$1nn").replace(/([aeéèiou])m(?=[^aeéèiouym]|$)/g, "$1mm").replace(/a(?=i)/g, "a\u0308").replace(/a\u0308i/g, "aï").replace(/éi/g, "éï").replace(/oi/g, "oï").replace(/([aeéèiou])s$/, "$1ss").replace(/é(?=(?:[lrskd](?:[^aeiouéèhrl]|$)|nn|mm|ll))/g, "è");
function lireES(w) {
    let s = w.normalize("NFC").replace(/[áàâ]/g, "a").replace(/é/g, "e").replace(/í/g, "i").replace(/ó/g, "o").replace(/ú/g, "u"), r = "";
    for (let i = 0; i < s.length;) {
        const a = s.slice(i), n = s[i + 1] || "", v = /[aeiou]/, m = (k, o) => { r += o; i += k; };
        if (a.startsWith("ch"))
            m(2, "tch");
        else if (a.startsWith("ll"))
            m(2, "y");
        else if (a.startsWith("rr"))
            m(2, "rr");
        else if (/^qu[ei]/.test(a))
            m(2, "k");
        else if (/^gu[ei]/.test(a))
            m(2, "gu");
        else if (/^gü/.test(a))
            m(2, "gou");
        else if (/^g[ei]/.test(a))
            m(1, "kh");
        else if (/^c[ei]/.test(a))
            m(1, v.test(r.slice(-1)) || r.endsWith("é") ? "ss" : "s");
        else if (a[0] === "c")
            m(1, "k");
        else if (a[0] === "z")
            m(1, /[aeiouéu]$/.test(r) && v.test(n) ? "ss" : "s");
        else if (a[0] === "s")
            m(1, /[aeioué]$/.test(r) && v.test(n) ? "ss" : "s");
        else if (a[0] === "j")
            m(1, "kh");
        else if (a[0] === "ñ")
            m(1, "gn");
        else if (a[0] === "h")
            m(1, "");
        else if (a[0] === "v")
            m(1, "b");
        else if (a[0] === "u")
            m(1, "ou");
        else if (a[0] === "e")
            m(1, "é");
        else if (a[0] === "x")
            m(1, "ks");
        else if (a[0] === "y")
            m(1, n ? "y" : "i");
        else
            m(1, a[0]);
    }
    return finir(r);
}
function lireIT(w) {
    const acc = /cìa|gìa|macia$/.test(w);
    let s = w.normalize("NFC").replace(/[àá]/g, "a").replace(/é/g, "e").replace(/ì/g, "i").replace(/ò/g, "o").replace(/ù/g, "u"), r = "";
    for (let i = 0; i < s.length;) {
        const a = s.slice(i), n = s[i + 1] || "", v = /[aeiou]/, m = (k, o) => { r += o; i += k; };
        if (/^sci[aou]/.test(a))
            m(3, "ch");
        else if (/^sc[ei]/.test(a))
            m(2, "ch");
        else if (/^cch/.test(a))
            m(3, "kk");
        else if (/^cci[aou]/.test(a))
            m(3, "ttch");
        else if (/^cc[ei]/.test(a))
            m(2, "ttch");
        else if (/^cqu/.test(a))
            m(3, "kkou");
        else if (/^ch/.test(a))
            m(2, "k");
        else if (/^ci[aou]/.test(a) && !acc)
            m(2, "tch");
        else if (/^c[eiè]/.test(a))
            m(1, "tch");
        else if (a[0] === "c")
            m(1, "k");
        else if (/^ggi[aou]/.test(a))
            m(3, "ddj");
        else if (/^gg[ei]/.test(a))
            m(2, "ddj");
        else if (/^gli[aeou]/.test(a))
            m(3, "ly");
        else if (/^gli/.test(a))
            m(2, "ly");
        else if (/^gn/.test(a))
            m(2, "gn");
        else if (/^gh/.test(a))
            m(2, "gu");
        else if (/^gi[aou]/.test(a) && !acc)
            m(2, "dj");
        else if (/^g[eiè]/.test(a))
            m(1, "dj");
        else if (/^qu/.test(a))
            m(2, "kou");
        else if (/^zz/.test(a))
            m(2, "tts");
        else if (a[0] === "z")
            m(1, "ts");
        else if (a[0] === "h")
            m(1, "");
        else if (a[0] === "u")
            m(1, "ou");
        else if (a[0] === "e")
            m(1, "é");
        else if (/^s[aeiou]/.test(a) && /[aeioué]$/.test(r) && s[i - 1] !== "s")
            m(1, "z");
        else
            m(1, a[0]);
    }
    return finir(r);
}
const AR = { "ب": "b", "ت": "t", "ث": "th", "ج": "dj", "ح": "h", "خ": "kh", "د": "d", "ذ": "dh", "ر": "r", "ز": "z", "س": "s", "ش": "ch", "ص": "s", "ض": "d", "ط": "t", "ظ": "dh", "ع": "'", "غ": "gh", "ف": "f", "ق": "q", "ك": "k", "ل": "l", "م": "m", "ن": "n", "ه": "h", "و": "w", "ي": "y", "ء": "'", "أ": "'", "إ": "'", "ؤ": "'", "ئ": "'", "ة": "", "پ": "p" };
function lireAR(txt) {
    var _a, _b;
    let out = "";
    for (const w of txt.normalize("NFC").split(/\s+/)) {
        const L = [];
        for (const c of w)
            /[\u064b-\u0652\u0670]/.test(c) ? L.length && (L[L.length - 1].h += c) : L.push({ c, h: "" });
        let r = "", i = 0;
        const pv = /[aâiîoûué]$/.test(out.trim());
        if (((_a = L[0]) === null || _a === void 0 ? void 0 : _a.c) === "ا" && !L[0].h && ((_b = L[1]) === null || _b === void 0 ? void 0 : _b.c) === "ل") {
            const n = L[2], sun = n && n.h.includes("\u0651");
            r = (pv ? "" : "a") + (sun ? AR[n.c] || "l" : "l") + "-";
            i = 2;
            if (sun)
                n.h = n.h.replace("\u0651", "");
        }
        for (; i < L.length; i++) {
            const { c, h } = L[i], n = L[i + 1], V = h.includes("\u064e") ? "a" : h.includes("\u064f") ? "ou" : h.includes("\u0650") ? "i" : h.includes("\u0670") ? "â" : h.includes("\u064b") ? "ann" : h.includes("\u064c") ? "oun" : h.includes("\u064d") ? "inn" : "", first = i === 0;
            if (c === "آ") {
                r += (first ? "" : "'") + "â";
                continue;
            }
            if (c === "ا" || c === "ى") {
                if (first || V && r.endsWith("-"))
                    r += V;
                else if (r.endsWith("a"))
                    r = r.slice(0, -1) + "â";
                continue;
            }
            if (c === "و" && !h && r.endsWith("ou")) {
                r = r.slice(0, -2) + "oû";
                continue;
            }
            if (c === "ي" && !h && r.endsWith("i")) {
                r = r.slice(0, -1) + "î";
                continue;
            }
            if (c === "ي" && !V && !h.includes("\u0651") && r.endsWith("a")) {
                r += "ï";
                continue;
            }
            if (c === "ة") {
                r += V ? "t" + V : r.endsWith("a") || r.endsWith("â") ? "" : "a";
                continue;
            }
            let k = AR[c];
            if (k === undefined) {
                r += /[؟?!.،]/.test(c) ? "" : c;
                continue;
            }
            if ((first || r.endsWith("-")) && k === "'" && c !== "ع")
                k = "";
            if (k === "s" && /[aâiîoûuï]$/.test(r) && V)
                k = "ss";
            if (h.includes("\u0651"))
                k = k === "dj" ? "ddj" : k.length > 1 ? k + "-" + k : k === "ss" ? "ss" : k + k;
            r += k + V;
            if (V === "ann" && (n === null || n === void 0 ? void 0 : n.c) === "ا")
                i++;
        }
        out += (out ? " " : "") + r;
    }
    return out.replace(/([aâiîoûuï])n(?=[^aâiîoûuïn]|$)/g, "$1nn").replace(/([aâiîoûuï])m(?=[^aâiîoûuïm\s']|$)/g, "$1mm").replace(/([aâiîoûuï])s(?=\s|$)/g, "$1ss");
}
const lire = (l, t) => l === "ar" ? lireAR(t) : l === "es" || l === "it" ? t.toLowerCase().split(/([^a-zàáâéèíìïóòúùüñ]+)/).map((w, i) => i % 2 ? w.replace(/[¿¡?!.]/g, "").replace(/'/g, "") : lireNoms[w] || (l === "es" ? w === "y" ? "i" : lireES(w) : lireIT(w))).join("").trim() : "";
function initLangues({ E, all, kids, esc, two, pic, ico, til, app, store, draw, toast, play, fx, party, cowFor, mark, top0, SPK, norm, setTab, back0 }) {
    const Z = { v: "", l: "en", from: "ff", to: "fr", q: "", cat: "", i: 0 };
    const box = l => `<i class="til lx" ${l === "ar" ? 'lang="ar"' : ""}>${LANGS[l].s}</i>`;
    const clean = s => s.replace(/\s*\([^)]*\)/g, "").split(" :")[0].trim();
    const word = (id, l) => { var _a; const e = E(id); if (l === "ff")
        return e.pl; if (l === "fr") {
        const c = clean(e.fr);
        return e.k === "f" ? c : c.split(",")[0].trim();
    } return ((_a = LGW[id]) === null || _a === void 0 ? void 0 : _a[l]) || ""; };
    const rd = (id, l) => { var _a; return l === "en" ? ((_a = LGW[id]) === null || _a === void 0 ? void 0 : _a.enL) || "" : lire(l, word(id, l)); };
    const attr = l => `class="lx" lang="${l}"${l === "ar" ? ' dir="rtl"' : ""}`;
    /* leçons : petits groupes de 5 à 7 */
    const ORDER = ["salut", "+petits", "+moi", "nombres", "famille", "metiers", "+question", "jours", "temps", "mois", "nourriture", "+marche", "corps", "+soin", "+couleurs", "etats", "maison", "habits", "+ecole", "ecrit", "animaux", "nature", "+route", "verbes", "societe", "religion"];
    const LEC = ORDER.flatMap(o => {
        const f = o[0] === "+", t = f ? o.slice(1) : o, ids = f ? LGP.filter(p => p[1] === t).map(p => p[0]) : THEMES.find(x => x[0] === t)[3].trim().split("\n").map(x => t + "-" + x.split("|")[0]).filter(i => LGW[i]);
        const [pl, fr] = f ? LGT[t] : [THEMES.find(x => x[0] === t)[2], THEMES.find(x => x[0] === t)[1]], out = [];
        // les mots de la version 9 viennent après : les leçons déjà faites ne changent pas
        for (const L of [ids.filter(i => !NEW9.has(i)), ids.filter(i => NEW9.has(i))]) {
            const n = Math.ceil(L.length / 7), v9 = NEW9.has(L[0]);
            for (let k = 0, a = 0; k < n; k++) {
                const b = Math.round(L.length * (k + 1) / n);
                out.push({ t, v9, key: t + "-" + out.length, ids: L.slice(a, b) });
                a = b;
            }
        }
        out.forEach((x, k) => { x.pl = pl + (out.length > 1 ? " " + (k + 1) : ""); x.fr = fr + (out.length > 1 ? " " + (k + 1) : ""); });
        return out;
    });
    // progrès gardés par nom de leçon ; la version 8.0 les gardait par numéro, sans les mois
    const V80 = LEC.filter(x => x.t !== "mois" && !x.v9), done = l => ((store("lg") || {})[l] || []).map(k => LEC.indexOf(typeof k === "number" ? V80[k] : LEC.find(x => x.key === k))).filter(i => i >= 0);
    /* ---------- voix ---------- */
    const NA = window.JanngenAndroid;
    const noVoice = l => { $d.innerHTML = `<h3><span lang="ff">Daande ${LANGS[l].pl} alaa e ngol telefoŋ</span><small class="tr">La voix « ${LANGS[l].fr} » n'est pas installée sur ce téléphone</small></h3><p style="margin:10px 0"><span lang="ff">Aɗa waawi ƴettude nde laawol gootol, refti aɗa heɗoo tawa internet alaa.</span><small class="tr">Sur iPhone : Réglages, Accessibilité, puis Contenu énoncé (ou « Lire et énoncer »), Voix. Choisissez la langue et téléchargez une voix, gratuitement. Ensuite elle marche sans Internet.</small></p><div class="row" style="margin-top:16px">${(NA === null || NA === void 0 ? void 0 : NA.voixInstaller) ? `<button class="go" data-a="lgvi">${two("Ƴettu daande", "Installer la voix")}</button>` : ""}<button class="alt" data-a="close">${two("Uddu", "Fermer")}</button></div>`; if (!$d.open)
        $d.showModal(); };
    const $d = document.getElementById("dlg"), $ = i => document.getElementById(i);
    window.voixSuivi = x => { if (x.etat !== "ok")
        noVoice(x.l); };
    function say(t, l) {
        if (NA === null || NA === void 0 ? void 0 : NA.parler)
            return NA.parler(t, LANGS[l].tag, l);
        const s = window.speechSynthesis;
        if (!s)
            return toast("La voix ne marche pas ici. Ouvrez l'application dans Safari.");
        const V = s.getVoices(), c = l + "-", v = V.find(x => x.lang.replace("_", "-") === LANGS[l].tag) || V.find(x => x.lang.toLowerCase().replace("_", "-").startsWith(c) || x.lang === l);
        if (V.length && !v)
            return noVoice(l);
        s.cancel();
        const u = new SpeechSynthesisUtterance(t);
        u.lang = LANGS[l].tag;
        if (v)
            u.voice = v;
        u.rate = .8;
        u.onerror = e => { if (!/cancel|interrupt/.test(e.error))
            toast("La voix n'a pas pu parler."); };
        s.speak(u);
    }
    const sp = (id, l, t) => `<button class="ic" data-a="lgs" data-v="${l}|${esc(id)}" ${t ? `data-t="${esc(t)}"` : ""} aria-label="Écouter ${esc(t || word(id, l))}">${SPK}</button>`;
    const spf = id => { var _a; return ((_a = E(id)) === null || _a === void 0 ? void 0 : _a.au) ? `<button class="ic" data-a="play" data-v="${esc(id)}" aria-label="Écouter ${esc(E(id).pl)}">${SPK}</button>` : ""; };
    const sens = s => { const a = s.split(" :")[0].trim(); return /\((\d+|réponse)\)$/.test(a) ? clean(a) : a; };
    const mean = (id, l) => `<span class="mean"><b lang="ff">${esc(E(id).pl)}</b>${l === "fr" ? "" : `<small>${esc(sens(E(id).fr))}</small>`}</span>`;
    /* ---------- traducteur ---------- */
    const ART = { fr: "le la les l un une des du de d", es: "el la los las un una unos unas", it: "il lo la i gli le l un uno una", en: "the a an to", ar: "", ff: "" };
    const arN = s => s.replace(/[\u064b-\u0652\u0670\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه");
    const tok = (s, l) => { s = String(s).toLowerCase().replace(/[’ʼ]/g, "'"); if (l === "ar")
        s = arN(s); if (l === "fr" || l === "it")
        s = s.replace(/([a-zà-ÿ])'/g, "$1' "); return s.replace(/[.,;:!?¿¡؟،؛«»"()…]/g, " ").split(/[\s]+/).map(x => l === "ar" ? x : norm(x).replace(/^-|-$/g, "")).filter(Boolean); };
    const strip = (T, l) => { const a = ART[l].split(" "); let i = 0; while (i < T.length - 1 && a.includes(T[i]))
        i++; return T.slice(i); };
    let IDX = null, SIG = "";
    function index() {
        var _a;
        const L = [...all("w"), ...all("f"), ...LUNE.map((_, i) => E("n-lune-" + (i + 1)))], X = ["l", "s", "p", "i", "g", "q"].flatMap(all).concat(["t", "r", "d", "v", "m"].flatMap(all).flatMap(kids)), sig = L.length + "|" + X.length + "|" + L.map(e => e.pl + e.fr).join("").length;
        if (IDX && sig === SIG)
            return IDX;
        SIG = sig;
        const I = {};
        for (const l in LANGS)
            I[l] = new Map();
        const add = (l, t, e) => { const T = tok(t, l); if (!T.length)
            return; for (const k of new Set([T.join(" "), strip(T, l).join(" ")])) {
            const m = I[l], a = m.get(k) || [];
            if (!a.includes(e))
                a.push(e);
            m.set(k, a);
        } };
        for (const e of L) {
            if (e.pl)
                add("ff", e.pl, e);
            if (e.p && e.k === "w")
                add("ff", e.p, e);
            const f = clean(e.fr);
            add("fr", f, e);
            if (!/[.?!]$/.test(f))
                f.split(",").forEach(x => add("fr", x, e));
            else
                f.replace(/([.?!])\s+/g, "$1\n").split("\n").forEach(x => add("fr", x, e));
            for (const l of ["en", "es", "it", "ar"]) {
                const t = (_a = LGW[e.id]) === null || _a === void 0 ? void 0 : _a[l];
                if (t) {
                    add(l, t, e);
                    if (/,/.test(t))
                        t.split(",").forEach(x => add(l, x, e));
                    if (l === "ar" && t.startsWith("ال"))
                        add(l, t.slice(2), e);
                }
            }
        }
        for (const e of X)
            if ((e === null || e === void 0 ? void 0 : e.pl) && e.fr && e.pl !== e.fr) {
                add("ff", e.pl, e);
                add("fr", clean(e.fr), e);
            }
        return IDX = I;
    }
    const out = (e, l) => { var _a; return l === "ff" ? e.pl : l === "fr" ? clean(e.fr) : ((_a = LGW[e.id]) === null || _a === void 0 ? void 0 : _a[l]) || ""; };
    function traduire(q, a, b) {
        const T = tok(q, a), M = index()[a], R = [];
        if (!T.length)
            return null;
        const AL = { fr: { je: "moi", j: "moi", tu: "toi", il: "lui", elle: "lui", ils: "eux", elles: "eux" }, en: { i: "me", him: "he", her: "she", us: "we", them: "they" }, es: { mi: "yo", ella: "él" }, it: { me: "io", te: "tu" } }[a] || {};
        const sing = w => a === "fr" ? [w.replace(/aux$/, "al"), w.replace(/[sx]$/, "")] : a === "en" ? [w.replace(/ies$/, "y"), w.replace(/s$/, ""), w.replace(/es$/, "")] : a === "es" ? [w.replace(/s$/, ""), w.replace(/es$/, "")] : [];
        const find = t => { let e = get(t); if (e)
            return e; t = strip(t, a); if (t.length !== 1)
            return; const w = t[0]; if (AL[w])
            return get([norm(AL[w])]); for (const x of sing(w))
            if (x.length > 2 && x !== w && (e = get([x])))
                return e; };
        const get = t => { let h = M.get(t.join(" ")); if (!h && a === "ar" && t[0].startsWith("ال"))
            h = M.get([t[0].slice(2), ...t.slice(1)].join(" ")); return h === null || h === void 0 ? void 0 : h.find(e => out(e, b)); };
        const W = find(T) || find(strip(T, a));
        if (W)
            return { all: 1, pl: W.k === "w" && (a === "ff" ? !!W.p && T.join(" ") === tok(W.p, a).join(" ") && T.join(" ") !== tok(W.pl, a).join(" ") : !index()[a].has(strip(T, a).join(" "))), R: [{ s: q, e: W }] };
        const art = ART[a].split(" ");
        for (let i = 0; i < T.length;) {
            let n = Math.min(8, T.length - i), e;
            for (; n > 0; n--)
                if (e = find(T.slice(i, i + n)))
                    break;
            if (e && !(n === 1 && art.includes(T[i]))) {
                R.push({ s: T.slice(i, i + n).join(" "), e });
                i += n;
            }
            else {
                if (!art.includes(T[i]))
                    R.push({ s: T[i] });
                i++;
            }
        }
        return { all: 0, R };
    }
    const gurl = () => `https://translate.google.com/?sl=${Z.from}&tl=${Z.to}&op=translate&text=${encodeURIComponent(Z.q.trim())}`;
    const line1 = (e, l, big) => { var _a; const t = out(e, l), r = l === "en" ? (_a = LGW[e.id]) === null || _a === void 0 ? void 0 : _a.enL : lire(l, t); return `<div class="res ${big ? "bg" : ""}"><div><b ${l === "ff" ? 'lang="ff"' : attr(l)}>${esc(t)}</b>${r ? `<span class="lec">${esc(r)}</span>` : ""}</div>${l === "ff" ? spf(e.id) : sp(e.id, l, t)}</div>`; };
    function resV() {
        if (!Z.q.trim())
            return "";
        if (Z.from === Z.to)
            return `<p>${two("Suɓo ɗemɗe ɗiɗi ceertuɗe.", "Choisissez deux langues différentes.")}</p>`;
        const r = traduire(Z.q, Z.from, Z.to), G = `<a class="gt" href="${esc(gurl())}" target="_blank" rel="noopener">${ico("Translate")}<span><b lang="ff">Firtu konngol ngol fof e Google</b><small>Traduire toute la phrase avec Google Traduction (Internet)</small></span></a>`;
        if (!r)
            return "";
        const known = r.R.filter(x => x.e);
        if (r.all)
            return line1(r.R[0].e, Z.to, 1) + (r.pl ? `<p class="warn">${two("Ɗoo ko helmere wootere (gooto).", "Le mot est donné au singulier.")}</p>` : "") + `<p class="fr ok1">${two("Firo ngoo ina e nder kuutorgal ngal.", "Cette traduction est dans l'application.")}</p>` + G;
        if (!known.length)
            return `<p class="warn">${two("Ɗum woodaani e kelme kuutorgal ngal.", "Ce mot n'est pas dans l'application. Vérifiez l'orthographe ou utilisez Google Traduction.")}</p>` + G;
        return `<p class="warn">${two("Helmere e helmere: konngol ngol ina waawi waasde feewde.", "Mot à mot seulement : l'ordre et l'accord peuvent être faux.")}</p>${r.R.map(x => `<div class="mam"><span class="lx">${esc(x.s)}</span>${x.e ? line1(x.e, Z.to) : `<div class="res"><div><span class="tag">${two("Woodaani", "Pas trouvé")}</span></div></div>`}</div>`).join("")}` + G;
    }
    const opt = c => Object.keys(LANGS).map(l => `<option value="${l}" ${l === c ? "selected" : ""}>${LANGS[l].pl}</option>`).join("");
    function trV() {
        const P = Z.cat ? LGP.filter(p => p[1] === Z.cat) : [];
        return `<h1 class="ttl"><span lang="ff">Firo</span><small>Traduire</small></h1>
    <div class="trs"><div><label for="trA">${two("Gila e", "De")}</label><select id="trA" class="lx">${opt(Z.from)}</select><small class="tr">${LANGS[Z.from].fr}</small></div><button class="swap" data-a="lgx" aria-label="Inverser les deux langues">${ico("ArrowsClockwise")}</button><div><label for="trB">${two("Haa e", "Vers")}</label><select id="trB" class="lx">${opt(Z.to)}</select><small class="tr">${LANGS[Z.to].fr}</small></div></div>
    <label for="trQ" class="vh">Texte à traduire</label><textarea id="trQ" class="lx" rows="3" dir="auto" autocapitalize="off" spellcheck="false" placeholder="Winndu ɗoo (écrivez ici)">${esc(Z.q)}</textarea>
    ${Z.from === "ff" ? `<p class="row keys" style="margin-top:8px">${[..."ɓɗƴŋñ"].map(c => `<button type="button" data-a="key" data-v="${c}" lang="ff">${c}</button>`).join("")}</p>` : ""}
    <div id="trR" aria-live="polite">${resV()}</div>
    <section class="blk"><div class="hd"><h2><span lang="ff">Konnguɗi kebiiɗi</span> <small>Phrases toutes prêtes</small></h2></div><div class="scroll">${Object.entries(LGT).map(([k, [p, f]]) => `<button class="alt ${Z.cat === k ? "on" : ""}" data-a="lgc" data-v="${k}">${two(p, f)}</button>`).join("")}</div>
    ${P.map(p => { const e = E(p[0]); return `<div class="item phr"><div><small class="lx">${esc(out(e, Z.from))}</small>${line1(e, Z.to)}</div></div>`; }).join("")}</section>`;
    }
    /* ---------- alphabet ---------- */
    const alpha = l => LGA[l].split("\n").map(x => { const [g, n, m] = x.split("|"); if (!m.includes("=")) {
        const id = LGW[m] ? m : "f-" + m;
        return { g, n, id, w: word(id, l), r: rd(id, l) };
    } const [w, r, f] = m.split("="); return { g, n, w, r: r || (l === "fr" ? "" : lire(l, w)), f }; });
    const forms = g => { const z = "\u200d", solo = "اأدذرزو".includes(g); return [["Gooto", "Seule", g], ["Fuɗɗorde", "Au début", solo ? g : g + z], ["Hakkunde", "Au milieu", solo ? z + g : z + g + z], ["Cakkital", "À la fin", z + g]]; };
    const up = (g, l) => l === "ar" ? g : g.toUpperCase() + " " + g;
    function alV() {
        const l = Z.l, L = alpha(l);
        if (Z.i < 0)
            return `<h1 class="ttl"><span lang="ff">Alkule ${LANGS[l].pl}</span><small>Alphabet ${LANGS[l].fr.toLowerCase()} : ${L.length} lettres</small></h1><p class="fr">${two("Memu alkulal ngam heɗaade ngal e diidde ngal.", "Touchez une lettre pour l'écouter et la tracer.")}</p><div class="abc" ${l === "ar" ? 'dir="rtl"' : ""}>${L.map((x, i) => `<button data-a="lgl" data-v="${i}"><b ${attr(l)}>${x.g}</b><small class="lx" dir="ltr">${esc(x.n)}</small></button>`).join("")}</div>`;
        const x = L[Z.i], p = x.id && PIC[x.id];
        return `<div class="lett"><div class="gl"><b ${attr(l)}>${up(x.g, l)}</b>${sp("", l, x.g)}</div><p>${two("Innde mum", "On l'appelle")} <b class="lx lecb">${esc(x.n)}</b></p></div>
    ${l === "ar" ? `<div class="forms">${forms(x.g).map(([a, b, c]) => `<div><b lang="ar" dir="rtl">${c}</b>${two(a, b)}</div>`).join("")}</div>` : ""}
    <div class="exm">${p ? pic(x.id, 90) : ""}<div><b ${attr(l)}>${esc(x.w)}</b>${x.r ? `<span class="lec">${esc(x.r)}</span>` : ""}${x.id ? mean(x.id, l) : `<span class="mean lx"><small>${esc(x.f || "")}</small></span>`}</div>${sp(x.id || "", l, x.w)}</div>
    <h3 style="margin-top:20px">${two("Diidu alkulal ngal", "Tracez la lettre avec le doigt")}</h3><div class="lgp"><canvas id="lgT" data-g="${x.g}" data-l="${l}" aria-label="Zone pour tracer la lettre ${esc(x.g)}"></canvas></div><p id="lgM" class="fr" role="status"></p>
    <div class="row" style="justify-content:space-between;margin-top:12px"><button class="alt" data-a="lgl" data-v="${Z.i - 1}" ${Z.i ? "" : "disabled"}>${two("Caggal", "Avant")}</button><button class="alt" data-a="lgt">${two("Momtu", "Effacer")}</button><button class="go" data-a="lgl" data-v="${Z.i + 1 < L.length ? Z.i + 1 : -1}">${Z.i + 1 < L.length ? two("Yeeso", "Suivant") : two("Fof", "Toutes")}</button></div>`;
    }
    /* tracé libre : le modèle est la lettre de la police, on mesure ce qui est couvert */
    function pad() {
        var _a;
        const c = $("lgT");
        if (!c || c.dataset.ok)
            return;
        c.dataset.ok = 1;
        const N = 560;
        c.width = c.height = N;
        const g = c.getContext("2d"), t = c.dataset.g, ar = c.dataset.l === "ar";
        const model = () => { g.clearRect(0, 0, N, N); g.fillStyle = "#c9d6ee"; g.textAlign = "left"; g.textBaseline = "alphabetic"; let f = 420; const font = () => g.font = `700 ${f}px ${ar ? '"Scheherazade New","Noto Naskh Arabic",serif' : "Andika,sans-serif"}`; font(); let m = g.measureText(t); const w = m.actualBoundingBoxLeft + m.actualBoundingBoxRight, h = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent; f = Math.floor(f * Math.min(410 / w, 410 / h, 1.5)); font(); m = g.measureText(t); g.fillText(t, (N - m.actualBoundingBoxRight + m.actualBoundingBoxLeft) / 2, (N + m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2); };
        const grid = () => { const d = g.getImageData(0, 0, N, N).data, o = []; for (let y = 5; y < N; y += 10)
            for (let x = 5; x < N; x += 10)
                if (d[(y * N + x) * 4 + 3] > 120)
                    o.push([x, y]); return o; };
        let G = [], P = [], on = 0, stop = 0;
        const go = () => { model(); G = grid(); P = []; stop = 0; $("lgM").textContent = ""; };
        go();
        (_a = document.fonts) === null || _a === void 0 ? void 0 : _a.ready.then(() => { if (c.isConnected && !P.length)
            go(); });
        c._re = go;
        const at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * N / r.width, (e.clientY - r.top) * N / r.height]; };
        c.onpointerdown = e => { if (stop)
            return; on = 1; c.setPointerCapture(e.pointerId); P.push([at(e)]); mv(e); };
        const mv = e => { if (!on)
            return; const s = P[P.length - 1], p = at(e), q = s[s.length - 1]; s.push(p); g.strokeStyle = "#c9361f"; g.lineWidth = 40; g.lineCap = g.lineJoin = "round"; g.beginPath(); g.moveTo(...q); g.lineTo(...p); g.stroke(); };
        c.onpointermove = mv;
        c.onpointerup = c.onpointercancel = () => {
            if (!on)
                return;
            on = 0;
            const pts = P.flatMap(s => s.flatMap((p, i) => { const q = s[i - 1] || p, n = Math.max(1, Math.ceil(Math.hypot(p[0] - q[0], p[1] - q[1]) / 12)); return Array.from({ length: n }, (_, k) => [q[0] + (p[0] - q[0]) * (k + 1) / n, q[1] + (p[1] - q[1]) * (k + 1) / n]); }));
            const hit = G.filter(a => pts.some(b => Math.abs(a[0] - b[0]) < 34 && Math.abs(a[1] - b[1]) < 34)).length / G.length, off = pts.filter(b => !G.some(a => Math.abs(a[0] - b[0]) < 45 && Math.abs(a[1] - b[1]) < 45)).length / pts.length, M = $("lgM");
            if (hit > .86 && off < .2) {
                stop = 1;
                fx("ok");
                M.innerHTML = two("Moƴƴi! Alkulal ngal timmii.", "Très bien ! La lettre est complète.");
            }
            else if (off > .35)
                M.innerHTML = two("A yaltii e alkulal ngal. Momtu, fuɗɗito.", "Vous sortez de la lettre. Effacez et recommencez.");
            else
                M.innerHTML = two("Jokku haa alkulal ngal heewa.", "Continuez jusqu'à remplir la lettre.");
        };
    }
    const solV = () => { const l = Z.l; return `<h1 class="ttl"><span lang="ff">No janngirtee</span><small>Comment lire ${l === "ar" || l === "en" || l === "es" || l === "it" ? "l'" : "le "}${LANGS[l].fr.toLowerCase()}</small></h1>${LGR[l].split("\n").map(x => { const [a, b, c, d, p, f] = x.split("|"); return `<div class="rul"><div class="rh"><b ${attr(l)}>${esc(a)}</b><span class="lx">${esc(b)}</span></div><p><span lang="ff">${esc(p)}</span><small class="tr">${esc(f)}</small></p><div class="res"><div><b ${attr(l)}>${esc(c)}</b><span class="lec">${esc(d)}</span></div>${sp("", l, c.replace(/^-.*/, c))}</div></div>`; }).join("")}`; };
    /* ---------- leçon et questions ---------- */
    const pick = (A, n) => { A = [...A]; const o = []; while (A.length && o.length < n)
        o.push(A.splice(Math.random() * A.length | 0, 1)[0]); return o; };
    function newQ() {
        const l = Z.l, ids = LEC[Z.n].ids, pool = LEC.flatMap(x => x.ids), D = done(l), old = D.length ? pick(D.filter(n => n !== Z.n).flatMap(n => { var _a; return ((_a = LEC[n]) === null || _a === void 0 ? void 0 : _a.ids) || []; }), 2) : [];
        Z.Q = [...pick(ids, 6), ...old].map((id, i) => { const m = i % 2 ? "to" : "me", key = x => m === "me" ? E(x).pl : word(x, l), seen = new Set([key(id), E(id).pl, word(id, l)]), opt = [id]; for (const x of [...pick(ids, 9), ...pick(pool, 60)]) {
            if (opt.length === 4)
                break;
            if (seen.has(key(x)) || seen.has(E(x).pl) || seen.has(word(x, l)))
                continue;
            seen.add(key(x));
            seen.add(E(x).pl);
            seen.add(word(x, l));
            opt.push(x);
        } return { id, m, o: pick(opt, 4) }; });
        Z.k = 0;
        Z.ok = 0;
        Z.a = "";
        Z.v = "quiz";
    }
    function lecV() {
        const l = Z.l, c = LEC[Z.n], id = c.ids[Z.i], r = rd(id, l);
        return `<p class="fr">${two(c.pl, c.fr)}</p><div class="bar"><i style="width:${(Z.i + 1) / c.ids.length * 100}%"></i></div><div class="flash">${PIC[id] ? `<div class="field">${pic(id, 150)}</div>` : ""}<div class="wrow"><b ${attr(l)}>${esc(word(id, l))}</b>${sp(id, l)}</div>${r ? `<p class="lecg"><small>${two("Janngu", "Lisez")}</small> <b class="lx">${esc(r)}</b></p>` : ""}<div class="wrow mn">${mean(id, l)}${spf(id)}</div></div>
    <div class="row" style="justify-content:space-between;margin-top:18px"><button class="alt" data-a="lgi" data-v="-1" ${Z.i ? "" : "disabled"}>${two("Caggal", "Avant")}</button><span>${Z.i + 1} / ${c.ids.length}</span><button class="go" data-a="lgi" data-v="1">${Z.i + 1 < c.ids.length ? two("Yeeso", "Suivant") : two("Naamne", "Questions")}</button></div>`;
    }
    function quizV() {
        const l = Z.l, q = Z.Q[Z.k];
        if (!q) {
            const w = Z.ok >= Math.ceil(Z.Q.length * .7);
            return `<div class="card" style="text-align:center"><p class="big">${Z.ok} / ${Z.Q.length}</p><p>${w ? two("Jannde ndee gasii. Moƴƴi!", "Leçon réussie. Très bien !") : two("Fuɗɗito seeɗa, ngam ɓurde teeŋtinde.", "Reprenez la leçon pour mieux retenir.")}</p><div class="row" style="justify-content:center;margin-top:14px">${w && LEC[Z.n + 1] ? `<button class="go" data-a="lgn" data-v="${Z.n + 1}">${two("Jannde rewɓere", "Leçon suivante")}</button>` : ""}<button class="alt" data-a="lgn" data-v="${Z.n}">${two("Fuɗɗito", "Recommencer")}</button><button class="alt" data-a="lgo" data-v="${l}">${two("Janndeeji fof", "Toutes les leçons")}</button></div></div>`;
        }
        const me = q.m === "me", a = Z.a, r = rd(q.id, l);
        return `<p>${two(`Naamnal ${Z.k + 1} e nder ${Z.Q.length}`, `Question ${Z.k + 1} sur ${Z.Q.length}`)}</p><div class="bar"><i style="width:${Z.k / Z.Q.length * 100}%"></i></div>
    ${me ? `<p>${two("Hol ko ɗum firti?", "Que veut dire ce mot ?")}</p><div class="wrow"><b ${attr(l)}>${esc(word(q.id, l))}</b>${sp(q.id, l)}</div>${r ? `<span class="lec">${esc(r)}</span>` : ""}` : `<p>${two("Hol no ɗum wiyetee e " + LANGS[l].pl + "?", "Comment dit-on en " + LANGS[l].fr.toLowerCase() + " ?")}</p>${PIC[q.id] ? pic(q.id, 100) : ""}${mean(q.id, l)}`}
    <div class="opts lgo">${q.o.map(x => `<button data-a="lga" data-v="${x}" class="${a ? x === q.id ? "ok" : x === a ? "no" : "" : ""}">${me ? mean(x, l) : `<b ${attr(l)}>${esc(word(x, l))}</b>${rd(x, l) ? `<small class="lx">${esc(rd(x, l))}</small>` : ""}`}</button>`).join("")}</div>${a ? `<p style="margin-top:14px"><button class="go" data-a="lgk">${two("Yeeso", "Continuer")}</button></p>` : ""}`;
    }
    /* ---------- pages ---------- */
    const row = l => { const n = done(l).length; return `<button class="line" data-a="lgo" data-v="${l}">${box(l)}<span><b lang="ff">${LANGS[l].pl}</b><small>${LANGS[l].fr}${n ? `, <span class="lx">${n} / ${LEC.length}</span>` : ""}</small></span>${ico("rCaretRight", "ch")}</button>`; };
    const homeV = () => `<button class="qhero trh" data-a="lgr"><span class="cal lx" aria-hidden="true">jam · peace · سلام · paz · pace</span><b lang="ff">Firo: Pulaar e ɗemɗe goɗɗe</b><small>Traduire du pulaar vers une autre langue, et l'inverse</small></button><section class="blk"><div class="hd"><h2><span lang="ff">Janngu ɗemngal goɗngal</span> <small>Apprendre une autre langue</small></h2></div>${["fr", "ar", "en", "es", "it"].map(row).join("")}</section>`;
    function lanV() {
        const l = Z.l, D = done(l), cur = LEC.findIndex((_, i) => !D.includes(i));
        return `<div class="row w-le">${box(l)}<div style="flex:1"><h1 class="ttl"><span lang="ff">${LANGS[l].pl}</span><small>${LANGS[l].fr} : ${D.length} leçons sur ${LEC.length}</small></h1></div></div>
    <div class="apps ap3">${app("lgv", "abc", "TextAa", "Alkule", "Alphabet")}${app("lgv", "sons", "BookOpenText", "No janngirtee", "Comment lire")}${app("lgv", "tr", "Translate", "Firo", "Traduire")}</div>
    <section class="blk"><div class="hd"><h2><span lang="ff">Janndeeji</span> <small>Leçons, petit à petit</small></h2></div><ol class="way">${LEC.map((x, i) => `<li class="${D.includes(i) ? "done" : ""} ${i === cur ? "now" : ""}"><button class="stop ${i === cur ? "now" : ""}" data-a="lgn" data-v="${i}"><i>${D.includes(i) ? ico("rCheck") : i + 1}</i><span><b lang="ff">${esc(x.pl)}</b><small>${esc(x.fr)}, ${x.ids.length} ${LGT[x.t] && !/petits|couleurs/.test(x.t) || x.t === "salut" ? "phrases" : "mots"}</small></span>${i === cur ? ico("fPlay", "ply") : ico("rCaretRight", "ch")}</button></li>`).join("")}</ol></section>`;
    }
    const VW = { "": homeV, lan: lanV, tr: trV, abc: alV, sons: solV, lec: lecV, quiz: quizV };
    const go = (v, x = {}) => { var _a; (_a = window.speechSynthesis) === null || _a === void 0 ? void 0 : _a.cancel(); Object.assign(Z, x, { v }); draw(); top0(); };
    document.addEventListener("input", e => { if (e.target.id === "trQ") {
        Z.q = e.target.value;
        $("trR").innerHTML = resV();
    } });
    document.addEventListener("change", e => { if (e.target.id === "trA" || e.target.id === "trB") {
        const k = e.target.id === "trA" ? "from" : "to", o = k === "from" ? "to" : "from", v = e.target.value;
        if (v === Z[o])
            Z[o] = Z[k];
        Z[k] = v;
        draw();
    } });
    return {
        html: () => VW[Z.v](), after: pad, deep: () => Z.v !== "", home: () => { Z.v = ""; }, box,
        sp, mots: id => LGW[id] ? `<div class="mots">${["ar", "en", "es", "it"].map(l => { const r = rd(id, l); return `<div class="res"><i>${two(LANGS[l].pl, LANGS[l].fr)}</i><div><b ${attr(l)}>${esc(word(id, l))}</b><span class="lec w-le">${esc(r)}</span></div>${sp(id, l)}</div>`; }).join("")}</div>` : "",
        back() { if (!Z.v)
            return 0; if (Z.v === "abc" && Z.i >= 0)
            go("abc", { i: -1 });
        else if (["abc", "sons", "lec", "quiz"].includes(Z.v) || Z.v === "tr" && Z.o)
            go("lan", { o: 0 });
        else if (back0())
            return 1;
        else
            go(""); return 1; },
        A: {
            lgg(v) { setTab("lang"); v === "tr" ? go("tr", { o: 0 }) : go("lan", { l: v }); }, lgr() { go("tr", { o: 0 }); }, lgo(v) { go("lan", { l: v }); },
            lgv(v) { if (v === "tr") {
                const o = Z.from !== "ff" ? Z.from : Z.to;
                if (o !== Z.l) {
                    Z.from = "ff";
                    Z.to = Z.l;
                }
                go("tr", { o: 1 });
            }
            else
                go(v, { i: -1 }); },
            lgl(v) { go("abc", { i: +v }); if (+v >= 0) {
                const x = alpha(Z.l)[+v];
                say(x.g, Z.l);
            } }, lgt() { $("lgT")._re(); },
            lgn(v) { go("lec", { n: +v, i: 0 }); }, lgi(v) { const n = LEC[Z.n].ids.length, i = Z.i + +v; if (i >= n) {
                newQ();
                draw();
                top0();
            }
            else
                go("lec", { i }); },
            lga(v) { if (Z.a)
                return; const q = Z.Q[Z.k]; Z.a = v; const g = v === q.id; if (g)
                Z.ok++; fx(g ? "ok" : "bad"); draw(); },
            lgk() { Z.k++; Z.a = ""; if (Z.k === Z.Q.length && Z.ok >= Math.ceil(Z.Q.length * .7)) {
                const s = store("lg") || {}, D = done(Z.l), had = D.includes(Z.n);
                if (!had)
                    store("lg", Object.assign(Object.assign({}, s), { [Z.l]: [...D, Z.n].map(i => LEC[i].key) }));
                mark();
                if (!had && cowFor("lg-" + Z.l + "-" + LEC[Z.n].key)) {
                    party();
                    toast("Leçon finie. Vous avez gagné une vache !");
                }
            } draw(); top0(); },
            lgs(v, b) { const i = v.indexOf("|"); say(b.dataset.t || word(v.slice(i + 1), v.slice(0, i)), v.slice(0, i)); }, lgvi() { $d.close(); NA.voixInstaller(); },
            lgx() { [Z.from, Z.to] = [Z.to, Z.from]; const r = Z.q.trim() && traduire(Z.q, Z.to, Z.from); if (r === null || r === void 0 ? void 0 : r.all)
                Z.q = out(r.R[0].e, Z.from); draw(); }, lgc(v) { Z.cat = Z.cat === v ? "" : v; draw(); }
        }, _t: { traduire, out, LEC, rd, word, alpha }
    };
}
