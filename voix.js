// Compare deux enregistrements d'un même mot : timbre (MFCC) aligné dans le temps (DTW).
const VOIX = (() => {
    const FS = 10000, N = 256, H = 100, M = 24, C = 13;
    const mel = f => 2595 * Math.log10(1 + f / 700), inv = m => 700 * (10 ** (m / 2595) - 1);
    const win = Float64Array.from({ length: N }, (_, i) => .54 - .46 * Math.cos(2 * Math.PI * i / (N - 1)));
    const mkBank = al => { const a = mel(120), b = mel(4600), p = Array.from({ length: M + 2 }, (_, i) => inv(a + (b - a) * i / (M + 1)) * al * N / FS); return Array.from({ length: M }, (_, k) => Array.from({ length: N / 2 + 1 }, (_, i) => i > p[k] && i < p[k + 2] ? i <= p[k + 1] ? (i - p[k]) / (p[k + 1] - p[k]) : (p[k + 2] - i) / (p[k + 2] - p[k + 1]) : 0)); };
    // trois tailles de voix (homme, femme, enfant) : on garde la plus proche
    const BK = {}, bk = al => BK[al] || (BK[al] = mkBank(al));
    function fft(re, im) { const n = re.length; for (let i = 1, j = 0; i < n; i++) {
        let b = n >> 1;
        for (; j & b; b >>= 1)
            j ^= b;
        j ^= b;
        if (i < j) {
            [re[i], re[j]] = [re[j], re[i]];
        }
    } for (let l = 2; l <= n; l <<= 1) {
        const w = -2 * Math.PI / l;
        for (let i = 0; i < n; i += l)
            for (let k = 0; k < l / 2; k++) {
                const c = Math.cos(w * k), s = Math.sin(w * k), a = i + k, b = a + l / 2, x = re[b] * c - im[b] * s, y = re[b] * s + im[b] * c;
                re[b] = re[a] - x;
                im[b] = im[a] - y;
                re[a] += x;
                im[a] += y;
            }
    } }
    function resample(d, sr) { if (sr === FS)
        return d; const r = sr / FS, n = Math.floor(d.length / r), o = new Float32Array(n), w = Math.max(1, Math.round(r)); for (let i = 0; i < n; i++) {
        const c = Math.floor(i * r);
        let s = 0, k = 0;
        for (let j = 0; j < w && c + j < d.length; j++) {
            s += d[c + j];
            k++;
        }
        o[i] = s / k;
    } return o; }
    // garde la partie parlée ; renvoie null si presque rien n'est entendu
    function trim(x) { const F = 100, n = Math.floor(x.length / F), e = []; for (let i = 0; i < n; i++) {
        let s = 0;
        for (let j = 0; j < F; j++)
            s += x[i * F + j] ** 2;
        e.push(Math.sqrt(s / F));
    } const s = [...e].sort((a, b) => a - b), top = s[Math.floor(n * .97)] || 0, low = s[Math.floor(n * .1)] || 0; if (top < .006)
        return null; const th = Math.max(top * .09, Math.min(low * 2.2, top * .3)), on = e.map(v => v > th); let a = on.indexOf(true), b = on.lastIndexOf(true); if (a < 0 || b - a < 12)
        return null; return x.subarray(Math.max(0, a - 2) * F, Math.min(n, b + 3) * F); }
    function feat(d, sr, al = 1) {
        const bank = bk(al);
        const x0 = trim(resample(d, sr));
        if (!x0)
            return null;
        const T = Math.floor((x0.length - N) / H) + 1;
        if (T < 10)
            return null;
        const F = [];
        for (let t = 0; t < T; t++) {
            const re = new Float64Array(N), im = new Float64Array(N);
            for (let i = 0; i < N; i++)
                re[i] = (x0[t * H + i] - .95 * (x0[t * H + i - 1] || 0)) * win[i];
            fft(re, im);
            const P = Array.from({ length: N / 2 + 1 }, (_, i) => re[i] ** 2 + im[i] ** 2), L = bank.map(b => Math.log(b.reduce((s, w, i) => s + w * P[i], 0) + 1e-7));
            F.push(Array.from({ length: C }, (_, k) => L.reduce((s, v, m) => s + v * Math.cos(Math.PI * k * (m + .5) / M), 0) * (k ? 1 + 5 * Math.sin(Math.PI * k / 22) : 1)));
        }
        const mu = Array(C).fill(0), sd = Array(C).fill(0);
        for (const f of F)
            f.forEach((v, i) => mu[i] += v / T);
        for (const f of F)
            f.forEach((v, i) => sd[i] += (v - mu[i]) ** 2 / T);
        const G = F.map(f => f.map((v, i) => (v - mu[i]) / Math.sqrt(sd[i] + 1)));
        return G.map((f, t) => { const a = G[Math.max(0, t - 2)], b = G[Math.min(T - 1, t + 2)]; return [...f.map((v, i) => i ? v : v * .7), ...f.map((_, i) => (b[i] - a[i]) * .8)]; });
    }
    function dtw(A, B) { const n = A.length, m = B.length, W = Math.max(Math.abs(n - m) + 5, Math.round(Math.max(n, m) * .3)); let p = new Float64Array(m + 1).fill(Infinity); p[0] = 0; for (let i = 1; i <= n; i++) {
        const c = new Float64Array(m + 1).fill(Infinity), k = i * m / n;
        for (let j = Math.max(1, Math.floor(k - W)); j <= Math.min(m, Math.ceil(k + W)); j++) {
            let s = 0;
            const a = A[i - 1], b = B[j - 1];
            for (let q = 0; q < a.length; q++)
                s += (a[q] - b[q]) ** 2;
            const d = Math.sqrt(s);
            c[j] = Math.min(p[j] + d, c[j - 1] + d, p[j - 1] + 2 * d);
        }
        p = c;
    } return p[m] / (n + m); }
    return { feat, feats(d, sr) { const a = feat(d, sr); return a && [a, feat(d, sr, .84), feat(d, sr, .92), feat(d, sr, 1.08)]; }, best(A, b) { return Math.min(...A.map(a => this.dist(a, b))); }, dist(a, b) { return dtw(a, b) * (1 + .35 * Math.abs(Math.log(a.length / b.length))); } };
})();
if (typeof module !== "undefined")
    module.exports = VOIX;
