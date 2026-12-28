// Version Android : tout reste sur le téléphone (IndexedDB), sans connexion.
;
(function () {
    const open = new Promise((ok, no) => { const r = indexedDB.open("janngen", 1); r.onupgradeneeded = () => r.result.createObjectStore("docs"); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
    const run = async (mode, f) => { const d = await open; return new Promise((ok, no) => { const t = d.transaction("docs", mode), q = f(t.objectStore("docs")); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error); }); };
    const seed = window.CONTENU || {}; // textes et sons livrés avec l'APK
    const range = p => IDBKeyRange.bound(p, p + "\uffff");
    const get = async (p) => { var _a; return (_a = (await run("readonly", s => s.get(p)))) !== null && _a !== void 0 ? _a : seed[p]; };
    const eleve = !!window.ELEVE; // édition élèves : pas de Studio du tout
    const auteur = () => { if (eleve)
        return false; try {
        return localStorage.getItem("jp-auteur") === "1";
    }
    catch (_a) {
        return false;
    } };
    const db = {
        doc: p => ({
            get: async () => { const v = await get(p); return { id: p.split("/").pop(), exists: v !== undefined, data: () => v, metadata: { fromCache: false } }; },
            set: v => run("readwrite", s => s.put(JSON.parse(JSON.stringify(v)), p))
        }),
        collection: c => ({ onSnapshot(next, err) {
                (async () => {
                    const all = {};
                    for (const k in seed)
                        if (k.startsWith(c + "/"))
                            all[k] = seed[k];
                    const [ks, vs] = [await run("readonly", s => s.getAllKeys(range(c + "/"))), await run("readonly", s => s.getAll(range(c + "/")))];
                    ks.forEach((k, i) => all[k] = vs[i]);
                    next({ docs: Object.keys(all).sort().map(k => ({ id: k.slice(c.length + 1), data: () => all[k] })), metadata: { fromCache: false } });
                })().catch(err);
            } })
    };
    window.claude = { use: async (n) => n === "db" ? db : n === "user" ? { canEdit: async () => auteur() } : null };
    const say = m => { const t = document.getElementById("toast"); t.textContent = m; t.hidden = false; setTimeout(() => t.hidden = true, 5000); };
    async function exporter(b) {
        b.disabled = true;
        try {
            const A = window.JanngenAndroid, name = "Janngen_Pulaar_" + new Date().toLocaleDateString("sv") + ".json", parts = ["{"];
            const ks = await run("readonly", s => s.getAllKeys());
            const keys = [...new Set([...Object.keys(seed), ...ks])];
            if (!keys.length)
                return say("Rien à sauvegarder pour le moment.");
            if (A && !A.begin(name))
                throw 0;
            let first = true;
            if (A)
                A.append("{");
            for (const k of keys) {
                const t = (first ? "" : ",\n") + JSON.stringify(k) + ":" + JSON.stringify(await get(k));
                first = false;
                A ? A.append(t) : parts.push(t);
            }
            if (A) {
                A.append("}");
                if (!A.end())
                    throw 0;
            }
            else {
                parts.push("}");
                window.__export = parts.join("");
            }
            say("Sauvegarde prête : " + name);
        }
        catch (_a) {
            say("La sauvegarde n'a pas pu être créée.");
        }
        finally {
            b.disabled = false;
        }
    }
    async function importer(f) {
        try {
            const o = JSON.parse(await f.text()), ok = Object.entries(o).filter(([k, v]) => /^(entries|audio|settings)\/[\w.~:@+-]+$/.test(k) && v && typeof v === "object");
            if (!ok.length)
                throw 0;
            await run("readwrite", s => { let r; for (const [k, v] of ok)
                r = s.put(v, k); return r; });
            say(ok.length + " éléments ajoutés.");
            setTimeout(() => location.reload(), 900);
        }
        catch (_a) {
            say("Ce fichier n'est pas une sauvegarde de Janngen Pulaar.");
        }
    }
    // code du Studio : seule son empreinte est gardée
    const hash = async (c) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode("janngen:" + c)))].map(x => x.toString(16).padStart(2, "0")).join("");
    const setAuteur = v => { try {
        localStorage.setItem("jp-auteur", v);
    }
    catch (_a) { } location.reload(); };
    async function code(change) {
        const d = document.getElementById("dlg"), old = change ? null : await get("settings/code");
        d.innerHTML = `<h3>${old ? "Code du Studio" : "Choisissez un code pour le Studio"}</h3><p class="fr">${old ? "" : "Au moins 4 chiffres. Notez-le : sans lui, vous ne pourrez plus ouvrir le Studio."}</p><label for="kCode">Code</label><input id="kCode" type="password" inputmode="numeric" autocomplete="off" maxlength="12"><div class="row" style="margin-top:16px"><button class="go" id="kOk">Valider</button><button class="alt" data-a="close">Annuler</button></div>`;
        if (!d.open)
            d.showModal();
        document.getElementById("kOk").onclick = async () => {
            const c = document.getElementById("kCode").value.trim();
            if (!/^\d{4,12}$/.test(c))
                return say("Le code doit avoir au moins 4 chiffres.");
            const h = await hash(c);
            if (old)
                return old.h === h ? setAuteur("1") : say("Code incorrect.");
            await run("readwrite", s => s.put({ h }, "settings/code"));
            change ? (d.close(), say("Code enregistré.")) : setAuteur("1");
        };
    }
    let taps = 0, tt;
    document.addEventListener("click", e => {
        const b = e.target.closest("[data-x]");
        if (b)
            return b.dataset.x === "export" ? exporter(b) : b.dataset.x === "code" ? code(true) : document.getElementById("fPack").click();
        if (e.target.closest("#logo")) {
            clearTimeout(tt);
            tt = setTimeout(() => taps = 0, 3000);
            if (!eleve && ++taps === 7) {
                taps = 0;
                auteur() ? setAuteur("0") : code(false);
            }
        }
    });
    addEventListener("DOMContentLoaded", () => { const i = document.getElementById("fPack"); i.onchange = () => { if (i.files[0])
        importer(i.files[0]); i.value = ""; }; });
})();
