/**
 * SOMELIA Redesign — Shared Mobile Menu, Wine Cart Drawer (localStorage) & Scroll Reveal
 */
(function initSomeliaSrLayout() {
  'use strict';

  const CART_KEY = 'somelia_wine_cart';
  const formatter = new Intl.NumberFormat('uk-UA');

  function readCart() {
    try {
      const raw = window.localStorage.getItem(CART_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (err) {
      return [];
    }
  }

  function writeCart(items) {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch (err) {
      // ignore
    }
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  document.addEventListener('DOMContentLoaded', function () {
    const transHeader = document.querySelector('[data-transparent-header]');
    if (transHeader) {
      const heroSentinel = document.getElementById('sr-hero-sentinel');
      const getScrollTop = function () {
        return Math.max(
          window.scrollY || 0,
          (document.scrollingElement && document.scrollingElement.scrollTop) || 0,
          (document.documentElement && document.documentElement.scrollTop) || 0,
          (document.body && document.body.scrollTop) || 0
        );
      };
      const syncHeaderScroll = function () {
        const y = getScrollTop();
        const rectOut = heroSentinel ? heroSentinel.getBoundingClientRect().bottom <= 0 : false;
        transHeader.classList.toggle('is-scrolled', y > 40 || rectOut);
      };
      syncHeaderScroll();
      window.addEventListener('scroll', syncHeaderScroll, { passive: true });
      document.addEventListener('scroll', syncHeaderScroll, { capture: true, passive: true });
      if (heroSentinel && typeof window.IntersectionObserver === 'function') {
        const hObs = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            transHeader.classList.toggle('is-scrolled', !entry.isIntersecting || getScrollTop() > 40);
          });
        }, { threshold: 0 });
        hObs.observe(heroSentinel);
      }
    }

    const mobileBtn = document.getElementById('sr-mobile-toggle');
    const mobileMenu = document.getElementById('sr-mobile-menu');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', function () {
        const isHidden = mobileMenu.classList.toggle('hidden');
        mobileBtn.setAttribute('aria-expanded', String(!isHidden));
      });
    }

    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealEls = document.querySelectorAll('.sr-reveal');
    if (revealEls.length) {
      if (prefersReduced || typeof window.IntersectionObserver !== 'function') {
        revealEls.forEach(function (node) { node.classList.add('is-visible'); });
      } else {
        const obs = new IntersectionObserver(function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.01 });
        revealEls.forEach(function (node) { obs.observe(node); });
      }
    }

    const cartOpenBtns = document.querySelectorAll('[data-cart-open]');
    const cartBackdrop = document.getElementById('sr-cart-drawer');
    const cartCloseBtn = document.getElementById('sr-cart-close');
    const cartItemsList = document.getElementById('sr-cart-items');
    const cartTotalEl = document.getElementById('sr-cart-total');
    const cartCheckoutBtn = document.getElementById('sr-cart-checkout');
    const cartNoticeEl = document.getElementById('sr-cart-notice');
    const cartBadges = document.querySelectorAll('[data-cart-count]');

    function renderCartUI() {
      const items = readCart();
      const totalCount = items.reduce(function (sum, item) { return sum + (item.qty || 1); }, 0);
      const totalPrice = items.reduce(function (sum, item) { return sum + (item.price * (item.qty || 1)); }, 0);

      cartBadges.forEach(function (badge) {
        badge.textContent = String(totalCount);
        badge.classList.toggle('hidden', totalCount === 0);
      });

      if (cartTotalEl) {
        cartTotalEl.textContent = formatter.format(totalPrice) + ' грн';
      }
      if (cartCheckoutBtn) {
        cartCheckoutBtn.disabled = items.length === 0;
      }

      if (!cartItemsList) return;
      cartItemsList.textContent = '';

      if (!items.length) {
        const empty = el('div', 'py-10 text-center text-xs uppercase tracking-[0.14em] text-[#5C686A] dark:text-[#C5BFA8]', 'Кошик порожній. Оберіть вина або дегустаційні сети з колекції.');
        cartItemsList.appendChild(empty);
        return;
      }

      items.forEach(function (item) {
        const row = el('div', 'flex items-center gap-3 p-3 bg-[#DEDBD2]/60 dark:bg-[#202808] border border-[#B0C4B1] dark:border-[#6A784D]/35');

        const img = document.createElement('img');
        const imgSrc = item.image || 'assets/images/bottle_hero.svg';
        img.src = imgSrc;
        img.alt = item.title;
        img.className = 'w-14 h-14 bg-[#FAF6F2] shrink-0 ' + (imgSrc.indexOf('.svg') !== -1 ? 'object-contain p-1' : 'object-cover');

        const info = el('div', 'min-w-0 flex-1');
        info.appendChild(el('div', 'font-serif text-base text-[#2C3537] dark:text-[#F3E7D3] truncate', item.title));
        info.appendChild(el('div', 'text-[11px] text-[#5C686A] dark:text-[#C5BFA8]', formatter.format(item.price) + ' грн × ' + item.qty));

        const controls = el('div', 'flex items-center gap-1');
        const minus = el('button', 'w-7 h-7 border border-[#4A5759]/30 dark:border-[#6A784D]/50 text-xs font-semibold hover:bg-[#4A5759] hover:text-white cursor-pointer', '−');
        minus.type = 'button';
        minus.setAttribute('aria-label', 'Зменшити кількість');
        minus.addEventListener('click', function () { updateQty(item.id, -1); });

        const plus = el('button', 'w-7 h-7 border border-[#4A5759]/30 dark:border-[#6A784D]/50 text-xs font-semibold hover:bg-[#4A5759] hover:text-white cursor-pointer', '+');
        plus.type = 'button';
        plus.setAttribute('aria-label', 'Збільшити кількість');
        plus.addEventListener('click', function () { updateQty(item.id, 1); });

        const del = el('button', 'w-7 h-7 text-xs text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer', '✕');
        del.type = 'button';
        del.setAttribute('aria-label', 'Видалити з кошика');
        del.addEventListener('click', function () { removeItem(item.id); });

        controls.appendChild(minus);
        controls.appendChild(plus);
        controls.appendChild(del);

        row.appendChild(img);
        row.appendChild(info);
        row.appendChild(controls);
        cartItemsList.appendChild(row);
      });
    }

    function openCart() {
      if (!cartBackdrop) return;
      if (cartNoticeEl) cartNoticeEl.classList.add('hidden');
      cartBackdrop.classList.add('is-open');
      cartBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeCart() {
      if (!cartBackdrop) return;
      cartBackdrop.classList.remove('is-open');
      cartBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    function addItem(item) {
      if (!item || !item.id) return;
      const items = readCart();
      const existing = items.find(function (x) { return x.id === item.id; });
      if (existing) {
        existing.qty = (existing.qty || 1) + 1;
      } else {
        items.push({
          id: item.id,
          title: item.title,
          price: Number(item.price) || 0,
          image: item.image,
          qty: 1
        });
      }
      writeCart(items);
      renderCartUI();
      if (window.SomeliaAnalytics) {
        window.SomeliaAnalytics.trackEvent('cart_add', { id: item.id });
      }
    }

    function updateQty(id, delta) {
      const items = readCart().map(function (x) {
        if (x.id === id) x.qty = (x.qty || 1) + delta;
        return x;
      }).filter(function (x) { return x.qty > 0; });
      writeCart(items);
      renderCartUI();
    }

    function removeItem(id) {
      const items = readCart().filter(function (x) { return x.id !== id; });
      writeCart(items);
      renderCartUI();
    }

    cartOpenBtns.forEach(function (btn) { btn.addEventListener('click', openCart); });
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartBackdrop) {
      cartBackdrop.addEventListener('click', function (e) {
        if (e.target === cartBackdrop) closeCart();
      });
    }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && cartBackdrop && cartBackdrop.classList.contains('is-open')) {
        closeCart();
      }
    });

    if (cartCheckoutBtn) {
      cartCheckoutBtn.addEventListener('click', function () {
        const items = readCart();
        if (!items.length) return;
        const sum = items.reduce(function (s, i) { return s + i.price * (i.qty || 1); }, 0);
        writeCart([]);
        renderCartUI();
        if (cartNoticeEl) {
          cartNoticeEl.textContent = 'Замовлення з кошика на ' + formatter.format(sum) + ' грн передано сомельє!';
          cartNoticeEl.classList.remove('hidden');
        }
        if (window.SomeliaAnalytics) {
          window.SomeliaAnalytics.trackEvent('cart_checkout', { total: sum });
        }
      });
    }

    window.SomeliaCart = {
      addItem: addItem,
      open: openCart,
      close: closeCart,
      getItems: readCart
    };

    renderCartUI();
  });
})();
