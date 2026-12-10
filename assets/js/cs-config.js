/* Configuração pública dos módulos (sem segredos). Tracking 'gtm': só dataLayer.push; as tags ficam no container GTM. */
window.CS_CONFIG = {
  siteId: 'bulldog-flooring',
  lead: {
    endpoint: '/api/lead.php',
    redirect: '/thank-you/',
    smsConsentVersion: 'sms-v2-2026-10-23'
  },
  serviceArea: { zips: [], outOfArea: 'accept-with-message' },
  tracking: {
    mode: 'gtm',
    ga4: null,
    metaPixel: null,
    googleAds: null,
    gtm: 'GTM-MQCP93W',
    consentDefault: 'granted',
    leadValue: null,
    debugParam: 'cs_debug'
  }
};

// preview copy: the form is simulated and nothing is tracked
window.CS_CONFIG = Object.assign({}, window.CS_CONFIG, { preview: true });
window.CS_CONFIG.lead = Object.assign({}, window.CS_CONFIG.lead, { endpoint: '/bulldog-flooring-preview/api/lead.php', redirect: null });
window.CS_CONFIG.tracking = Object.assign({}, window.CS_CONFIG.tracking, { mode: 'off', ga4: null, metaPixel: null, googleAds: null, gtm: null });
