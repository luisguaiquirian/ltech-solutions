/* LTech Solutions — gestor de consentimento de cookies (Lei n.º 41/2004, art. 5.º; RGPD)
   Sem cookies de análise/publicidade. Categoria opcional única: conteúdo externo (mapa OpenStreetMap).
   reCAPTCHA/Formspree só são contactados ao enviar o formulário pedido pelo utilizador. */
(function () {
  if (window.__ltechConsentLoaded) return;
  window.__ltechConsentLoaded = true;
  var KEY = 'ltech-cookie-consent';
  var VERSION = 1;
  var MAX_AGE = 180 * 24 * 60 * 60 * 1000; // 6 meses: depois volta a perguntar
  var path = window.location.pathname;
  var lang = path.indexOf('/en/') === 0 ? 'en' : path.indexOf('/es/') === 0 ? 'es' : null;
  if (!lang) { try { lang = localStorage.getItem('ltech-lang'); } catch (e) {} }
  if (['pt', 'en', 'es'].indexOf(lang) < 0) lang = 'pt';
  var policyUrl = lang === 'en' ? '/en/cookie-policy/' : lang === 'es' ? '/es/politica-cookies/' : '/politica-cookies/';
  var T = {
    pt: { title: 'Cookies e privacidade', text: 'Usamos apenas armazenamento essencial para o site funcionar e lembrar as suas escolhas. O mapa de cobertura (OpenStreetMap) é conteúdo externo opcional e só carrega com o seu consentimento. Não usamos cookies de análise nem de publicidade.', policy: 'Política de Cookies', accept: 'Aceitar tudo', reject: 'Rejeitar tudo', configure: 'Configurar', save: 'Guardar escolhas', necessary: 'Essenciais (sempre ativos)', necessaryDesc: 'Segurança, idioma escolhido e registo desta escolha. Sem estes, o site e o formulário não funcionam corretamente.', external: 'Conteúdo externo (mapa)', externalDesc: 'Permite carregar os mosaicos do mapa OpenStreetMap, que recebe o seu endereço IP. Sem consentimento, mostramos um marcador no lugar do mapa.', settings: 'Definições de cookies', close: 'Fechar' },
    en: { title: 'Cookies and privacy', text: 'We only use essential storage for the site to work and remember your choices. The coverage map (OpenStreetMap) is optional external content and only loads with your consent. We use no analytics or advertising cookies.', policy: 'Cookie Policy', accept: 'Accept all', reject: 'Reject all', configure: 'Configure', save: 'Save choices', necessary: 'Essential (always on)', necessaryDesc: 'Security, chosen language and recording this choice. Without these, the site and form do not work properly.', external: 'External content (map)', externalDesc: 'Allows loading OpenStreetMap map tiles, which receives your IP address. Without consent, we show a placeholder instead of the map.', settings: 'Cookie settings', close: 'Close' },
    es: { title: 'Cookies y privacidad', text: 'Solo usamos almacenamiento esencial para que la web funcione y recuerde tus elecciones. El mapa de cobertura (OpenStreetMap) es contenido externo opcional y solo carga con tu consentimiento. No usamos cookies de análisis ni de publicidad.', policy: 'Política de Cookies', accept: 'Aceptar todo', reject: 'Rechazar todo', configure: 'Configurar', save: 'Guardar elecciones', necessary: 'Esenciales (siempre activas)', necessaryDesc: 'Seguridad, idioma elegido y registro de esta elección. Sin estas, la web y el formulario no funcionan correctamente.', external: 'Contenido externo (mapa)', externalDesc: 'Permite cargar los mosaicos del mapa OpenStreetMap, que recibe tu dirección IP. Sin consentimiento, mostramos un marcador en lugar del mapa.', settings: 'Configuración de cookies', close: 'Cerrar' }
  }[lang];

  function read() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var v = JSON.parse(raw);
      if (!v || v.version !== VERSION || !v.ts || (Date.now() - v.ts) > MAX_AGE) return null;
      return v;
    } catch (e) { return null; }
  }
  var current = read();
  try { localStorage.removeItem('ltech-cookie'); } catch (e) {}

  function save(external) {
    var wasExternal = !!(current && current.external);
    current = { version: VERSION, necessary: true, external: !!external, ts: Date.now() };
    try { localStorage.setItem(KEY, JSON.stringify(current)); } catch (e) {}
    window.dispatchEvent(new CustomEvent('ltech-consent-change', { detail: current }));
    render();
    if (wasExternal && !external) window.location.reload(); // retirar: parar conteúdo já carregado
  }

  var style = document.createElement('style');
  style.textContent = [
    '.ltc-banner{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:680px;margin:0 auto;background:#101018;color:#e5e7eb;border:1px solid rgba(255,255,255,.16);border-radius:16px;padding:20px;box-shadow:0 24px 60px rgba(0,0,0,.55);font-family:Inter,system-ui,sans-serif}',
    '.ltc-banner h2{margin:0 0 8px;font-size:18px;color:#fff}',
    '.ltc-banner p{margin:0;font-size:14px;line-height:1.55;color:#cbd5e1}',
    '.ltc-banner a{color:#7aa2ff;font-weight:700}',
    '.ltc-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}',
    '.ltc-btn{flex:1 1 150px;padding:12px 18px;border-radius:999px;border:1px solid rgba(255,255,255,.35);background:transparent;color:#fff;font-weight:700;font-size:14px;cursor:pointer}',
    '.ltc-btn:hover{border-color:#7aa2ff}',
    '.ltc-btn-primary{background:#0C43EF;border-color:#0C43EF}',
    '.ltc-cat{display:flex;gap:12px;align-items:flex-start;margin-top:16px;padding:14px;border:1px solid rgba(255,255,255,.12);border-radius:12px}',
    '.ltc-cat input{width:20px;height:20px;margin-top:2px;accent-color:#0C43EF}',
    '.ltc-cat strong{color:#fff;font-size:14px}',
    '.ltc-cat span{display:block;margin-top:4px;font-size:13px;line-height:1.5;color:#cbd5e1}',
    '.ltc-open{position:fixed;left:16px;bottom:16px;z-index:9998;padding:9px 16px;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:#101018;color:#fff;font-weight:700;font-size:13px;cursor:pointer;font-family:Inter,system-ui,sans-serif}',
    '.ltc-footer{margin-top:14px;font-size:13px}.ltc-footer a,.ltc-footer button{color:rgba(255,255,255,.65);background:none;border:0;padding:0;font:inherit;cursor:pointer;text-decoration:underline}'
  ].join('');
  document.head.appendChild(style);

  var root = document.createElement('div');
  root.id = 'ltech-cookie-consent';
  document.body.appendChild(root);
  var configuring = false;

  function render() {
    if (!current || configuring) {
      var externalChecked = current && current.external ? ' checked' : '';
      root.innerHTML =
        '<div class="ltc-banner" role="dialog" aria-modal="false" aria-label="' + T.title + '">' +
        '<h2>' + T.title + '</h2><p>' + T.text + ' <a href="' + policyUrl + '">' + T.policy + '</a>.</p>' +
        (configuring
          ? '<label class="ltc-cat"><input type="checkbox" checked disabled><span><strong>' + T.necessary + '</strong><span>' + T.necessaryDesc + '</span></span></label>' +
            '<label class="ltc-cat"><input type="checkbox" id="ltc-external"' + externalChecked + '><span><strong>' + T.external + '</strong><span>' + T.externalDesc + '</span></span></label>' +
            '<div class="ltc-row"><button class="ltc-btn" id="ltc-reject">' + T.reject + '</button><button class="ltc-btn" id="ltc-save">' + T.save + '</button><button class="ltc-btn ltc-btn-primary" id="ltc-accept">' + T.accept + '</button></div>'
          : '<div class="ltc-row"><button class="ltc-btn" id="ltc-reject">' + T.reject + '</button><button class="ltc-btn" id="ltc-configure">' + T.configure + '</button><button class="ltc-btn ltc-btn-primary" id="ltc-accept">' + T.accept + '</button></div>') +
        '</div>';
      document.getElementById('ltc-accept').onclick = function () { configuring = false; save(true); };
      document.getElementById('ltc-reject').onclick = function () { configuring = false; save(false); };
      var cfg = document.getElementById('ltc-configure');
      if (cfg) cfg.onclick = function () { configuring = true; render(); };
      var sv = document.getElementById('ltc-save');
      if (sv) sv.onclick = function () { var v = document.getElementById('ltc-external').checked; configuring = false; save(v); };
    } else {
      root.innerHTML = '<button class="ltc-open" id="ltc-open" aria-label="' + T.settings + '">Cookies</button>';
      document.getElementById('ltc-open').onclick = function () { configuring = true; render(); };
    }
    addFooterLinks();
  }

  function addFooterLinks() {
    var footer = document.querySelector('footer');
    if (!footer || footer.querySelector('.ltc-footer')) return;
    var div = document.createElement('div');
    div.className = 'ltc-footer';
    div.innerHTML = '<a href="' + policyUrl + '">' + T.policy + '</a> · <button type="button" data-cookie-settings>' + T.settings + '</button>';
    footer.appendChild(div);
    div.querySelector('[data-cookie-settings]').onclick = function () { configuring = true; render(); window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' }); };
  }
  document.addEventListener('click', function (e) {
    var el = e.target.closest && e.target.closest('[data-cookie-settings]');
    if (el && !el.closest('.ltc-footer')) { e.preventDefault(); configuring = true; render(); }
  });
  if (window.MutationObserver) new MutationObserver(addFooterLinks).observe(document.body, { childList: true, subtree: true });

  window.LTechConsent = {
    get: function () { return current; },
    hasExternal: function () { return !!(current && current.external); },
    grantExternal: function () { configuring = false; save(true); },
    openSettings: function () { configuring = true; render(); }
  };
  render();
})();
