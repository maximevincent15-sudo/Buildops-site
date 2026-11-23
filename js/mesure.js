/* Mesure d'audience du site (PostHog, région UE).
   - Aucun cookie ni stockage dans le navigateur (persistence « memory ») :
     les visiteurs ne sont pas suivis d'une page ou d'un jour à l'autre.
   - Pages vues et clics sur les liens et boutons (pas de saisie de formulaire,
     pas d'enregistrement de session).
   - Les envois passent par /relais (même domaine) ; la bibliothèque est servie
     par le site (/js/vendor, version figée) ; l'adresse IP n'est pas conservée.
   - Chargée après l'affichage de la page, pour ne pas la ralentir. */
(function () {
  // Clé publique du projet PostHog (phc_…), publique par conception.
  var CLE = 'phc_vsPw7HjAvXjbVfDCoaUBXdtPKrHMLpTLTGqcahYrQ3MV';
  var test = /[?&]mesure=test(&|$)/.test(window.location.search);
  var enLigne = /(^|\.)firovia\.fr$/.test(window.location.hostname);
  if (!CLE && !test) return;
  if (!enLigne && !test) return;
  if (navigator.doNotTrack === '1') return;

  function demarrer() {
    import('/js/vendor/posthog-1.447.3.js').then(function (mod) {
      mod.default.init(CLE || 'phc_test_local', {
        api_host: '/relais',
        ui_host: 'https://eu.posthog.com',
        persistence: 'memory',
        person_profiles: 'identified_only',
        autocapture: true,
        capture_pageview: true,
        capture_pageleave: true,
        capture_heatmaps: false,
        capture_dead_clicks: false,
        capture_exceptions: false,
        capture_performance: false,
        disable_session_recording: true,
        disable_surveys: true,
        disable_product_tours: true,
        disable_web_experiments: true,
        advanced_disable_flags: true,
        disable_external_dependency_loading: true,
        respect_dnt: true
      });
      if (test) window.firoviaMesure = mod.default;
    }).catch(function () { /* mesure indisponible : sans effet sur le site */ });
  }

  function plusTard() { setTimeout(demarrer, 1200); }
  if (document.readyState === 'complete') plusTard();
  else window.addEventListener('load', plusTard);
})();
