/**
 * Shared nav — single source of truth for the site-wide navigation bar.
 * Edit this file to change the nav across all pages (static + blog).
 *
 * Two variants:
 *   baseNav     — all pages (apex, blog, legal, 404)
 *   trainingNav — training-section pages (training/, self/, live/)
 *
 * Alignment fix: the nav-align <style> block moves horizontal padding
 * from .hi to header so the logo's left edge aligns with .inn content.
 */

const navAlignCss = `<style id="nav-align">@font-face{font-family:"Red Hat Display";src:url(/tokens/fonts/red-hat-display-latin-wght-normal.woff2) format("woff2");font-weight:300 900;font-display:swap}@font-face{font-family:"Red Hat Text";src:url(/tokens/fonts/red-hat-text-latin-wght-normal.woff2) format("woff2");font-weight:300 700;font-display:swap}
header{position:sticky;top:0;z-index:100;background:#fff;border-bottom:1px solid #D3DCE3!important;box-shadow:none!important;padding:0 40px!important}
header .hi{max-width:1200px;margin:0 auto;padding:0!important;height:88px;display:flex;align-items:center;justify-content:space-between;gap:24px}
header .brand{display:flex;align-items:center;gap:18px;flex:none}header .brand img:first-child{width:208px;height:auto;display:block;margin-left:-8px}
header .brand .brand-divider{width:1px;height:38px;background:#D3DCE3}header .brand .pecb-mark{height:33px;width:auto;display:block;object-fit:contain}
header nav{display:flex;align-items:center;gap:30px;font-family:"Red Hat Display",Arial,sans-serif}
header nav a{color:#215675;text-decoration:none;font-size:17px;font-weight:700;letter-spacing:0;white-space:nowrap;padding:10px 0;border-bottom:3px solid transparent}
header nav a:hover{color:#215675;border-color:#F08019}
header nav a.cta{background:#F08019;color:#162f40;font-weight:800;padding:14px 22px;border:0;border-radius:4px;line-height:1}header nav a.cta:hover{background:#ff9636;color:#162f40}
.hamburger{display:none;background:none;border:none;cursor:pointer;padding:10px;flex-direction:column;justify-content:center;gap:5px;z-index:102}
.hamburger span{display:block;width:26px;height:2.5px;background:#215675;border-radius:2px;transition:transform .3s,opacity .3s}.hamburger.open span:nth-child(1){transform:translateY(7.5px) rotate(45deg)}.hamburger.open span:nth-child(2){opacity:0}.hamburger.open span:nth-child(3){transform:translateY(-7.5px) rotate(-45deg)}
.mobile-menu{display:none;position:absolute;top:100%;left:0;right:0;background:#fff;border-bottom:2px solid #D3DCE3;padding:12px 24px 24px;z-index:101;max-height:calc(100vh - 76px);overflow:auto}.mobile-menu.open{display:flex;flex-direction:column}
.mobile-menu a{font-family:"Red Hat Display",Arial,sans-serif;color:#215675;text-decoration:none;font-size:20px;font-weight:700;padding:14px 0;border-bottom:1px solid #D3DCE3}.mobile-menu a.cta{background:#F08019;color:#162f40;font-weight:800;text-align:center;border:0;border-radius:4px;margin-top:18px}
@media(max-width:1120px){header .brand .brand-divider,header .brand .pecb-mark{display:none}header nav{gap:22px}header nav a{font-size:16px}}
@media(max-width:980px){header nav{display:none!important}.hamburger{display:flex}header{padding:0 24px!important}header .hi{height:76px}header .brand img:first-child{width:186px}body{overflow-wrap:break-word}img,video,iframe{max-width:100%}}
</style>`;

const mobileMenuJs = `<script>(function(){var b=document.querySelector('.hamburger'),m=document.querySelector('.mobile-menu');if(!b||!m)return;b.addEventListener('click',function(e){e.stopPropagation();b.classList.toggle('open');m.classList.toggle('open')});m.addEventListener('click',function(){b.classList.remove('open');m.classList.remove('open')});document.addEventListener('click',function(e){if(!b.contains(e.target)&&!m.contains(e.target)){b.classList.remove('open');m.classList.remove('open')}});})()</script>`;

/* Consent copy per locale. Kept as real objects and JSON.stringify'd into the
   page, so French apostrophes and quotes need no hand-escaping. */
