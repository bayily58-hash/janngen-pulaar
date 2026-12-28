// Version iPhone : installation sur l'écran d'accueil, sans connexion, et Coran gardé par le navigateur.
;
(function () {
    var _a;
    const HOTE = "https://everyayah.com/data/", TXT = { warsh: "https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/ara-quranwarsh.json", hafs: "https://api.alquran.cloud/v1/quran/quran-uthmani" };
    const z = n => String(n).padStart(3, "0"), cle = p => location.origin + "/quran/" + p, K = "jp-qprets";
    const coffre = () => caches.open("coran");
    const prets = () => { try {
        return JSON.parse(localStorage.getItem(K)) || {};
    }
    catch (_a) {
        return {};
    } };
    const garder = o => { try {
        localStorage.setItem(K, JSON.stringify(o));
    }
    catch (_a) { } };
    const dire = o => { var _a; return (_a = window.quranSuivi) === null || _a === void 0 ? void 0 : _a.call(window, o); }, pause = ms => new Promise(r => setTimeout(r, ms));
    let tour = 0, veille = null;
    async function prendre(url, p, min) {
        const c = await coffre();
        if (await c.match(cle(p)))
            return true;
        for (let i = 0; i < 3; i++) {
            try {
                const r = await fetch0(url);
                if (r.status === 404)
                    return false;
                if (!r.ok)
                    throw 0;
                const b = await r.blob();
                if (b.size < min)
                    throw 0;
                await c.put(cle(p), new Response(b, { headers: { "Content-Type": b.type || "application/octet-stream" } }));
                return true;
            }
            catch (_a) {
                await pause(700 * (i + 1));
            }
        }
        return false;
    }
    const fetch0 = window.fetch.bind(window);
    window.fetch = async (u, o) => typeof u === "string" && u.startsWith("/quran/") ? (await (await coffre()).match(location.origin + u)) || new Response("", { status: 404 }) : fetch0(u, o);
    window.JanngenAndroid = {
        iphone: true,
        quranPresentes: r => (prets()[r] || []).join(","),
        async quranSourate(r, s, n) {
            var _a, _b;
            const moi = ++tour, L = [...Array(n).keys()].map(i => i + 1).concat(0), t = n + 1;
            let f = 0, rate = 0;
            const un = async () => {
                while (L.length && moi === tour) {
                    const v = L.shift(), d = "voix/" + r + "/" + z(s) + "/";
                    const ok = await prendre(HOTE + r + "/" + (v ? z(s) + z(v) : "001001") + ".mp3", d + (v ? z(s) + z(v) : "bismilla") + ".mp3", 400).catch(() => false);
                    if (moi !== tour)
                        return;
                    if (!ok)
                        rate++;
                    const fin = ++f === t;
                    if (fin && !rate) {
                        const o = prets();
                        o[r] = [...new Set([...(o[r] || []), s])].sort((a, b) => a - b);
                        garder(o);
                    }
                    if (fin || f % 3 === 0)
                        dire({ t: "voix", rec: r, s, fait: f, total: t, rate, fin });
                }
            };
            (_b = (_a = navigator.storage) === null || _a === void 0 ? void 0 : _a.persist) === null || _b === void 0 ? void 0 : _b.call(_a).catch(() => { });
            for (let i = 0; i < 4; i++)
                un();
        },
        async quranTexte(q) { dire({ t: "texte", quel: q, ok: await prendre(TXT[q], "texte/" + q + ".json", 500000).catch(() => false) }); },
        async quranOublierTexte(q) { (await coffre()).delete(cle("texte/" + q + ".json")); },
        quranArreter() { tour++; },
        async quranSupprimer(r) { const o = prets(); delete o[r]; garder(o); const c = await coffre(); for (const k of await c.keys())
            if (k.url.startsWith(cle("voix/" + r + "/")))
                await c.delete(k); },
        // écoute directe par Internet quand la sourate n'est pas encore gardée
        direct: (r, s, n) => HOTE + r + "/" + (n ? z(s) + z(n) : "001001") + ".mp3",
        async ecranAllume(oui) { var _a; try {
            if (oui && !veille) {
                veille = await ((_a = navigator.wakeLock) === null || _a === void 0 ? void 0 : _a.request("screen"));
                veille === null || veille === void 0 ? void 0 : veille.addEventListener("release", () => veille = null);
            }
            else if (!oui) {
                await (veille === null || veille === void 0 ? void 0 : veille.release());
                veille = null;
            }
        }
        catch (_b) {
            veille = null;
        } }
    };
    // l'iPhone n'accepte un son que s'il a été « ouvert » par un toucher : un seul lecteur, ouvert une fois
    const S = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=", lecteurs = [];
    window.lecteur = src => { const a = window.lecteur.a; a.onended = a.onerror = a.onpause = null; a.src = src; return a; };
    window.lecteur.a = new Audio();
    window.lecteur.q = new Audio();
    lecteurs.push(window.lecteur.a, window.lecteur.q);
    addEventListener("click", () => { for (const a of lecteurs)
        if (!a.src) {
            a.src = S;
            a.play().catch(() => { });
        } }, { once: true, capture: true });
    if ((_a = navigator.serviceWorker) === null || _a === void 0 ? void 0 : _a.controller)
        navigator.serviceWorker.addEventListener("controllerchange", () => { if (scrollY < 9 && !document.getElementById("dlg").open)
            location.reload(); }, { once: true });
    if ("serviceWorker" in navigator)
        addEventListener("load", () => navigator.serviceWorker.register("sw.js").then(() => navigator.serviceWorker.ready).then(() => document.documentElement.dataset.pret = "1").catch(() => { }));
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;
    const installe = navigator.standalone || matchMedia("(display-mode:standalone)").matches;
    const autre = /FBAN|FBAV|Instagram|WhatsApp|TikTok|musical_ly|Line\//i.test(navigator.userAgent) || ios && !/Safari\//.test(navigator.userAgent);
    let vu = 0;
    try {
        vu = +localStorage.getItem("jp-installer") || 0;
    }
    catch (_b) { }
    const android = /Android/i.test(navigator.userAgent), APK = "Janngen_Pulaar.apk";
    if (android && !installe) {
        let invite = null;
        addEventListener("beforeinstallprompt", e => { var _a; e.preventDefault(); invite = e; (_a = document.getElementById("poseI")) === null || _a === void 0 ? void 0 : _a.removeAttribute("hidden"); });
        addEventListener("DOMContentLoaded", () => {
            var _a;
            const p = document.createElement("p");
            p.innerHTML = `<a class="apk" href="${APK}" download><b lang="ff">Ƴettu APK Android</b><small>Télécharger l'APK pour Android (1,2 Mo)</small></a>`;
            (_a = document.querySelector("footer")) === null || _a === void 0 ? void 0 : _a.prepend(p);
            if (Date.now() - vu < 3 * 864e5)
                return;
            const d = document.createElement("aside");
            d.id = "pose";
            d.setAttribute("aria-label", "Installer l'application");
            d.innerHTML = `<img src="icone-180.png" alt=""><div><b lang="ff">Waɗ kuutorgal ngal e telefoŋ maa</b><small>Installer l'application sur votre téléphone</small><div class="poseB"><a href="${APK}" download>Télécharger l'APK</a><button id="poseI" ${invite ? "" : "hidden"}>Installer sans APK</button></div><small>Après le téléchargement, ouvrez le fichier et acceptez l'installation. Les scores faits sur ce site ne passent pas dans l'APK.</small></div><button class="x" aria-label="Fermer">✕</button>`;
            const fin = () => { d.remove(); try {
                localStorage.setItem("jp-installer", Date.now());
            }
            catch (_a) { } };
            d.querySelector(".x").onclick = fin;
            d.querySelector("a").onclick = () => setTimeout(fin, 800);
            d.querySelector("#poseI").onclick = async () => { if (!invite)
                return; invite.prompt(); await invite.userChoice; invite = null; fin(); };
            document.body.append(d);
        });
    }
    if (ios && !installe && Date.now() - vu > 3 * 864e5)
        addEventListener("DOMContentLoaded", () => {
            const d = document.createElement("aside");
            d.id = "pose";
            d.setAttribute("aria-label", "Installer l'application");
            const p = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg>';
            d.innerHTML = `<img src="icone-180.png" alt=""><div><b lang="ff">Waɗ kuutorgal ngal e iPhone maa</b><small>Installer l'application sur votre iPhone</small><ol>${autre ? "<li>Ouvrez d'abord cette page dans <b>Safari</b>.</li>" : ""}<li>Touchez <b>Partager</b> ${p} (parfois rangé sous <b>•••</b>).</li><li>Choisissez <b>Sur l'écran d'accueil</b>, puis <b>Ajouter (en haut)</b>.</li></ol><small>Installez avant de commencer : les scores faits ici ne suivent pas toujours.</small></div><button class="x" aria-label="Fermer">✕</button>`;
            d.querySelector(".x").onclick = () => { d.remove(); try {
                localStorage.setItem("jp-installer", Date.now());
            }
            catch (_a) { } };
            document.body.append(d);
        });
})();
