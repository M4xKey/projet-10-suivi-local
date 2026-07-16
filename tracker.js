/* ============================================================================
   TRACKER DE VISITES SANS COOKIES — projet 10, un fichier, zéro dépendance.
   ============================================================================
   Intégration sur le site d'un client (tout en bas du <body>) :

     <script src="https://ton-cdn/tracker.js"
             data-api="https://ton-backend.example.com"
             data-cle="lead_xxxxxxxx" defer></script>

   Ce qu'il fait : UNE requête par page vue, qui dit seulement « ce site a eu
   une visite aujourd'hui ». Ce qu'il ne fait PAS : pas de cookie, pas de
   fingerprint, pas d'IP stockée, pas de pages visitées — le backend n'enregistre
   qu'un compteur par jour. C'est ce qui permet de rester sans bannière RGPD.

   navigator.sendBeacon est utilisé quand disponible : la requête part même si
   le visiteur quitte la page immédiatement, sans ralentir le site.
   Le cœur (construction de la requête) est exposé pour les tests node.
   ========================================================================= */
(function () {
  "use strict";

  /** Construit l'URL et les options de la requête beacon. Pur, testable. */
  function construireRequete(config) {
    if (!config.api || !config.cle) return null;
    // La clé passe en query : sendBeacon ne permet pas d'en-têtes personnalisés.
    return {
      url: config.api.replace(/\/$/, "") + "/stats/vue?cle=" + encodeURIComponent(config.cle),
      corps: "{}",
    };
  }

  // --------------------------------------------------------------------------
  // Partie navigateur (ignorée par les tests node)
  // --------------------------------------------------------------------------
  if (typeof document !== "undefined" && document.currentScript) {
    var script = document.currentScript;
    var requete = construireRequete({
      api: script.getAttribute("data-api") || "",
      cle: script.getAttribute("data-cle") || "",
    });

    if (requete) {
      // Ne pas compter les robots d'indexation évidents
      var estRobot = /bot|crawl|spider|preview/i.test(navigator.userAgent);
      if (!estRobot) {
        if (navigator.sendBeacon) {
          navigator.sendBeacon(requete.url, requete.corps);
        } else {
          fetch(requete.url, { method: "POST", body: requete.corps, keepalive: true }).catch(function () {});
        }
      }
    } else {
      console.warn("[tracker] data-api et data-cle sont requis");
    }
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { construireRequete };
  }
})();