const ccLang = {
  en: {
    consentModal: {
      title: 'We value your privacy',
      description: 'This website uses cookies to measure site performance and improve your experience. You can choose which categories to allow. For details, see our <a href="/legal/privacy.html">Privacy Policy</a>.',
      acceptAllBtn: 'Accept All',
      acceptNecessaryBtn: 'Reject All',
      showPreferencesBtn: 'Cookie Settings',
    },
    preferencesModal: {
      title: 'Cookie Preferences',
      acceptAllBtn: 'Accept All',
      acceptNecessaryBtn: 'Reject All',
      savePreferencesBtn: 'Save Preferences',
      sections: [
        { title: 'Cookie Usage', description: 'We use cookies to ensure basic site functionality and to improve your experience. You can choose for each category to opt-in or opt-out.' },
        { title: 'Necessary', description: 'These cookies are essential for the website to function. They cannot be disabled.', linkedCategory: 'necessary' },
        { title: 'Analytics', description: 'We use Google Analytics 4 and Microsoft Clarity to understand how visitors interact with the website. These tools collect anonymised usage data (page views, clicks, scroll depth) to help us improve site content and structure. They only activate after you consent.', linkedCategory: 'analytics' },
        { title: 'Marketing', description: 'Marketing cookies are used to track visitors across websites to display relevant advertisements. No marketing tools are currently active.', linkedCategory: 'marketing' },
        { title: 'More information', description: 'For questions about our cookie policy, please <a href="/contact.html">contact us</a>. You can change your preferences at any time using the Cookie Settings link in the footer.' },
      ],
    },
  },
  fr: {
    consentModal: {
      title: 'Nous respectons votre vie privée',
      description: 'Ce site utilise des cookies afin de mesurer ses performances et d’améliorer votre expérience. Vous pouvez choisir les catégories que vous autorisez. Pour en savoir plus, consultez notre <a href="/legal/privacy.html">politique de confidentialité</a>.',
      acceptAllBtn: 'Tout accepter',
      acceptNecessaryBtn: 'Tout refuser',
      showPreferencesBtn: 'Paramètres des cookies',
    },
    preferencesModal: {
      title: 'Préférences relatives aux cookies',
      acceptAllBtn: 'Tout accepter',
      acceptNecessaryBtn: 'Tout refuser',
      savePreferencesBtn: 'Enregistrer mes préférences',
      sections: [
        { title: 'Utilisation des cookies', description: 'Nous utilisons des cookies pour assurer le fonctionnement de base du site et améliorer votre expérience. Vous pouvez accepter ou refuser chaque catégorie.' },
        { title: 'Nécessaires', description: 'Ces cookies sont indispensables au fonctionnement du site. Ils ne peuvent pas être désactivés.', linkedCategory: 'necessary' },
        { title: 'Mesure d’audience', description: 'Nous utilisons Google Analytics 4 et Microsoft Clarity pour comprendre comment les visiteurs utilisent le site. Ces outils collectent des données d’usage anonymisées (pages vues, clics, profondeur de défilement) afin d’améliorer le contenu et la structure du site. Ils ne s’activent qu’après votre consentement.', linkedCategory: 'analytics' },
        { title: 'Marketing', description: 'Les cookies marketing servent à suivre les visiteurs d’un site à l’autre afin d’afficher des publicités pertinentes. Aucun outil marketing n’est actuellement actif.', linkedCategory: 'marketing' },
        { title: 'Plus d’informations', description: 'Pour toute question sur notre politique en matière de cookies, <a href="/contact.html">contactez-nous</a>. Vous pouvez modifier vos préférences à tout moment via le lien Paramètres des cookies en pied de page.' },
      ],
    },
  },
};

const ccFooterLabel = { en: 'Cookie Settings', fr: 'Paramètres des cookies' };

const cookieConsent = (lang) => `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orestbida/cookieconsent@3.1.0/dist/cookieconsent.css">
<script src="https://cdn.jsdelivr.net/gh/orestbida/cookieconsent@3.1.0/dist/cookieconsent.umd.js"></script>
<script>
  CookieConsent.run({
    guiOptions:{
      consentModal:{layout:'box',position:'bottom center'},
      preferencesModal:{layout:'box'}
    },
    categories:{
      necessary:{enabled:true,readOnly:true},
      analytics:{autoClear:{cookies:[{name:/^_ga/},{name:'_gid'},{name:'_clck'},{name:'_clsk'},{name:'CLID'},{name:'ANONCHK'},{name:'MR'},{name:'MUID'},{name:'SM'}]},services:{ga4:{},clarity:{}}},
      marketing:{autoClear:{cookies:[{name:/^_fb/},{name:'_gcl_au'}]}}
    },
    language:{
      default:'${lang}',
      translations:${JSON.stringify({ [lang]: ccLang[lang] })}
    }
  });
  function _nxgLoadAnalytics(){
    if(window._nxgAnalyticsLoaded)return;
    if(!CookieConsent.acceptedService('ga4','analytics'))return;
    window._nxgAnalyticsLoaded=true;
    var gs=document.createElement('script');gs.async=true;gs.src='https://www.googletagmanager.com/gtag/js?id=G-R6WRM25278';document.head.appendChild(gs);
    /* gtag must be global: gtag.js never defines it, and nxg-events.js calls it
       from its own scope. Declaring it with "function gtag(){}" here would trap
       it inside _nxgLoadAnalytics and silently drop every conversion event. */
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag('js',new Date());gtag('config','G-R6WRM25278',{anonymize_ip:true});
    if(CookieConsent.acceptedService('clarity','analytics')){
      (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src='https://www.clarity.ms/tag/'+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,'clarity','script','y9ff6oyuwp');
      /* Without this, Clarity stays in cookieless mode, writes no _clck or _clsk,
         and every page view arrives as its own one-page session. It is queued on
         the clarity stub above, so it reaches the tag once the tag loads. This
         line runs only inside the accepted branch, so nothing is granted before
         the banner decision. */
      window.clarity('consentv2',{ad_Storage:'granted',analytics_Storage:'granted'});
    }
  }
  window.addEventListener('cc:onConsent',_nxgLoadAnalytics);
  window.addEventListener('cc:onChange',_nxgLoadAnalytics);
  document.addEventListener('DOMContentLoaded',function(){var lc=document.querySelector('.footer-col:last-child');if(lc){var a=document.createElement('a');a.href='#';a.textContent=${JSON.stringify(ccFooterLabel[lang])};a.setAttribute('data-cc','show-preferencesModal');a.onclick=function(e){e.preventDefault()};lc.appendChild(a);}});
</script>`;

