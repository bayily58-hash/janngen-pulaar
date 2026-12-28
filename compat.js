// Anciens iPhones : fonctions manquantes, et message lisible si l'application ne s'ouvre pas. Écrit en ancien JavaScript exprès.
(function () {
  function def(o, n, f) { if (o && !o[n]) Object.defineProperty(o, n, {value:f, writable:true, configurable:true}); }
  if (typeof globalThis === "undefined") window.globalThis = window;
  def(Object, "hasOwn", function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); });
  def(Object, "fromEntries", function (it) { var o = {}; Array.from(it).forEach(function (e) { o[e[0]] = e[1]; }); return o; });
  function at(i) { i = Math.trunc(i) || 0; if (i < 0) i += this.length; return this[i]; }
  def(Array.prototype, "at", at); def(String.prototype, "at", at);
  def(Array.prototype, "flat", function (d) { d = d === undefined ? 1 : d; return this.reduce(function (a, x) { return a.concat(Array.isArray(x) && d > 1 ? x.flat(d - 1) : x); }, []); });
  def(Array.prototype, "flatMap", function (f, t) { return this.map(f, t).flat(); });
  def(Array.prototype, "findLast", function (f) { for (var i = this.length - 1; i >= 0; i--) if (f(this[i], i, this)) return this[i]; });
  def(String.prototype, "replaceAll", function (a, b) { return a instanceof RegExp ? this.replace(a, b) : this.split(a).join(typeof b === "function" ? b(a) : b); });
  def(String.prototype, "matchAll", function (r) { var L = [], m; r = new RegExp(r.source, r.flags); while ((m = r.exec(this))) { L.push(m); if (m[0] === "") r.lastIndex++; } return L[Symbol.iterator](); });
  def(Promise, "allSettled", function (L) { return Promise.all(Array.from(L).map(function (p) { return Promise.resolve(p).then(function (v) { return {status:"fulfilled", value:v}; }, function (e) { return {status:"rejected", reason:e}; }); })); });
  if (window.Blob) {
    def(Blob.prototype, "arrayBuffer", function () { return new Response(this).arrayBuffer(); });
    def(Blob.prototype, "text", function () { return new Response(this).text(); });
  }
  if (window.Element) def(Element.prototype, "replaceChildren", function () { this.innerHTML = ""; this.append.apply(this, arguments); });
  if (!window.OfflineAudioContext && window.webkitOfflineAudioContext) window.OfflineAudioContext = window.webkitOfflineAudioContext;
  if (!window.AudioContext && window.webkitAudioContext) window.AudioContext = window.webkitAudioContext;
  // fenêtre <dialog> avant iOS 15.4
  var d = document.getElementById("dlg");
  if (d && !d.showModal) {
    document.documentElement.classList.add("vieux");
    Object.defineProperty(d, "open", {get:function () { return d.hasAttribute("open"); }, set:function (v) { v ? d.setAttribute("open", "") : d.removeAttribute("open"); }});
    d.showModal = d.show = function () { d.setAttribute("open", ""); };
    d.close = function () { if (!d.open) return; d.removeAttribute("open"); d.dispatchEvent(new Event("close")); };
  }
  var fautes = [];
  window.addEventListener("error", function (e) { if (e.message) fautes.push(e.message + " (" + String(e.filename || "").split("/").pop() + ":" + (e.lineno || 0) + ")"); });
  function verifie() {
    var v = document.getElementById("view"); if (!v || !v.querySelector("#attente")) return;
    v.innerHTML = "<h2>L'application ne s'est pas ouverte</h2><p style='margin:12px 0'>Fermez cette page et rouvrez-la avec Internet. Si le problème continue, envoyez une capture de cet écran au 41970894 (WhatsApp).</p><p><button class='go' onclick='location.reload()'>Recommencer</button></p><p id='faute' style='margin-top:18px;font-size:14px;overflow-wrap:anywhere'></p>";
    document.getElementById("faute").textContent = (fautes.slice(0, 3).join(" | ") || "Aucune erreur signalée.") + " | " + navigator.userAgent;
  }
  window.addEventListener("load", function () { setTimeout(verifie, 2500); });
})();
