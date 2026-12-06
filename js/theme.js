/**
 * SOMELIA SR MVP — Dark / Light Mode Manager (localStorage + Tailwind class)
 */
(function initSomeliaSrTheme() {
  'use strict';

  const STORAGE_KEY = 'somelia_sr_theme';

  function readTheme() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (err) {
      // ignore storage errors
    }
    return 'light';
  }

  function saveTheme(theme) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (err) {
      // ignore storage errors
    }
  }

  function renderIcon(btn, isDark) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('class', 'w-[18px] h-[18px]');

    if (isDark) {
      const c = document.createElementNS(ns, 'circle');
      c.setAttribute('cx', '12');
      c.setAttribute('cy', '12');
      c.setAttribute('r', '4');
      svg.appendChild(c);
      ['M12 2v2', 'M12 20v2', 'M4.93 4.93l1.41 1.41', 'M17.66 17.66l1.41 1.41', 'M2 12h2', 'M20 12h2', 'M6.34 17.66l-1.41 1.41', 'M19.07 4.93l-1.41 1.41']
        .forEach(function (d) {
          const p = document.createElementNS(ns, 'path');
          p.setAttribute('d', d);
          svg.appendChild(p);
        });
    } else {
      const p = document.createElementNS(ns, 'path');
      p.setAttribute('d', 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z');
      svg.appendChild(p);
    }

    btn.textContent = '';
    btn.appendChild(svg);
  }

  function applyTheme(theme, emit) {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', isDark ? '#181314' : '#4A1C28');

    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Увімкнути світлу тему' : 'Увімкнути темну тему');
      btn.setAttribute('title', isDark ? 'Світла тема' : 'Темна тема');
      renderIcon(btn, isDark);
    });

    if (emit) {
      window.dispatchEvent(new CustomEvent('somelia:theme-change', { detail: { theme: isDark ? 'dark' : 'light' } }));
    }
  }

  applyTheme(readTheme(), false);

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const next = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
        saveTheme(next);
        applyTheme(next, true);
      });
    });
    applyTheme(readTheme(), false);
  });

  window.SomeliaTheme = {
    getTheme: function () { return document.documentElement.classList.contains('dark') ? 'dark' : 'light'; },
    setTheme: function (t) { const v = t === 'dark' ? 'dark' : 'light'; saveTheme(v); applyTheme(v, true); }
  };
})();
