;
(function () {
    var _a, _b, _c, _d, _e, _f, _g;
    var _h;
    const $ = i => document.getElementById(i);
    const esc = s => String(s !== null && s !== void 0 ? s : "").replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
    const norm = s => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ɓ/g, "b").replace(/ɗ/g, "d").replace(/ƴ/g, "y").replace(/ŋ/g, "n").replace(/œ/g, "oe").replace(/[’ʼ']/g, "");
    const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9zM16 8a5 5 0 0 1 0 8v-2.5a3 3 0 0 0 0-3zM16 3.5a9 9 0 0 1 0 17v-2.3a6.8 6.8 0 0 0 0-12.4z"/></svg>';
    const PEN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16.5V20h3.5L18 9.5 14.5 6zM19.4 8.1a1 1 0 0 0 0-1.4l-2.1-2.1a1 1 0 0 0-1.4 0L14.500 6 18 9.500z"/></svg>';
    /* ---------- données : base + corrections enregistrées ---------- */
    const BASE = {}, order = [];
    const put = (id, o) => { BASE[id] = Object.assign({ id }, o); order.push(id); };
    for (const [t, , , txt] of THEMES)
        for (const l of txt.trim().split("\n")) {
            const [i, pl, p, fr] = l.split("|");
            put(t + "-" + i, { k: "w", t, pl, p, fr });
        }
    LETTERS.split("\n").forEach((l, i) => { const [g, w] = l.split("|"), [pl, fr] = w.split("="); put("l-" + i, { k: "l", g, pl, fr }); });
    for (const s of LESSONS)
        s.L.forEach(([pl, fr], i) => put("s-" + s.id + "-" + i, { k: "s", t: s.id, pl, fr }));
    for (const [i, pl, fr] of PROVERBS)
        put("p-" + i, { k: "p", pl, fr });
    for (const t of TALES)
        put(t.id, { k: "t", pl: t.pl, fr: t.fr, lines: t.lines.map(([pl, fr]) => ({ pl, fr })) });
    const VOW = ["a", "e", "i", "o", "u", "aa", "ee", "ii", "oo", "uu"], GL = LETTERS.split("\n").map(l => l.split("|")[0]);
    GL.forEach((g, i) => { if (!VOW.includes(g))
        for (const v of VOW)
            put("y-" + i + "-" + v, { k: "y", g: "", pl: g + v, fr: "syllabe : " + g + " + " + v }); });
    const pairs = t => t.split("\n").filter(Boolean).map(x => x.split("|"));
    STEPS.forEach(([, , t], n) => pairs(t).forEach(([pl, fr], i) => put("g-y" + n + "-" + i, { k: "g", t: "y" + n, pl, fr })));
    for (const [c, , , , t] of CARDS)
        pairs(t).forEach(([pl, fr], i) => put("g-" + c + "-" + i, { k: "g", t: c, pl, fr }));
    for (const [i, pl, fr, t] of TEXTS)
        put(i, { k: "r", pl, fr, lines: pairs(t).map(([pl, fr]) => ({ pl, fr })) });
    for (const [i, pl, fr] of SAY)
        put("i-" + i, { k: "i", pl, fr });
    for (const i in RULES)
        put("x-" + i, { k: "x", pl: RULES[i], fr: i === "way" ? "Aux trois premières personnes, le verbe garde sa première lettre. Avec en, min, on et ɓe, elle change souvent : y devient nj, h devient k, s devient c, f devient p, w devient mb." : (CARDS.find(c => c[0] === i) || [])[3] || TENSES.find(t => t[0] === i)[2] });
    LUNE.forEach(([, fr, , pl], i) => put("n-lune-" + (i + 1), { k: "n", pl, fr }));
    for (const [i, t, pl, fr] of LGP)
        put(i, { k: "f", t, pl, fr });
    for (const [i, , pl, fr, t] of LIFE)
        put(i, { k: "v", pl, fr, lines: t.map(x => x.split("|")).map(([pl, fr]) => ({ pl, fr })) });
    for (const [i, pl, fr, t] of RHYMES)
        put(i, { k: "m", pl, fr, lines: t.map(x => x.split("|")).map(([pl, fr]) => ({ pl, fr })) });
    for (const [i, pl, fr, yt] of HAMET)
        put(i, { k: "h", pl, fr, yt, by: "Hamet Amadou Ly", lines: [] });
    for (const [i, , pl, fr, t] of SONGS)
        put(i, { k: "h", pl, fr, lines: t.map(x => x.split("|")).map(([pl, fr]) => ({ pl, fr })) });
    for (const [i, , pl, fr, t] of DIALOGS)
        put(i, { k: "d", pl, fr, lines: pairs(t).map(([pl, fr]) => ({ pl, fr })) });
    for (const [i, pl, fr, p] of RIDDLES)
        put("q-" + i, { k: "q", pl, fr, p });
    for (const c of DIINE) {
        put("n-" + c.id, { k: "n", pl: c.pl, fr: c.fr });
        c.I.forEach(([pl, fr], i) => put("n-" + c.id + "-i" + i, { k: "n", pl, fr }));
        for (const s of c.S) {
            put("n-" + s.id, { k: "n", pl: s.pl, fr: s.fr });
            if ("ls".includes(s.g))
                s.L.forEach(([pl, fr], i) => put("n-" + s.id + "-" + i, { k: "n", pl, fr }));
        }
    }
    for (const [i, pl, fr] of MENUS)
        put("u-" + i, { k: "u", pl, fr });
    let O = {}, db = null, admin = false, logo = "data:image/jpeg;base64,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";
    let CORR = null;
    const E = id => (Object.assign(Object.assign(Object.assign(Object.assign({}, BASE[id]), O[id]), CORR === null || CORR === void 0 ? void 0 : CORR.de(id)), { id }));
    const all = k => [...order, ...Object.keys(O).filter(i => !BASE[i] && O[i].k)].map(E).filter(e => e.k === k && !e.del);
    const kids = e => e.lines.map((l, i) => { var _a; return (Object.assign(Object.assign(Object.assign({}, l), CORR === null || CORR === void 0 ? void 0 : CORR.de(e.id + "." + i)), { k: "c", id: e.id + "." + i, au: (_a = O[e.id + "." + i]) === null || _a === void 0 ? void 0 : _a.au })); });
    const U = i => esc(E("u-" + i).pl);
    /* ---------- état ---------- */
    let S = { tab: "home", sub: "", step: 0, con: "b", vow: "a", verb: "verbes-lire", tense: "done", text: "", note: "", theme: "", q: "", lesson: "", tale: "", sec: "z", only: "son", cur: "" };
    let quiz = null, SUIVI = null;
    const raw = (k, v) => { try {
        if (v === undefined)
            return JSON.parse(localStorage.getItem("jp-" + k));
        localStorage.setItem("jp-" + k, JSON.stringify(v));
    }
    catch (_a) {
        return null;
    } };
    let KID = raw("kids") || { cur: "", list: [{ id: "", n: "Moi" }] }; // plusieurs élèves sur un même téléphone
    const store = (k, v) => raw((KID.cur ? KID.cur + "-" : "") + k, v);
    const kidName = () => { var _a; return ((_a = KID.list.find(x => x.id === KID.cur)) === null || _a === void 0 ? void 0 : _a.n) || "Moi"; };
    const missed = () => { const m = store("miss") || {}; return Object.keys(m).filter(i => E(i).pl && !E(i).del); };
    const learn = (id, bad) => { SUIVI === null || SUIVI === void 0 ? void 0 : SUIVI.memo(id, !bad); if (!PIC[id])
        return; const m = store("miss") || {}; if (bad)
        m[id] = 2;
    else if (m[id]) {
        if (--m[id] <= 0)
            delete m[id];
    }
    else
        return; store("miss", m); };
    let tT;
    const toast = m => { $("toast").textContent = m; $("toast").hidden = false; clearTimeout(tT); tT = setTimeout(() => $("toast").hidden = true, 4500); };
    /* ---------- son ---------- */
    const snd = {};
    let player, turn = 0;
    const playAll = async (ids) => { const me = ++turn; for (const id of ids.filter(i => { var _a; return i && E(i).au || ((_a = O[i]) === null || _a === void 0 ? void 0 : _a.au); })) {
        if (me !== turn)
            return;
        await play(id, 1);
        const p = player;
        await new Promise(r => { if (!p || p.ended)
            return r(); p.onended = p.onerror = p.onpause = () => r(); setTimeout(r, 12000); });
    } };
    async function play(id, chain) {
        if (chain !== 1)
            turn++;
        try {
            if (!snd[id]) {
                const s = await db.doc("audio/" + id).get();
                if (!s.exists)
                    return toast("Son introuvable.");
                snd[id] = s.data().d;
            }
            player === null || player === void 0 ? void 0 : player.pause();
            player = lecteur("data:audio/wav;base64," + snd[id]);
            await player.play();
        }
        catch (_a) {
            if (chain !== 1)
                toast("Impossible de lire ce son pour le moment.");
        }
    }
    async function toWav(buf) {
        const ac = new (window.AudioContext || window.webkitAudioContext)();
        let a;
        try {
            a = await ac.decodeAudioData(buf);
        }
        finally {
            ac.close();
        }
        const n = a.length, m = new Float32Array(n);
        for (let c = 0; c < a.numberOfChannels; c++) {
            const d = a.getChannelData(c);
            for (let i = 0; i < n; i++)
                m[i] += d[i] / a.numberOfChannels;
        }
        let pk = 0;
        for (const v of m)
            pk = Math.max(pk, Math.abs(v));
        if (pk < .004)
            throw Error("silence");
        let s = 0, e = n - 1;
        while (s < e && Math.abs(m[s]) < pk * .04)
            s++;
        while (e > s && Math.abs(m[e]) < pk * .04)
            e--;
        s = Math.max(0, s - a.sampleRate * .08 | 0);
        e = Math.min(n, e + a.sampleRate * .15 | 0);
        const dur = (e - s) / a.sampleRate;
        if (dur > 11)
            throw Error("long");
        const r = Math.max(8000, Math.min(16000, Math.floor(90000 / dur))), len = Math.ceil(dur * r);
        const oc = new OfflineAudioContext(1, len, r), b = oc.createBuffer(1, e - s, a.sampleRate);
        b.copyToChannel(m.subarray(s, e), 0);
        const src = oc.createBufferSource();
        src.buffer = b;
        src.connect(oc.destination);
        src.start();
        const o = (await oc.startRendering()).getChannelData(0), v = new DataView(new ArrayBuffer(44 + len * 2));
        const str = (p, t) => [...t].forEach((c, i) => v.setUint8(p + i, c.charCodeAt(0)));
        str(0, "RIFF");
        v.setUint32(4, 36 + len * 2, true);
        str(8, "WAVEfmt ");
        v.setUint32(16, 16, true);
        v.setUint16(20, 1, true);
        v.setUint16(22, 1, true);
        v.setUint32(24, r, true);
        v.setUint32(28, r * 2, true);
        v.setUint16(32, 2, true);
        v.setUint16(34, 16, true);
        str(36, "data");
        v.setUint32(40, len * 2, true);
        for (let i = 0; i < len; i++)
            v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, o[i] / pk * .9)) * 32767, true);
        const u = new Uint8Array(v.buffer);
        let t = "";
        for (let i = 0; i < u.length; i += 8192)
            t += String.fromCharCode(...u.subarray(i, i + 8192));
        return btoa(t);
    }
    async function saveSound(id, buf) {
        if (!db)
            return toast("L'enregistrement n'est pas disponible ici.");
        toast("Enregistrement du son…");
        try {
            const d = await toWav(buf);
            await db.doc("audio/" + id).set({ d, t: Date.now() });
            snd[id] = d;
            if (await save(id, { au: 1 }))
                toast("Son enregistré.");
        }
        catch (e) {
            toast(e.message === "silence" ? "On n'entend rien dans ce son. Réessayez plus près du micro." : e.message === "long" ? "Son trop long : 11 secondes au maximum." : e.code === "quota_exceeded" ? "L'espace de stockage est plein." : "Ce son n'a pas pu être enregistré. Réessayez.");
        }
    }
    let rec = null;
    async function record(id) {
        if (rec)
            return rec.stop();
        let st;
        try {
            st = await navigator.mediaDevices.getUserMedia({ audio: true });
        }
        catch (_a) {
            return toast("Micro refusé. Autorisez-le dans Réglages, Safari, Microphone, ou touchez « Importer un son ».");
        }
        const parts = [];
        rec = new MediaRecorder(st);
        rec.ondataavailable = e => parts.push(e.data);
        const lim = setTimeout(() => rec === null || rec === void 0 ? void 0 : rec.stop(), 11000);
        rec.onstop = async () => { clearTimeout(lim); st.getTracks().forEach(t => t.stop()); rec = null; draw(); await saveSound(id, await new Blob(parts).arrayBuffer()); };
        rec.start();
        draw();
    }
    /* en série : le micro reste ouvert, un mot après l'autre */
    let ser = null;
    const serList = () => POOL().filter(e => !e.au && e.pl);
    function serNext(keep) {
        const r = ser.r, id = ser.list[ser.i].id, parts = ser.parts;
        ser.r = null;
        return new Promise(ok => { r.onstop = async () => { if (keep) {
            const b = await new Blob(parts).arrayBuffer();
            ser.q = (ser.q || Promise.resolve()).then(async () => { try {
                const d = await toWav(b);
                await db.doc("audio/" + id).set({ d, t: Date.now() });
                snd[id] = d;
                await save(id, { au: 1 });
                ser && ser.done++;
            }
            catch (_a) {
                if (ser)
                    ser.fail++;
            } if (ser)
                draw(); });
        } ok(); }; r.stop(); });
    }
    function serRec() { ser.parts = []; const p = ser.parts; ser.r = new MediaRecorder(ser.st); ser.r.ondataavailable = e => p.push(e.data); ser.r.start(); draw(); }
    /* récit long d'un conteur : gardé compressé, en morceaux */
    let long = null, longUrl = {};
    const b64 = u => { let t = ""; for (let i = 0; i < u.length; i += 8192)
        t += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(t); };
    async function saveLong(id, blob) {
        if (blob.size > 7e6)
            return toast("Récit trop long. Coupez-le en deux contes.");
        toast("Le récit est en train d'être gardé…");
        try {
            const u = new Uint8Array(await blob.arrayBuffer()), Z = 150000, n = Math.ceil(u.length / Z);
            for (let i = 0; i < n; i++)
                await db.doc("audio/" + id + ".L" + i).set({ d: b64(u.subarray(i * Z, (i + 1) * Z)) });
            delete longUrl[id];
            if (await save(id + ".L", { n, mime: blob.type || "audio/mp4" }))
                toast("Récit gardé.");
        }
        catch (e) {
            toast((e === null || e === void 0 ? void 0 : e.code) === "quota_exceeded" ? "L'espace de stockage est plein." : "Le récit n'a pas pu être gardé.");
        }
    }
    async function recLong(id) {
        if (long)
            return long.r.stop();
        let st;
        try {
            st = await navigator.mediaDevices.getUserMedia({ audio: true });
        }
        catch (_a) {
            return toast("Micro indisponible ici. Utilisez « Importer le récit ».");
        }
        const p = [], r = new MediaRecorder(st, { audioBitsPerSecond: 32000 });
        r.ondataavailable = e => p.push(e.data);
        const lim = setTimeout(() => long === null || long === void 0 ? void 0 : long.r.stop(), 15 * 6e4), t0 = Date.now(), tm = setInterval(() => { const x = $("lt"); if (x) {
            const n = (Date.now() - t0) / 1000 | 0;
            x.textContent = (n / 60 | 0) + " min " + n % 60 + " s";
        } }, 1000);
        r.onstop = () => { clearTimeout(lim); clearInterval(tm); st.getTracks().forEach(t => t.stop()); long = null; draw(); saveLong(id, new Blob(p, { type: r.mimeType.split(";")[0] })); };
        long = { r, id };
        r.start();
        draw();
    }
    async function playLong(id) {
        try {
            if (!longUrl[id]) {
                const o = O[id + ".L"], P = [];
                for (let i = 0; i < o.n; i++) {
                    const s = await db.doc("audio/" + id + ".L" + i).get(), t = atob(s.data().d), u = new Uint8Array(t.length);
                    for (let k = 0; k < t.length; k++)
                        u[k] = t.charCodeAt(k);
                    P.push(u);
                }
                longUrl[id] = URL.createObjectURL(new Blob(P, { type: o.mime }));
            }
            turn++;
            player === null || player === void 0 ? void 0 : player.pause();
            const h = $("lg");
            if (h) {
                h.innerHTML = '<audio id="lga" controls style="width:100%"></audio>';
                player = $("lga");
                player.src = longUrl[id];
                await player.play();
            }
        }
        catch (_a) {
            toast("Impossible de lire ce récit.");
        }
    }
    /* petits sons d'effet, fête, troupeau */
    let AC = null;
    const fx = k => { if (raw("mute"))
        return; try {
        AC || (AC = new (window.AudioContext || window.webkitAudioContext)());
        if (AC.state === "suspended")
            AC.resume();
        const N = { ok: [[660, 0], [880, .09]], bad: [[230, 0], [190, .12]], win: [[523, 0], [659, .12], [784, .24], [1047, .36]], drum: [[120, 0]], drum2: [[180, 0]] }[k], t = AC.currentTime;
        for (const [f, d] of N) {
            const o = AC.createOscillator(), g = AC.createGain(), dr = k.startsWith("drum");
            o.type = "sine";
            o.frequency.setValueAtTime(f * (dr ? 1.8 : 1), t + d);
            if (dr)
                o.frequency.exponentialRampToValueAtTime(f * .6, t + d + .16);
            g.gain.setValueAtTime(.0001, t + d);
            g.gain.exponentialRampToValueAtTime(dr ? .5 : .16, t + d + .012);
            g.gain.exponentialRampToValueAtTime(.0001, t + d + (dr ? .22 : .26));
            o.connect(g).connect(AC.destination);
            o.start(t + d);
            o.stop(t + d + .3);
        }
    }
    catch (_a) { } };
    const party = () => { fx("win"); if (matchMedia("(prefers-reduced-motion:reduce)").matches)
        return; const b = document.createElement("div"); b.className = "party"; b.setAttribute("aria-hidden", "true"); b.innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${["#ffc93c", "#d8432b", "#0b8f98", "#1c7c4a", "#fff"][i % 5]};animation-delay:${Math.random() * .7}s;animation-duration:${1.8 + Math.random() * 1.4}s"></i>`).join(""); document.body.append(b); setTimeout(() => b.remove(), 4200); };
    const herd = () => { let h = store("herd"); if (!h) {
        h = (store("steps") || []).map(n => "s" + n);
        store("herd", h);
    } return h; };
    const cowFor = k => { const h = herd(); if (h.includes(k))
        return false; store("herd", [...h, k]); return true; };
    const hareSay = (pl, fr, m = "hi") => `<div class="hs">${hare(m)}<div><b lang="ff">${esc(pl)}</b><span>${esc(fr)}</span></div></div>`;
    const WMAP = {};
    for (const i in PIC) {
        const e = BASE[i];
        if (e && e.k === "w")
            for (const w of [e.pl, e.p])
                if (w)
                    WMAP[_h = w.toLowerCase()] || (WMAP[_h] = i);
    }
    Object.assign(WMAP, ALIAS);
    const sceneOf = (id, pl) => { if (SCENES[id])
        return SCENES[id]; const o = []; for (const w of String(pl).toLowerCase().split(/[^a-zɓɗƴŋñ']+/)) {
        const i = WMAP[w];
        if (i && !o.includes(i) && !i.startsWith("nombres"))
            o.push(i);
    } return o; };
    const scene = (id, pl, cls) => { const s = sceneOf(id, pl); return s.length ? sceneSvg(s, cls) : ""; };
    /* ---------- écriture ---------- */
    let ready = false;
    async function save(id, patch) {
        if (!db || !ready) {
            toast("Les données ne sont pas encore chargées. Réessayez dans un instant.");
            return false;
        }
        const body = Object.assign(Object.assign({}, O[id]), patch);
        try {
            await db.doc("entries/" + id).set(body);
            O = Object.assign(Object.assign({}, O), { [id]: body });
            draw();
            return true;
        }
        catch (_a) {
            toast("La modification n'a pas été enregistrée. Réessayez.");
            return false;
        }
    }
    /* ---------- morceaux ---------- */
    const spk = e => e.au ? `<button class="ic" data-a="play" data-v="${esc(e.id)}" aria-label="Écouter ${esc(e.pl)}">${SPK}</button>` : "";
    const peut = () => admin || (CORR === null || CORR === void 0 ? void 0 : CORR.on());
    const pen = e => peut() ? `<button class="ic" data-a="edit" data-v="${esc(e.id)}" aria-label="Corriger ${esc(e.pl || e.fr)}">${PEN}</button>` : "";
    const item = e => `<div class="item"><div><b lang="ff">${esc(e.pl) || '<span class="tag">Pulaar à écrire</span>'}</b><span class="fr">${esc(e.fr)}${e.p ? " · pluriel : " + esc(e.p) : ""}</span></div>${spk(e)}${e.k === "c" && !(CORR === null || CORR === void 0 ? void 0 : CORR.on()) ? "" : pen(e)}</div>`;
    const two = (p, f) => p === f || !p ? esc(f) : `<span lang="ff">${esc(p)}</span><small class="tr">${esc(f)}</small>`;
    const tabs = (a, cur, list) => `<div class="scroll">${list.map(([v, l]) => `<button class="alt ${cur === v ? "on" : ""}" data-a="${a}" data-v="${v}">${l}</button>`).join("")}</div>`;
    const pic = (id, h) => PIC[id] ? `<svg class="pic" viewBox="0 0 120 100" aria-hidden="true"${h ? ` style="height:${h}px"` : ""}>${PIC[id]}</svg>` : "";
    const tint = i => i % 2 ? "t1" : "t0";
    const fl = (id, x, y, tx, ty, an = "start") => { const e = E(id); return `<g data-a="play1" data-v="${id}" tabindex="0" role="button"><path d="M${x} ${y}L${tx} ${ty}" stroke="#18224f" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="4" fill="#c9361f"/><text x="${tx + (an === "start" ? 4 : -4)}" y="${ty + 4}" text-anchor="${an}">${esc(e.pl)}</text></g>`; };
    const FIG = {
        body: () => `<svg viewBox="0 0 320 330"><g fill="#7a4327"><circle cx="160" cy="48" r="29"/><path d="M149 70h22v22h-22z"/><path d="M126 90q34-12 68 0q14 6 16 30l12 76q0 10-8 10t-10-10l-14-60v60l-6 118q-1 8-11 8t-11-8l-3-100-3 100q-1 8-11 8t-11-8l-6-118v-60l-14 60q-2 10-10 10t-8-10l12-76q2-24 16-30z"/></g><path d="M128 188h64l-3 46h-58z" fill="#1d2a5b"/><circle cx="150" cy="44" r="3" fill="#fff"/><circle cx="170" cy="44" r="3" fill="#fff"/><path d="M151 60q9 6 18 0" stroke="#fff" stroke-width="2.500" fill="none"/><path d="M168 126q-12-9-9-15 4-5 9 0 5-5 9 0 3 6-9 15z" fill="#e8442c"/><ellipse cx="160" cy="162" rx="17" ry="13" fill="#a5623c"/>
${fl("corps-tete", 150, 24, 100, 20, "end")}${fl("corps-oeil", 170, 44, 226, 26)}${fl("corps-oreille", 188, 50, 226, 50)}${fl("corps-bouche", 160, 62, 96, 62, "end")}${fl("corps-cou", 165, 82, 226, 76)}${fl("corps-coeur", 168, 117, 230, 108)}${fl("corps-ventre", 150, 162, 84, 152, "end")}${fl("corps-main", 214, 200, 244, 190)}${fl("corps-pied", 176, 300, 226, 292)}</svg>`,
        plant: () => `<svg viewBox="0 0 320 300"><path d="M0 200h320v100H0z" fill="#a8452c"/><path d="M160 205V70" stroke="#2d6b3a" stroke-width="9"/><path d="M160 150q-60 4-72-42q58-6 72 42zM160 130q52-2 66-44q-54-6-66 44zM160 90q-34-10-32-46q34 6 32 46zM160 90q28-12 28-46q-30 8-28 46z" fill="#2d6b3a"/><path d="M160 202q0 40-4 70M160 210q-24 14-48 44M160 210q26 12 52 38M158 235q-16 14-22 34M159 230q14 14 26 36" stroke="#ffe3b0" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="188" cy="98" r="9" fill="#e8442c"/>
${fl("nature-feuille", 104, 122, 70, 150, "end")}${fl("nature-racine", 212, 248, 250, 262)}${fl("nature-terre", 40, 215, 60, 240)}<g><circle cx="280" cy="34" r="22" fill="#fff3c0"/></g>${fl("nature-soleil", 268, 40, 220, 30, "end")}</svg>`
    };
    const POOL = () => S.sec === "z" ? prio() : S.sec === "c" ? ["t", "v", "m", "h", "d", "r"].flatMap(all).flatMap(kids) : all(S.sec);
    /* ---------- pages ---------- */
    const til = n => `<i class="til">${ico(n)}</i>`;
    const app = (a, v, ic, pl, fr, c = "") => `<button class="app ${c}" data-a="${a}" data-v="${v}">${til(ic)}<b lang="ff">${esc(pl)}</b><small>${esc(fr)}</small></button>`;
    const line = (a, v, ic, pl, fr, c = "") => `<button class="line ${c}" data-a="${a}" data-v="${v}">${til(ic)}<span><b lang="ff">${esc(pl)}</b><small>${esc(fr)}</small></span>${ico("rCaretRight", "ch")}</button>`;
    const OUT = { cal: ["Calendar", "Balɗe e lebbi", "Jours et mois"], letters: ["TextAa", "Alkule", "Alphabet"], syl: ["PuzzlePiece", "Jokkule", "Syllabes"], texts: ["Article", "Binndanɗe", "Textes"], dict: ["Translate", "Kelme", "Dictionnaire"], trace: ["Signature", "Diidde", "Tracer"], words: ["TextT", "Mahde kelme", "Former des mots"], sent: ["ChatText", "Konnguɗi", "Phrases"], note: ["Notebook", "Kaye am", "Mon cahier"], orth: ["PenNib", "Binndi", "Orthographe"], gram: ["ListChecks", "Celluka", "Grammaire"], conj: ["ArrowsClockwise", "Golle", "Conjugaison"], calc: ["Calculator", "Limoore", "Calcul"], ex: ["Exam", "Ekkorɗe", "Exercices"] };
    const CATS = [["t", "Campfire", "Taali", "Contes"], ["h", "MusicNotes", "Jime", "Chansons"], ["q", "Lightbulb", "Cifti", "Devinettes"], ["p", "Quotes", "Tinndi", "Proverbes"], ["v", "Cow", "Nguurndam Fuuta", "La vie du Fuuta"], ["m", "Baby", "Jimɗi sukaaɓe", "Comptines"], ["d", "ChatsCircle", "Yeewtere", "Dialogues"], ["s", "Flask", "Ganndal", "Sciences"]];
    const DIC = { foi: "StarAndCrescent", purete: "Drop", priere: "Mosque", repare: "Wrench", jeune: "MoonStars", zakat: "HandCoins", hajj: "Kaaba", mariage: "Heart", heritage: "Scales", vie: "Plant", prophete: "TreePalm" };
    const V = {
        lang: () => LANG.html(),
        naamno: () => NAAMNO.html("naamno"),
        natal: () => NAAMNO.html("natal"),
        moi: () => SUIVI.html(),
        home() {
            const n = kidName(), done = store("steps") || [], c = STOPS()[here()], pt = (store("parts") || {})[here()] || 0, h = new Date().getHours(), hi = h < 12 ? ["Jam waali", "Bonjour"] : h < 18 ? ["Jam ñalli", "Bon après-midi"] : ["Jam hiiri", "Bonsoir"], { k, e } = dayItem(), st = streak(), w = raw("but") || "ja";
            const sec = {
                ja: ["learn", "Janngu", "Apprendre", [app("sub", "letters", "TextAa", "Alkule", "Alphabet"), app("sub", "syl", "PuzzlePiece", "Jokkule", "Syllabes"), app("tab", "dict", "Translate", "Kelme", "Dictionnaire"), app("sub", "calc", "Calculator", "Limoore", "Calcul")]],
                di: ["diine", "Diine", "Religion", [app("dgo", "quran", "BookOpenText", "Quraana", "Coran"), app("dgo", "purete", "Drop", "Salligi", "Ablutions"), app("dgo", "priere", "Mosque", "Juulde", "Prière"), app("dgo", "prophete", "TreePalm", "Nelaaɗo", "Le Prophète")]],
                pi: ["tale", "Pinal", "Culture", [app("cat", "t", "Campfire", "Taali", "Contes"), app("cat", "h", "MusicNotes", "Jime", "Chansons"), app("cat", "q", "Lightbulb", "Cifti", "Devinettes"), app("cat", "p", "Quotes", "Tinndi", "Proverbes")]],
                fi: ["game", "Fijo", "Jeux", [app("jgo", "memo", "Cards", "Natal", "Memory"), app("jgo", "cache", "GridNine", "Suuɗiinde", "Mot caché"), app("jgo", "course", "Timer", "Dogdu", "Course"), app("jgo", "duel", "UsersThree", "Hirondiral", "Duel")]],
                le: ["lang", "Ɗemɗe", "Langues", [app("lgg", "tr", "Translate", "Firo", "Traduire"), ...["ar", "en", "es"].map(l => `<button class="app" data-a="lgg" data-v="${l}">${LANG.box(l)}<b lang="ff">${LANGS[l].pl}</b><small>${LANGS[l].fr}</small></button>`)]]
            };
            return `<div class="top"><div class="hel"><div><h1 lang="ff">${hi[0]}${KID.cur || n !== "Moi" ? ", " + esc(n) : ""}</h1><p>${hi[1]}${st > 1 ? `, <span lang="ff">balɗe ${st} jokkondirɗe</span> (${st} jours de suite)` : ""}</p></div><button class="rnd" data-a="kids" aria-label="Changer d'élève et réglages">${ico("rUserCircle")}</button></div>
  <button class="find" data-a="chercher">${ico("rMagnifyingGlass")}<span><b lang="ff">Yiylo helmere</b><small>Chercher un mot</small></span></button></div>
  <button class="next" data-a="${c.a}" data-v="${c.v}"><i lang="ff">${esc(c.g)}</i><span><b lang="ff">${done.length || pt ? "Jokku janngude" : "Fuɗɗo janngude"}</b><small>${done.length || pt ? "Continuer" : "Commencer"} : ${esc(c.t)}</small><em class="pg2"><u style="width:${Math.max(4, done.length / STEPS.length * 100)}%"></u></em><small>${done.length} / ${STEPS.length}</small></span>${ico("fPlay", "ply")}</button>
  <button class="nask1" data-a="tab" data-v="natal">${ico("Flask")}<span><b lang="ff">Natal</b><small>Schémas : le cœur, l'appareil digestif</small></span>${ico("rCaretRight")}</button>
  <div class="tri">${[["rv", "ArrowsClockwise", SUIVI.due().length || "", "Fuɗɗito", "Réviser"], ["niv", "GraduationCap", SUIVI.NIV[SUIVI.cour()][0], "Tolno am", "Mon niveau"], ["conv", "ChatsCircle", "", "Yeewtu", "Discuter"], ["", "ListChecks", "", "Ko mi janngi", "Mes progrès"]].map(([v, ic, n, p, f]) => `<button data-a="mo" data-v="${v}">${ico(ic)}${n ? `<em>${n}</em>` : ""}<b lang="ff">${p}</b><small>${f}</small></button>`).join("")}</div>
  ${[w].map(x => { const [t, pl, fr, L] = sec[x]; return `<section class="blk w-${x}"><div class="hd"><h2><span lang="ff">${pl}</span> <small>${fr}</small></h2><button data-a="tab" data-v="${t}"><span lang="ff">Fof</span> <small>Tout</small>${ico("rCaretRight")}</button></div><div class="apps">${L.join("")}</div></section>`; }).join("")}
  <div class="mnds">${Object.keys(sec).filter(x => x !== w).map(x => { const [t, pl, fr] = sec[x], [ic, q] = { ja: ["GraduationCap", "Lettres, mots, grammaire"], di: ["Mosque", "Coran, prière, jeûne"], pi: ["Campfire", "Contes, chansons, proverbes"], fi: ["GameController", "Jouer et gagner des vaches"], le: ["Translate", "Traduire, apprendre 5 langues"] }[x]; return `<button class="mnd w-${x}" data-a="tab" data-v="${t}">${til(ic)}<b lang="ff">${pl}</b><small>${fr}</small><span>${q}</span></button>`; }).join("")}</div>
  <button class="jour" data-a="day">${k === "w" ? pic(e.id) : ico(k === "q" ? "Lightbulb" : "Quotes")}<span><small><span lang="ff">${{ w: "Helmere hannde", q: "Cifti hannde", p: "Tindol hannde" }[k]}</span>, ${{ w: "mot du jour", q: "devinette du jour", p: "proverbe du jour" }[k]}</small><b lang="ff">${esc(e.pl)}</b><small>${esc(e.fr)}</small></span></button>`;
        },
        learn() {
            const done = store("steps") || [], cur = here(), all12 = STOPS().slice(0, STEPS.length), pt = (store("parts") || {})[cur] || 0;
            const G = [["Janngude", "Lire", ["letters", "syl", "texts", "dict"]], ["Winndude", "Écrire", ["trace", "words", "sent", "note"]], ["Ɗemngal", "La langue", ["orth", "gram", "conj"]], ["Limde e ekkaade", "Compter et s'exercer", ["cal", "calc", "ex"]]];
            return `<h1 class="ttl"><span lang="ff">Laawol jannde</span><small>Le chemin des leçons : ${done.length} sur ${STEPS.length}</small></h1><ol class="way">${all12.map((x, i) => `<li class="${done.includes(i) ? "done" : ""} ${i === cur ? "now" : ""}"><button class="stop ${i === cur ? "now" : ""}" data-a="${x.a}" data-v="${x.v}"><i lang="ff">${done.includes(i) ? ico("rCheck") : i + 1}</i><span><b lang="ff">${esc(x.s || (enFF(x.t) || x.t))}</b><small>${x.s || enFF(x.t) ? esc(x.t) : `Leçon ${i + 1}`}${i === cur && pt ? `, partie ${pt + 1}` : ""}</small></span>${i === cur ? ico("fPlay", "ply") : ico("rCaretRight", "ch")}</button></li>`).join("")}</ol>
  <section class="blk w-ja"><div class="lst">${line("mo", "niv", "GraduationCap", "Tolnooji am", "Mes niveaux, A1 à B2")}${line("mo", "rv", "ArrowsClockwise", "Fuɗɗito", "Révision : " + SUIVI.due().length + " mots aujourd'hui")}${line("mo", "conv", "ChatsCircle", "Yeewtu", "Conversations")}${line("mo", "dire", "MusicNotes", "Haal, refti nana", "Prononcer et comparer")}${line("mo", "", "ListChecks", "Ko mi janngi", "Tableau de bord")}</div></section>
  ${G.map(([pl, fr, L]) => `<section class="blk w-ja"><div class="hd"><h2><span lang="ff">${pl}</span> <small>${fr}</small></h2></div><div class="apps">${L.map(v => { const [ic, p, f] = OUT[v]; return app(v === "dict" ? "tab" : "sub", v, ic, p, f, "stop"); }).join("")}</div></section>`).join("")}`;
        },
        hello() {
            const w = raw("but") || "ja";
            return `<div class="hello"><p class="glyphs" lang="ff" aria-hidden="true">ɓ ɗ ƴ ŋ ñ</p><h1 lang="ff">Janngen Pulaar</h1><p><b lang="ff">Jangu, winndu, heɗo ɗemngal maa.</b><br>Lire, écrire et écouter votre langue.</p>
  <div class="panel"><label for="hN"><b lang="ff">Hol no mbiyete-ɗaa?</b><small class="tr">Votre prénom (facultatif)</small></label><input id="hN" maxlength="24" autocomplete="given-name">
  <fieldset><legend><b lang="ff">Hol ko puɗɗorto-ɗaa?</b><small class="tr">Par quoi commencer ? Tout reste accessible.</small></legend>${[["ja", "GraduationCap", "Janngude e winndude", "Lire et écrire"], ["di", "Mosque", "Diine e Quraana", "Religion et Coran"], ["pi", "Campfire", "Taali e jime", "Contes et chansons"]].map(([v, ic, p, f]) => `<label class="w-${v}"><input type="radio" name="but" value="${v}" ${v === w ? "checked" : ""}>${til(ic)}<span><b lang="ff">${p}</b><small>${f}</small></span></label>`).join("")}</fieldset>
  <button class="go" data-a="entrer"><span lang="ff">Fuɗɗo</span><small class="tr">Commencer</small></button></div></div>`;
        },
        herd() { const h = herd(), n = h.length; return `<h2 lang="ff">${U("herd")}</h2><p class="fr">Mon troupeau : ${n} vache${n > 1 ? "s" : ""}. Chaque leçon, conte ou jeu réussi en ajoute une.</p><div class="pen">${n ? h.map((_, i) => `<svg viewBox="0 0 120 100" style="margin-top:${i * 37 % 22}px;${i % 2 ? "transform:scaleX(-1)" : ""}" aria-hidden="true">${cow(i)}</svg>`).join("") : hare("ok")}</div>${n ? "" : "<p>Finissez une première leçon pour gagner votre première vache.</p>"}`; },
        game: () => GAME.html(),
        read() {
            return `<h2 lang="ff">${U(S.sub)}</h2><p class="fr">${esc(E("u-" + S.sub).fr)}</p>` + (tiles ? tilesV() : quiz ? quizV() : R[S.sub]());
        },
        note() { return `<h2 lang="ff">${U("note")}</h2><p class="fr">${esc(E("u-note").fr)}</p>` + R.note(); },
        play: () => playV(),
        dict() {
            return `<div class="srch"><h2 lang="ff">${U("words")}</h2><label for="q" class="vh">Chercher en pulaar ou en français</label><input id="q" type="search" value="${esc(S.q)}" placeholder="Pulaar walla farayse (tolère les fautes)" autocomplete="off"></div>
  ${tabs("theme", S.theme, [["", "Tout"], ...THEMES.map(t => [t[0], t[1]])])}${admin ? '<button class="go" data-a="add" data-v="w">Ajouter un mot</button>' : ""}<div id="res">${results()}</div>`;
        },
        sci() {
            const l = LESSONS.find(x => x.id === S.lesson), a = S.ans;
            return `<h2 lang="ff">${esc(l.pl)}</h2><p class="fr">${esc(l.fr)}</p>${l.fig ? `<div class="fig">${FIG[l.fig]()}</div>` : ""}
  ${all("s").filter(e => e.t === l.id).map(item).join("")}${admin ? `<p style="margin-top:12px"><button class="alt" data-a="add" data-v="s">Ajouter une phrase</button></p>` : ""}
  <div class="card"><h3>${esc(l.q[0])}</h3><div class="opts" lang="ff">${[...l.q[1]].sort().map(o => `<button data-a="ans" data-v="${esc(o)}" class="${a ? o === l.q[1][0] ? "ok" : o === a ? "no" : "" : ""}">${esc(o)}</button>`).join("")}</div>${a ? `<p>${a === l.q[1][0] ? "Bonne réponse." : "La bonne réponse est en vert."}</p>` : ""}</div>`;
        },
        diine() {
            var _a;
            if (S.din === "quran")
                return QURAN.html();
            if (S.din === "lune")
                return `<h1 class="ttl"><span lang="ff">Lebbi lislaam</span><small>Les 12 mois musulmans</small></h1>${lune()}`;
            const c = DIINE.find(x => x.id === S.din), dl = e => `<div class="item"><div>${e.pl ? `<b lang="ff">${esc(e.pl)}</b>` : peut() ? '<span class="tag">Pulaar à écrire</span>' : ""}<span class="${e.pl ? "fr" : ""}">${esc(e.fr)}</span></div>${spk(e)}${pen(e)}</div>`;
            if (!c) {
                const g = (pl, fr, L) => `<section class="blk w-di"><div class="hd"><h2><span lang="ff">${pl}</span> <small>${fr}</small></h2></div><div class="lst">${L.map(v => line("din", v, DIC[v], E("n-" + v).pl, E("n-" + v).fr)).join("")}</div></section>`;
                return `<button class="qhero" data-a="din" data-v="quran"><span class="cal" lang="ar" dir="rtl" aria-hidden="true">القرآن الكريم</span><span><b lang="ff">Deftere Quraana</b><small>Lire et écouter le Coran, même sans Internet</small></span></button>${g("Rewde Alla", "Les adorations", ["purete", "priere", "repare", "jeune", "zakat", "hajj"])}${g("Goonɗinal e nguurndam", "La foi et la vie", ["foi", "vie", "mariage", "heritage"])}${g("Daartol", "L'histoire", ["prophete"])}<section class="blk w-di"><div class="hd"><h2><span lang="ff">Ñalngu</span> <small>Le calendrier</small></h2></div>${line("din", "lune", "Calendar", "Lebbi lislaam", "Les mois musulmans")}</section><p class="fr" style="margin-top:20px"><span lang="ff">Laawol malikiyankooɓe. Wonande haaju maa keeringu, naamno ceerno maa.</span><br>Rite malikite, d'après la Risâla d'Ibn Abî Zayd et le Mukhtasar d'Al-Akhdarî. Pour un cas particulier, demandez à votre ceerno.</p>`;
            }
            const T = E("n-" + c.id), n = c.S.findIndex(x => x.id === S.ds), s = c.S[n];
            if (S.ds === "quiz") {
                const D = S.dq || {}, fin = c.Q.every((_, i) => D[i]);
                return `<h2 style="margin-top:14px">Questions</h2><p><b lang="ff">${esc(T.pl)}</b> <span class="fr">${esc(T.fr)}</span></p>${c.Q.map(([q, o, qp, op], i) => `<div class="card"><h3 lang="ff">${esc(qp)}</h3><p class="fr">${esc(q)}</p><div class="opts">${[...o].sort((x, y) => x.localeCompare(y)).map(x => `<button data-a="dq" data-v="${i}|${esc(x)}" class="${D[i] ? x === o[0] ? "ok" : x === D[i] ? "no" : "" : ""}">${two(op[o.indexOf(x)], x)}</button>`).join("")}</div>${D[i] ? `<p>${D[i] === o[0] ? "Bonne réponse." : "La bonne réponse est en vert."}</p>` : ""}</div>`).join("")}${fin ? `<p><b>${c.Q.filter(([, o], i) => D[i] === o[0]).length} sur ${c.Q.length}</b></p><p style="margin-top:10px"><button class="go" data-a="ds" data-v="quiz">Recommencer</button></p>` : ""}`;
            }
            if (!s)
                return `<div class="row w-di">${til(DIC[c.id])}<div style="flex:1"><h2 lang="ff">${esc(T.pl)}</h2><p class="fr">${esc(T.fr)}</p></div>${pen(T)}</div>${c.I.map((_, i) => dl(E("n-" + c.id + "-i" + i))).join("")}<div class="toc">${c.S.map((x, i) => { const e = E("n-" + x.id), m = e.fr.match(/^\d+\. (.*)/); return `<button data-a="ds" data-v="${x.id}"><i>${i + 1}</i><span><b lang="ff">${esc(e.pl)}</b><small>${esc(m ? m[1] : e.fr)}</small></span></button>`; }).join("")}<button data-a="ds" data-v="quiz"><i>?</i><span><b>Questions</b><small>Pour vérifier ce qu'on a appris</small></span></button></div>`;
            const e = E("n-" + s.id), L = s.L.map((_, i) => E("n-" + s.id + "-" + i));
            const body = s.g === "t" ? `<table class="tb"><thead><tr>${s.L[0].map((x, i) => `<th>${two(s.P[0][i], x)}</th>`).join("")}</tr></thead><tbody>${s.L.slice(1).map((l, j) => `<tr>${l.map((x, i) => { const y = two(s.P[j + 1][i], x); return i ? `<td>${y}</td>` : `<th>${y}</th>`; }).join("")}</tr>`).join("")}</tbody></table>` : s.g === "a" ? s.L.map((l, i) => `<div class="arb"><p lang="ar" dir="rtl">${esc(l[0])}</p><p class="fr">${esc(l[1])}</p><p lang="ff" style="font-weight:700;margin:8px 0">${esc(s.P[i])}</p><p class="fr">${esc(l[2])}</p></div>`).join("") : s.g === "c" ? herForm() : `<div class="${s.g === "s" ? "stp" : ""}">${L.map(dl).join("")}</div>`;
            return `<div class="row" style="margin-top:14px"><div style="flex:1"><h2 lang="ff">${esc(e.pl)}</h2><p class="fr">${esc(e.fr)}</p></div>${spk(e)}${pen(e)}</div>${body}<div class="row" style="margin-top:20px;justify-content:space-between">${n ? `<button class="alt" data-a="ds" data-v="${c.S[n - 1].id}">Avant</button>` : "<span></span>"}<button class="go" data-a="ds" data-v="${((_a = c.S[n + 1]) === null || _a === void 0 ? void 0 : _a.id) || "quiz"}">${c.S[n + 1] ? "Suite" : "Questions"}</button></div>`;
        },
        tale() {
            if (S.tale) {
                const t = E(S.tale), K = kids(t), D = t.k === "d";
                return `<div class="row" style="margin-top:14px"><div style="flex:1"><h2 lang="ff">${esc(t.pl)}</h2><p class="fr">${esc(t.fr)}${t.by ? (t.k === "h" ? " · chanté par " : " · raconté par ") + esc(t.by) : ""}</p></div>${pen(t)}</div>${K.some(x => x.au) ? `<p style="margin-top:12px"><button class="go" data-a="all" data-v="${esc(t.id)}">Tout écouter</button></p>` : ""}${"th".includes(t.k) ? teller(t) : ""}${"tv".includes(t.k) && !S.list ? book(t, K) : "mh".includes(t.k) ? rhyme(t, K) : D ? `<p style="margin-top:12px"><button class="go" data-a="moc" data-v="${esc(t.id)}">${two("Jaabo aan e hoore maa", "Jouer la conversation")}</button></p><div class="talk">${K.map((l, i) => `<div class="${i % 2 ? "b" : "a"}"><div><b lang="ff">${esc(l.pl)}</b><span>${esc(l.fr)}</span></div>${ear(l)}</div>`).join("")}</div>` : K.map(item).join("")}${"tv".includes(t.k) ? `<p style="margin-top:14px"><button class="alt" data-a="lst">${S.list ? "Lire page par page" : "Voir tout le texte"}</button></p>` : ""}`;
            }
            const tile = (a, v, img, pl, fr, i) => `<button class="card2 ${tint(i)}" data-a="${a}" data-v="${esc(v)}">${pic(img, 96)}<b lang="ff">${esc(pl)}</b><span>${esc(fr)}</span></button>`;
            const SI = { corps: "corps-corps", plante: "nature-racine", eau: "nature-eau", hygiene: "animaux-moustique", ciel: "nature-soleil", matiere: "nature-pierre" }, TI = ["animaux-lievre", "animaux-lion", "animaux-hyene", "animaux-elephant"];
            const C = CATS.find(c => c[0] === S.cat);
            if (!C)
                return `<div class="lst w-pi">${CATS.map(([v, ic, p, f]) => line("cat", v, ic, p, f + ", " + (v === "s" ? LESSONS.length : all(v).length))).join("")}</div>`;
            return `<h1 class="ttl"><span lang="ff">${C[2]}</span><small>${C[3]}</small></h1>` + {
                t: () => `<div class="cards">${all("t").map((t, i) => tile("tale", t.id, TALEIMG[t.id] || TI[i % 4], t.pl, t.fr, i)).join("")}</div>${admin ? '<p style="margin-top:12px"><button class="alt" data-a="add" data-v="t">Ajouter un conte</button></p>' : ""}<div class="card livre">${pic("obj-hoddu", 92)}<div><h3 lang="ff">Deftere njanngeteende: Ndikkiri Joom Moolo</h3><p lang="ff">Ko Yero Dooro Jallo (1947-2006) winndi nde. Ko nde deftere fento adiinde winndeede e pulaar, hitaande 1981. Ndikkiri ko kaawniiɗo, jom hoddu: ɗatal mum ina jalna. Ɗaɓɓu nde to ARED, Ndakaaru.</p><p class="fr">Un livre à lire : « Ndikkiri le guitariste », de Yero Dooro Jallo, premier roman en pulaar (1981). Les aventures d'un joueur de luth qui font rire. Cherchez-le chez ARED, à Dakar.</p></div></div>`,
                v: () => `<div class="cards">${all("v").map((t, i) => { var _a; return tile("tale", t.id, ((_a = LIFE.find(x => x[0] === t.id)) === null || _a === void 0 ? void 0 : _a[1]) || "maison-village", t.pl, t.fr, i + (i / 2 | 0)); }).join("")}</div>${admin ? '<p style="margin-top:12px"><button class="alt" data-a="add" data-v="v">Ajouter une page</button></p>' : ""}`,
                m: () => `<div class="cards">${all("m").map((t, i) => tile("tale", t.id, t.id === "cm-bandu" ? "famille-enfant" : "animaux-vache", t.pl, t.fr, i)).join("")}</div>${admin ? '<p style="margin-top:12px"><button class="alt" data-a="add" data-v="m">Ajouter une comptine</button></p>' : ""}`,
                h: () => `<div class="cards">${all("h").map((t, i) => { var _a; return tile("tale", t.id, ((_a = SONGS.find(x => x[0] === t.id)) === null || _a === void 0 ? void 0 : _a[1]) || (t.yt ? "obj-mbaggu" : "obj-hoddu"), t.pl, t.by ? t.fr + " · " + t.by : t.fr, i + (i / 2 | 0)); }).join("")}</div>${admin ? '<p style="margin-top:12px"><button class="alt" data-a="add" data-v="h">Ajouter une chanson</button></p>' : ""}<div class="card livre">${pic("obj-hoddu", 92)}<div><h3 lang="ff">Yimoowo: Hamet Amadou Ly</h3><p lang="ff">Ko o jaaynoowo, ko o yimoowo pulaar. O yaltinii jime makko e CD: « Aadi-bil-aadi » (2002), refti « Weytaare ».</p><p class="fr">Un artiste à écouter : Hamet Amadou Ly, journaliste et poète en pulaar. Ses CD : « Aadi-bil-aadi » (2002), puis « Weytaare ».</p></div><p style="clear:both;font-weight:700" lang="ff">Yeewtere makko ko fayti e jime Fuuta</p><p class="fr">Ses émissions sur les chants du Fuuta (avec Internet)</p>${HAMETTV.map(([pl, fr, id, d]) => ytb(id, pl, fr + " · " + d)).join("")}<a class="yt" href="https://www.youtube.com/@boowalgannihametly6166" target="_blank" rel="noopener"><svg viewBox="0 0 40 28" aria-hidden="true"><rect width="40" height="28" rx="7" fill="#c9361f"/><path d="M16 8l11 6-11 6z" fill="#fff"/></svg><span><b>Boowal Ganni</b><small>Toute sa chaîne YouTube</small></span></a></div>`,
                d: () => `<div class="cards">${all("d").map((t, i) => { var _a; return tile("tale", t.id, ((_a = DIALOGS.find(x => x[0] === t.id)) === null || _a === void 0 ? void 0 : _a[1]) || "famille-homme", t.pl, t.fr, i + (i / 2 | 0)); }).join("")}</div>${admin ? '<p style="margin-top:12px"><button class="alt" data-a="add" data-v="d">Ajouter un dialogue</button></p>' : ""}`,
                s: () => `<div class="lst w-pi">${line("tab", "natal", "Flask", "Natal", "Schémas : le cœur, l'appareil digestif")}</div><div class="cards">${LESSONS.map((l, i) => tile("lesson", l.id, SI[l.id], l.pl, l.fr, i + (i / 2 | 0))).join("")}</div>`,
                p: () => `${all("p").map(item).join("")}${admin ? '<p style="margin-top:12px"><button class="alt" data-a="add" data-v="p">Ajouter un proverbe</button></p>' : ""}`,
                q: () => `${all("q").map(e => `<div class="item"><div><b lang="ff">${esc(e.pl)}</b><span class="fr">${esc(e.fr)}</span><details><summary>Voir la réponse</summary><b>${esc(e.p)}</b></details></div>${spk(e)}${pen(e)}</div>`).join("")}${admin ? '<p style="margin-top:12px"><button class="alt" data-a="add" data-v="q">Ajouter une devinette</button></p>' : ""}`
            }[S.cat]();
        },
        studio() {
            if (!admin)
                return "<p>Le Studio est réservé à l'auteur.</p>";
            const pool = POOL();
            const son = pool.filter(e => e.au).length, ok = pool.filter(e => e.ok).length, noOk = S.sec === "c";
            const todo = pool.filter(e => S.only === "son" ? !e.au && e.pl : S.only === "ok" ? !e.ok && !noOk : true);
            const i = Math.max(0, todo.findIndex(e => e.id === S.cur)), e = todo[i];
            S.cur = (e === null || e === void 0 ? void 0 : e.id) || "";
            if (ser) {
                const e = ser.list[ser.i];
                return `<h2>Enregistrement en série</h2><p>${ser.i + 1} sur ${ser.list.length} · ${ser.done} gardés${ser.fail ? ` · ${ser.fail} à refaire` : ""}</p><div class="bar"><i style="width:${ser.i / ser.list.length * 100}%"></i></div><div class="card" style="text-align:center"><p class="tag">Le micro écoute</p><p lang="ff" style="font-size:44px;font-weight:700;line-height:1.2">${e.g ? esc(e.g) + " : " : ""}${esc(e.pl)}</p><p>${esc(e.fr)}</p></div><button class="go" style="width:100%;min-height:84px;font-size:24px" data-a="sernext">Dit, mot suivant</button><div class="row" style="margin-top:12px"><button class="alt" data-a="serredo">Recommencer ce mot</button><button class="alt" data-a="serskip">Passer</button><button class="alt" data-a="serend">Terminer</button></div><p class="fr" style="margin-top:14px">Dites le mot une fois, puis touchez le grand bouton. Le suivant arrive tout de suite.</p>`;
            }
            return `<h2>Studio</h2><p class="fr">Vérifiez chaque texte, puis enregistrez-le avec votre voix.</p>
  <div style="margin-top:10px">${tabs("sec", S.sec, [["z", "D'abord"], ["w", "Mots"], ["l", "Lettres"], ["s", "Sciences"], ["p", "Proverbes"], ["i", "Consignes"], ["c", "Contes, vie, dialogues"], ["q", "Devinettes"], ["g", "Grammaire"], ["x", "Explications"], ["y", "Syllabes"], ["n", "Diine"], ["f", "Langues"], ["u", "Menus"]])}${tabs("only", S.only, [["son", "Sans voix"], ["ok", "À vérifier"], ["", "Tout"]])}</div>
  <p>Avec votre voix : <b>${son} sur ${pool.length}</b></p><div class="bar"><i style="width:${son / (pool.length || 1) * 100}%"></i></div>
  ${noOk ? "" : `<p>Vérifiés par vous : <b>${ok} sur ${pool.length}</b></p><div class="bar"><i style="width:${ok / (pool.length || 1) * 100}%"></i></div>`}
  ${serList().length ? `<button class="go" style="width:100%;min-height:58px" data-a="ser">Enregistrer en série : ${serList().length} sons</button>` : ""}
  ${e ? `<div class="card"><p class="fr">${i + 1} sur ${todo.length}</p><p lang="ff" style="font-size:32px;font-weight:700;line-height:1.2">${e.g ? esc(e.g) + " : " : ""}${esc(e.pl) || "Pulaar à écrire"}</p><p>${esc(e.fr)}</p>
  <div class="row" style="margin-top:14px"><button class="go" data-a="rec" data-v="${esc(e.id)}">${rec ? "Arrêter" : "Enregistrer ma voix"}</button><button class="alt" data-a="imp" data-v="${esc(e.id)}">Importer un son</button>${spk(e)}</div>
  <div class="row" style="margin-top:10px">${noOk ? "" : `<button class="alt" data-a="valid" data-v="${esc(e.id)}">${e.ok ? "Vérifié" : "C'est juste"}</button><button class="alt" data-a="edit" data-v="${esc(e.id)}">Corriger</button>`}<button class="alt" data-a="step" data-v="-1">Précédent</button><button class="alt" data-a="step" data-v="1">Suivant</button></div>${rec ? '<p class="tag" style="margin-top:10px">Enregistrement en cours. Parlez, puis touchez « Arrêter ».</p>' : ""}</div>` : `<div class="card"><h3>Rien à faire ici.</h3><p>${S.sec === "c" && S.only === "son" ? "Écrivez d'abord le texte pulaar du conte, depuis la page Contes." : "Choisissez une autre section."}</p></div>`}
  <h3 style="margin-top:28px">Sauvegarde et partage</h3><p class="fr">Vos corrections et vos sons restent sur ce téléphone. Sauvegardez-les souvent : le fichier sert aussi à les mettre dans l'APK que vous donnerez aux élèves.</p><div class="row" style="margin-top:8px"><button class="go" data-x="export">Sauvegarder et partager</button><button class="alt" data-x="import">Ouvrir une sauvegarde</button></div><h3 style="margin-top:28px">Code du Studio</h3><p class="fr">Il empêche les élèves d'ouvrir le Studio sur ce téléphone.</p><p style="margin-top:8px"><button class="alt" data-x="code">Choisir ou changer le code</button></p>
  <h3 style="margin-top:28px">Votre logo</h3><p class="fr">Choisissez l'image de votre badge avec photo : elle remplace le badge dessiné.</p><p style="margin-top:8px"><button class="alt" data-a="logo">Choisir l'image</button></p>`;
        }
    };
    const results = () => {
        const { R: r, near } = SUIVI.cherche(S.q, S.theme);
        if (!r.length)
            return `<p style="padding:20px 0">Aucun mot trouvé pour « ${esc(S.q)} »${S.theme ? " dans ce thème" : ""}.</p>${S.theme ? `<p><button class="alt" data-a="theme" data-v="">Chercher dans tous les thèmes</button></p>` : ""}`;
        const pre = near ? `<p class="warn">${two("Mbele ɗum njiɗɗaa?", "Pas de mot exact. Vouliez-vous dire :")}</p>` : "", q = !!S.q.trim(), a = q ? [] : r.filter(e => PIC[e.id]), b = q ? r : r.filter(e => !PIC[e.id]);
        return pre + (a.length ? `<div class="cards">${a.map((e, i) => `<button class="card2 ${tint(i + (i / 2 | 0))}" data-a="word" data-v="${esc(e.id)}">${pic(e.id, 96)}<b lang="ff">${esc(e.pl)}</b><span>${esc(e.fr)}</span>${e.au ? `<i class="dot">${SPK}</i>` : ""}</button>`).join("")}</div>` : "") + b.map(mot).join("");
    };
    const mot = e => `<div class="item mt"><button data-a="word" data-v="${esc(e.id)}">${PIC[e.id] ? pic(e.id) : ""}<span><b lang="ff">${esc(e.pl)}</b><span class="fr">${esc(e.fr)}${e.p ? " · pluriel : " + esc(e.p) : ""}</span></span></button>${spk(e)}${pen(e)}</div>`;
    /* ---------- parcours de lecture ---------- */
    const PATH = [["letters", "les 32 lettres et sons"], ["syl", "combiner les lettres, lire des mots"], ["words", "assembler des syllabes, écrire le mot"], ["sent", "remettre les mots dans l'ordre"], ["orth", "8 règles avec exemples"], ["gram", "11 leçons avec exemples"], ["conj", "5 temps, tous les verbes du dictionnaire"], ["texts", "4 petits textes"], ["note", "écrire et garder vos textes"], ["ex", "6 séries notées sur 10"]];
    const PRE = ["mb", "nd", "ng", "nj"];
    // lettres d'un mot ; les sons mb, nd, ng, nj comptent pour un en début de syllabe
    const letters = w => { const r = []; for (let i = 0; i < w.length; i++) {
        const p = w.slice(i, i + 2);
        if (PRE.includes(p) && (i === 0 || w[i - 1] === "n" || w[i - 1] === "m")) {
            r.push(p);
            i++;
        }
        else
            r.push(w[i]);
    } return r; };
    const isV = c => "aeiou".includes(c);
    function syll(w) {
        const L = letters(w.toLowerCase()), out = [];
        let cur = "", v = false;
        L.forEach((c, i) => {
            if (isV(c)) {
                if (v && !isV(L[i - 1])) {
                    out.push(cur);
                    cur = "";
                }
                cur += c;
                v = true;
            }
            else if (v && i + 1 < L.length && isV(L[i + 1])) {
                out.push(cur);
                cur = c;
                v = false;
            }
            else
                cur += c;
        });
        if (cur)
            out.push(cur);
        return out;
    }
    const one = e => /^[^\s?.!,-]+$/.test(e.pl);
    const split = w => syll(w).map((x, i) => `<span class="s${i % 2}">${esc(x)}</span>`).join("");
    const expl = i => { const e = E("x-" + i); return `<div class="expl"><div><p lang="ff">${esc(e.pl)}</p><p class="fr">${esc(e.fr)}</p></div>${ear(e)}</div>`; };
    const card = c => `<section class="rule"><h3>${esc(c[2])}</h3>${expl(c[0])}${all("g").filter(e => e.t === c[0]).map(item).join("")}${admin ? `<button class="alt" data-a="add" data-v="g" data-t="${c[0]}" style="margin-top:10px">Ajouter un exemple</button>` : ""}</section>`;
    const keys = '<p class="row keys" style="margin-top:10px">' + [..."ɓɗƴŋñƁƊƳ'"].map(c => `<button type="button" data-a="key" data-v="${c === "'" ? "&#39;" : c}">${c}</button>`).join("") + "</p>";
    const known = n => new Set(STEPS.slice(0, n + 1).flatMap(s => s[1].split(" ")));
    function stepWords(n) {
        const K = known(n), nw = STEPS[n][1].split(" ").filter(Boolean), last = n === STEPS.length - 1;
        return all("w").filter(e => {
            if (!one(e))
                return false;
            const L = letters(e.pl.toLowerCase()), dbl = L.some((c, i) => i && !isV(c) && (c === L[i - 1] || c[0] === L[i - 1]));
            return last ? dbl : !dbl && L.every(c => K.has(c)) && L.some(c => nw.includes(c));
        }).slice(0, 14);
    }
    const conj = (inf, t, i) => {
        const mid = /aade$/.test(inf), st = inf.replace(mid ? /aade$/ : /([^aeiou])\1ude$|ude$|de$/, (m, d) => typeof d === "string" ? d + d : ""), pl = i > 2;
        const M = { w: "mb", r: "nd", y: "nj", h: "k", f: "p", s: "c", b: "mb", d: "nd", j: "nj", g: "ng" }, f = letters(st)[0];
        const s = !pl ? st : isV(f) ? "ng" + st : M[f] ? M[f] + st.slice(1) : st;
        const end = mid ? { done: "iima", now: "oo", next: "oto", not: "aaki", never: "ataako" } : { done: "ii", now: "a", next: "at", not: "aani", never: "ataa" };
        return [PERS[i][t === "now" ? 1 : 0], s + end[t]];
    };
    const cid = (v, t, i) => "j-" + v.id + "-" + t + "-" + i;
    const conjE = (v, t, i) => { const [a, b] = conj(v.pl, t, i), o = (CORR === null || CORR === void 0 ? void 0 : CORR.de(cid(v, t, i))) || O[cid(v, t, i)]; return [a, (o === null || o === void 0 ? void 0 : o.pl) || b]; };
    const verbs = () => all("w").filter(e => e.t === "verbes" && !NEW9.has(e.id) && one(e) && /de$/.test(e.pl));
    const start10 = (m, t) => `<p style="margin:16px 0"><button class="go" data-a="${/^(join|write|order)$/.test(m) ? "tiles" : "quiz"}" data-v="${m}">${t}</button></p>`;
    /* mois musulmans : la date vient du calendrier du téléphone (Oumm al-Qoura), à un jour près */
    const hijri = () => { try {
        const f = new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn", { day: "numeric", month: "numeric", year: "numeric" });
        if (!/^islamic/.test(f.resolvedOptions().calendar))
            return null;
        const p = Object.fromEntries(f.formatToParts(new Date()).map(x => [x.type, parseInt(x.value)]));
        return p.day && p.month >= 1 && p.month <= 12 && p.year ? p : null;
    }
    catch (_a) {
        return null;
    } };
    const lune = () => {
        const h = hijri(), n = i => E("n-lune-" + i);
        return `${h ? `<div class="dat"><small>${two("Hannde", "Aujourd'hui")}</small><b>${h.day} <span lang="ar" dir="rtl">${LUNE[h.month - 1][0]}</span> ${h.year}</b>${n(h.month).pl ? `<b lang="ff">${h.day} ${esc(n(h.month).pl)} ${h.year}</b>` : ""}<small class="lx">${h.day} ${esc(n(h.month).fr)} ${h.year}</small></div><p class="fr" style="margin-top:10px">${two("Ñalngu nguu ina waawi seertude ñalawma gooto, fawaade e yiyde lewru.", "La date peut changer d'un jour, selon la vue de la lune.")}</p>` : ""}
  ${LUNE.map((x, i) => { const e = n(i + 1); return `<div class="lbi lun ${(h === null || h === void 0 ? void 0 : h.month) === i + 1 ? "now" : ""}"><i>${i + 1}</i><span><b lang="ar" dir="rtl">${x[0]}</b>${e.pl ? `<b lang="ff">${esc(e.pl)}</b>` : peut() ? '<span class="tag">Pulaar à écrire</span>' : ""}<small class="lx">${esc(e.fr)}</small>${x[4] ? `<span class="ev">${two(x[4], x[5])}</span>` : ""}</span>${LANG.sp(e.id, "ar")}${pen(e)}</div>`; }).join("")}`;
    };
    const R = {
        cal() {
            const d = new Date(), J = all("w").filter(e => e.t === "jours").slice(0, 7), M = all("w").filter(e => e.t === "mois"), m = M.slice(0, 12), r = M.slice(12), j = (d.getDay() + 6) % 7, row = (e, n, now) => `<button class="lbi ${now ? "now" : ""}" data-a="word" data-v="${esc(e.id)}"><i>${n}</i><span><b lang="ff">${esc(e.pl)}</b><small>${esc(e.fr)}${e.p ? `, pluriel : <span lang="ff">${esc(e.p)}</span>` : ""}</small></span>${e.au ? SPK : ""}${ico("rCaretRight", "ch")}</button>`, hd = (p, f) => `<div class="hd" style="margin-top:26px"><h2><span lang="ff">${p}</span> <small>${f}</small></h2></div>`;
            return `<div class="dat"><small>${two("Hannde ko", "Aujourd'hui, c'est")}</small><b lang="ff">${esc(J[j].pl)}, ${d.getDate()} ${esc(m[d.getMonth()].pl)} ${d.getFullYear()}</b><small>${esc(J[j].fr)} ${d.getDate()} ${esc(m[d.getMonth()].fr)} ${d.getFullYear()}</small></div><p class="fr" style="margin-top:12px">${two("Memu helmere ngam yiyde nde e ɗemɗe goɗɗe.", "Touchez un mot pour le voir dans les autres langues.")}</p>
  ${hd("Lebbi hitaande", "Les 12 mois")}${m.map((e, i) => row(e, i + 1, i === d.getMonth())).join("")}${hd("Lebbi lislaam", "Les 12 mois musulmans")}${lune()}${hd("Balɗe yontere", "Les 7 jours")}${J.map((e, i) => row(e, i + 1, i === j)).join("")}${hd("Yontere e hitaande", "Semaine et année")}${r.map(e => row(e, "")).join("")}`;
        },
        letters() {
            const l = all("l"), ok = store("tr") || [];
            if (!S.letter)
                return `<p style="margin-top:8px">Touchez une lettre pour la voir, l'écouter et la tracer.</p><div class="grid al32" lang="ff">${l.map(e => `<button class="${"ɓɗƴŋñ'".includes(e.g) || e.g.length > 1 ? "sp" : ""}" data-a="letter" data-v="${e.id}">${esc(e.g)}${ok.includes(e.g) ? '<i class="tk"></i>' : ""}</button>`).join("")}</div><p class="fr">En jaune : les sons propres au pulaar. Point vert : lettre déjà tracée.</p><p style="margin-top:14px"><button class="alt" data-a="sub" data-v="syl">Toutes les syllabes</button></p>`;
            const cur = E(S.letter), c = cur.g, v = isV(c), k = GL.indexOf(c), pi = picId(cur);
            return `<div class="lcard">${pi ? `<div class="field">${pic(pi)}</div>` : ""}<div class="lbody"><div class="pair"><span class="big" lang="ff">${esc(c)}</span><div style="flex:1"><b class="wd" lang="ff">${esc(cur.pl)}</b><p class="fr">${esc(cur.fr)}</p></div>${ear(cur, "xl")}${pen(cur)}</div>
  <div class="syl" lang="ff">${v ? `<span>${c}</span><span>${c + c}</span>` : VOW.map(x => { const e = E("y-" + k + "-" + x); return e.au ? `<button data-a="play" data-v="${e.id}" class="au">${esc(c + x)}</button>` : `<span>${esc(c + x)}</span>`; }).join("")}</div>
  <button class="go" style="width:100%;margin-top:14px;min-height:54px" data-a="tr1" data-v="${cur.id}">Tracer cette lettre</button>
  <div class="row" style="margin-top:10px;justify-content:space-between"><button class="alt" data-a="lnav" data-v="-1">${bi("bprev")}</button><button class="alt" data-a="letter" data-v="">Toutes</button><button class="alt" data-a="lnav" data-v="1">${bi("bnext")}</button></div></div></div>`;
        },
        syl() {
            const n = S.step, st = STEPS[n], cs = st[1].split(" ").filter(c => c && !isV(c)), con = cs.includes(S.con) ? S.con : cs[0], done = store("steps") || [], W = stepWords(n), sy = con ? con + S.vow : S.vow, hit = con ? all("w").filter(e => one(e) && syll(e.pl).some(x => x === sy || x.startsWith(sy) && !isV(x[sy.length] || ""))).slice(0, 5) : [];
            const g = (c, v) => c ? "y-" + GL.indexOf(c) + "-" + v : "";
            return tabs("step", String(n), STEPS.map((x, i) => [String(i), (i + 1) + ". " + esc(x[0]) + (done.includes(i) ? " ✓" : "")])) +
                (n === 0 ? `<p>Chaque voyelle existe en court et en long.</p><div class="syl" lang="ff">${VOW.map(v => `<span>${v}</span>`).join("")}</div>` : "") +
                (con ? `<div class="mix" lang="ff"><span>${esc(con)}</span><em>+</em><span>${S.vow}</span><em>=</em><strong>${esc(sy)}</strong>${spk(E(g(con, S.vow)))}</div>
  ${cs.length > 1 ? `<div class="scroll" lang="ff">${cs.map(c => `<button class="alt ${c === con ? "on" : ""}" data-a="con" data-v="${esc(c)}">${esc(c)}</button>`).join("")}</div>` : ""}
  <div class="syl" lang="ff">${VOW.map(v => `<button data-a="vow" data-v="${v}" class="${v === S.vow ? "on" : ""}">${esc(con + v)}</button>`).join("")}</div>${hit.length ? `<p style="margin-top:10px">On l'entend dans : <b lang="ff">${hit.map(e => esc(e.pl)).join(", ")}</b></p>` : ""}` : "") +
                (W.length ? `<h3 style="margin-top:26px">${n === STEPS.length - 1 ? "Mots avec une lettre doublée" : "Mots à lire avec les lettres déjà vues"}</h3>${W.map(e => `<div class="item"><div><b lang="ff" class="cut">${split(e.pl)}</b><span class="fr">${esc(e.fr)}</span></div>${spk(e)}</div>`).join("")}` : "") +
                (st[2] ? `<h3 style="margin-top:26px">Phrases à lire</h3>${all("g").filter(e => e.t === "y" + n).map(item).join("")}` : "") +
                `<div class="row" style="margin-top:20px"><button class="go" data-a="fin" data-v="${n}">${n < STEPS.length - 1 ? "Leçon finie, suivante" : "Leçon finie"}</button></div>`;
        },
        words: () => `<p>D'abord assemblez les syllabes, puis écrivez le mot tout seul.</p><div class="parts"><button data-a="tiles" data-v="join"><b>Assembler</b><span class="fr">Touchez les syllabes dans l'ordre</span></button><button data-a="tiles" data-v="write"><b>Écrire le mot</b><span class="fr">Avec les lettres ɓ, ɗ, ƴ, ŋ, ñ sous la main</span></button></div>`,
        sent: () => `<p>Une phrase simple suit cet ordre :</p><div class="mix order"><span>qui</span><em>+</em><span>action</span><em>+</em><span>chose</span></div>${all("g").filter(e => e.t === "g10").map(item).join("")}<div class="parts"><button data-a="tiles" data-v="order"><b>Remettre en ordre</b><span class="fr">Touchez les mots pour former la phrase</span></button><button data-a="sub" data-v="note"><b>Écrire mes phrases</b><span class="fr">Dans votre cahier</span></button></div>`,
        orth: () => start10("gap", "S'exercer : la lettre qui manque") + CARDS.filter(c => c[1] === "orth").map(card).join(""),
        gram: () => `<div class="row">${start10("plu", "S'exercer : le pluriel")}${start10("cla", "S'exercer : les classes")}</div>` + CARDS.filter(c => c[1] === "gram").map(card).join(""),
        conj() {
            var _a, _b;
            const V0 = verbs(), v = V0.find(e => e.id === S.verb) || V0[0], T = TENSES.find(t => t[0] === S.tense);
            return `<label for="verb" class="fr">Choisir un verbe</label><select id="verb">${V0.map(e => `<option value="${esc(e.id)}" ${e.id === v.id ? "selected" : ""}>${esc(e.pl)} : ${esc(e.fr)}</option>`).join("")}</select><div style="margin-top:10px">${tabs("tense", S.tense, TENSES.map(t => [t[0], t[1]]))}</div>${expl(T[0])}
  <div class="conj" lang="ff">${PERS.map((p, i) => { const [a, b] = conjE(v, S.tense, i); return `<div class="${peut() ? "ad" : ""}"><b>${a}</b><b>${esc(b)}</b><span class="fr" lang="fr">${p[2]}</span>${peut() ? `<button class="ic" data-a="cj" data-v="${i}" aria-label="Corriger ${esc(b)}">${PEN}</button>` : ""}</div>`; }).join("")}</div>
  ${admin ? `<p style="margin:12px 0"><button class="alt" data-a="cjok" data-v="${v.id}">${((_a = O["jv-" + v.id + "-" + S.tense]) === null || _a === void 0 ? void 0 : _a.ok) ? "Tableau vérifié" : "J'ai vérifié ce tableau"}</button></p>` : ((_b = O["jv-" + v.id + "-" + S.tense]) === null || _b === void 0 ? void 0 : _b.ok) ? "" : '<p class="tag" style="margin:10px 0">Tableau en cours de relecture : une forme peut être fausse.</p>'}
  ${expl("way")}${start10("con", "S'exercer : la bonne forme")}`;
        },
        trace: () => `<p>Choisissez une lettre, puis suivez-la avec le doigt.</p><div class="grid" lang="ff">${all("l").map(e => `<button class="${(store("tr") || []).includes(e.g) ? "sp" : ""}" data-a="tr" data-v="${e.id}">${esc(e.g)}</button>`).join("")}</div><p class="fr">En jaune : les lettres déjà réussies.</p>`,
        calc: () => `<div class="cards">${[["cnt", "nombres-5", "Compter", "De 1 à 10"], ["add", "nombres-3", "Additionner", "Jusqu'à 20"], ["coin", "maison-argent", "L'argent", "Pièces en ouguiya (MRU)"]].map(([v, p, t, d], i) => `<button class="card2 ${tint(i)}" data-a="calc" data-v="${v}">${pic(p, 96)}<b>${t}</b><span>${d}</span></button>`).join("")}</div><h3 style="margin-top:22px">Les nombres</h3>${all("w").filter(e => e.t === "nombres").map(item).join("")}<h3 style="margin-top:22px">De 11 à 60</h3><p class="fr">On dit la dizaine, puis « e », puis l'unité.</p>${[11, 15, 21, 35, 48, 60].map(n => `<div class="item"><div><b lang="ff">${esc(num(n))}</b><span class="fr">${n}</span></div></div>`).join("")}`,
        texts() {
            if (S.text) {
                const t = E(S.text);
                return `<button class="alt" data-a="text" data-v="" style="margin-top:12px">Tous les textes</button><div class="row" style="margin-top:12px"><h3 style="flex:1;font-size:26px" lang="ff">${esc(t.pl)}</h3>${pen(t)}</div><p lang="ff" style="font-size:22px;line-height:1.6;margin:10px 0 18px">${t.lines.map(l => esc(l.pl)).join(" ")}</p><h3>Phrase par phrase</h3>${kids(t).map(item).join("")}`;
            }
            return `<div class="parts">${all("r").map(t => `<button data-a="text" data-v="${esc(t.id)}"><b lang="ff">${esc(t.pl)}</b><span class="fr">${esc(t.fr)}</span></button>`).join("")}</div>${admin ? '<p style="margin-top:14px"><button class="go" data-a="add" data-v="r">Ajouter un texte</button></p>' : ""}`;
        },
        note() {
            const N = store("notes") || [], n = N.find(x => x.id === S.note);
            if (!n)
                return `<p>Écrivez des phrases ou un texte en pulaar. Vos textes restent sur cet appareil.</p><p style="margin:14px 0"><button class="go" data-a="note" data-v="new">Nouveau texte</button></p>${N.map(x => `<div class="item"><div><b lang="ff">${esc(x.t || "Sans titre")}</b><span class="fr">${esc(x.x.slice(0, 70))}</span></div><button class="alt" data-a="note" data-v="${esc(x.id)}">Ouvrir</button></div>`).join("")}<h3 style="margin-top:26px">Idées pour commencer</h3>${[["Innde am ko…", "Présentez-vous"], ["Hannde mi…", "Racontez votre journée"], ["Galle amen…", "Décrivez votre maison"]].map(([a, b]) => `<div class="item"><div><b lang="ff">${a}</b><span class="fr">${b}</span></div></div>`).join("")}`;
            return `<label for="nT">Titre</label><input id="nT" lang="ff" value="${esc(n.t)}"><label for="nX" style="display:block;margin-top:12px">Texte</label><textarea id="nX" lang="ff" rows="9" style="font-size:20px">${esc(n.x)}</textarea>${keys}<p class="fr" id="nC" style="margin-top:8px">${count(n.x)}</p><div class="row" style="margin-top:12px"><button class="go" data-a="note" data-v="">Terminer</button><button class="alt" data-a="copy">Copier le texte</button><button class="alt tag" data-a="ndel">Supprimer</button></div>`;
        },
        ex: () => `<p>Dix questions par série. Choisissez un exercice.</p><div class="parts">${[["fr", "Trouver le sens", "Un mot pulaar, quatre sens"], ["pl", "Trouver le mot", "Un sens, quatre mots pulaar"], ["gap", "La lettre qui manque", "Bien écrire b ou ɓ, d ou ɗ, y ou ƴ"], ["plu", "Le pluriel", "Du singulier au pluriel"], ["cla", "Le mot de classe", "debbo o, nagge nge, puccu ngu…"], ["con", "La conjugaison", "Choisir la bonne forme"], ["ear", "Écouter", "Reconnaître le mot entendu"]].map(([m, t, d]) => { const off = m === "ear" && all("w").filter(e => e.au).length < 4; return `<button data-a="quiz" data-v="${m}" ${off ? "disabled" : ""}><b>${t}</b><span class="fr">${off ? "Disponible quand au moins 4 mots auront un son" : d}</span></button>`; }).join("")}</div>`
    };
    const count = x => { const n = x.trim() ? x.trim().split(/\s+/).length : 0; return n + (n > 1 ? " mots" : " mot"); };
    const saveNote = () => { const N = store("notes") || [], n = N.find(x => x.id === S.note); if (n && $("nX")) {
        n.t = $("nT").value;
        n.x = $("nX").value;
        store("notes", N);
        $("nC").textContent = count(n.x);
    } };
    /* le chemin */
    const streak = () => { const k = store("streak"), t = new Date(), f = d => d.toLocaleDateString("sv"); const y = new Date(t); y.setDate(y.getDate() - 1); return k && (k.d === f(t) || k.d === f(y)) ? k.n : 0; };
    const mark = () => { const f = new Date().toLocaleDateString("sv"), k = store("streak"); if ((k === null || k === void 0 ? void 0 : k.d) !== f)
        store("streak", { d: f, n: streak() + 1 }); };
    const STOPS = () => [...STEPS.map((x, n) => ({ a: "play1l", v: n, n, g: x[1].split(" ")[0] || "bb", t: x[0], s: n === 0 ? "a, e, i, o, u" : n === 10 ? "go'o, na'i" : n === 11 ? "bb, dd, gg" : "" })), ...[["trace", "a"], ["words", "kel"], ["sent", "a b."], ["calc", "1+1"], ["orth", "ɓ/b"], ["gram", "ndu"], ["conj", "mi"], ["texts", "Aa"], ["note", "abc"], ["ex", "10"]].map(([v, g]) => ({ a: "sub", v, g, t: E("u-" + v).fr, s: E("u-" + v).pl }))];
    const here = () => { const d = store("steps") || [], i = STEPS.findIndex((_, n) => !d.includes(n)); return i < 0 ? STEPS.length : i; };
    /* nombres en pulaar */
    const num = n => { const w = i => E("nombres-" + i).pl, t = n / 10 | 0, u = n % 10; if (n <= 10)
        return w(n); const d = t === 1 ? w(10) : t === 2 ? w(20) : w(30).split(" ")[0] + " " + w(t); return u ? d + " e " + w(u) : d; };
    const COINS = [1, 5, 10, 20];
    function newCalc(t) {
        const R0 = (a, b) => a + (Math.random() * (b - a + 1) | 0), objs = mix(["animaux-vache", "nature-arbre", "animaux-poisson", "maison-case", "maison-pirogue", "animaux-poule", "maison-livre", "maison-calebasse"]), used = new Set(), st = [];
        while (st.length < 8) {
            const x = { k: "num", t, p: objs[st.length] };
            if (t === "cnt")
                x.n = R0(1, 10);
            else if (t === "add") {
                const top = st.length < 4 ? 5 : 10;
                x.a = R0(1, top);
                x.b = R0(1, top);
                x.n = x.a + x.b;
            }
            else {
                x.c = Array.from({ length: R0(2, 4) }, () => COINS[R0(0, 3)]).sort((a, b) => b - a);
                x.n = x.c.reduce((a, b) => a + b, 0);
                if (x.n > 60)
                    continue;
            }
            const key = t === "add" ? x.a + "+" + x.b : x.n;
            if (used.has(key))
                continue;
            used.add(key);
            const o = new Set([x.n]);
            while (o.size < 4) {
                const y = x.n + R0(-4, 4) * (t === "coin" && x.n % 5 === 0 && Math.random() < .5 ? 5 : 1);
                if (y > 0 && y < 70)
                    o.add(y);
            }
            x.o = mix([...o]);
            st.push(x);
        }
        L = { n: "calc", back: "calc", st: [...st, { k: "end" }], i: 0, a: "", ok: false, miss: 0, bad: 0, pick: [], heard: {} };
    }
    function newReview() {
        const st = mix(missed()).slice(0, 8).map(quizFor).filter(Boolean);
        L = { n: "rev", st: [...st, { k: "end" }], i: 0, a: "", ok: false, miss: 0, bad: 0, pick: [], heard: {} };
    }
    const themeOf = e => e.id.split("-")[0];
    const others = e => { const u = new Set([themeOf(e)]); return mix(all("w").filter(x => PIC[x.id] && one(x) && !/^nombres|corps-(cou|corps|ventre|dos)|maison-(maison|village)/.test(x.id))).filter(x => !u.has(themeOf(x)) && u.add(themeOf(x))).slice(0, 3); };
    const quizFor = id => { const e = E(id); if (PIC[id])
        return { k: "pick", id, o: mix([e, ...others(e)]).map(x => x.id) }; const m = syll(e.pl).length; if (!one(e) || m < 2)
        return null; let o = mix([...Array(m).keys()]); if (o.every((x, i) => x === i))
        o.reverse(); return { k: "join", id, o }; };
    /* ce qu'il faut enregistrer en premier : consignes, puis leçons 1 à 4 */
    const prio = () => { const L4 = [0, 1, 2, 3], g = L4.flatMap(n => STEPS[n][1].split(" ")), ids = [...all("i"), ...all("l").filter(e => g.includes(e.g)), ...L4.flatMap(n => [...stepWords(n), ...all("g").filter(e => e.t === "y" + n)]), ...all("y").filter(e => ["m", "b", "t"].includes(letters(e.pl)[0]))]; return [...new Map(ids.map(e => [e.id, e])).values()]; };
    const today = () => new Date().toLocaleDateString("sv");
    let greet = true, GAME = null, QURAN = null, LANG;
    const book = (t, K) => { const i = Math.min(S.page || 0, K.length - 1), l = K[i]; if (!l)
        return ""; return `<div class="book">${scene(l.id, l.pl) || sceneSvg([["animaux-lievre", "nature-arbre", "maison-case"][i % 3]])}<div class="pg"><div class="pair"><p class="bt" lang="ff">${esc(l.pl) || "Pulaar à écrire"}</p>${ear(l)}</div><p class="fr">${esc(l.fr)}</p></div><div class="nx"><button class="alt" data-a="pg" data-v="-1" ${i ? "" : "disabled"}>${bi("bprev")}</button><b>${i + 1} / ${K.length}</b><button class="go" data-a="pg" data-v="1">${i < K.length - 1 ? bi("bnext") : "Fin"}</button></div></div>`; };
    const teller = t => { const o = O[t.id + ".L"], me = (long === null || long === void 0 ? void 0 : long.id) === t.id; return `${(o === null || o === void 0 ? void 0 : o.n) ? `<div id="lg" style="margin-top:12px"><button class="go" data-a="lplay" data-v="${esc(t.id)}">${t.k === "h" ? "Écouter la chanson" : "Écouter le conteur"}${t.by ? " : " + esc(t.by) : ""}</button></div>` : ""}${admin ? `<div class="row" style="margin-top:12px"><button class="alt" data-a="lrec" data-v="${esc(t.id)}">${me ? 'Arrêter · <span id="lt">0 min 0 s</span>' : (o === null || o === void 0 ? void 0 : o.n) ? t.k === "h" ? "Refaire la chanson" : "Refaire le récit" : t.k === "h" ? "Enregistrer le chanteur" : "Enregistrer un conteur"}</button><button class="alt" data-a="limp" data-v="${esc(t.id)}">${t.k === "h" ? "Importer la chanson" : "Importer le récit"}</button></div><p class="fr" style="margin-top:6px">Jusqu'à 15 minutes, avec l'accord de la personne. Son nom se met avec le crayon.</p>` : ""}`; };
    const ytb = (id, pl, fr) => `<a class="yt" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"><svg viewBox="0 0 40 28" aria-hidden="true"><rect width="40" height="28" rx="7" fill="#c9361f"/><path d="M16 8l11 6-11 6z" fill="#fff"/></svg><span><b lang="ff">${esc(pl)}</b><small>${esc(fr)}</small></span></a>`;
    const rhyme = (t, K) => { var _a; return (t.yt ? ytb(t.yt, "Heɗo e YouTube", "Écouter sur sa chaîne YouTube (avec Internet)") + (((_a = O[t.id + ".L"]) === null || _a === void 0 ? void 0 : _a.n) ? "" : `<p class="fr" style="margin-top:8px"><span lang="ff">Daande ndee ina ɓeydee ɗoo ngam heɗaade tawa enternet alaa.</span> L'audio sans Internet sera ajouté ici.</p>`) : "") + (!K.length ? "" : `<p style="margin:12px 0"><button class="go" data-a="beat">${beat ? "Arrêter" : "Dire avec le tam-tam"}</button></p><div class="rhy">${K.map((l, i) => `<div data-l="${i}" class="${(beat === null || beat === void 0 ? void 0 : beat.i) === i ? "cur" : ""}"><div><b lang="ff">${esc(l.pl)}</b><span>${esc(l.fr)}</span></div>${ear(l)}</div>`).join("")}</div>`); };
    let beat = null;
    const beatStop = () => { clearInterval(beat === null || beat === void 0 ? void 0 : beat.t); beat = null; };
    const dayItem = () => { const n = Math.floor((new Date(today() + "T00:00") - new Date("2026-01-01T00:00")) / 864e5), k = ["w", "q", "p"][((n % 3) + 3) % 3], L = all(k).filter(e => e.pl && (k !== "w" || PIC[e.id])); return { k, e: L[(Math.floor(n / 3) * 7 % L.length + L.length) % L.length] }; };
    /* une leçon : un écran par idée */
    let L = null;
    const picId = e => { var _a; return PIC[e.id] ? e.id : ((_a = all("w").find(w => w.pl === e.pl && PIC[w.id])) === null || _a === void 0 ? void 0 : _a.id) || ""; };
    const conf = { b: "ɓ", "ɓ": "b", d: "ɗ", "ɗ": "d", y: "ƴ", "ƴ": "y", n: "ñ", "ñ": "n", "ŋ": "n", m: "mb", mb: "b", nd: "d", ng: "g", nj: "j", g: "ng", j: "nj", t: "d", l: "r", r: "l", s: "c", k: "g", w: "y", h: "f", f: "h", c: "s", p: "b" };
    const firstQ = e => { const c = letters(e.pl.toLowerCase())[0], o = new Set([c, ...(conf[c] ? [conf[c]] : [])]); for (const g of mix(GL.filter(g => isV(g) === isV(c) && g !== "'")))
        if (o.size < 4)
            o.add(g); return { k: "first", id: e.id, c, o: mix([...o]) }; };
    const shuf = m => { let o = mix([...Array(m).keys()]); if (o.every((x, i) => x === i))
        o.reverse(); return o; };
    function lessonParts(n) {
        const cs = STEPS[n][1].split(" ").filter(Boolean), W = stepWords(n).sort((a, b) => !!PIC[b.id] - !!PIC[a.id]), out = [];
        for (let i = 0; i < cs.length; i += n ? 2 : 3) {
            const p = [], two = cs.slice(i, i + (n ? 2 : 3));
            for (const c of two) {
                const e = all("l").find(x => x.g === c);
                if (e)
                    p.push({ k: "let", id: e.id, c }, { k: "trace", id: e.id, c });
                if (!isV(c))
                    p.push({ k: "mix", c });
            }
            const f = all("w").filter(e => one(e) && PIC[e.id] && two.includes(letters(e.pl.toLowerCase())[0]));
            p.push(...two.map(c => mix(f.filter(e => letters(e.pl.toLowerCase())[0] === c))[0]).filter(Boolean).map(firstQ));
            out.push(p);
        }
        if (n === 0)
            out[out.length - 1].push({ k: "vow" });
        if (W.length) {
            const w = W.slice(0, 5).map(e => ({ k: "word", id: e.id })), P = W.filter(e => PIC[e.id]), old = missed().filter(i => !W.slice(0, 5).some(w => w.id === i)).slice(0, 2).map(quizFor).filter(Boolean), pk = P.slice(0, 2).map(e => quizFor(e.id)), pr = P.length > 2 ? [{ k: "pair", ids: P.slice(0, 3).map(e => e.id), o: mix(P.slice(0, 3).map(e => e.id)) }] : [], jn = W.filter(e => syll(e.pl).length > 1).slice(0, 2).map(e => ({ k: "join", id: e.id, o: shuf(syll(e.pl).length) })), sp = W.filter(e => { const m = letters(e.pl).length; return m > 2 && m < 8; }).slice(0, 1).map(e => ({ k: "join", u: 1, id: e.id, o: shuf(letters(e.pl).length) })), se = all("g").filter(e => e.t === "y" + n).map(e => ({ k: "sent", id: e.id }));
            const a = [...w.slice(0, 3), ...pk.slice(0, 1), ...pr], b = [...w.slice(3), ...pk.slice(1), ...jn, ...sp, ...old, ...se];
            if (a.length + b.length <= 9)
                out.push([...a, ...b]);
            else
                out.push(a, b);
        }
        return out;
    }
    const pcs = x => x.u ? letters(E(x.id).pl) : syll(E(x.id).pl);
    function newLesson(n) {
        const all = lessonParts(n), p = Math.min((store("parts") || {})[n] || 0, all.length - 1);
        L = { n, p, of: all.length, st: [...all[p], { k: "end" }], i: 0, a: "", ok: false, miss: 0, bad: 0, pick: [], heard: {} };
        S.vow = "a";
    }
    const ear = (e, big = "") => e.au ? `<button class="ear ${big}" data-a="play" data-v="${esc(e.id)}" aria-label="Écouter ${esc(e.pl)}">${SPK}</button>` : admin ? `<button class="ear rec ${big} ${rec ? "live" : ""}" data-a="rec" data-v="${esc(e.id)}" aria-label="${rec ? "Arrêter" : "Enregistrer " + esc(e.pl)}">${MIC}</button>` : "";
    const MIC = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a3.500 3.500 0 0 1 3.500 3.500v6a3.500 3.500 0 0 1-7 0v-6A3.500 3.500 0 0 1 12 2zM5 11h2a5 5 0 0 0 10 0h2a7 7 0 0 1-6 6.900V22h-2v-4.100A7 7 0 0 1 5 11z"/></svg>';
    const sid = x => { const m = letters(x), c = isV(m[0]) ? "" : m[0], v = m.slice(c ? 1 : 0).join(""); return c && VOW.includes(v) ? "y-" + GL.indexOf(c) + "-" + v : ""; };
    const parts = w => { const P = syll(w), any = P.some(x => sid(x) && E(sid(x)).au); return `${any ? '<p class="fr">Touchez chaque morceau pour l\'entendre.</p>' : ""}<div class="parts2" lang="ff">${P.map((x, i) => { const id = sid(x), au = id && E(id).au; return au ? `<button class="${tint(i)}" data-a="play" data-v="${id}">${esc(x)}</button>` : `<span class="${tint(i)}">${esc(x)}</span>`; }).join("")}</div>`; };
    const field = id => id ? `<div class="field">${pic(id)}</div>` : "";
    const bi = k => { const e = E("u-" + k); return `<span lang="ff">${esc(e.pl)}</span> <small class="bi">${esc(e.fr)}</small>`; };
    const INS = x => x.k === "pick" ? (E(x.id).au ? "img" : "read") : x.k === "num" ? x.t : x.u ? "spell" : ({ mix: "mix", vow: "vow", join: "join", sent: "sent", trace: "trace", end: "done", first: "first", pair: "pair" })[x.k];
    const ins = x => { const e = E("i-" + INS(x)); return `<div class="ins"><div><h2 lang="ff">${esc(e.pl)}</h2><p>${esc(e.fr)}</p></div>${ear(e)}</div>`; };
    function playV() {
        const x = L.st[L.i], e = x.id ? E(x.id) : null, n = Math.max(1, L.st.length - 1);
        let top = "", mid = "", ok = true, next = "Suivant";
        if (x.k === "let") {
            const pi = picId(e);
            top = field(pi);
            mid = `<div class="big2" lang="ff">${esc(x.c)}</div><div class="pair"><div><b class="wd" lang="ff">${esc(e.pl)}</b><p class="fr">${esc(e.fr)}</p></div>${ear(e, "xl")}</div>`;
        }
        if (x.k === "mix") {
            const y = "y-" + GL.indexOf(x.c) + "-" + S.vow;
            mid = `${ins(x)}<div class="mix" lang="ff"><span>${esc(x.c)}</span><em>+</em><span>${S.vow}</span><em>=</em><strong>${esc(x.c + S.vow)}</strong></div><div class="ctr">${ear(E(y), "xl")}</div><p>Touchez chaque syllabe et lisez-la à voix haute.</p><div class="syl" lang="ff">${VOW.map(v => `<button data-a="vow1" data-v="${v}" data-c="${esc(x.c)}" class="${v === S.vow ? "on" : ""}">${esc(x.c + v)}</button>`).join("")}</div>`;
        }
        if (x.k === "vow")
            mid = `${ins(x)}<p>Lisez à voix haute. Quand la voyelle est écrite deux fois, elle dure plus longtemps.</p><div class="vows" lang="ff">${["a", "e", "i", "o", "u"].map((v, i) => `<span class="${tint(i)}">${v}</span><span class="${tint(i)}">${v + v}</span>`).join("")}</div>`;
        if (x.k === "word") {
            top = field(picId(e));
            mid = `<div class="pair"><div><b class="wd xl" lang="ff" ${e.pl.length > 9 ? 'style="font-size:40px"' : ""}>${esc(e.pl)}</b><p class="fr">${esc(e.fr)}</p></div>${ear(e, "xl")}</div>${parts(e.pl)}`;
        }
        if (x.k === "pick") {
            ok = L.ok;
            mid = `${ins(x)}<div class="pair st">${e.au ? ear(e, "xl") : ""}${e.au && !ok ? "" : `<b class="wd" lang="ff">${esc(e.pl)}</b>`}</div><div class="four">${x.o.map((o, i) => `<button class="${tint(i + (i / 2 | 0))} ${L.a === o ? o === x.id ? "yes" : "nope" : ""}" data-a="img" data-v="${o}" aria-label="Image ${i + 1}">${pic(o)}</button>`).join("")}</div>${note(e)}`;
        }
        if (x.k === "first") {
            const w = e.pl;
            ok = L.ok;
            mid = `${ins(x)}<div class="pair st">${pic(picId(e), 110)}<div><b class="wd" lang="ff">${ok ? esc(w) : "_" + esc(w.slice(x.c.length))}</b><p class="fr">${esc(e.fr)}</p></div>${e.au ? ear(e) : ""}</div><div class="four txt lt" lang="ff">${x.o.map((o, i) => `<button class="${tint(i + (i / 2 | 0))} ${L.a === o ? o === x.c ? "yes" : "nope" : ""}" data-a="fst" data-v="${esc(o)}">${esc(o)}</button>`).join("")}</div>${note(e)}`;
        }
        if (x.k === "pair") {
            ok = L.ok;
            mid = `${ins(x)}<div class="three">${x.o.map((i, n) => `<button class="${tint(n)} ${L.pick.includes(i) ? "yes" : ""}" data-a="pr" data-v="p:${i}" ${L.pick.includes(i) ? "disabled" : ""} aria-label="Image ${n + 1}">${pic(i)}${L.pick.includes(i) ? `<b lang="ff">${esc(E(i).pl)}</b>` : ""}</button>`).join("")}</div><div class="wds" lang="ff">${x.ids.map(i => `<button class="${L.a === i ? "sel" : ""}" data-a="pr" data-v="w:${i}" ${L.pick.includes(i) ? "disabled" : ""}>${esc(E(i).pl)}</button>`).join("")}</div>${guide(ok ? "C'est juste." : L.bad ? "Pas encore. Essayez de nouveau." : "Touchez un mot, puis son image.")}`;
        }
        if (x.k === "join") {
            const P = pcs(x);
            ok = L.ok;
            const pi = picId(e);
            mid = `${ins(x)}<div class="pair st">${pi ? pic(pi, 80) : ""}<p style="flex:1;font-size:21px">${esc(e.fr)}</p>${e.au ? ear(e) : ""}</div><div class="slot" lang="ff">${L.pick.map(i => esc(P[i])).join("") || "&nbsp;"}</div><div class="row tl" lang="ff">${x.o.map(i => `<button data-a="jn" data-v="${i}" ${L.pick.includes(i) ? "disabled" : ""}>${esc(P[i])}</button>`).join("")}</div>${note(e)}`;
        }
        if (x.k === "sent") {
            const sc = scene(e.id, e.pl);
            if (sc)
                top = `<div class="field sc">${sc}</div>`;
            mid = `${ins(x)}<div class="pair"><p class="sen" lang="ff">${esc(e.pl)}</p>${ear(e, "xl")}</div><p class="fr">${esc(e.fr)}</p>`;
        }
        if (x.k === "trace")
            mid = `${ins(x)}<div class="trc"><canvas id="tr" width="600" height="600" aria-label="Lettre ${esc(x.c)} à tracer"></canvas></div><div class="row"><p id="trm" role="status" style="flex:1;font-size:19px">${esc(x.c)}</p><button class="alt" data-a="trs">Voir le geste</button><button class="alt" data-a="trx">Effacer</button></div>`;
        if (x.k === "num") {
            ok = L.ok;
            mid = `${ins(x)}<div class="numb">${x.t === "cnt" ? `<div class="many">${`<span>${pic(x.p)}</span>`.repeat(x.n)}</div>` : x.t === "add" ? `<div class="sum"><div class="many">${`<span>${pic(x.p)}</span>`.repeat(x.a)}</div><em>+</em><div class="many">${`<span>${pic(x.p)}</span>`.repeat(x.b)}</div></div><b class="eq">${x.a} + ${x.b} = ${ok ? x.n : "?"}</b>` : `<div class="coins">${x.c.map(v => `<i class="c${v}">${v}<small>MRU</small></i>`).join("")}</div>`}</div><div class="four txt" lang="ff">${x.o.map((o, i) => `<button class="${tint(i + (i / 2 | 0))} ${L.a === String(o) ? o === x.n ? "yes" : "nope" : ""}" data-a="nb" data-v="${o}">${esc(num(o))}</button>`).join("")}</div>${guide(ok ? `C'est juste : <b lang="ff">${esc(num(x.n))}</b>, ${x.n}` : L.bad ? "Pas encore. Essayez de nouveau." : "&nbsp;")}`;
        }
        if (x.k === "end") {
            const nb = typeof L.n === "number", more = nb && L.p < L.of - 1;
            next = more ? "Continuer" : nb && L.n < STEPS.length - 1 ? "Leçon suivante" : L.back ? "Terminer" : "Revenir au chemin";
            mid = `<div class="fin"><div class="wn">${hare("win")}${L.cow ? `<svg class="nc" viewBox="0 0 120 100" aria-hidden="true">${cow(herd().length - 1)}</svg>` : ""}</div>${L.cow ? `<p class="gain"><b lang="ff">${esc(E("i-cow").pl)}</b> ${esc(E("i-cow").fr)}</p>` : ""}<h2>${more ? `Partie ${L.p + 1} sur ${L.of} finie` : nb ? "Leçon finie" : L.n === "rev" ? "Révision finie" : "Série finie"}</h2><p lang="ff" style="font-size:24px;font-weight:700">${esc(E("i-done").pl)}</p>${ear(E("i-done"))}<p>${L.miss ? "Vous avez hésité " + L.miss + " fois." + (L.n === "calc" ? "" : " Ces mots reviendront dans la révision.") : "Tout est juste du premier coup."}</p>${nb ? `<button class="alt" data-a="redo">Refaire ${L.of > 1 ? "cette partie" : "cette leçon"}</button>` : ""}</div>`;
        }
        const dark = ["pick", "join", "num", "first", "pair"].includes(x.k);
        return `<div class="pl ${dark ? "dk" : ""} ${top ? "tp" : ""}"><div class="bar2"><button data-a="${L.back ? "sub" : "tab"}" data-v="${L.back || "learn"}" aria-label="Quitter la leçon"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17"/></svg></button><div><i style="width:${L.i / n * 100}%"></i></div><b>${Math.min(L.i + 1, n)} / ${n}</b></div>${top}<div class="mid">${mid}</div>${rec ? '<p class="tag ctr">Parlez, puis touchez le micro pour arrêter.</p>' : ""}<div class="nx">${L.i && x.k !== "end" ? `<button class="alt" data-a="prev" aria-label="Écran précédent">${bi("bprev")}</button>` : ""}<button class="go" data-a="nxt" ${ok ? "" : "disabled"}>${next === "Suivant" ? bi("bnext") : esc(next)}</button></div></div>`;
    }
    const guide = t => `<div class="gn">${hare(L.ok ? "good" : L.bad ? "bad" : "ok")}<p class="say" role="status">${t}</p></div>`;
    const note = e => guide(`${L.ok ? `C'est juste : <b lang="ff">${esc(e.pl)}</b>, ${esc(e.fr)}` : L.bad ? "Pas encore. Essayez de nouveau." : "&nbsp;"}`);
    const enter = () => {
        L.a = "";
        L.ok = false;
        L.bad = 0;
        L.pick = [];
        const x = L.st[L.i];
        if (x.k === "mix")
            S.vow = "a";
        if (x.k === "end") {
            if (typeof L.n === "number") {
                const q = store("parts") || {}, last = L.p === L.of - 1;
                q[L.n] = last ? 0 : L.p + 1;
                store("parts", q);
                if (last) {
                    const d = new Set(store("steps") || []);
                    d.add(L.n);
                    store("steps", [...d]);
                }
                L.cow = cowFor("s" + L.n + (last ? "" : "." + L.p));
            }
            else if (L.n === "calc" || L.n === "rev")
                L.cow = cowFor(L.n + today());
            mark();
            party();
        }
        draw();
        top0();
        const q = INS(x), first = q && !L.heard[q];
        if (q)
            L.heard[q] = 1;
        playAll([first ? "i-" + q : "", x.id && x.k !== "join" ? x.id : ""]);
    };
    const good = (id, w) => (fx(w ? "ok" : "bad"), playAll([w ? "i-right" : "i-wrong", w || E(id).au ? id : ""]));
    /* tracer une lettre : trait par trait, dans l'ordre et le sens de l'écriture */
    let TR = null, SHOW = null;
    const lp = (d, f) => { const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", d); const n = p.getTotalLength(), m = Math.max(2, Math.ceil(n / 4)), o = []; for (let i = 0; i <= m; i++) {
        const q = p.getPointAtLength(n * i / m);
        o.push(f(q));
    } return o; };
    function strokesOf(ch) {
        let x = 0;
        const raw0 = [];
        for (const c of ch) {
            const P = (GESTES[c] || []).map(d => lp(d, q => [q.x, q.y])), xs = P.flat().map(q => q[0]), lo = Math.min(...xs), hi = Math.max(...xs);
            for (const s of P)
                raw0.push(s.map(q => [q[0] - lo + x, q[1]]));
            x += hi - lo + 22;
        }
        const A0 = raw0.flat(), w = x - 22, top = Math.min(...A0.map(q => q[1])), bot = Math.max(...A0.map(q => q[1])), k = Math.min(430 / Math.max(w, 1), 430 / Math.max(bot - top, 1), 4.2), ox = 300 - w * k / 2, oy = 300 - (top + bot) / 2 * k;
        return { k, S: raw0.map(s => s.map(q => [q[0] * k + ox, q[1] * k + oy])) };
    }
    function setTrace() {
        const c = $("tr");
        if (!c || c.dataset.on)
            return;
        c.dataset.on = 1;
        const ch = L.st[L.i].c, { k, S: ST } = strokesOf(ch), g = c.getContext("2d"), W = Math.min(46, 15 * k), tol = Math.max(44, W * 1.05), msg = t => { $("trm").textContent = t; };
        let si = 0, pi = 0, on = false, demo = null, still = matchMedia("(prefers-reduced-motion:reduce)").matches;
        const line = (P, n, col, w) => { if (n < 1)
            return; g.strokeStyle = col; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; g.beginPath(); g.moveTo(...P[0]); for (let i = 1; i <= n && i < P.length; i++)
            g.lineTo(...P[i]); g.stroke(); };
        const show = (a, b, col = "#c9361f") => {
            g.fillStyle = "#fff";
            g.fillRect(0, 0, 600, 600);
            ST.forEach(P => line(P, P.length, "#d5daee", W));
            ST.forEach((P, i) => { if (i < a)
                line(P, P.length, col, W * .8);
            else if (i === a)
                line(P, b, col, W * .8); });
            if (a < ST.length) {
                const P = ST[a], q = P[Math.min(b, P.length - 1)], r = P[Math.min(b + 7, P.length - 1)], t = Math.atan2(r[1] - q[1], r[0] - q[0]);
                g.fillStyle = "#18224f";
                g.beginPath();
                g.arc(q[0], q[1], 25, 0, 7);
                g.fill();
                g.fillStyle = "#ffc93c";
                g.save();
                g.translate(...q);
                g.rotate(t);
                g.beginPath();
                g.moveTo(15, 0);
                g.lineTo(-7, -11);
                g.lineTo(-7, 11);
                g.fill();
                g.restore();
            }
        };
        const reset = () => { cancelAnimationFrame(demo); demo = null; si = pi = 0; show(0, 0); msg(ST.length > 1 ? "Trait 1 sur " + ST.length : "Partez du point."); };
        const at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 600 / r.height]; };
        const go = p => {
            if (si >= ST.length)
                return;
            const P = ST[si];
            let adv = false;
            for (let j = Math.min(pi + 9, P.length - 1); j >= pi; j--)
                if (Math.hypot(P[j][0] - p[0], P[j][1] - p[1]) < tol * (j - pi > 5 ? .7 : 1)) {
                    if (j > pi || P.length < 4) {
                        pi = j;
                        adv = true;
                    }
                    break;
                }
            if (pi >= P.length - 2 && (adv || P.length < 4)) {
                si++;
                pi = 0;
                on = false;
                if (si === ST.length) {
                    msg("Très bien, la lettre est tracée.");
                    store("tr", [...new Set([...(store("tr") || []), ch])]);
                    playAll(["i-right", L.st[L.i].id]);
                }
                else
                    msg("Trait " + (si + 1) + " sur " + ST.length);
            }
            show(si, pi);
        };
        c.onpointerdown = e => { if (demo)
            reset(); const p = at(e), P = ST[si]; if (!P)
            return; try {
            c.setPointerCapture(e.pointerId);
        }
        catch (_a) { } const q = P[pi]; if (Math.hypot(q[0] - p[0], q[1] - p[1]) > tol * 1.5)
            return msg("Partez du point bleu."); on = true; go(p); };
        c.onpointermove = e => { var _a; if (!on)
            return; for (const v of ((_a = e.getCoalescedEvents) === null || _a === void 0 ? void 0 : _a.call(e)) || [])
            if (on)
                go(at(v)); if (on)
            go(at(e)); };
        c.onpointerup = c.onpointercancel = () => { on = false; };
        TR = reset;
        SHOW = () => { cancelAnimationFrame(demo); msg("Regardez le geste."); if (still) {
            show(ST.length, 0, "#0b8f98");
            return;
        } let a = 0, b = 0; const tick = () => { if (!c.isConnected)
            return; b += .9; if (b >= ST[a].length + 9) {
            a++;
            b = 0;
        } if (a >= ST.length) {
            reset();
            return;
        } show(a, Math.min(b | 0, ST[a].length - 1), "#0b8f98"); demo = requestAnimationFrame(tick); }; demo = requestAnimationFrame(tick); };
        c.pts = ST;
        reset();
        if (!(store("tr") || []).includes(ch))
            SHOW();
    }
    /* assembler, ordonner, écrire */
    let tiles = null;
    function newTiles(m) {
        const pool = m === "order" ? mix([...all("s"), ...all("g"), ...all("r").flatMap(kids)].filter(e => { const n = e.pl.replace(/[.?!]/g, "").split(/\s+/).length; return n > 2 && n < 7 && !e.pl.includes(","); })) : mix(all("w").filter(e => one(e) && (m !== "join" || syll(e.pl).length > 1)));
        const seen = new Set(), qs = pool.filter(e => !seen.has(e.pl) && seen.add(e.pl)).slice(0, 10).map(e => { const p = m === "order" ? e.pl.replace(/[.?!]/g, "").split(/\s+/) : syll(e.pl); let o = mix(p.map((x, i) => i)); if (p.length > 1 && o.every((x, i) => x === i))
            o.reverse(); return { e, p, o }; });
        tiles = { m, qs, i: 0, n: 0, pick: [], ok: null };
    }
    function tilesV() {
        const { m, qs, i, n, pick, ok } = tiles, q = qs[i], sep = m === "order" ? " " : "";
        if (!q)
            return `<div class="card"><p class="big">${n}/${qs.length}</p><p>${n >= qs.length * .8 ? "Très bon résultat. Passez à l'étape suivante." : "Refaites une série pour retenir."}</p><div class="row" style="margin-top:14px"><button class="go" data-a="tiles" data-v="${m}">Recommencer</button><button class="alt" data-a="quit">Terminer</button></div></div>`;
        return `<p style="margin-top:12px">Question ${i + 1} sur ${qs.length}. Score : <b>${n}</b></p><div class="bar"><i style="width:${i / qs.length * 100}%"></i></div><div class="row"><h3 style="flex:1">${esc(q.e.fr)}</h3>${spk(q.e)}</div>` +
            (m === "write" ? `<input id="wr" lang="ff" autocomplete="off" autocapitalize="off" spellcheck="false" style="margin-top:14px;font-size:24px" ${ok === null ? "" : "disabled"} value="${esc(tiles.txt || "")}">${ok === null ? keys + '<p style="margin-top:12px"><button class="go" data-a="check">Vérifier</button></p>' : ""}` :
                `<div class="slot" lang="ff">${pick.map(x => esc(q.p[x])).join(sep) || "&nbsp;"}</div>${ok === null ? `<div class="row tl" lang="ff">${q.o.map(x => `<button data-a="tile" data-v="${x}" ${pick.includes(x) ? "disabled" : ""}>${esc(q.p[x])}</button>`).join("")}</div><p style="margin-top:12px"><button class="alt" data-a="back" ${pick.length ? "" : "disabled"}>Effacer le dernier</button></p>` : ""}`) +
            (ok === null ? "" : `<div class="card"><b>${ok ? "C'est juste." : tiles.near ? "Presque : attention aux lettres crochues ou doublées." : "Pas encore."}</b><p lang="ff" style="font-size:26px;font-weight:700">${esc(q.e.pl)}</p><p style="margin-top:12px"><button class="go" data-a="tnext">Continuer</button></p></div>`) + '<p style="margin-top:14px"><button class="alt" data-a="quit">Arrêter</button></p>';
    }
    function judge(txt) { const q = tiles.qs[tiles.i], good = q.p.join(tiles.m === "order" ? " " : ""), f = x => x.trim().toLowerCase().replace(/[’ʼ]/g, "'"); tiles.ok = f(txt) === f(good); const z = x => norm(x).replace(/(.)\1/g, "$1"); tiles.near = !tiles.ok && z(txt) === z(good); if (tiles.ok)
        tiles.n++; draw(); }
    /* ---------- exercices ---------- */
    const mix = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) {
        const j = Math.random() * (i + 1) | 0;
        [a[i], a[j]] = [a[j], a[i]];
    } return a; };
    function newQuiz(m, liste) {
        if (liste) {
            const k = quiz;
            newQuiz(m);
            const L = quiz.qs;
            quiz = k;
            return L;
        }
        const four = (good, L) => { const o = new Set([good]); for (const x of mix(L))
            if (o.size < 4)
                o.add(x); return mix([...o]); };
        if (m === "plu") {
            const W = all("w").filter(e => e.p && one(e));
            quiz = { m, i: 0, n: 0, a: null, qs: mix(W).slice(0, 10).map(e => ({ e: Object.assign(Object.assign({}, e), { fr: "pluriel " + e.p + " (" + e.fr + ")" }), ask: e.pl, hint: "Quel est le pluriel ? (" + e.fr + ")", good: e.p, opts: four(e.p, W.map(x => x.p)) })) };
            return;
        }
        if (m === "cla") {
            const C = CLASSES.split(",").map(x => x.split(" "));
            quiz = { m, i: 0, n: 0, a: null, qs: mix(C).slice(0, 10).map(([w, c]) => { const e = all("w").find(x => x.pl === w); return { e: Object.assign(Object.assign({}, e), { pl: w + " " + c, fr: (e === null || e === void 0 ? void 0 : e.fr) || "" }), ask: w + " …", hint: "Quel mot de classe suit ce nom ?", good: c, opts: four(c, C.map(x => x[1])) }; }) };
            return;
        }
        if (m === "con") {
            const L = verbs();
            quiz = { m, i: 0, n: 0, a: null, qs: mix(L).slice(0, 10).map(e => { const p = Math.random() * 7 | 0, T = mix(TENSES)[0], [s, g] = conjE(e, T[0], p); const alt = TENSES.flatMap(t => [conjE(e, t[0], 0)[1], conjE(e, t[0], 6)[1]]).filter(x => x !== g); return { e: { id: "", pl: s + " " + g, fr: e.fr + ", " + T[1].toLowerCase() }, ask: s + " …", hint: e.pl + " (" + e.fr + "), " + T[1].toLowerCase() + ", « " + PERS[p][2] + " »", good: g, opts: four(g, alt) }; }) };
            return;
        }
        const W = all("w").filter(e => e.pl && e.fr && (m !== "ear" || e.au) && (m !== "gap" || /^[^\s?.]{3,}$/.test(e.pl)));
        const qs = mix(W).slice(0, 10).map(e => {
            var _a;
            if (m === "gap") {
                const pairs = ["bɓpm", "dɗtn", "yƴjw", "nñŋm", "kghs", "lrfs", "cjst", "aeio", "uoia"], ch = [...e.pl.toLowerCase()];
                const pos = mix(ch.map((c, i) => i).filter(i => pairs.some(p => p.includes(ch[i])))), sp = (_a = pos.find(i => "bɓdɗyƴñŋ".includes(ch[i]))) !== null && _a !== void 0 ? _a : pos[0], c = ch[sp];
                const set = pairs.find(p => p.includes(c));
                return { e, ask: ch.map((x, i) => i === sp ? "_" : x).join(""), hint: e.fr, good: c, opts: mix(set) };
            }
            const f = m === "fr" ? "fr" : "pl", seen = new Set([e[f]]), o = [e[f]];
            for (const x of [...mix(W.filter(x => x.t === e.t)), ...mix(W)])
                if (o.length < 4 && !seen.has(x[f])) {
                    seen.add(x[f]);
                    o.push(x[f]);
                }
            return { e, ask: m === "fr" ? e.pl : m === "pl" ? e.fr : "Quel mot entendez-vous ?", good: e[f], opts: mix(o) };
        });
        quiz = { m, qs, i: 0, n: 0, a: null };
    }
    function quizV() {
        const { qs, i, n, a, m } = quiz, q = qs[i];
        if (!q)
            return `<div class="card"><p class="big">${n}/${qs.length}</p><p>${n >= qs.length * .8 ? "Très bon résultat. Essayez un autre exercice." : "Refaites une série pour retenir ces mots."}</p><div class="row" style="margin-top:14px"><button class="go" data-a="quiz" data-v="${m}">Recommencer</button><button class="alt" data-a="quit">Autres exercices</button></div></div>`;
        return `<p>Question ${i + 1} sur ${qs.length}. Score : <b>${n}</b></p><div class="bar"><i style="width:${i / qs.length * 100}%"></i></div><div class="row"><h2 style="flex:1">${esc(q.ask)}</h2>${m === "pl" && a === null ? "" : spk(q.e)}</div>${q.hint ? `<p class="fr">${esc(q.hint)}</p>` : ""}
  <div class="opts">${q.opts.map(o => `<button data-a="pick" data-v="${esc(o)}" class="${a !== null ? o === q.good ? "ok" : o === a ? "no" : "" : ""}">${esc(o)}</button>`).join("")}</div>${a !== null ? SUIVI.corrige(m, q, a) + `<p style="margin-top:14px"><button class="go" data-a="next">Continuer</button></p>` : ""}<p style="margin-top:16px"><button class="alt" data-a="quit">Arrêter</button></p>`;
    }
    /* ---------- correction et ajout ---------- */
    let ed = null;
    function editor(id, k, keep) {
        if (id && (CORR === null || CORR === void 0 ? void 0 : CORR.on()))
            return CORR.editer(id);
        const e = id ? E(id) : { k, pl: "", fr: "", t: k === "s" ? S.lesson : k === "g" ? S.gt : S.theme || THEMES[0][0] };
        ed = { id, k: e.k, t: e.t };
        const T = ["t", "r", "d", "v", "m", "h"].includes(e.k);
        const L = (x) => (e.lines || []).map(l => l[x]).join("\n");
        $("dlg").innerHTML = `<h3>${id ? "Corriger" : "Ajouter"}</h3><label for="ePl">Pulaar${T ? " : titre" : ""}</label><input id="ePl" lang="ff" value="${esc(e.pl)}">
  <label for="eFr">Français${T ? " : titre" : ""}</label><input id="eFr" value="${esc(e.fr)}">
  ${e.k === "w" ? `<label for="eP">Pluriel (facultatif)</label><input id="eP" lang="ff" value="${esc(e.p)}"><label for="eT">Thème</label><select id="eT">${THEMES.map(t => `<option value="${t[0]}" ${t[0] === e.t ? "selected" : ""}>${t[1]}</option>`).join("")}</select>` : ""}
  ${e.k === "q" ? `<label for="eP">Réponse (pulaar : français)</label><input id="eP" lang="ff" value="${esc(e.p)}">` : ""}
  ${"th".includes(e.k) ? `<label for="eBy">${e.k === "h" ? "Auteur ou chanteur, avec son accord écrit" : "Raconté par (facultatif, avec son accord)"}</label><input id="eBy" value="${esc(e.by)}">` : ""}
  ${T ? `<label for="eLp">Texte pulaar : une phrase par ligne</label><textarea id="eLp" lang="ff" rows="7">${esc(L("pl"))}</textarea><label for="eLf">Texte français : les mêmes lignes</label><textarea id="eLf" rows="7">${esc(L("fr"))}</textarea>` : ""}
  <p class="row keys" style="margin-top:12px">${[..."ɓɗƴŋñƁƊƳ"].map(c => `<button type="button" data-a="key" data-v="${c}">${c}</button>`).join("")}</p>
  <div class="row" style="margin-top:18px"><button class="go" data-a="save">Enregistrer</button><button class="alt" data-a="close">Annuler</button>${id && !"luijnf".includes(e.k) ? '<button class="alt tag" data-a="del">Supprimer</button>' : ""}</div>`;
        for (const f in keep)
            if ($(f))
                $(f).value = keep[f];
        if (!$("dlg").open)
            $("dlg").showModal();
    }
    let last = null;
    document.addEventListener("focusin", e => { if (/^(INPUT|TEXTAREA)$/.test(e.target.tagName))
        last = e.target; });
    $("dlg").addEventListener("close", () => { ed = last = null; });
    /* ---------- actions ---------- */
    let target = "";
    const toHere = () => { const n = document.querySelector(".stop.now"); if (n)
        scrollTo(0, Math.max(0, n.getBoundingClientRect().top + scrollY - innerHeight * .45)); };
    const top0 = () => scrollTo(0, 0);
    const A = {
        regl() { $("dlg").close(); A.mo("reg"); },
        chercher() { A.tab("dict"); $("q").focus(); },
        entrer() { const n = $("hN").value.trim(), b = document.querySelector("[name=but]:checked").value; if (n) {
            KID.list.find(x => x.id === "").n = n;
            raw("kids", KID);
        } raw("but", b); raw("vu", 1); A.tab("home"); },
        cat(v) { S.tab = "tale"; S.tale = S.lesson = ""; S.cat = v; draw(); top0(); }, dgo(v) { A.tab("diine"); A.din(v); }, jgo(v) { A.tab("game"); A.jeu(v); }, retour() { window.retour(); },
        din(v) { QURAN.stop(); S.din = v; S.ds = ""; draw(); top0(); }, ds(v) { S.ds = v; S.dq = {}; draw(); top0(); },
        dq(v) { var _a; const i = v.indexOf("|"), k = v.slice(0, i); if ((_a = S.dq) === null || _a === void 0 ? void 0 : _a[k])
            return; S.dq = Object.assign(Object.assign({}, S.dq), { [k]: v.slice(i + 1) }); const Q = DIINE.find(x => x.id === S.din).Q; fx(S.dq[k] === Q[k][1][0] ? "ok" : "bad"); if (Q.every(([, o], j) => S.dq[j] === o[0])) {
            mark();
            if (cowFor("n-" + S.din)) {
                party();
                toast("Tout est juste. Vous avez gagné une vache !");
            }
        } draw(); },
        tab(v) { QURAN.stop(); S.cat = ""; S.din = S.ds = ""; LANG.home(); SUIVI === null || SUIVI === void 0 ? void 0 : SUIVI.home(); GAME === null || GAME === void 0 ? void 0 : GAME.stop(); beatStop(); S.page = 0; if (ser)
            A.serend(); S.tab = v; S.lesson = S.tale = S.sub = S.text = S.note = ""; quiz = tiles = L = null; draw(); top0(); },
        play, play1(v) { const e = E(v); toast(e.pl + " : " + e.fr); if (e.au)
            play(v); },
        pg(v) { const K = kids(E(S.tale)), i = Math.min(S.page || 0, K.length - 1) + +v; if (i >= K.length) {
            const w = cowFor("t-" + S.tale);
            mark();
            party();
            toast(w ? "Conte fini. Vous avez gagné une vache !" : "C'est fini.");
            S.page = 0;
            return A.tale("");
        } S.page = Math.max(0, i); draw(); const l = K[S.page]; if (l.au)
            play(l.id); },
        lst() { S.list = !S.list; draw(); }, lplay: v => playLong(v), lrec: v => recLong(v), limp(v) { target = v; $("fLong").value = ""; $("fLong").click(); },
        beat() { if (beat) {
            beatStop();
            return draw();
        } const K = kids(E(S.tale)); beat = { i: 0, b: 0, t: setInterval(() => { if (S.tab !== "tale" || !S.tale || !beat)
                return beatStop(); fx(beat.b % 4 ? "drum2" : "drum"); beat.b++; if (beat.b % 4 === 0) {
                beat.i++;
                if (beat.i >= K.length) {
                    beatStop();
                    cowFor("m-" + S.tale);
                    return draw();
                }
            } document.querySelectorAll(".rhy [data-l]").forEach((x, i) => x.classList.toggle("cur", i === beat.i)); }, 620) }; draw(); },
        day() { const { k, e } = dayItem(); store("day", today()); mark(); $("dlg").innerHTML = `<h3>${{ w: "Le mot du jour", q: "La devinette du jour", p: "Le proverbe du jour" }[k]}</h3>${k === "w" ? `<div class="field" style="border-radius:14px;margin-top:12px">${pic(e.id)}</div>` : hareSay(e.pl, k === "q" ? "Cherchez la réponse." : "")}<div class="pair" style="margin-top:14px"><div><b class="wd" lang="ff">${esc(e.pl)}</b><p class="fr">${esc(e.fr)}</p></div>${e.au ? ear(e, "xl") : ""}</div>${k === "q" ? `<details><summary>Voir la réponse</summary><b>${esc(e.p)}</b></details>` : ""}<p style="margin-top:16px"><button class="go" data-a="close">Fermer</button></p>`; draw(); $("dlg").showModal(); if (e.au)
            play(e.id); },
        night() { raw("nuit", raw("nuit") ? 0 : 1); look(); A.kids(); }, mute() { raw("mute", raw("mute") ? 0 : 1); if (!raw("mute"))
            fx("ok"); A.kids(); },
        all(v) { playAll(kids(E(v)).map(x => x.id)); },
        review() { newReview(); if (L.st.length < 2)
            return toast("Rien à réviser pour le moment."); S.tab = "play"; enter(); },
        calc(v) { newCalc(v); S.tab = "play"; enter(); },
        tr(v) { const l = all("l"), i = l.findIndex(e => e.id === v); L = { n: "tr", back: "trace", st: [...l.slice(i).map(e => ({ k: "trace", id: e.id, c: e.g })), { k: "end" }], i: 0, a: "", ok: false, miss: 0, bad: 0, pick: [], heard: {} }; S.tab = "play"; enter(); },
        trx() { TR === null || TR === void 0 ? void 0 : TR(); }, trs() { SHOW === null || SHOW === void 0 ? void 0 : SHOW(); },
        cj(i) { const v = verbs().find(e => e.id === S.verb) || verbs()[0], id = cid(v, S.tense, i), [a, b] = conjE(v, S.tense, i); BASE[id] = { id, k: "j", pl: b, fr: a + " … (" + v.fr + ", " + PERS[i][2] + ")" }; editor(id); },
        kids() { $("dlg").innerHTML = `<h3>Qui apprend ?</h3><p class="fr">Chacun garde ses leçons, ses scores et son cahier sur ce téléphone.</p><div style="margin:12px 0">${KID.list.map(x => `<div class="row" style="margin-bottom:12px;flex-wrap:wrap"><button class="alt ${x.id === KID.cur ? "on" : ""}" style="flex:1 1 100%;text-align:left;font-size:20px" data-a="kid" data-v="${esc(x.id)}">${esc(x.n)}</button><button class="alt" data-a="bilan" data-v="${esc(x.id)}">Bilan</button>${x.id ? `<button class="alt tag" data-a="kdel" data-v="${esc(x.id)}">Supprimer</button>` : ""}</div>`).join("")}</div><label for="kN">Ajouter un prénom</label><div class="row"><input id="kN" maxlength="24" autocomplete="off" style="flex:1"><button class="go" data-a="kadd">Ajouter</button></div><h3 style="margin-top:22px">Réglages</h3><div class="row" style="margin-top:8px"><button class="alt" data-a="regl">Taille des lettres et autres</button><button class="alt ${raw("nuit") ? "on" : ""}" data-a="night">Mode nuit : ${raw("nuit") ? "oui" : "non"}</button><button class="alt ${raw("mute") ? "" : "on"}" data-a="mute">Petits sons : ${raw("mute") ? "non" : "oui"}</button></div><p style="margin-top:16px"><button class="alt" data-a="close">Fermer</button></p>`; if (!$("dlg").open)
            $("dlg").showModal(); },
        kid(v) { KID.cur = v; raw("kids", KID); $("dlg").close(); A.tab("home"); },
        kadd() { const n = $("kN").value.trim(); if (!n)
            return toast("Écrivez un prénom."); const id = "e" + Date.now().toString(36); KID.list.push({ id, n }); A.kid(id); },
        kdel(v, b) { if (!b.dataset.sure) {
            b.dataset.sure = 1;
            b.textContent = "Toucher encore";
            return;
        } for (const k of ["steps", "parts", "herd", "jeux", "day", "streak", "best", "notes", "miss", "tr", "srs", "temps", "fait", "tests", "nomc", "lg", "quran"])
            try {
                localStorage.removeItem("jp-" + v + "-" + k);
            }
            catch (_a) { } KID.list = KID.list.filter(x => x.id !== v); if (KID.cur === v)
            KID.cur = ""; raw("kids", KID); draw(); A.kids(); },
        play1l(v) { newLesson(+v); S.tab = "play"; enter(); },
        nxt() { if (L.i < L.st.length - 1) {
            L.i++;
            enter();
        }
        else if (L.back)
            A.sub(L.back);
        else if (typeof L.n === "number" && L.p < L.of - 1)
            A.play1l(L.n);
        else if (L.n < STEPS.length - 1)
            A.play1l(L.n + 1);
        else if (L.back)
            A.sub(L.back);
        else
            A.tab("learn"); }, prev() { L.i--; enter(); },
        redo() { const q = store("parts") || {}; q[L.n] = L.p; store("parts", q); A.play1l(L.n); },
        vow1(v, b) { S.vow = v; const id = "y-" + GL.indexOf(b.dataset.c) + "-" + v; draw(); if (E(id).au)
            play(id); },
        img(v) { if (L.ok)
            return; const x = L.st[L.i]; L.a = v; L.ok = v === x.id; if (!L.ok) {
            L.bad++;
            L.miss++;
            learn(x.id, 1);
        }
        else if (!L.bad)
            learn(x.id); draw(); good(x.id, L.ok); },
        fst(v) { if (L.ok)
            return; const x = L.st[L.i]; L.a = v; L.ok = v === x.c; if (!L.ok) {
            L.bad++;
            L.miss++;
            learn(x.id, 1);
        }
        else if (!L.bad)
            learn(x.id); draw(); good(x.id, L.ok); },
        pr(v) { const x = L.st[L.i], t = v[0], id = v.slice(2); if (t === "w") {
            L.a = id;
            L.bad = 0;
            draw();
            if (E(id).au)
                play(id);
            return;
        } if (!L.a)
            return toast("Touchez d'abord un mot."); if (L.a === id) {
            L.pick.push(id);
            L.a = "";
            L.bad = 0;
            L.ok = L.pick.length === x.ids.length;
            draw();
            good(id, 1);
        }
        else {
            L.bad++;
            L.miss++;
            learn(L.a, 1);
            draw();
            playAll(["i-wrong"]);
        } },
        nb(v) { if (L.ok)
            return; const x = L.st[L.i]; L.a = v; L.ok = +v === x.n; if (!L.ok) {
            L.bad++;
            L.miss++;
        } draw(); fx(L.ok ? "ok" : "bad"); playAll([L.ok ? "i-right" : "i-wrong", L.ok && BASE["nombres-" + x.n] ? "nombres-" + x.n : ""]); },
        jn(v) { const x = L.st[L.i], P = pcs(x); if (L.ok)
            return; L.pick.push(+v); if (L.pick.length === P.length) {
            L.ok = L.pick.map(i => P[i]).join("") === P.join("");
            if (!L.ok) {
                L.bad++;
                L.miss++;
                L.pick = [];
                learn(x.id, 1);
            }
            else if (L.bad === 0)
                learn(x.id);
            draw();
            return good(x.id, L.ok);
        } draw(); },
        word(v) { const e = E(v); $("dlg").innerHTML = `${PIC[v] ? `<div class="field" style="border-radius:14px">${pic(v)}</div>` : ""}<div class="pair" style="margin-top:16px"><div><b class="wd xl" lang="ff" style="font-size:40px">${esc(e.pl)}</b><p class="fr">${esc(e.fr)}${e.p ? " · pluriel : <b lang='ff'>" + esc(e.p) + "</b>" : ""}</p></div>${e.au ? ear(e, "xl") : ""}</div>${one(e) ? parts(e.pl) : ""}${SUIVI.exHtml(e)}${LANG.mots(v)}<div class="row" style="margin-top:18px"><button class="go" data-a="close">Fermer</button><button class="alt" data-a="mohd" data-v="${esc(v)}">${two("Haal nde", "Prononcer")}</button>${admin ? `<button class="alt" data-a="edit" data-v="${esc(v)}">Corriger</button>` : ""}</div>`; $("dlg").showModal(); if (e.au)
            play(v); },
        sub(v) { if (v === "letters" && (L === null || L === void 0 ? void 0 : L.back) !== "letters")
            S.letter = ""; if (!v)
            return A.tab("learn"); S.tab = "read"; S.sub = v; S.text = S.note = ""; quiz = tiles = null; draw(); top0(); }, letter(v) { S.letter = v; draw(); top0(); if (v && E(v).au)
            play(v); }, lnav(v) { const l = all("l"), i = Math.max(0, l.findIndex(e => e.id === (S.letter || "l-0"))); A.letter(l[(i + +v + l.length) % l.length].id); },
        tr1(v) { S.letter = v; const e = E(v); L = { n: "tr", back: "letters", st: [{ k: "trace", id: v, c: e.g }], i: 0, a: "", ok: false, miss: 0, bad: 0, pick: [], heard: {} }; S.tab = "play"; enter(); },
        theme(v) { S.theme = v; draw(); }, lesson(v) { S.tab = "sci"; S.lesson = v; S.ans = ""; draw(); top0(); }, tale(v) { S.tab = "tale"; S.tale = v; S.page = 0; S.list = false; beatStop(); if (long)
            long.r.stop(); draw(); top0(); },
        ans(v) { if (!S.ans) {
            S.ans = v;
            const ok = v === LESSONS.find(x => x.id === S.lesson).q[1][0];
            fx(ok ? "ok" : "bad");
            if (ok) {
                SUIVI.fait("l-" + S.lesson);
                mark();
            }
            draw();
        } },
        quiz(v) { newQuiz(v); draw(); if (v === "ear")
            play(quiz.qs[0].e.id); }, quit() { quiz = tiles = null; draw(); },
        pick(v) { var _a; if (quiz.a !== null)
            return; quiz.a = v; const q = quiz.qs[quiz.i], w = ((_a = BASE[q.e.id]) === null || _a === void 0 ? void 0 : _a.k) === "w"; if (v === q.good) {
            quiz.n++;
            fx("ok");
            if (w)
                learn(q.e.id);
        }
        else {
            fx("bad");
            if (w && quiz.m !== "con")
                learn(q.e.id, 1);
        } draw(); },
        next() { var _a; quiz.i++; quiz.a = null; const q = quiz.qs[quiz.i]; if (!q && quiz.n > (((_a = store("best")) === null || _a === void 0 ? void 0 : _a.n) || 0))
            store("best", { n: quiz.n }); if (!q) {
            SUIVI.fait("x-" + quiz.m, quiz.n);
            mark();
        } draw(); if (q && quiz.m === "ear")
            play(q.e.id); },
        step(v, b) { if (b.closest(".card"))
            return move(+v); S.step = +v; const c = STEPS[S.step][1].split(" ")[0]; if (c && !isV(c))
            S.con = c; draw(); top0(); },
        con(v) { S.con = v; draw(); }, vow(v) { S.vow = v; const e = E("y-" + GL.indexOf(document.querySelector(".mix span").textContent) + "-" + v); draw(); if (e.au)
            play(e.id); },
        fin(v) { const d = new Set(store("steps") || []); d.add(+v); store("steps", [...d]); if (+v < STEPS.length - 1)
            A.step(+v + 1, $("nav"));
        else
            A.tab("home"); },
        tense(v) { S.tense = v; draw(); }, text(v) { S.text = v; if (v) {
            SUIVI.fait("r-" + v);
            mark();
        } draw(); top0(); },
        tiles(v) { newTiles(v); draw(); top0(); }, tile(v) { tiles.pick.push(+v); const q = tiles.qs[tiles.i]; if (tiles.pick.length === q.p.length)
            judge(tiles.pick.map(x => q.p[x]).join(tiles.m === "order" ? " " : ""));
        else
            draw(); },
        back() { tiles.pick.pop(); draw(); }, check() { const t = $("wr").value; if (!t.trim())
            return toast("Écrivez d'abord le mot."); tiles.txt = t; judge(t); }, tnext() { var _a; tiles.i++; tiles.pick = []; tiles.ok = null; tiles.txt = ""; draw(); if (tiles.m === "write")
            (_a = $("wr")) === null || _a === void 0 ? void 0 : _a.focus(); },
        note(v) { saveNote(); if (v === "new") {
            v = "n" + Date.now().toString(36);
            store("notes", [{ id: v, t: "", x: "" }, ...(store("notes") || [])]);
            if (!(store("notes") || []).length)
                return toast("Cet appareil ne permet pas de garder des textes.");
        } S.note = v; draw(); top0(); },
        ndel(v, b) { if (!b.dataset.sure) {
            b.dataset.sure = 1;
            b.textContent = "Toucher encore pour supprimer";
            return;
        } store("notes", store("notes").filter(x => x.id !== S.note)); S.note = ""; draw(); },
        async copy() { const t = [$("nT").value, $("nX").value].filter(Boolean).join("\n\n"); try {
            await navigator.clipboard.writeText(t);
            toast("Texte copié. Collez-le dans WhatsApp ou ailleurs.");
        }
        catch (_a) {
            $("nX").select();
            toast(document.execCommand("copy") ? "Texte copié." : "Copie impossible ici.");
        } },
        async ser() { let st; try {
            st = await navigator.mediaDevices.getUserMedia({ audio: true });
        }
        catch (_a) {
            return toast("Micro indisponible ici.");
        } ser = { list: serList(), i: 0, st, done: 0, fail: 0 }; serRec(); top0(); },
        async sernext() { if (!(ser === null || ser === void 0 ? void 0 : ser.r))
            return; await serNext(true); ser.i++; if (ser.i < ser.list.length)
            serRec();
        else
            A.serend(); },
        async serredo() { if (!(ser === null || ser === void 0 ? void 0 : ser.r))
            return; await serNext(false); serRec(); }, async serskip() { if (!(ser === null || ser === void 0 ? void 0 : ser.r))
            return; await serNext(false); ser.i++; if (ser.i < ser.list.length)
            serRec();
        else
            A.serend(); },
        async serend() { if (ser.r)
            await serNext(false); ser.st.getTracks().forEach(t => t.stop()); await ser.q; const { done, fail } = ser; ser = null; draw(); toast(done + " sons gardés." + (fail ? " " + fail + " à refaire." : "") + " Pensez à sauvegarder."); },
        async cjok(v) { var _a; const id = "jv-" + v + "-" + S.tense; save(id, { ok: ((_a = O[id]) === null || _a === void 0 ? void 0 : _a.ok) ? 0 : 1, k: "jv" }); },
        bilan(v) { var _a; const old = KID.cur; KID.cur = v; const n = kidName(), d = (store("steps") || []).length, t = (store("tr") || []).length, m = missed().map(i => E(i).pl), b = (_a = store("best")) === null || _a === void 0 ? void 0 : _a.n, k = store("streak"); KID.cur = old; const no = "alaa (aucun)", txt = `Ko ${n} janngi (bilan)\nJanndeeji gasɗi : ${d} e nder ${STEPS.length} (leçons finies)\nAlkule diidaaɗe : ${t} e nder ${all("l").length} (lettres tracées)\nPoɗɗe ɓurɗe : ${b ? b + "/10" : no} (meilleur score)\nÑalnde golle sakkitiinde : ${k ? k.d.split("-").reverse().join("/") : no} (dernier jour)\nKelme fuɗɗiteteeɗe : ${m.length ? m.join(", ") : no} (à revoir)`; $("dlg").innerHTML = `<h3>Bilan de ${esc(n)}</h3><textarea id="bil" readonly rows="8" style="margin-top:12px">${esc(txt)}</textarea><div class="row" style="margin-top:14px"><button class="go" data-a="bcopy">Copier</button><button class="alt" data-a="kids">Retour</button></div>`; },
        async bcopy() { const x = $("bil"); try {
            await navigator.clipboard.writeText(x.value);
            toast("Bilan copié. Collez-le dans WhatsApp.");
        }
        catch (_a) {
            x.select();
            toast(document.execCommand("copy") ? "Bilan copié." : "Copie impossible ici.");
        } },
        sec(v) { S.sec = v; S.cur = ""; draw(); }, only(v) { S.only = v; S.cur = ""; draw(); },
        rec: v => record(v), imp(v) { target = v; $("fSound").value = ""; $("fSound").click(); }, logo() { $("fLogo").value = ""; $("fLogo").click(); },
        valid(v) { save(v, { ok: E(v).ok ? 0 : 1 }); },
        edit: v => editor(v), add: (v, b) => { S.gt = b.dataset.t || ""; editor("", v); }, close() { $("dlg").close(); },
        key(c) { const f = (last === null || last === void 0 ? void 0 : last.isConnected) ? last : $("ePl") || $("wr") || $("nX"); if (!f)
            return; f.focus(); f.setRangeText(c, f.selectionStart, f.selectionEnd, "end"); f.dispatchEvent(new Event("input", { bubbles: true })); },
        async save() {
            const pl = $("ePl").value.trim(), fr = $("eFr").value.trim();
            if (!pl || !fr)
                return toast("Écrivez le pulaar et le français.");
            const p = { pl, fr, ok: 1, k: ed.k };
            if (ed.t)
                p.t = ed.t;
            if (ed.k === "q")
                p.p = $("eP").value.trim();
            if (ed.k === "w") {
                p.p = $("eP").value.trim();
                p.t = $("eT").value;
            }
            if (["t", "r", "d", "v", "m", "h"].includes(ed.k)) {
                if ("th".includes(ed.k))
                    p.by = $("eBy").value.trim();
                const a = $("eLp").value.replace(/\s+$/, "").split("\n"), b = $("eLf").value.replace(/\s+$/, "").split("\n");
                p.lines = Array.from({ length: Math.max(a.length, b.length) }, (_, i) => ({ pl: (a[i] || "").trim(), fr: (b[i] || "").trim() }));
            }
            if (await save(ed.id || ed.k + "-x" + Date.now().toString(36), p)) {
                $("dlg").close();
                toast("Enregistré.");
            }
        },
        async del(v, b) { if (!b.dataset.sure) {
            b.dataset.sure = 1;
            b.textContent = "Toucher encore pour supprimer";
            return;
        } if (await save(ed.id, { del: 1, k: ed.k })) {
            S.tale = S.text = "";
            $("dlg").close();
            draw();
        } }
    };
    LANG = initLangues({ E, all, kids, esc, two, pic, ico, til, app, store, draw: () => draw(), toast, play, fx, party, cowFor, mark, top0, SPK, norm, setTab(t) { A.tab(t); }, back0() { if (!S.org)
            return 0; A.tab("home"); return 1; } });
    Object.assign(A, LANG.A);
    GAME = initJeux({ line, all, one, mix, esc, pic, tint, E, store, playAll, fx, party, cowFor, draw: () => draw(), toast, hareSay });
    Object.assign(A, GAME.A);
    QURAN = initQuran({ draw: () => draw(), toast, esc, two, store, top0 });
    Object.assign(A, QURAN.A);
    {
        const d = $("dlg"), m = d.showModal.bind(d);
        d.showModal = () => { m(); d.scrollTop = 0; };
    } // ouvrir en haut, pas sur le bouton du bas
    SUIVI = initSuivi({ E, all, kids, esc, two, pic, ico, til, line, store, raw, draw: () => draw(), toast, play, fx, party, cowFor, mark, top0, SPK, norm, mix, one, parts, spk, syll, letters, kidName, streak, STEPS, conjE, verbs, newQuiz, mot, look: () => look(), logo: () => logo, stop() { turn++; player === null || player === void 0 ? void 0 : player.pause(); }, on: t => S.tab === t, org: () => S.tab, setTab(t) { A.tab(t); }, sub(v) { A.sub(v); }, quiz(v) { A.quiz(v); }, home() { A.tab(S.org ? "home" : "learn"); }, async sound(id) { if (!snd[id]) {
            const x = await db.doc("audio/" + id).get();
            if (!x.exists)
                throw 0;
            snd[id] = x.data().d;
        } return snd[id]; } });
    for (const k in SUIVI.A)
        if (A[k])
            throw Error("action double " + k);
    Object.assign(A, SUIVI.A);
    CORR = initCorr({ E, BASE, ids: () => [...order, ...Object.keys(O).filter(i => !BASE[i] && O[i].k)], all, kids, esc, two, raw, toast, draw: () => draw(), local: () => O, line });
    for (const k in CORR.A)
        if (A[k])
            throw Error("action double " + k);
    Object.assign(A, CORR.A);
    const look = () => { document.documentElement.classList.toggle("nuit", !!raw("nuit")); };
    look();
    setTimeout(() => { var _a; greet = false; (_a = document.querySelector(".gd")) === null || _a === void 0 ? void 0 : _a.remove(); }, 6000);
    function move(d) {
        const pool = POOL().filter(e => S.only === "son" ? !e.au && e.pl : S.only === "ok" ? !e.ok : true);
        if (pool.length) {
            S.cur = pool[(Math.max(0, pool.findIndex(e => e.id === S.cur)) + d + pool.length) % pool.length].id;
            draw();
        }
    }
    document.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (!b || b.disabled)
        return; const h = S.tab === "home", nv = b.closest("nav"); A[b.dataset.a](b.dataset.v, b); if (nv)
        S.org = 0;
    else if (h)
        S.org = 1; });
    document.addEventListener("keydown", e => { var _a, _b; if ((e.key === "Enter" || e.key === " ") && ((_b = (_a = e.target).matches) === null || _b === void 0 ? void 0 : _b.call(_a, "g[data-a]"))) {
        e.preventDefault();
        A[e.target.dataset.a](e.target.dataset.v, e.target);
    } });
    document.addEventListener("input", e => { if (e.target.id === "q") {
        S.q = e.target.value;
        $("res").innerHTML = results();
    } if (e.target.id === "nT" || e.target.id === "nX")
        saveNote(); });
    document.addEventListener("change", e => { if (e.target.id === "verb") {
        S.verb = e.target.value;
        draw();
    } });
    document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "wr")
        A.check(); });
    $("fSound").onchange = async (e) => { const f = e.target.files[0]; if (f)
        saveSound(target, await f.arrayBuffer()); };
    $("fLong").onchange = e => { const f = e.target.files[0]; if (f)
        saveLong(target, f); };
    $("fLogo").onchange = async (e) => {
        const f = e.target.files[0];
        if (!f || !db)
            return;
        try {
            const b = await createImageBitmap(f), c = document.createElement("canvas"), m = Math.min(b.width, b.height);
            c.width = c.height = 200;
            c.getContext("2d").drawImage(b, (b.width - m) / 2, (b.height - m) / 2, m, m, 0, 0, 200, 200);
            const d = c.toDataURL("image/jpeg", .85);
            await db.doc("settings/logo").set({ d });
            logo = d;
            draw();
            toast("Logo enregistré.");
        }
        catch (_a) {
            toast("Cette image n'a pas pu être utilisée.");
        }
    };
    /* ---------- affichage ---------- */
    const BADGE = `<svg id="badge" viewBox="0 0 100 100" role="img" aria-label="Brahim Mamadou Ly"><circle cx="50" cy="50" r="49" fill="#0b6e75"/><circle cx="50" cy="50" r="38" fill="#fff"/><path d="M36 24q28 13 0 26t0 26M54 24q-28 13 0 26t0 26" fill="none" stroke="#c9361f" stroke-width="4"/><path d="M62 74q-6-30 20-34q2 30-20 34z" fill="#2d6b3a"/></svg>`;
    function draw() {
        var _a;
        var _b;
        document.body.className = S.tab;
        $("logo").innerHTML = /^data:image\/jpeg;base64,[\w+/=]+$/.test(logo) ? `<img id="badge" src="${logo}" alt="Logo de Brahim Mamadou Ly">` : BADGE;
        $("studioBtn").hidden = !admin;
        const f = ((_a = document.activeElement) === null || _a === void 0 ? void 0 : _a.id) === "q";
        saveNote();
        const sx = [...document.querySelectorAll("#view .scroll")].map(x => x.scrollLeft), sy = scrollY, same = draw.t === S.tab;
        draw.t = S.tab;
        $("view").innerHTML = V[S.tab]();
        if (same && scrollY !== sy)
            scrollTo(0, sy);
        document.querySelectorAll("#view .scroll").forEach((x, i) => { x.scrollLeft = sx[i] || 0; });
        if (f && $("q")) {
            $("q").focus();
            $("q").setSelectionRange(S.q.length, S.q.length);
        }
        document.body.classList.toggle("full", S.tab === "game" && GAME.full());
        const on = { moi: "learn", read: "learn", note: "learn", dict: "learn", sci: "tale", natal: "tale", herd: "game" }[S.tab] || S.tab, W = { home: "", learn: "ja", diine: "di", tale: "pi", game: "fi", lang: "le" }[on] || "";
        if (W)
            document.body.classList.add("w-" + W);
        const NV = [["home", "House", "Galle", "Accueil"], ["learn", "GraduationCap", "Janngu", "Apprendre"], ["diine", "Mosque", "Diine", "Religion"], ["tale", "Campfire", "Pinal", "Culture"], ["game", "GameController", "Fijo", "Jeux"], ["lang", "Translate", "Ɗemɗe", "Langues"]], N = NV.find(x => x[0] === on), deep = !(["home", "learn", "studio"].includes(S.tab) || S.tab === "diine" && !S.din || S.tab === "tale" && !S.tale && !S.cat || S.tab === "game" && !GAME.on() || S.tab === "lang" && !LANG.deep());
        (_b = $("bk")).innerHTML || (_b.innerHTML = ico("rArrowLeft"));
        $("bk").hidden = !deep && S.tab !== "studio";
        $("logo").hidden = !$("bk").hidden;
        $("ti").innerHTML = S.tab === "home" || !N ? "Janngen Pulaar<small>Pulaar Fuuta Tooro</small>" : `<span lang="ff">${N[2]}</span><small>${N[3]}</small>`;
        if (S.tab === "play")
            setTrace();
        if (S.tab === "lang")
            LANG.after();
        if (S.tab === "moi")
            SUIVI.after();
        if (S.tab === "naamno" || S.tab === "natal")
            NAAMNO.after();
        $("nav").innerHTML = NV.map(([t, ic, p, f]) => `<button class="${on === t ? "on" : ""} ${{ learn: "w-ja", diine: "w-di", tale: "w-pi", game: "w-fi", lang: "w-le" }[t] || ""}" data-a="tab" data-v="${t}" ${on === t ? 'aria-current="page"' : ""}>${ico((on === t ? "f" : "r") + ic)}<span lang="ff">${p}</span><small>${f}</small></button>`).join("");
    }
    const FIELDS = ["ePl", "eFr", "eP", "eT", "eBy", "eLp", "eLf"];
    (_c = (_b = (_a = window.claude) === null || _a === void 0 ? void 0 : _a.hot) === null || _b === void 0 ? void 0 : _b.snapshot) === null || _c === void 0 ? void 0 : _c.call(_b, () => ({ S, ed, f: ed ? Object.fromEntries(FIELDS.filter($).map(i => [i, $(i).value])) : null }));
    const start = d => { if (d === null || d === void 0 ? void 0 : d.S)
        S = Object.assign(Object.assign({}, S), d.S); if (!V[S.tab] || S.tab === "play" || S.tab === "moi" || (S.tab === "read" && !R[S.sub]) || (S.tab === "sci" && !S.lesson))
        S.tab = "home"; if (!raw("vu") && !(d === null || d === void 0 ? void 0 : d.S) && !(store("steps") || []).length && S.tab === "home")
        S.tab = "hello"; draw(); if (d === null || d === void 0 ? void 0 : d.ed)
        editor(d.ed.id, d.ed.k, d.f);
    else if (S.tab === "home") {
        try {
            history.scrollRestoration = "manual";
        }
        catch (_a) { }
        if (KID.list.length > 1 && !(d === null || d === void 0 ? void 0 : d.S))
            A.kids();
    } };
    ((_e = (_d = window.claude) === null || _d === void 0 ? void 0 : _d.hot) === null || _e === void 0 ? void 0 : _e.ready) ? window.claude.hot.ready(start) : start((_g = (_f = window.claude) === null || _f === void 0 ? void 0 : _f.hot) === null || _g === void 0 ? void 0 : _g.data);
    window.retour = () => { if ($("dlg").open) {
        $("dlg").close();
        return 1;
    } if (S.tab === "lang" && LANG.back())
        return 1; if (S.tab === "moi")
        return SUIVI.back(); if (S.tab === "game" && GAME.on()) {
        S.org ? A.tab("home") : A.jeu("");
        return 1;
    } if (ser) {
        A.serend();
        return 1;
    } if ($("dlg").open) {
        $("dlg").close();
        return 1;
    } if (S.tab === "play" && (L === null || L === void 0 ? void 0 : L.back)) {
        A.sub(L.back);
        return 1;
    } if (S.tab === "read" && S.sub && (tiles || quiz)) {
        A.quit();
        return 1;
    } if (S.tab === "read" && S.sub === "letters" && S.letter) {
        A.letter("");
        return 1;
    } if (S.ds) {
        A.ds("");
        return 1;
    } if (S.din === "quran" && QURAN.back())
        return 1; if (S.din) {
        S.org ? A.tab("home") : A.din("");
        return 1;
    } if (S.tab === "sci" || S.tab === "natal") {
        A.cat("s");
        return 1;
    } if (S.tale) {
        A.tale("");
        return 1;
    } if (S.cat) {
        S.org ? A.tab("home") : A.cat("");
        return 1;
    } if (S.note) {
        A.note("");
        return 1;
    } if (["read", "note", "dict"].includes(S.tab) || S.tab === "play") {
        A.tab(S.org && S.tab !== "play" ? "home" : "learn");
        return 1;
    } if (S.tab === "herd") {
        A.tab("game");
        return 1;
    } if (S.tab !== "home" && S.tab !== "hello") {
        A.tab("home");
        return 1;
    } return 0; };
    (async () => {
        var _a;
        if (!((_a = window.claude) === null || _a === void 0 ? void 0 : _a.use))
            return;
        const [d, u] = await Promise.all([claude.use("db"), claude.use("user")]);
        db = d;
        admin = !!db && !!(await (u === null || u === void 0 ? void 0 : u.canEdit()));
        draw();
        if (!db)
            return;
        const late = setTimeout(() => toast("Les corrections et les sons tardent à charger."), 10000);
        db.collection("entries").onSnapshot(s => {
            if (!s.metadata.fromCache) {
                ready = true;
                clearTimeout(late);
            }
            O = Object.fromEntries(s.docs.map(x => [x.id, x.data()]));
            if (!rec && !ser && !long)
                draw();
        }, () => { clearTimeout(late); ready = false; toast("Les corrections et les sons ne sont pas disponibles."); });
        try {
            const l = await db.doc("settings/logo").get();
            if (l.exists) {
                logo = l.data().d;
                draw();
            }
        }
        catch (_b) { }
    })();
})();
