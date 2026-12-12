/* Bulle d'aide du site (en bas à droite) : questions fréquentes,
   réservation d'une démo et contact. Aucun cookie, aucun service extérieur :
   la démo s'ouvre dans la fenêtre Cal.com déjà présente sur la page,
   sinon sur cal.com dans un nouvel onglet. */
(function () {
  if (window.__firoviaAide) return;
  window.__firoviaAide = true;

  var DEMO_LINK = 'firovia/demo';
  var DEMO_URL = 'https://cal.com/firovia/demo';
  var MAIL = 'mailto:contact@firovia.fr?subject=' + encodeURIComponent('Question sur Firovia');

  var ITEMS = [
    {
      q: 'Combien coûte Firovia ?',
      a: "Essentiel : 49 € HT par technicien et par mois, minimum 2 techniciens (98 € HT par mois), 2 comptes bureau inclus. Pro : 69 € HT par technicien et par mois, minimum 3 (207 € HT par mois), 5 comptes bureau inclus. À partir du 11e technicien : 39 € et 59 €.",
      k: 'prix tarif abonnement formule essentiel pro cout',
      link: { href: '/tarifs', label: 'Voir les tarifs' }
    },
    {
      q: 'Puis-je essayer gratuitement ?',
      a: "Oui : 14 jours, sans carte bancaire. Aucun prélèvement automatique à la fin de l'essai : vous choisissez votre formule seulement si vous continuez.",
      k: 'essai gratuit test carte bancaire',
      link: { href: '/essai-gratuit', label: "Commencer l'essai" }
    },
    {
      q: 'Combien de temps pour démarrer ?',
      a: "Vous importez vos clients, sites et équipements depuis vos fichiers Excel avec l'outil d'import. Vous préférez être accompagné ? La mise en route à distance est comprise : deux visios pour paramétrer votre compte, importer vos fichiers et prendre en main l'outil avec vos techniciens.",
      k: 'mise en route demarrer import excel formation accompagnement'
    },
    {
      q: 'Ça marche sans réseau ?',
      a: "Oui. Le matin, le technicien appuie sur « Préparer ma journée ». Il fait ensuite ses contrôles, ses photos et son rapport même en sous-sol ou en chaufferie : tout part dès que le réseau revient.",
      k: 'hors ligne reseau connexion offline sous-sol'
    },
    {
      q: 'Quels équipements sont couverts ?',
      a: "Extincteurs, RIA, éclairage de sécurité (BAES), désenfumage, portes coupe-feu, colonnes sèches, détection et SSI. Le technicien remplit son rapport appareil par appareil, avec photos et signature du client.",
      k: 'extincteurs ria baes desenfumage portes coupe-feu colonnes seches ssi detection alarme'
    },
    {
      q: "J'ai déjà un logiciel, comment faire ?",
      a: "Exportez vos données en Excel ou CSV : l'outil d'import de Firovia vous guide étape par étape. Si le fichier est lisible, son import fait partie de la mise en route à distance, comprise. Un export à retravailler se fait sur devis, après l'avoir vu.",
      k: 'logiciel changer migration reprise export import'
    },
    {
      q: 'Où sont hébergées mes données ?',
      a: "La base de données et les fichiers sont hébergés à Paris. Vous pouvez télécharger toutes vos données à tout moment (classeur Excel et PDF).",
      k: 'donnees securite hebergement rgpd france export',
      link: { href: '/securite', label: 'Voir la page Sécurité' }
    },
    {
      q: 'Y a-t-il un engagement ?',
      a: "Aucun en formule mensuelle : vous résiliez quand vous voulez, la résiliation prend effet à la fin du mois en cours.",
      k: 'engagement resiliation duree contrat'
    }
  ];

  var CSS =
    '.fa-btn{position:fixed;right:20px;bottom:20px;width:54px;height:54px;border-radius:50%;border:none;background:#3A5CA8;color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 10px 26px rgba(58,92,168,.38);z-index:990;transition:transform .15s,background .15s;}' +
    '.fa-btn:hover{background:#5578C8;transform:translateY(-1px);}' +
    '.fa-btn:focus-visible,.fa-panel button:focus-visible,.fa-panel a:focus-visible,.fa-panel input:focus-visible{outline:2px solid #5578C8;outline-offset:2px;}' +
    '.fa-panel{position:fixed;right:20px;bottom:86px;width:min(380px,calc(100vw - 40px));max-height:min(580px,calc(100vh - 120px));display:flex;flex-direction:column;background:#fff;border:1px solid rgba(28,33,48,.14);border-radius:18px;box-shadow:0 22px 56px rgba(28,33,48,.24);z-index:990;overflow:hidden;font-family:inherit;color:#1C2130;}' +
    '.fa-panel[hidden]{display:none;}' +
    '.fa-head{padding:16px 18px 12px;border-bottom:1px solid rgba(28,33,48,.08);}' +
    '.fa-top{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;}' +
    '.fa-title{font-weight:700;font-size:15px;margin:0;letter-spacing:0;font-family:inherit;}' +
    '.fa-sub{font-size:12.5px;color:#5A6070;margin:2px 0 0;}' +
    '.fa-close{border:none;background:none;cursor:pointer;color:#5A6070;padding:4px;line-height:0;}' +
    '.fa-search{width:100%;margin-top:10px;padding:9px 12px;border:1px solid rgba(28,33,48,.16);border-radius:10px;font:inherit;font-size:13.5px;background:#F7F8FA;color:#1C2130;box-sizing:border-box;}' +
    '.fa-list{overflow-y:auto;padding:4px 10px;flex:1;}' +
    '.fa-item{border-bottom:1px solid rgba(28,33,48,.08);}' +
    '.fa-q{width:100%;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 6px;border:none;background:none;text-align:left;font:inherit;font-size:14px;font-weight:500;color:#1C2130;cursor:pointer;}' +
    '.fa-q svg{flex-shrink:0;color:#9AA0AE;transition:transform .15s;}' +
    '.fa-q[aria-expanded="true"] svg{transform:rotate(180deg);}' +
    '.fa-a{padding:0 6px 12px;font-size:13.5px;line-height:1.55;color:#5A6070;}' +
    '.fa-a p{margin:0;}' +
    '.fa-a a{display:inline-block;margin-top:8px;font-weight:500;color:#3A5CA8;text-decoration:none;}' +
    '.fa-empty{font-size:13.5px;color:#5A6070;padding:14px 6px;margin:0;}' +
    '.fa-foot{padding:12px 18px 16px;border-top:1px solid rgba(28,33,48,.08);background:#F7F8FA;}' +
    '.fa-foot p{font-size:12.5px;color:#5A6070;margin:0 0 9px;}' +
    '.fa-actions{display:flex;gap:8px;flex-wrap:wrap;}' +
    '.fa-act{flex:1 1 130px;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:10px 8px;white-space:nowrap;text-align:center;border-radius:10px;font:inherit;font-size:13.5px;font-weight:600;text-decoration:none;cursor:pointer;border:1px solid transparent;}' +
    '.fa-act.pri{background:#3A5CA8;color:#fff;}' +
    '.fa-act.pri:hover{background:#5578C8;}' +
    '.fa-act.sec{background:#fff;color:#1C2130;border-color:rgba(28,33,48,.16);}' +
    '.fa-trial{display:block;margin-top:10px;font-size:12.5px;text-align:center;color:#3A5CA8;text-decoration:none;font-weight:500;}' +
    '@media (max-width:640px){.fa-act{font-size:13px;}.fa-btn{right:14px;bottom:14px;width:50px;height:50px;}.fa-panel{right:14px;bottom:74px;width:calc(100vw - 28px);max-height:calc(100vh - 110px);}}' +
    '@media (prefers-reduced-motion:reduce){.fa-btn,.fa-q svg{transition:none;}}';

  var ICON_HELP = '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>';
  var ICON_X = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>';
  var ICON_DOWN = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';

  function norm(s) {
    return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  }

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }

  function ouvrirDemo(ev) {
    var Cal = window.Cal;
    if (Cal && Cal.ns && typeof Cal.ns.demo === 'function') {
      ev.preventDefault();
      Cal.ns.demo('modal', { calLink: DEMO_LINK, config: { layout: 'month_view' } });
    }
    // Sinon le lien s'ouvre normalement sur cal.com (nouvel onglet)
  }

  function init() {
    var style = el('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    var btn = el('button', 'fa-btn');
    btn.type = 'button';
    btn.setAttribute('aria-label', 'Une question ? Ouvrir l’aide');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'fa-panel');
    btn.innerHTML = ICON_HELP;

    var panel = el('div', 'fa-panel');
    panel.id = 'fa-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Questions fréquentes sur Firovia');
    panel.hidden = true;

    var head = el('div', 'fa-head');
    var top = el('div', 'fa-top');
    var titles = el('div');
    titles.appendChild(el('p', 'fa-title', 'Une question sur Firovia ?'));
    titles.appendChild(el('p', 'fa-sub', 'Les réponses aux questions les plus fréquentes.'));
    var close = el('button', 'fa-close');
    close.type = 'button';
    close.setAttribute('aria-label', 'Fermer');
    close.innerHTML = ICON_X;
    top.appendChild(titles);
    top.appendChild(close);
    var search = el('input', 'fa-search');
    search.type = 'search';
    search.placeholder = 'Rechercher : prix, essai, hors ligne…';
    search.setAttribute('aria-label', 'Rechercher une question');
    head.appendChild(top);
    head.appendChild(search);

    var list = el('div', 'fa-list');

    var foot = el('div', 'fa-foot');
    foot.appendChild(el('p', null, 'Maxime, le fondateur, vous répond lui-même.'));
    var actions = el('div', 'fa-actions');
    var demo = el('a', 'fa-act pri', 'Réserver une démo');
    demo.href = DEMO_URL;
    demo.target = '_blank';
    demo.rel = 'noopener';
    demo.addEventListener('click', ouvrirDemo);
    var mail = el('a', 'fa-act sec', 'Nous écrire');
    mail.href = MAIL;
    actions.appendChild(demo);
    actions.appendChild(mail);
    foot.appendChild(actions);
    if (!/^\/essai-gratuit/.test(location.pathname)) {
      var trial = el('a', 'fa-trial', 'Ou essayez 14 jours, sans carte bancaire →');
      trial.href = '/essai-gratuit';
      foot.appendChild(trial);
    }

    panel.appendChild(head);
    panel.appendChild(list);
    panel.appendChild(foot);

    var ouvert = null;

    function rendre() {
      var mots = norm(search.value).split(/\s+/).filter(function (m) { return m.length > 1; });
      var res = ITEMS.filter(function (it) {
        var txt = norm(it.q + ' ' + it.a + ' ' + (it.k || ''));
        return mots.every(function (m) { return txt.indexOf(m) !== -1; });
      });
      list.textContent = '';
      if (res.length === 0) {
        list.appendChild(el('p', 'fa-empty', 'Pas de réponse ici. Écrivez-nous ou réservez une démo : Maxime vous répond.'));
        return;
      }
      res.forEach(function (it) {
        var item = el('div', 'fa-item');
        var q = el('button', 'fa-q');
        q.type = 'button';
        var span = el('span', null, it.q);
        q.appendChild(span);
        q.insertAdjacentHTML('beforeend', ICON_DOWN);
        var estOuvert = ouvert === it.q || (res.length === 1 && ouvert === null);
        q.setAttribute('aria-expanded', estOuvert ? 'true' : 'false');
        item.appendChild(q);
        if (estOuvert) {
          var a = el('div', 'fa-a');
          a.appendChild(el('p', null, it.a));
          if (it.link && location.pathname !== it.link.href) {
            var l = el('a', null, it.link.label + ' →');
            l.href = it.link.href;
            a.appendChild(l);
          }
          item.appendChild(a);
        }
        q.addEventListener('click', function () {
          ouvert = estOuvert ? '' : it.q;
          rendre();
        });
        list.appendChild(item);
      });
    }

    function basculer(etat) {
      var ouvrir = typeof etat === 'boolean' ? etat : panel.hidden;
      panel.hidden = !ouvrir;
      btn.setAttribute('aria-expanded', ouvrir ? 'true' : 'false');
      btn.innerHTML = ouvrir ? ICON_X : ICON_HELP;
      btn.setAttribute('aria-label', ouvrir ? 'Fermer l’aide' : 'Une question ? Ouvrir l’aide');
      if (ouvrir) {
        ouvert = null;
        rendre();
        search.focus();
      }
    }

    btn.addEventListener('click', function () { basculer(); });
    close.addEventListener('click', function () { basculer(false); btn.focus(); });
    search.addEventListener('input', function () { ouvert = null; rendre(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !panel.hidden) { basculer(false); btn.focus(); }
    });

    document.body.appendChild(panel);
    document.body.appendChild(btn);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