const cookieConsentBlock = cookieConsent('en');

export const baseNav = `<!-- NAV -->${navAlignCss}
<header>
  <div class="hi">
    <a href="/" class="brand">
      <img src="/tokens/logo.jpg" alt="NexGenio" width="208">
    </a>
    <nav>
      <a href="/#advisory">Advisory</a>
      <a href="/risk.html">Risk</a>
      <a href="/training/index.html">Academy</a>
      <a href="/geniothek.html">GenioThek</a>
      <a href="/insights/index.html">Insights</a>
      <a href="/about.html">About</a>
      <a href="/contact.html" class="cta">Contact</a>
    </nav>
    <button class="hamburger" aria-label="Menu"><span></span><span></span><span></span></button>
  </div>
  <div class="mobile-menu">
    <a href="/#advisory">Advisory</a>
    <a href="/risk.html">Risk</a>
    <a href="/training/index.html">Academy</a>
    <a href="/geniothek.html">GenioThek</a>
    <a href="/insights/index.html">Insights</a>
    <a href="/about.html">About</a>
    <a href="/contact.html" class="cta">Contact</a>
  </div>
</header>
${mobileMenuJs}${cookieConsentBlock}<script src="/tokens/nxg-events.js"></script><!-- /NAV -->`;

export const trainingNav = `<!-- NAV -->${navAlignCss}
<header>
  <div class="hi">
    <a href="/" class="brand">
      <img src="/tokens/logo.jpg" alt="NexGenio" width="208">
      <div class="brand-divider"></div>
      <img src="https://assets.nexgenio.com/PECB/logo/PNG/PECB_Logo_RedWhite_Tagline@2x.png" alt="PECB — Where Excellence Meets Recognition" class="pecb-mark" height="33">
    </a>
    <nav>
      <a href="/#advisory">Advisory</a>
      <a href="/risk.html">Risk</a>
      <a href="/training/index.html">Academy</a>
      <a href="/geniothek.html">GenioThek</a>
      <a href="/insights/index.html">Insights</a>
      <a href="/about.html">About</a>
      <a href="/contact.html" class="cta">Contact</a>
    </nav>
    <button class="hamburger" aria-label="Menu"><span></span><span></span><span></span></button>
  </div>
  <div class="mobile-menu">
    <a href="/#advisory">Advisory</a>
    <a href="/risk.html">Risk</a>
    <a href="/training/index.html">Academy</a>
    <a href="/geniothek.html">GenioThek</a>
    <a href="/insights/index.html">Insights</a>
    <a href="/about.html">About</a>
    <a href="/contact.html" class="cta">Contact</a>
  </div>
</header>
${mobileMenuJs}${cookieConsentBlock}<script src="/tokens/nxg-events.js"></script><!-- /NAV -->`;

/* French training pages: French labels and consent copy; most pages behind the links are English. */
export const trainingNavFr = `<!-- NAV -->${navAlignCss}
<header>
  <div class="hi">
    <a href="/" class="brand">
      <img src="/tokens/logo.jpg" alt="NexGenio" width="208">
      <div class="brand-divider"></div>
      <img src="https://assets.nexgenio.com/PECB/logo/PNG/PECB_Logo_RedWhite_Tagline@2x.png" alt="PECB — Where Excellence Meets Recognition" class="pecb-mark" height="33">
    </a>
    <nav>
      <a href="/#advisory">Conseil</a>
      <a href="/risk.html">Risques</a>
      <a href="/training/fr/index.html">Catalogue</a>
      <a href="/geniothek.html">GenioThek</a>
      <a href="/insights/index.html">Analyses</a>
      <a href="/about.html">À propos</a>
      <a href="/contact.html" class="cta">Contact</a>
    </nav>
    <button class="hamburger" aria-label="Menu"><span></span><span></span><span></span></button>
  </div>
  <div class="mobile-menu">
    <a href="/#advisory">Conseil</a>
    <a href="/risk.html">Risques</a>
    <a href="/training/fr/index.html">Catalogue</a>
    <a href="/geniothek.html">GenioThek</a>
    <a href="/insights/index.html">Analyses</a>
    <a href="/about.html">À propos</a>
    <a href="/contact.html" class="cta">Contact</a>
  </div>
</header>
${mobileMenuJs}${cookieConsent('fr')}<script src="/tokens/nxg-events.js"></script><!-- /NAV -->`;

