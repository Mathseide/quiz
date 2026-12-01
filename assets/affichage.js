/* =====================================================================
   Choix d'affichage « Noir et blanc / Couleur » des applis (Supports et aides)
   - Apparaît si l'adresse contient « ?nb » (liens des pages S5ma6FRA et S3FR1)
     ou si la page porte <html data-choix-affichage="toujours"> (applis S5ma6FRA).
   - Par défaut : noir et blanc. Le choix est mémorisé sur l'appareil
     (le même pour toutes les applis du site).
   - Classe « nb » ou « couleur » sur <html> :
       applis en couleur  → html.nb : filtre niveaux de gris ;
       applis noir et blanc → html.couleur : thème couleur défini dans l'appli.
   ===================================================================== */
(function () {
  var racine = document.documentElement;
  var actif = racine.getAttribute("data-choix-affichage") === "toujours" || /[?&]nb(=|&|$)/.test(location.search);
  if (!actif) return;
  var CLE = "affichage-noir-et-blanc", nb = true;
  try { var v = localStorage.getItem(CLE); if (v !== null) nb = v === "1"; } catch (e) {}
  function appliquer() {
    racine.classList.toggle("nb", nb);
    racine.classList.toggle("couleur", !nb);
  }
  appliquer();
  var css = document.createElement("style");
  css.textContent =
    "html.nb[data-filtre-nb]{filter:grayscale(1) contrast(1.1)}" +
    "#choixAffichage{position:fixed;right:10px;bottom:10px;z-index:9999;background:#fff;color:#000;border:2px solid #000;border-radius:22px;" +
    "padding:7px 14px;font:600 15px -apple-system,'Segoe UI',Helvetica,Arial,sans-serif;display:flex;align-items:center;gap:8px;" +
    "box-shadow:0 2px 8px rgba(0,0,0,.25);cursor:pointer;user-select:none;-webkit-user-select:none}" +
    "#choixAffichage input{width:20px;height:20px;margin:0;accent-color:#000;cursor:pointer}";
  document.head.appendChild(css);
  function poser() {
    if (document.getElementById("choixAffichage")) return;
    var l = document.createElement("label");
    l.id = "choixAffichage";
    l.innerHTML = '<input type="checkbox"' + (nb ? " checked" : "") + '> Noir et blanc';
    l.querySelector("input").addEventListener("change", function (e) {
      nb = e.target.checked;
      try { localStorage.setItem(CLE, nb ? "1" : "0"); } catch (err) {}
      appliquer();
    });
    document.body.appendChild(l);
  }
  if (document.body) poser(); else document.addEventListener("DOMContentLoaded", poser);
})();
