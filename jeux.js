// Jeux : memory, mot caché, course, duel. Utilise les fonctions de app.js passées par initJeux.
function initJeux(X) {
    const { all, one, mix, esc, pic, tint, E, store, playAll, fx, party, cowFor, draw, toast, hareSay } = X;
    let g = null, tick = null;
    const W = () => all("w").filter(e => PIC[e.id] && one(e) && !/^nombres|corps-(cou|corps|dos)|maison-maison/.test(e.id));
    const stop = () => { clearInterval(tick); tick = null; g = null; };
    const best = (k, v, low) => { const b = store("jeux") || {}; if (b[k] === undefined || (low ? v < b[k] : v > b[k])) {
        b[k] = v;
        store("jeux", b);
        return true;
    } return false; };
    const bs = k => (store("jeux") || {})[k];
    const three = (e, L) => mix([e, ...mix(L.filter(x => x.id !== e.id && x.id.split("-")[0] !== e.id.split("-")[0])).slice(0, 2)]);
    const LET = "abcdefghijklmnoprstuwyɓɗƴŋñ";
    function newGrid() {
        const N = 8, words = [], G = Array.from({ length: N }, () => Array(N).fill(""));
        for (const e of mix(W().filter(e => { const l = e.pl.length; return l > 3 && l < 8 && !e.pl.includes("'"); }))) {
            if (words.length === 5)
                break;
            const w = [...e.pl.toLowerCase()];
            for (let t = 0; t < 40; t++) {
                const h = Math.random() < .5, r = Math.random() * (h ? N : N - w.length + 1) | 0, c = Math.random() * (h ? N - w.length + 1 : N) | 0, at = i => h ? [r, c + i] : [r + i, c];
                if (w.every((x, i) => { const [a, b] = at(i); return !G[a][b] || G[a][b] === x; })) {
                    w.forEach((x, i) => { const [a, b] = at(i); G[a][b] = x; });
                    words.push({ id: e.id, w: w.join(""), cells: w.map((_, i) => at(i).join(",")) });
                    break;
                }
            }
        }
        for (const r of G)
            r.forEach((x, i) => { if (!x)
                r[i] = LET[Math.random() * LET.length | 0]; });
        return { k: "cache", G, words, found: [], from: null };
    }
    const start = {
        memo() { const s = mix(W()).slice(0, 6), seen = new Set(); return { k: "memo", cards: mix(s.flatMap(e => [{ id: e.id, t: "i" }, { id: e.id, t: "w" }])), open: [], ok: [], n: 0, seen }; },
        cache: newGrid,
        course() { const L = W(), q = () => { const e = L[Math.random() * L.length | 0]; return { id: e.id, o: three(e, L).map(x => x.id) }; }; tick = setInterval(() => { if (!g || g.k !== "course")
            return stop(); g.t--; const el = document.getElementById("chrono"); if (el)
            el.textContent = g.t + " s"; if (g.t <= 0) {
            clearInterval(tick);
            tick = null;
            g.end = true;
            g.rec = best("course", g.n);
            fx("win");
            if (g.n >= 10)
                cowFor("jeu-course");
            draw();
        } }, 1000); return { k: "course", t: 60, n: 0, q, cur: q(), bad: "" }; },
        duel() { const L = W(), q = () => { const e = L[Math.random() * L.length | 0]; return { id: e.id, o: three(e, L).map(x => x.id) }; }; return { k: "duel", s: [0, 0], lock: [0, 0], q, cur: q(), win: -1 }; }
    };
    const NAMES = { memo: ["Memory", "Retrouvez chaque mot et son image", "animaux-singe"], cache: ["Mot caché", "Cherchez 5 mots dans la grille", "corps-oeil"], course: ["Course", "Le plus de mots en 60 secondes", "animaux-cheval"], duel: ["Duel", "Deux joueurs, un seul téléphone", "famille-jumeaux"] };
    const rec = { memo: v => "Record : " + v + " essais", cache: v => v + " grilles finies", course: v => "Record : " + v + " mots", duel: () => "" };
    const head = (t, r = "") => `<div class="row" style="margin-bottom:12px"><h2 style="flex:1;font-size:25px">${t}</h2><b style="font-size:20px">${r}</b></div>`;
    const won = (t, k) => `<div class="fin" style="margin-top:20px">${hare("win")}<h2>${t}</h2><button class="go" data-a="jeu" data-v="${k}">Rejouer</button><button class="alt" data-a="jeu" data-v="">Autres jeux</button></div>`;
    const view = {
        memo() { const d = g.ok.length === 6; if (d)
            return head("Memory") + won("Gagné en " + g.n + " essais", "memo"); return head("Memory", g.n + " essais") + `<div class="memo" lang="ff">${g.cards.map((c, i) => { const o = g.open.includes(i) || g.ok.includes(c.id); return `<button class="${o ? "o " + tint(i) : ""} ${g.ok.includes(c.id) ? "k" : ""}" data-a="mm" data-v="${i}" aria-label="Carte ${i + 1}">${o ? c.t === "i" ? pic(c.id) : `<b>${esc(E(c.id).pl)}</b>` : '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M4 26Q12 18 20 26T36 26M4 16Q12 8 20 16T36 16" fill="none" stroke="#7fd0d0" stroke-width="4" stroke-linecap="round"/></svg>'}</button>`; }).join("")}</div>`; },
        cache() { if (g.found.length === g.words.length)
            return head("Mot caché") + won("Tous les mots sont trouvés", "cache"); const hit = new Set(g.words.filter(w => g.found.includes(w.id)).flatMap(w => w.cells)); return head("Mot caché", g.found.length + "/" + g.words.length) + `<p class="fr">Touchez la première lettre du mot, puis la dernière.</p><div class="gr" lang="ff">${g.G.map((r, a) => r.map((x, b) => { const k = a + "," + b; return `<button class="${hit.has(k) ? "hit" : g.from === k ? "from" : ""}" data-a="gc" data-v="${k}">${x}</button>`; }).join("")).join("")}</div><div class="five">${g.words.map((w, i) => `<div class="${tint(i)} ${g.found.includes(w.id) ? "done" : ""}">${pic(w.id)}<b lang="ff">${esc(w.w)}</b></div>`).join("")}</div>`; },
        course() { if (g.end)
            return head("Course") + won(g.n + " mots justes" + (g.rec ? ", nouveau record" : ""), "course"); const c = g.cur; return head("Course", `<span id="chrono">${g.t} s</span>`) + `<p style="font-size:20px">Score : <b>${g.n}</b></p><div class="field" style="border-radius:18px;margin:12px 0">${pic(c.id)}</div><div class="wds bd" lang="ff">${c.o.map(i => `<button class="${g.bad === i ? "nope" : ""}" data-a="cr" data-v="${i}">${esc(E(i).pl)}</button>`).join("")}</div>`; },
        duel() { if (g.win >= 0)
            return head("Duel") + won("Le joueur " + (g.win ? "du bas" : "du haut") + " gagne", "duel"); const side = p => `<div class="side ${p ? "" : "flip"}"><p>Score : <b>${g.s[p]}</b> sur 5</p><div class="wds" lang="ff">${g.cur.o.map(i => `<button data-a="du" data-v="${p}:${i}" ${g.lock[p] ? "disabled" : ""}>${esc(E(i).pl)}</button>`).join("")}</div></div>`; return `<div class="duel">${side(0)}<div class="mid2"><button class="alt" data-a="jeu" data-v="">Quitter</button>${pic(g.cur.id)}</div>${side(1)}</div>`; }
    };
    return {
        on: () => !!g, stop, full: () => (g === null || g === void 0 ? void 0 : g.k) === "duel" && g.win < 0,
        html: () => g ? view[g.k]() : `<div class="lst w-fi">${[["memo", "Cards", "Natal e helmere"], ["cache", "GridNine", "Helmere suuɗiinde"], ["course", "Timer", "Dogdu"], ["duel", "UsersThree", "Hirondiral"]].map(([k, ic, p]) => X.line("jeu", k, ic, p, bs(k) !== undefined ? rec[k](bs(k)) : NAMES[k][0] + ". " + NAMES[k][1])).join("")}</div><section class="blk w-fi"><div class="hd"><h2><span lang="ff">Ekkaade</span> <small>S'entraîner</small></h2></div><div class="lst">${X.line("sub", "ex", "Exam", "Ekkorɗe", "Exercices de dix questions")}${X.line("tab", "herd", "Cow", "Coggal am", "Mon troupeau : les vaches gagnées")}</div></section>`,
        A: {
            jeu(v) { stop(); if (v)
                g = start[v](); draw(); scrollTo(0, 0); },
            mm(v) { const i = +v, c = g.cards[i]; if (g.open.length === 2 || g.open.includes(i) || g.ok.includes(c.id))
                return; g.open.push(i); draw(); if (c.t === "w")
                playAll([c.id]); if (g.open.length < 2)
                return; g.n++; const [a, b] = g.open.map(j => g.cards[j]), me = g; if (a.id === b.id) {
                g.ok.push(a.id);
                g.open = [];
                fx("ok");
                playAll([a.id]);
                if (g.ok.length === 6) {
                    best("memo", g.n, true);
                    cowFor("jeu-memo");
                    party();
                }
                draw();
            }
            else
                setTimeout(() => { if (g === me) {
                    g.open = [];
                    draw();
                } }, 1100); },
            gc(k) { if (!g.from) {
                g.from = k;
                return draw();
            } const f = g.from; g.from = null; if (f === k)
                return draw(); const w = g.words.find(w => !g.found.includes(w.id) && ((w.cells[0] === f && w.cells[w.cells.length - 1] === k) || (w.cells[0] === k && w.cells[w.cells.length - 1] === f))); if (w) {
                g.found.push(w.id);
                fx("ok");
                playAll([w.id]);
                if (g.found.length === g.words.length) {
                    best("cache", (bs("cache") || 0) + 1);
                    cowFor("jeu-cache");
                    party();
                }
            }
            else
                fx("bad"); draw(); },
            cr(v) { if (g.end)
                return; if (v === g.cur.id) {
                g.n++;
                g.bad = "";
                g.cur = g.q();
                fx("ok");
            }
            else {
                g.bad = v;
                g.t = Math.max(1, g.t - 2);
                fx("bad");
            } draw(); },
            du(v) { const p = +v[0], id = v.slice(2); if (g.lock[p])
                return; if (id === g.cur.id) {
                g.s[p]++;
                fx("ok");
                g.lock = [0, 0];
                if (g.s[p] >= 5) {
                    g.win = p;
                    party();
                }
                else
                    g.cur = g.q();
            }
            else {
                g.lock[p] = 1;
                fx("bad");
                if (g.lock[0] && g.lock[1]) {
                    g.lock = [0, 0];
                    g.cur = g.q();
                }
            } draw(); }
        }
    };
}
