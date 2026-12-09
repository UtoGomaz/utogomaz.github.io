/* Statistiques de visite : nombre de visiteurs par jour, semaine, mois (GoatCounter).
   Sans cookie ni donnée personnelle, donc sans bandeau de consentement.
   Pour l'activer : créer un compte gratuit sur https://www.goatcounter.com,
   puis écrire entre les apostrophes le « code » choisi (ex. 'utogomaz'). */
(function () {
  const CODE_GOATCOUNTER = 'utogomaz';
  if (!CODE_GOATCOUNTER || location.protocol !== 'https:') return;   // pas activé, ou site ouvert en local
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + CODE_GOATCOUNTER + '.goatcounter.com/count');
  document.head.appendChild(s);
})();
