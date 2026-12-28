// Gestes d'écriture : chaque lettre est une suite de traits, dans l'ordre et le sens de l'écriture.
// Repère : ligne de base y=100, haut des petites lettres y=40, haut des grandes y=0.
const GESTES = (() => {
    const bowlR = "M10 60Q20 40 36 40Q56 42 56 70T36 100Q18 100 10 84", bowlL = "M50 56Q40 40 26 40Q6 42 6 70T26 100Q42 100 50 84", arch = "M10 62Q20 40 34 40Q50 40 50 62V100";
    return {
        a: [bowlL, "M50 40V100"], b: ["M10 0V100", bowlR], "ɓ": ["M42 10Q34 -4 22 0Q10 4 10 26V100", bowlR], c: ["M52 52Q42 40 30 40Q6 42 6 70T30 100Q44 100 52 88"],
        d: [bowlL, "M50 0V100"], "ɗ": [bowlL, "M80 10Q74 -4 62 0Q50 4 50 26V100"], e: ["M8 68H52Q52 40 30 40Q6 42 6 70T32 100Q44 100 52 90"], f: ["M46 8Q40 -2 30 0Q20 4 20 22V100", "M4 42H40"],
        g: [bowlL, "M50 40V118Q48 138 28 138Q14 138 8 128"], h: ["M10 0V100", arch], i: ["M12 40V100", "M12 15V21"], j: ["M22 40V118Q20 136 4 134", "M22 15V21"],
        k: ["M10 0V100", "M46 40L12 72", "M22 64L50 100"], l: ["M12 0V100"], m: ["M8 40V100", "M8 60Q14 40 26 40Q38 40 38 60V100", "M38 60Q44 40 56 40Q68 40 68 60V100"],
        n: ["M10 40V100", arch], "ñ": ["M10 40V100", arch, "M12 22Q21 10 30 17T48 12"], "ŋ": ["M10 40V100", "M10 62Q20 40 34 40Q50 40 50 62V118Q48 136 32 134"], o: ["M30 40Q6 40 6 70T30 100T54 70T30 40"],
        p: ["M10 40V138", bowlR], r: ["M10 40V100", "M10 64Q18 40 40 42"], s: ["M48 50Q40 40 28 40Q10 40 10 54Q10 66 30 70T50 86Q50 100 28 100Q14 100 6 90"], t: ["M22 14V84Q22 100 36 100Q42 100 46 96", "M6 40H42"],
        u: ["M8 40V78Q8 100 26 100Q44 100 50 78", "M50 40V100"], w: ["M4 40L20 100L36 48L52 100L68 40"], y: ["M8 40L30 96", "M54 40L24 124Q18 138 4 134"], "ƴ": ["M8 40L30 96", "M74 46Q72 32 61 37Q54 41 50 52L24 124Q18 138 4 134"], "'": ["M14 4L8 28"]
    };
})();
SAY.push(["first", "Hol alkulal fuɗɗii?", "Par quelle lettre commence le mot ?"], ["pair", "Hawru helmere e natal.", "Reliez chaque mot à son image"], ["spell", "Winndu helmere nde.", "Écrivez le mot, lettre par lettre"]);
SAY.find(x => x[0] === "trace")[2] = "Suivez le trait avec le doigt, à partir du point";
// Explications en pulaar des règles (elles se corrigent et s'enregistrent dans le Studio)
const RULES = {
    o1: "ɓ wonaa b, ɗ wonaa d, ƴ wonaa y. Sawtooji ɗii ina ceerti.",
    o2: "So sawto oo juutii, winndu alkulal ngal laabi ɗiɗi: aa, ee, ii, oo, uu.",
    o3: "So alkulal ngal ina tiiɗi, winndu ngal laabi ɗiɗi.",
    o4: "E fuɗɗoode helmere: mb, nd, ng, nj. E nder helmere: mmb, nnd, nng, nnj.",
    o5: "Winndu ñ, wonaa gn. ŋ ina ummoo e daande.",
    o6: "Alkulal ' ina hollita dartagol seeɗa.",
    o7: "Ndaar yeruuji c, j e g. Pulaar alaa q, v, x, z.",
    o8: "Konngol ina fuɗɗoree alkulal mawngal, ina gasnee toɓɓere.",
    g1: "Gooto e keewɗi mbaawaa fotde. Janngu ɗiɗi ɗee fof.",
    g2: "Innde kala ina jogii helmere tokosere caggal mum.",
    g3: "Alkulal gadanal ina wayloo: f e p, h e k, s e c, w e b, r e d, y e g.",
    g4: "en: enen fof. min: aan a tawaaka heen.",
    g5: "Innde ina adoo, jom mum ina rewa heen.",
    g6: "ko ina hollita neɗɗo walla huunde.",
    g7: "Naamnal ina fuɗɗoree hol: hol mo, hol ko, hol to, hol no.",
    g8: "-aani: golle mbaɗaani. -ataa: golle mbaɗataa.",
    g9: "Innde ina adoo, limoore ina rewa heen. Yimɓe: ɗiɗo, tato.",
    g10: "Gollotooɗo ina adoo, golle ina ndewa, huunde ina sakkitoo.",
    g11: "Kelme ɗee ina adoo innde.",
    done: "Golle ɗee gasii.", now: "Golle ɗee ina njokki.", next: "Golle ɗee ngaraani tawo.", not: "Golle ɗee mbaɗaani.", never: "Golle ɗee mbaɗataa.",
    way: "So ko yimɓe heewɓe, alkulal gadanal ina wayloo: y wonta nj, h wonta k, s wonta c, f wonta p, w wonta mb."
};
MENUS.push(["bnext", "Yeeso", "Suivant"], ["bprev", "Caggal", "Avant"], ["bgo", "Jokku", "Continuer"], ["bstart", "Fuɗɗo", "Commencer"], ["brev", "Fuɗɗito", "Réviser"]);
