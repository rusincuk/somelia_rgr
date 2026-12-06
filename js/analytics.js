/**
 * SOMELIA SR MVP — Privacy-Friendly Client Analytics & GA4 Bridge
 */
(function initSomeliaSrAnalytics() {
  'use strict';

  const KEY = 'somelia_sr_analytics';

  function readLog() {
    try {
      const raw = window.localStorage.getItem(KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function trackEvent(name, detail) {
    const entry = {
      event: String(name || 'event'),
      page: window.location.pathname.split('/').pop() || 'index.html',
      detail: detail || {},
      at: new Date().toISOString()
    };

    try {
      const log = readLog();
      log.unshift(entry);
      window.localStorage.setItem(KEY, JSON.stringify(log.slice(0, 60)));
    } catch (err) {
      // ignore storage errors
    }

    if (typeof window.gtag === 'function') {
      window.gtag('event', entry.event, Object.assign({ page_path: entry.page }, entry.detail));
    }
    return entry;
  }

  document.addEventListener('DOMContentLoaded', function () {
    trackEvent('page_view', {
      title: document.title,
      theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light'
    });

    window.addEventListener('somelia:theme-change', function (e) {
      trackEvent('theme_change', { theme: e && e.detail ? e.detail.theme : 'unknown' });
    });

    document.addEventListener('click', function (e) {
      const el = e.target.closest('[data-track]');
      if (el) trackEvent('cta_click', { label: el.getAttribute('data-track') });
    });
  });

  window.SomeliaAnalytics = {
    trackEvent: trackEvent,
    getSummary: function () {
      const log = readLog();
      return { total: log.length, recent: log.slice(0, 6) };
    }
  };
})();
