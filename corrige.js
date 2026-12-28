// Corriger les mots dans l'application, seul ou à plusieurs. Les corrections publiées arrivent chez tout le monde.
function initCorr({ E, BASE, ids, all, kids, esc, two, raw, toast, draw, local, line }) {
    const API = "https://ioamdolgiwtfqircaxgk.supabase.co/rest/v1/rpc/", CLE = "sb_publishable_Q6ucwmpsAd13WWsSqD5Bzw_rfNHjq8h", SITE = "https://bayily58-hash.github.io/janngen-pulaar/";
    const $ = i => document.getElementById(i), D = () => $("dlg");
    let sv = raw("corrs") || { n: 0, c: {} }, moi = raw("corr"), pend = raw("corrp") || {}, file = raw("corrq") || [], actif = 0, cur = null, TX = {}, occupe = 0, quand = 0;
    const tx = () => { var _a; TX = {}; for (const m of [sv.c, pend])
        for (const id in m)
            if ((_a = m[id]) === null || _a === void 0 ? void 0 : _a.o)
                TX[m[id].o] = m[id].pl; };
    tx();
    const hash = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (const ch of s) {
        const c = ch.codePointAt(0);
        a = Math.imul(a ^ c, 2654435761);
        b = Math.imul(b ^ c, 1597334677);
    } a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909); return (b >>> 0).toString(36) + (a >>> 0).toString(36); };
    const rpc = async (f, b) => { const c = new AbortController, t = setTimeout(() => c.abort(), 15000); try {
        const r = await fetch(API + "jp_" + f, { method: "POST", signal: c.signal, headers: { apikey: CLE, "Content-Type": "application/json" }, body: JSON.stringify(b || {}) });
        if (!r.ok)
            throw Error("serveur " + r.status);
        return await r.json();
    }
    finally {
        clearTimeout(t);
    } };
    // texte corrigé d'une fiche
    const de = id => { const v = pend[id] || sv.c[id]; if (!v || v.o)
        return null; const r = { pl: v.pl }; if (v.fr)
        r.fr = v.fr; if (v.p !== undefined)
        r.p = v.p; return r; };
    const garde = () => { raw("corrs", sv); raw("corrp", pend); raw("corrq", file); tx(); };
    const pris = r => { var _a; if (!((_a = r === null || r === void 0 ? void 0 : r.c) === null || _a === void 0 ? void 0 : _a.length))
        return 0; for (const [id, v] of r.c) {
        if (v)
            sv.c[id] = v;
        else
            delete sv.c[id];
    } sv.n = r.n; garde(); return 1; };
    const peutDessiner = () => { var _a; return !D().open && !["play", "game"].includes(document.body.className.split(" ")[0]) && !/^(INPUT|TEXTAREA)$/.test(((_a = document.activeElement) === null || _a === void 0 ? void 0 : _a.tagName) || ""); };
    async function sync() {
        if (occupe || Date.now() - quand < 20000 || !navigator.onLine)
            return;
        occupe = 1;
        quand = Date.now();
        try {
            if (moi && file.length)
                await vider();
            let ch = pris(await rpc("lire", { p_depuis: sv.n }));
            if (moi)
                ch = await compte() || ch;
            if (ch && peutDessiner())
                draw();
        }
        catch (_a) { }
        finally {
            occupe = 0;
        }
    }
    // vérifie que l'accès est toujours ouvert, et reprend mes corrections en attente
    async function compte() {
        const m = await rpc("moi", { p_code: moi.code });
        if (!m) {
            if (!moi.doute) {
                moi.doute = 1;
                raw("corr", moi);
                return 0;
            }
            sortir();
            toast("Votre accès aux corrections est fermé.");
            return 1;
        }
        moi = Object.assign(Object.assign({}, m), { code: moi.code });
        raw("corr", moi);
        if (m.role === "admin") {
            pastille();
            return 0;
        }
        const L = await rpc("journal", { p_code: moi.code, p_etat: "attente" }) || [], p = {};
        for (const j of L.reverse())
            p[j.cid] = j.apres;
        for (const q of file)
            p[q[0]] = q[1];
        const ch = JSON.stringify(p) !== JSON.stringify(pend);
        pend = p;
        garde();
        return ch;
    }
    const ERR = { code: "Votre code n'est plus accepté.", texte: "Ce texte n'est pas accepté : il est vide, trop long, ou contient < ou >.", trop: "Trop de corrections aujourd'hui. Continuez demain.", nom: "Écrivez le nom de la personne.", recent: "Une correction plus récente existe pour ce mot. Annulez-la d'abord.", absent: "Cette correction a déjà été traitée.", id: "Ce texte ne peut pas être corrigé ici." };
    async function envoyer(id, v, ancien) {
        try {
            const r = await rpc("corriger", { p_code: moi.code, p_id: id, p_v: v, p_ancien: ancien || null });
            if (r === null || r === void 0 ? void 0 : r.err) {
                toast(ERR[r.err] || "Correction refusée.");
                return 0;
            }
            if (r.publie) {
                sv.c[id] = v;
                delete pend[id];
            }
            else
                pend[id] = v;
            garde();
            toast(r.publie ? "Corrigé pour tout le monde." : "Correction envoyée. Elle attend la validation.");
            return 1;
        }
        catch (_a) {
            file = file.filter(q => q[0] !== id).concat([[id, v, ancien]]);
            pend[id] = v;
            garde();
            toast("Pas d'Internet : la correction est gardée et partira plus tard.");
            return 1;
        }
    }
    async function vider() { while (file.length) {
        const [id, v, a] = file[0], r = await rpc("corriger", { p_code: moi.code, p_id: id, p_v: v, p_ancien: a || null });
        file.shift();
        if (r === null || r === void 0 ? void 0 : r.publie) {
            sv.c[id] = v;
            delete pend[id];
        }
        else if (r === null || r === void 0 ? void 0 : r.err) {
            delete pend[id];
            if (r.err === "code")
                file = [];
        }
        garde();
    } }
    function sortir() { moi = null; actif = 0; pend = {}; file = []; raw("corr", null); garde(); mode(0); }
    /* ----- toucher un mot pour le corriger ----- */
    const net = s => String(s).replace(/\s+/g, " ").trim();
    let IX = null, sig = "";
    const index = () => { const L = ids(), g = L.length + "|" + sv.n + "|" + Object.keys(pend).length; if (IX && sig === g)
        return IX; sig = g; IX = new Map(); const put = (t, id) => { t = net(String(t || "").replace(/<[^>]+>/g, "")); if (!t)
        return; IX.has(t) ? IX.get(t).push(id) : IX.set(t, [id]); }; for (const id of L) {
        const e = E(id);
        if (e.del)
            continue;
        put(e.pl, id);
        if (e.p && e.k !== "q")
            put(e.p, id);
        if (e.lines)
            for (const l of kids(e))
                put(l.pl, l.id);
    } return IX; };
    const fiche = id => { const m = id.match(/^(.+)\.(\d+)$/), e = m && !BASE[id] ? kids(E(m[1]))[m[2]] : E(id); return e; };
    const ORIG = new WeakMap();
    function appliquer(n) { const p = n.parentElement; if (!p || !p.closest("[lang=ff]") || p.closest(".cz,input,textarea"))
        return; const t = n.data.trim(), v = TX[t]; if (v && v !== t) {
        n.data = n.data.replace(t, () => v);
        ORIG.set(n, t);
    } }
    const passe = r => { if (r.nodeType === 3)
        return appliquer(r); if (r.nodeType !== 1)
        return; const w = document.createTreeWalker(r, 4), L = []; let n; while (n = w.nextNode())
        L.push(n); L.forEach(appliquer); };
    new MutationObserver(M => { if (Object.keys(TX).length)
        for (const m of M)
            m.addedNodes.forEach(x => x.isConnected && passe(x)); }).observe(document.body, { childList: true, subtree: true });
    addEventListener("click", ev => {
        var _a, _b, _c, _d;
        if (!actif || !moi)
            return;
        const t = ev.target;
        if (!t.closest || t.closest("#cbar,.cz,input,textarea,select,summary"))
            return;
        const el = t.closest("[lang=ff]");
        if (!el || !el.closest("#view,#nav,header,#dlg,footer"))
            return;
        const txt = net(el.textContent);
        if (!txt || txt.length > 600)
            return;
        ev.preventDefault();
        ev.stopImmediatePropagation();
        let L = index().get(txt) || index().get(net(txt.replace(/^\S+ : /, ""))) || [];
        if (L.length > 1) {
            const v = (_a = el.closest("[data-v]")) === null || _a === void 0 ? void 0 : _a.dataset.v, w = (_c = (_b = el.closest(".item,.pair,.mt")) === null || _b === void 0 ? void 0 : _b.querySelector("[data-a=edit],[data-a=play]")) === null || _c === void 0 ? void 0 : _c.dataset.v, m = L.filter(i => i === v || i === w);
            if (m.length)
                L = m;
        }
        if (L.length === 1)
            return editer(L[0]);
        if (L.length > 1)
            return choisir(L);
        let n = [...el.childNodes].filter(x => x.nodeType === 3 && x.data.trim());
        const q = t.nodeType === 1 && [...t.childNodes].filter(x => x.nodeType === 3 && x.data.trim());
        if ((q === null || q === void 0 ? void 0 : q.length) === 1)
            n = q;
        if (!n.length) {
            const w = document.createTreeWalker(el, 4);
            let x;
            while (x = w.nextNode())
                if (x.data.trim())
                    n.push(x);
        }
        if (n.length !== 1)
            return toast("Ce texte est en plusieurs morceaux. Corrigez-le depuis le dictionnaire ou la leçon.");
        const o = ORIG.get(n[0]) || n[0].data.trim();
        if (/\d/.test(o))
            return toast("Ce texte contient un nombre qui change : il ne peut pas être corrigé ici.");
        const fr = net(((_d = el.parentElement.querySelector("small,.tr,.fr")) === null || _d === void 0 ? void 0 : _d.textContent) || "");
        editer("tx-" + hash(o), { o, pl: n[0].data.trim(), fr });
    }, true);
    const KEYS = `<p class="row keys" style="margin-top:12px">${[..."ɓɗƴŋñƁƊƳ"].map(c => `<button type="button" data-a="key" data-v="${c}">${c}</button>`).join("")}</p>`;
    const ouvrir = h => { D().innerHTML = `<div class="cz">${h}</div>`; if (!D().open)
        D().showModal(); D().scrollTop = 0; };
    const fermer = `<button class="alt" data-a="close">Fermer</button>`;
    function choisir(L) { ouvrir(`<h3>Quel mot voulez-vous corriger ?</h3><div class="lst" style="margin-top:14px">${L.slice(0, 12).map(id => { const e = fiche(id); return `<button class="alt" style="width:100%;text-align:left;margin-top:8px" data-a="cedit" data-v="${esc(id)}"><b lang="ff">${esc(e.pl)}</b><br>${esc(e.fr)}</button>`; }).join("")}</div><p style="margin-top:14px">${fermer}</p>`); }
    function editer(id, t) {
        const e = t || fiche(id);
        if (!e)
            return;
        cur = { id, t, a: { pl: e.pl || "", fr: e.fr || "", p: e.p || "" } };
        const pl = e.k === "w" || e.k === "q", long = (e.pl || "").length > 60;
        const ch = (i, l, v, ff) => `<label for="${i}">${l}</label>${long ? `<textarea id="${i}" rows="4" ${ff ? 'lang="ff"' : ""}>${esc(v)}</textarea>` : `<input id="${i}" ${ff ? 'lang="ff"' : ""} value="${esc(v)}" autocapitalize="off" autocorrect="off" spellcheck="false">`}`;
        ouvrir(`<h3>Corriger</h3>${pend[id] ? '<p class="tag">Votre correction attend la validation.</p>' : ""}<p class="fr" style="margin-top:8px">Texte actuel : <b>${esc(e.pl)}</b></p>${ch("cPl", "Pulaar", e.pl || "", 1)}${pl ? ch("cP", e.k === "q" ? "Réponse (pulaar : français)" : "Pluriel (facultatif)", e.p || "", 1) : ""}${t ? (e.fr ? `<p class="fr" style="margin-top:12px">Français : ${esc(e.fr)}</p>` : "") : ch("cFr", "Français", e.fr || "")}${KEYS}<div class="row" style="margin-top:18px"><button class="go" data-a="csave">${moi.direct ? "Enregistrer pour tout le monde" : "Envoyer la correction"}</button><button class="alt" data-a="close">Annuler</button></div>${e.au ? '<p class="fr" style="margin-top:14px">Ce mot a une voix enregistrée. Si le mot change, il faudra refaire le son.</p>' : ""}`);
        $("cPl").focus();
    }
    const bar = document.createElement("div");
    bar.id = "cbar";
    bar.hidden = true;
    bar.innerHTML = `<span><b lang="ff">Memo helmere</b><small>Touchez un mot pulaar pour le corriger. Pour changer de page, touchez l'icône.</small></span><button data-a="cmode" data-v="0">Quitter</button>`;
    document.body.append(bar);
    function mode(v) { actif = v && moi ? 1 : 0; bar.hidden = !actif; document.documentElement.classList.toggle("corr", !!actif); if (actif)
        IX = null; }
    let att = 0;
    const pastille = () => { att = (moi === null || moi === void 0 ? void 0 : moi.attente) || 0; };
    /* ----- espace des corrections ----- */
    const date = d => new Date(d).toLocaleDateString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
    const locales = () => { const O = local(), L = []; for (const id in O) {
        const o = O[id], b = BASE[id];
        if (!o.pl || /^(jv|j)-/.test(id) && !o.pl)
            continue;
        if (!b)
            continue;
        const v = { pl: o.pl };
        if (o.fr)
            v.fr = o.fr;
        if (o.p)
            v.p = o.p;
        const s = sv.c[id];
        if (s && s.pl === o.pl)
            continue;
        if (o.pl !== b.pl || o.fr && o.fr !== b.fr || o.p && o.p !== b.p)
            L.push([id, v, { pl: b.pl || "-", fr: b.fr || "" }]);
        if (o.lines && b.lines)
            o.lines.forEach((l, i) => { var _a; const c = b.lines[i]; if (c && l.pl && (l.pl !== c.pl || l.fr !== c.fr) && ((_a = sv.c[id + "." + i]) === null || _a === void 0 ? void 0 : _a.pl) !== l.pl)
                L.push([id + "." + i, { pl: l.pl, fr: l.fr }, { pl: c.pl || "-", fr: c.fr || "" }]); });
    } return L; };
    function espace() {
        if (!moi)
            return ouvrir(`<h3>${two("Feewnitde kelme", "Corriger les mots")}</h3><p style="margin-top:10px">Cet espace est réservé à l'auteur et aux personnes qu'il a invitées.</p><label for="cCode">Votre code</label><input id="cCode" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" placeholder="XXXX-XXXX-XXXX" style="letter-spacing:2px"><div class="row" style="margin-top:16px"><button class="go" data-a="centrer">Entrer</button>${fermer}</div>`);
        const ad = moi.role === "admin", nl = ad ? locales().length : 0, b = (a, v, t, s, n) => `<button class="cl" data-a="${a}" data-v="${v}"><span><b>${t}</b><small>${s}</small></span>${n ? `<em>${n}</em>` : ""}</button>`;
        ouvrir(`<h3>${two("Feewnitde kelme", "Corriger les mots")}</h3><p class="fr" style="margin-top:6px">${esc(moi.nom)}${ad ? ", auteur" : moi.direct ? " : vos corrections sont publiées directement" : " : vos corrections attendent la validation de l'auteur"}</p>
    <button class="go" style="width:100%;min-height:60px;margin-top:16px" data-a="cmode" data-v="${actif ? 0 : 1}">${actif ? "Arrêter de corriger" : "Commencer à corriger"}</button>
    ${file.length ? `<p class="warn">${file.length} correction(s) attendent Internet.</p>` : ""}
    ${ad ? b("cliste", "attente", "À valider", "Les corrections proposées", moi.attente) + b("cliste", "", "Déjà traitées", "Voir et annuler une correction") + b("cgens", "", "Personnes", "Inviter quelqu'un, fermer un accès") + (nl ? b("cloc", "", "Corrections de ce téléphone", "Les envoyer à tout le monde", nl) : "") + b("cneuf", "", "Changer mon code", "Si quelqu'un l'a vu") : b("cliste", "attente", "En attente", "Vos corrections pas encore validées", moi.attente) + b("cliste", "", "Déjà traitées", "Acceptées ou refusées")}
    <div class="row" style="margin-top:18px">${fermer}<button class="alt" data-a="csortir">Se déconnecter de ce téléphone</button></div>`);
    }
    const attends = () => ouvrir("<p>Chargement…</p>"), panne = () => ouvrir(`<h3>Pas de réponse</h3><p style="margin-top:10px">Vérifiez Internet, puis recommencez.</p><div class="row" style="margin-top:16px"><button class="go" data-a="corr">Retour</button></div>`);
    const nom = id => { if (id.startsWith("tx-"))
        return "Texte de l'application"; const e = fiche(id); return (e === null || e === void 0 ? void 0 : e.k) === "c" ? E(id.replace(/\.\d+$/, "")).pl : (e === null || e === void 0 ? void 0 : e.fr) || ""; };
    const ETAT = { publie: "publiée", refuse: "refusée", annule: "annulée", attente: "en attente" };
    async function liste(etat) {
        attends();
        let L;
        try {
            L = await rpc("journal", { p_code: moi.code, p_etat: etat || null });
        }
        catch (_a) {
            return panne();
        }
        if (!L)
            return panne();
        const ad = moi.role === "admin";
        if (etat) {
            moi.attente = L.length;
            raw("corr", moi);
        }
        ouvrir(`<h3>${etat ? (ad ? "À valider" : "En attente") : "Déjà traitées"}</h3>${L.length ? L.map(j => { const a = j.ancien || {}, n = j.apres, d = (k, l) => (a[k] || "") !== (n[k] || "") && n[k] !== undefined && (k === "pl" || a[k] !== undefined || n[k]) ? `<p>${l}<s>${esc(a[k] || "vide")}</s> → <b>${esc(n[k] || "vide")}</b></p>` : ""; return `<div class="cj" id="cj${+j.id}"><small>${esc(nom(j.cid))} · ${esc(j.nom)}, ${date(j.at)}${etat ? "" : " · " + ETAT[j.etat]}</small>${d("pl", "") || `<p><b>${esc(n.pl)}</b></p>`}${d("p", "Pluriel : ")}${d("fr", "Français : ")}${ad && etat ? `<div class="row"><button class="go" data-a="cok" data-v="${+j.id}">Accepter</button><button class="alt" data-a="cnon" data-v="${+j.id}">Refuser</button></div>` : ad && j.etat === "publie" ? `<button class="alt" data-a="cannul" data-v="${+j.id}">Annuler</button>` : ""}</div>`; }).join("") : `<p style="margin:14px 0">Rien pour le moment.</p>`}<p style="margin-top:16px"><button class="alt" data-a="corr">Retour</button></p>`);
    }
    async function gens() {
        attends();
        let L;
        try {
            L = await rpc("personnes", { p_code: moi.code });
        }
        catch (_a) {
            return panne();
        }
        if (!L)
            return panne();
        ouvrir(`<h3>Personnes</h3><h4 style="margin-top:16px">Inviter quelqu'un</h4><label for="cNom">Son nom</label><input id="cNom" maxlength="60" autocomplete="off"><label class="ck"><input type="checkbox" id="cDir"> Publier ses corrections sans ma validation</label><p style="margin-top:12px"><button class="go" data-a="cinv">Créer son code</button></p>
    ${L.length ? `<h4 style="margin-top:22px">Accès donnés</h4>` + L.map(p => `<div class="cj"><p><b>${esc(p.nom)}</b> ${p.actif ? "" : '<span class="tag">accès fermé</span>'}</p><small>${p.n} correction(s) · ${p.vu ? "vu le " + date(p.vu) : "pas encore venu"} · ${p.direct ? "publie directement" : "à valider"}</small><div class="row"><button class="alt" data-a="cacc" data-v="${p.id}" data-k="actif" data-n="${p.actif ? 0 : 1}">${p.actif ? "Fermer l'accès" : "Rouvrir l'accès"}</button>${p.actif ? `<button class="alt" data-a="cacc" data-v="${p.id}" data-k="direct" data-n="${p.direct ? 0 : 1}">${p.direct ? "Valider ses corrections" : "Publier sans valider"}</button><button class="alt" data-a="cneuf" data-v="${p.id}">Nouveau code</button>` : ""}</div></div>`).join("") : ""}<p style="margin-top:16px"><button class="alt" data-a="corr">Retour</button></p>`);
    }
    const montre = (code, n) => { const l = SITE + "#aide=" + code, m = `Janngen Pulaar : ${n ? n + ", " : ""}voici votre accès pour corriger les mots.\n\nOuvrez ce lien : ${l}\n\nOu, dans l'application : Réglages, Corriger les mots, puis le code ${code}\n\nNe partagez pas ce code.`; ouvrir(`<h3>Accès ${n ? "de " + esc(n) : ""}</h3><p class="code">${code}</p><p>Ce code ne sera plus affiché. Envoyez-le seulement à cette personne.</p><div class="row" style="margin-top:16px"><a class="go wa" href="https://wa.me/?text=${encodeURIComponent(m)}" target="_blank" rel="noopener">Envoyer par WhatsApp</a><button class="alt" data-a="ccop">Copier</button><button class="alt" data-a="cgens">Terminé</button></div><textarea id="cMsg" class="cache" readonly>${esc(m)}</textarea>`); };
    async function entrer(code) { code = String(code).trim(); if (code.replace(/[^A-Za-z0-9]/g, "").length !== 12)
        return toast("Le code a 12 lettres et chiffres."); let m; try {
        m = await rpc("moi", { p_code: code });
    }
    catch (_a) {
        return toast("Pas d'Internet. Réessayez.");
    } if (!m)
        return toast("Code incorrect, ou accès fermé."); moi = Object.assign(Object.assign({}, m), { code }); raw("corr", moi); if (m.role !== "admin")
        try {
            await compte();
        }
        catch (_b) { } draw(); espace(); }
    const acte = async (f, b, ok) => { try {
        const r = await rpc(f, Object.assign({ p_code: moi.code }, b));
        if ((r === null || r === void 0 ? void 0 : r.err) || (r === null || r === void 0 ? void 0 : r.ok) === false) {
            toast(ERR[r === null || r === void 0 ? void 0 : r.err] || "Action refusée.");
            return null;
        }
        if (ok)
            toast(ok);
        return r;
    }
    catch (_a) {
        toast("Pas d'Internet. Réessayez.");
        return null;
    } };
    const relire = async () => { try {
        if (pris(await rpc("lire", { p_depuis: sv.n })))
            draw();
    }
    catch (_a) { } };
    const A = {
        corr() { espace(); if (moi)
            compte().then(() => { if ($("dlg").open && $("dlg").querySelector("[data-a=csortir]"))
                espace(); }).catch(() => { }); },
        centrer() { return entrer($("cCode").value); }, cmode(v) { mode(+v); D().close(); if (!+v)
            draw();
        else
            toast("Touchez un mot pulaar pour le corriger."); }, csortir(v, b) { if (!b.dataset.s) {
            b.dataset.s = 1;
            b.textContent = "Toucher encore pour confirmer";
            return;
        } sortir(); D().close(); draw(); },
        cedit(v) { editer(v); },
        async csave(v, b) { const { id, t, a } = cur, g = i => $(i) ? net($(i).value) : undefined, pl = g("cPl"), fr = g("cFr"), p = g("cP"); if (!pl)
            return toast("Écrivez le mot en pulaar."); const n = { pl }; if (t) {
            n.o = t.o;
            if (a.fr)
                n.fr = a.fr;
        }
        else {
            if (fr)
                n.fr = fr;
            if (p !== undefined)
                n.p = p;
        } if (pl === net(a.pl) && (fr === undefined || fr === net(a.fr)) && (p === undefined || p === net(a.p)))
            return toast("Rien n'a changé."); b.disabled = true; const an = { pl: a.pl || "-" }; if (a.fr)
            an.fr = a.fr; if (p !== undefined)
            an.p = a.p; const ok = await envoyer(id, n, an); b.disabled = false; if (ok) {
            D().close();
            draw();
        } },
        cliste(v) { return liste(v); }, cgens() { return gens(); },
        async cok(v) { var _a; if (await acte("decider", { p_jid: +v, p_ok: true }, "Accepté pour tout le monde.")) {
            (_a = $("cj" + v)) === null || _a === void 0 ? void 0 : _a.remove();
            moi.attente--;
            raw("corr", moi);
            await relire();
        } }, async cnon(v) { var _a; if (await acte("decider", { p_jid: +v, p_ok: false }, "Refusé.")) {
            (_a = $("cj" + v)) === null || _a === void 0 ? void 0 : _a.remove();
            moi.attente--;
            raw("corr", moi);
        } },
        async cannul(v) { if (await acte("annuler", { p_jid: +v }, "Correction annulée.")) {
            await relire();
            liste("");
        } },
        async cinv() { const n = net($("cNom").value); if (!n)
            return toast(ERR.nom); const r = await acte("inviter", { p_nom: n, p_direct: $("cDir").checked }); if (r)
            montre(r.code, n); },
        async cacc(v, b) { if (await acte("acces", { p_pid: v, p_actif: b.dataset.k === "actif" ? !!+b.dataset.n : null, p_direct: b.dataset.k === "direct" ? !!+b.dataset.n : null }, "C'est fait."))
            gens(); },
        async cneuf(v, b) { if (!b.dataset.s) {
            b.dataset.s = 1;
            (b.querySelector("b") || b).textContent = "Toucher encore : l'ancien code s'arrête";
            return;
        } const r = await acte("changer_code", { p_pid: v || null }); if (!r)
            return; if (!v) {
            moi.code = r.code;
            raw("corr", moi);
        } montre(r.code, ""); },
        async ccop() { const x = $("cMsg"); try {
            await navigator.clipboard.writeText(x.value);
            toast("Copié.");
        }
        catch (_a) {
            x.select();
            toast(document.execCommand("copy") ? "Copié." : "Copie impossible ici.");
        } },
        async cloc(v, b) { const L = locales(); b.disabled = true; let n = 0; for (const [id, x, a] of L) {
            let r;
            try {
                r = await rpc("corriger", { p_code: moi.code, p_id: id, p_v: x, p_ancien: a });
            }
            catch (_a) {
                break;
            }
            if (r === null || r === void 0 ? void 0 : r.ok) {
                sv.c[id] = x;
                n++;
            }
        } garde(); draw(); toast(n + " correction(s) envoyées à tout le monde."); espace(); }
    };
    const inv = (location.hash || "").match(/^#aide=([A-Za-z0-9-]{12,20})$/);
    if (inv) {
        try {
            history.replaceState(null, "", location.pathname);
        }
        catch (_a) { }
        setTimeout(() => entrer(inv[1]), 600);
    }
    setTimeout(sync, 400);
    addEventListener("online", sync);
    document.addEventListener("visibilitychange", () => { if (!document.hidden)
        sync(); });
    return { A, de, on: () => !!moi, admin: () => (moi === null || moi === void 0 ? void 0 : moi.role) === "admin", attente: () => (moi === null || moi === void 0 ? void 0 : moi.role) === "admin" ? moi.attente || 0 : 0, editer, sync };
}
