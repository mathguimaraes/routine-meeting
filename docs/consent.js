// Cookie banner. Google Tag Manager is not loaded until the visitor accepts.
(function () {
  var GTM_ID = 'GTM-NH27F2NT';
  var GA_ID = 'G-N3GMNNGXNC';
  var KEY = 'routine-meeting-analytics';

  var TEXT = {
    en: ['Can we use Google Analytics cookies to see how this website is used? They have nothing to do with the app or your meetings.', 'Accept', 'Decline', 'Privacy policy', 'Cookie settings'],
    es: ['¿Podemos usar cookies de Google Analytics para ver cómo se usa este sitio web? No tienen nada que ver con la app ni con tus reuniones.', 'Aceptar', 'Rechazar', 'Política de privacidad', 'Configurar cookies'],
    'pt-BR': ['Podemos usar cookies do Google Analytics para ver como este site é usado? Eles não têm nada a ver com o app nem com suas reuniões.', 'Aceitar', 'Recusar', 'Política de privacidade', 'Configurar cookies'],
    de: ['Dürfen wir Cookies von Google Analytics verwenden, um zu sehen, wie diese Website genutzt wird? Mit der App und deinen Meetings haben sie nichts zu tun.', 'Akzeptieren', 'Ablehnen', 'Datenschutz', 'Cookie-Einstellungen'],
    fr: ['Pouvons-nous utiliser les cookies de Google Analytics pour voir comment ce site est utilisé ? Ils n’ont aucun lien avec l’app ni avec vos réunions.', 'Accepter', 'Refuser', 'Politique de confidentialité', 'Gérer les cookies'],
    ja: ['このサイトの利用状況を把握するため、Google アナリティクスの Cookie を使用してもよいですか？アプリや会議の内容とは一切関係ありません。', '同意する', '拒否する', 'プライバシーポリシー', 'Cookie 設定'],
    ko: ['이 웹사이트의 이용 현황을 파악하기 위해 Google 애널리틱스 쿠키를 사용해도 될까요? 앱이나 회의 내용과는 전혀 관련이 없습니다.', '동의', '거부', '개인정보 처리방침', '쿠키 설정'],
    'zh-CN': ['我们可以使用 Google Analytics Cookie 来了解本网站的使用情况吗？这与应用和你的会议内容无关。', '接受', '拒绝', '隐私政策', 'Cookie 设置']
  };
  var t = TEXT[document.documentElement.lang] || TEXT.en;
  var loaded = false;
  var banner = null;

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function loadTagManager() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
  }

  function clearCookies() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_(ga|gid|gcl)/.test(name)) return;
      var expired = name + '=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
      document.cookie = expired;
      document.cookie = expired + '; domain=' + location.hostname;
    });
  }

  function choose(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
    banner.remove();
    banner = null;
    if (value === 'granted') {
      loadTagManager();
      return;
    }
    window['ga-disable-' + GA_ID] = true;
    clearCookies();
    // A tag that is already running can only be unloaded with the page.
    if (loaded) location.reload();
  }

  function button(label, value) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.addEventListener('click', function () { choose(value); });
    return b;
  }

  function showBanner(focus) {
    if (!banner) {
      banner = document.createElement('section');
      banner.className = 'cookie-banner';
      banner.setAttribute('aria-label', t[4]);

      var p = document.createElement('p');
      p.textContent = t[0] + ' ';
      var a = document.createElement('a');
      a.href = '/routine-meeting/privacy/#this-website';
      a.textContent = t[3];
      p.appendChild(a);

      var actions = document.createElement('div');
      actions.className = 'cookie-actions';
      actions.appendChild(button(t[2], 'denied'));
      actions.appendChild(button(t[1], 'granted'));

      banner.appendChild(p);
      banner.appendChild(actions);
      document.body.appendChild(banner);
    }
    if (focus) banner.querySelector('button').focus();
  }

  var links = document.querySelector('.footer-links');
  if (links) {
    var settings = document.createElement('button');
    settings.type = 'button';
    settings.textContent = t[4];
    settings.addEventListener('click', function () { showBanner(true); });
    links.appendChild(settings);
  }

  if (saved() === 'granted') loadTagManager();
  else if (saved() !== 'denied') showBanner(false);
})();
