/**
 * SOMELIA SR MVP — Interactive Pairing Wizard + Tasting Set Calculator
 * Includes Match Score (50/30/20), Date/Time Selection, Home Delivery & RegEx Validation
 */
(function initSomeliaSrPlanner() {
  'use strict';

  const CHEESES = [
    { id: 'hutsul', name: 'Гуцульський овечий', region: 'Карпати', aging: 'Витриманий 18 міс.', intensity: 4.3, flavors: ['Горіховий', 'Пряний', 'Землистий'], tier: '590', image: 'assets/images/cheese_hutsul.png' },
    { id: 'poltava', name: 'Полтавський ніжний', region: 'Полтавщина', aging: 'Молодий козячий', intensity: 2.0, flavors: ['Вершковий', 'Фруктовий', 'Мінеральний'], tier: '350', image: 'assets/images/cheese_poltava.png' },
    { id: 'zakarpattya', name: 'Закарпатський напівтвердий', region: 'Закарпаття', aging: 'Витриманий 6 міс.', intensity: 3.2, flavors: ['Вершковий', 'Горіховий', 'Фруктовий'], tier: '590', image: 'assets/images/cheese_zakarpattya.png' },
    { id: 'brie', name: 'Брі крафтовий', region: 'Полтавщина', aging: "М'який з білою пліснявою", intensity: 2.5, flavors: ['Вершковий', 'Землистий', 'Фруктовий'], tier: '350', image: 'assets/images/card_brie_chardonnay.jpg' },
    { id: 'parmesan', name: 'Карпатський Гранд Резерв', region: 'Карпати', aging: 'Довго витриманий 24 міс.', intensity: 4.7, flavors: ['Горіховий', 'Пряний', 'Мінеральний'], tier: '890', image: 'assets/images/card_parmesan_sauvignon.jpg' },
    { id: 'blue', name: 'Полонинський блакитний', region: 'Закарпаття', aging: 'Витриманий 12 міс.', intensity: 4.8, flavors: ['Пряний', 'Землистий', 'Вершковий'], tier: '890', image: 'assets/images/card_blue_cabernet.jpg' }
  ];

  const WINES = [
    { id: 'odeskyi', name: 'Одеський Чорний 2021', region: 'Одещина', style: 'Червоне сухе', intensity: 4.5, flavors: ['Пряний', 'Горіховий', 'Землистий'], image: 'assets/images/pairing_3.png' },
    { id: 'telti', name: 'Тельті-Курук Резерв', region: 'Одещина', style: 'Біле сухе', intensity: 2.1, flavors: ['Фруктовий', 'Мінеральний', 'Вершковий'], image: 'assets/images/pairing_1.png' },
    { id: 'amber', name: 'Рислінг Бессарабський Амбер', region: 'Бессарабія', style: 'Оранж / Амбер', intensity: 3.4, flavors: ['Горіховий', 'Фруктовий', 'Пряний'], image: 'assets/images/pairing_2.png' },
    { id: 'chardonnay', name: 'Шардоне Карпатський Резерв', region: 'Закарпаття', style: 'Біле витримане', intensity: 3.0, flavors: ['Вершковий', 'Фруктовий', 'Горіховий'], image: 'assets/images/pair_brie_chardonnay.jpg' },
    { id: 'sauvignon', name: 'Совіньйон Блан Мінеральний', region: 'Одещина', style: 'Біле сухе', intensity: 2.6, flavors: ['Мінеральний', 'Фруктовий', 'Пряний'], image: 'assets/images/wine_glass_amber.png' },
    { id: 'cabernet', name: 'Каберне Совіньйон Гранд', region: 'Закарпаття', style: 'Червоне витримане', intensity: 4.8, flavors: ['Пряний', 'Землистий', 'Горіховий'], image: 'assets/images/wine_bottles_row.png' }
  ];

  const SAVED_PAIRS_KEY = 'somelia_sr_saved_pairs';
  const ORDERS_KEY = 'somelia_sr_orders';
  const formatter = new Intl.NumberFormat('uk-UA');

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  function intersect(a, b) {
    const s = new Set(b);
    return a.filter(function (x) { return s.has(x); }).length;
  }

  function scorePair(cheese, wine, state) {
    const combined = Array.from(new Set(cheese.flavors.concat(wine.flavors)));
    const userMatch = state.flavors.length ? intersect(state.flavors, combined) / Math.min(3, state.flavors.length) : 0.7;
    const synergy = intersect(cheese.flavors, wine.flavors) / 3;
    const taste = Math.min(50, Math.max(33, 34 + userMatch * 10 + synergy * 6));

    const avgInt = (cheese.intensity + wine.intensity) / 2;
    const texture = Math.min(30, Math.max(19, 30 - Math.abs(avgInt - state.intensity) * 3.1 - Math.abs(cheese.intensity - wine.intensity) * 1.4));

    const hasAny = state.regions.indexOf('any') !== -1 || !state.regions.length;
    let terroir = 15.5;
    if (hasAny) terroir = cheese.region === wine.region ? 19.5 : 18;
    else {
      const ch = state.regions.indexOf(cheese.region) !== -1;
      const wh = state.regions.indexOf(wine.region) !== -1;
      terroir = ch && wh ? 20 : (ch || wh ? 18.2 : 13.5);
    }

    const total = Math.min(99, Math.max(79, Math.round(taste + texture + terroir)));
    const shared = cheese.flavors.filter(function (f) { return wine.flavors.indexOf(f) !== -1; });
    const note = (shared.length ? shared.slice(0, 2).join(' та ') : cheese.flavors[0] + ' і ' + wine.flavors[0]).toLowerCase();

    return {
      cheese: cheese,
      wine: wine,
      score: total,
      tastePct: Math.round((taste / 50) * 100),
      texturePct: Math.round((texture / 30) * 100),
      terroirPct: Math.round((terroir / 20) * 100),
      summary: '«' + wine.name + '» («' + wine.style + '») гармонійно розкриває сир «' + cheese.name + '», підкреслюючи ' + note + ' ноти.'
    };
  }

  function rankPairs(state) {
    const chList = state.mode === 'cheese'
      ? [CHEESES.find(function (c) { return c.id === state.cheeseId; }) || CHEESES[0]]
      : CHEESES;
    const wnList = state.mode === 'wine'
      ? [WINES.find(function (w) { return w.id === state.wineId; }) || WINES[0]]
      : WINES;

    const list = [];
    chList.forEach(function (c) {
      wnList.forEach(function (w) {
        list.push(scorePair(c, w, state));
      });
    });
    list.sort(function (a, b) { return b.score - a.score; });
    return list;
  }

  document.addEventListener('DOMContentLoaded', function () {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // =========================================================================
    // PART A: PAIRING WIZARD
    // =========================================================================
    const wizardForm = document.getElementById('sr-wizard-form');
    const modeBtns = document.querySelectorAll('[data-wizard-mode]');
    const pickerWrap = document.getElementById('sr-picker-wrap');
    const flavorBtns = document.querySelectorAll('#sr-wizard-flavors [data-flavor]');
    const regionBtns = document.querySelectorAll('#sr-wizard-regions [data-region]');
    const intensitySlider = document.getElementById('sr-intensity-slider');
    const intensityBadge = document.getElementById('sr-intensity-badge');
    const livePreview = document.getElementById('sr-live-preview');
    const resultBox = document.getElementById('sr-wizard-result');
    const savedListEl = document.getElementById('sr-saved-pairs-list');

    const wizardState = {
      mode: 'cheese',
      cheeseId: 'hutsul',
      wineId: 'odeskyi',
      flavors: ['Горіховий', 'Пряний'],
      intensity: 4,
      regions: ['Карпати']
    };

    function readSavedPairs() {
      try {
        const raw = window.localStorage.getItem(SAVED_PAIRS_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (err) {
        return [];
      }
    }

    function savePair(pair) {
      try {
        const list = readSavedPairs();
        const exists = list.some(function (x) { return x.cheeseId === pair.cheese.id && x.wineId === pair.wine.id; });
        if (!exists) {
          list.unshift({
            cheeseId: pair.cheese.id,
            wineId: pair.wine.id,
            title: pair.cheese.name + ' & ' + pair.wine.name,
            score: pair.score
          });
          window.localStorage.setItem(SAVED_PAIRS_KEY, JSON.stringify(list.slice(0, 8)));
        }
      } catch (err) {
        // ignore
      }
      renderSavedPairs();
    }

    function renderSavedPairs() {
      if (!savedListEl) return;
      const list = readSavedPairs();
      savedListEl.textContent = '';
      if (!list.length) {
        savedListEl.appendChild(el('span', 'text-xs text-stone-500 dark:text-stone-400', 'Поки немає збережених пар.'));
        return;
      }
      list.forEach(function (item) {
        savedListEl.appendChild(el('span', 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4EDE5] dark:bg-stone-800 text-xs font-semibold text-[#4A1C28] dark:text-[#D9A86C] border border-stone-200 dark:border-stone-700', '★ ' + item.title + ' (' + item.score + '%)'));
      });
    }

    function syncWizardFilters() {
      wizardState.flavors = Array.from(flavorBtns)
        .filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })
        .map(function (b) { return b.getAttribute('data-flavor'); });

      wizardState.regions = Array.from(regionBtns)
        .filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })
        .map(function (b) { return b.getAttribute('data-region'); });
    }

    function renderPicker() {
      if (!pickerWrap) return;
      pickerWrap.textContent = '';

      if (wizardState.mode === 'free') {
        const banner = el('div', 'p-4 rounded-2xl bg-[#FBF8F4] dark:bg-[#181314] border border-stone-200 dark:border-stone-800 text-sm text-stone-700 dark:text-stone-300',
          'Вільний режим: алгоритм порівняє всі 36 комбінацій крафтових сирів і вин під ваші смакові уподобання.');
        pickerWrap.appendChild(banner);
        return;
      }

      const isCheese = wizardState.mode === 'cheese';
      const items = isCheese ? CHEESES : WINES;
      const selectedId = isCheese ? wizardState.cheeseId : wizardState.wineId;

      pickerWrap.appendChild(el('p', 'text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-3', isCheese ? 'Оберіть сир:' : 'Оберіть вино:'));
      const grid = el('div', 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5');

      items.forEach(function (item) {
        const active = item.id === selectedId;
        const btn = el('button', 'flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all cursor-pointer ' +
          (active ? 'border-[#4A1C28] dark:border-[#D9A86C] bg-[#FDF9EF] dark:bg-[#3D1B22] shadow-sm' : 'border-stone-200 dark:border-stone-800 bg-[#FBF8F4] dark:bg-[#181314] hover:border-stone-400'));
        btn.type = 'button';

        const img = document.createElement('img');
        img.src = item.image;
        img.alt = item.name;
        img.className = 'w-12 h-12 rounded-lg object-cover shrink-0';

        const info = el('div', 'min-w-0');
        info.appendChild(el('div', 'font-serif font-semibold text-sm text-[#4A1C28] dark:text-white truncate', item.name));
        info.appendChild(el('div', 'text-xs text-stone-500 dark:text-stone-400 truncate', item.region + ' • ' + (item.aging || item.style)));

        btn.appendChild(img);
        btn.appendChild(info);
        btn.addEventListener('click', function () {
          if (isCheese) wizardState.cheeseId = item.id;
          else wizardState.wineId = item.id;
          renderPicker();
          updateLivePreview();
        });
        grid.appendChild(btn);
      });

      pickerWrap.appendChild(grid);
    }

    function updateLivePreview() {
      if (!livePreview) return;
      syncWizardFilters();
      const top = rankPairs(wizardState)[0];
      if (!top) return;
      livePreview.textContent = '';
      livePreview.appendChild(el('span', 'text-xs sm:text-sm text-stone-600 dark:text-stone-300', 'Прогноз алгоритму: '));
      livePreview.appendChild(el('strong', 'text-xs sm:text-sm text-[#4A1C28] dark:text-white', top.cheese.name + ' + ' + top.wine.name));
      livePreview.appendChild(el('span', 'px-2.5 py-0.5 rounded-full bg-[#4A1C28] dark:bg-[#D9A86C] text-[#D9A86C] dark:text-[#4A1C28] text-xs font-bold', top.score + '% Match'));
    }

    function renderWizardResult(candidates, activeIdx) {
      if (!resultBox || !candidates.length) return;
      const pair = candidates[activeIdx] || candidates[0];
      resultBox.textContent = '';
      resultBox.classList.remove('hidden');

      const topRow = el('div', 'flex flex-col sm:flex-row items-center gap-6 pb-6 mb-6 border-b border-white/15');
      const ringWrap = el('div', 'relative w-24 h-24 shrink-0 flex flex-col items-center justify-center');
      const ns = 'http://www.w3.org/2000/svg';
      const svg = document.createElementNS(ns, 'svg');
      svg.setAttribute('viewBox', '0 0 100 100');
      svg.setAttribute('class', 'absolute inset-0 w-full h-full -rotate-90');
      const cTrack = document.createElementNS(ns, 'circle');
      cTrack.setAttribute('cx', '50'); cTrack.setAttribute('cy', '50'); cTrack.setAttribute('r', '42');
      cTrack.setAttribute('fill', 'none'); cTrack.setAttribute('stroke', 'rgba(255,255,255,0.15)'); cTrack.setAttribute('stroke-width', '7');
      const cProg = document.createElementNS(ns, 'circle');
      cProg.setAttribute('cx', '50'); cProg.setAttribute('cy', '50'); cProg.setAttribute('r', '42');
      cProg.setAttribute('fill', 'none'); cProg.setAttribute('stroke', '#D9A86C'); cProg.setAttribute('stroke-width', '7');
      cProg.setAttribute('stroke-linecap', 'round');
      cProg.setAttribute('class', 'score-ring-progress');
      const circ = 2 * Math.PI * 42;
      cProg.style.strokeDasharray = String(circ);
      cProg.style.strokeDashoffset = String(circ * (1 - pair.score / 100));
      svg.appendChild(cTrack); svg.appendChild(cProg);
      ringWrap.appendChild(svg);
      ringWrap.appendChild(el('span', 'relative font-serif font-bold text-2xl text-[#D9A86C]', pair.score + '%'));
      ringWrap.appendChild(el('span', 'relative text-[10px] uppercase tracking-widest text-stone-300', 'Match'));

      const textCol = el('div', 'text-center sm:text-left');
      textCol.appendChild(el('span', 'text-[11px] font-bold uppercase tracking-widest text-[#D9A86C]', 'ІДЕАЛЬНА ГАСТРОНОМІЧНА ПАРА'));
      textCol.appendChild(el('h3', 'font-serif font-bold text-2xl sm:text-3xl text-white mt-1 mb-2', pair.cheese.name + ' & ' + pair.wine.name));
      textCol.appendChild(el('p', 'text-sm text-stone-300 leading-relaxed', pair.summary));
      topRow.appendChild(ringWrap);
      topRow.appendChild(textCol);
      resultBox.appendChild(topRow);

      // Alternatives
      if (candidates.length > 1) {
        const altWrap = el('div', 'flex flex-wrap gap-2 mb-6');
        candidates.forEach(function (cand, idx) {
          const isCur = idx === activeIdx;
          const b = el('button', 'px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ' +
            (isCur ? 'bg-[#D9A86C] text-[#4A1C28] border-[#D9A86C]' : 'bg-white/5 text-stone-200 border-white/20 hover:border-[#D9A86C]'),
            cand.cheese.name + ' + ' + cand.wine.name + ' (' + cand.score + '%)');
          b.type = 'button';
          b.addEventListener('click', function () { renderWizardResult(candidates, idx); });
          altWrap.appendChild(b);
        });
        resultBox.appendChild(altWrap);
      }

      // Duo visual
      const duo = el('div', 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-6');
      [
        { img: pair.cheese.image, tag: 'Сир • ' + pair.cheese.region, name: pair.cheese.name, meta: pair.cheese.aging },
        { img: pair.wine.image, tag: 'Вино • ' + pair.wine.region, name: pair.wine.name, meta: pair.wine.style }
      ].forEach(function (cardData) {
        const c = el('div', 'flex items-center gap-4 p-3.5 rounded-2xl bg-white/5 border border-white/10');
        const im = document.createElement('img');
        im.src = cardData.img; im.alt = cardData.name;
        im.className = 'w-20 h-20 rounded-xl object-cover shrink-0';
        const inf = el('div', '');
        inf.appendChild(el('span', 'text-[11px] font-bold uppercase tracking-wider text-[#D9A86C]', cardData.tag));
        inf.appendChild(el('div', 'font-serif font-bold text-lg text-white', cardData.name));
        inf.appendChild(el('div', 'text-xs text-stone-300', cardData.meta));
        c.appendChild(im); c.appendChild(inf);
        duo.appendChild(c);
      });
      resultBox.appendChild(duo);

      // Actions
      const actions = el('div', 'flex flex-wrap gap-3');
      const saveBtn = el('button', 'btn-shimmer px-5 py-2.5 rounded-full bg-[#D9A86C] text-[#4A1C28] text-sm font-bold cursor-pointer', 'Зберегти в Обране ★');
      saveBtn.type = 'button';
      saveBtn.addEventListener('click', function () {
        savePair(pair);
        saveBtn.textContent = 'Збережено ✓';
      });

      const syncBtn = el('button', 'px-5 py-2.5 rounded-full border border-[#D9A86C]/50 text-[#D9A86C] hover:bg-white/10 text-sm font-semibold cursor-pointer', 'Розрахувати бюджет у калькуляторі ↓');
      syncBtn.type = 'button';
      syncBtn.addEventListener('click', function () {
        if (formatSelect) {
          formatSelect.value = pair.cheese.tier;
          calculateTotal();
        }
        const calcSection = document.getElementById('sr-calculator');
        if (calcSection) calcSection.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      });

      actions.appendChild(saveBtn);
      actions.appendChild(syncBtn);
      resultBox.appendChild(actions);
    }

    modeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        wizardState.mode = btn.getAttribute('data-wizard-mode') || 'cheese';
        modeBtns.forEach(function (b) {
          const act = b === btn;
          b.setAttribute('aria-pressed', String(act));
          b.classList.toggle('border-[#4A1C28]', act);
          b.classList.toggle('dark:border-[#D9A86C]', act);
          b.classList.toggle('bg-[#FDF9EF]', act);
          b.classList.toggle('dark:bg-[#3D1B22]', act);
          b.classList.toggle('border-stone-200', !act);
          b.classList.toggle('dark:border-stone-800', !act);
        });
        renderPicker();
        updateLivePreview();
      });
    });

    flavorBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const next = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', String(next));
        btn.classList.toggle('bg-[#4A1C28]', next);
        btn.classList.toggle('text-[#D9A86C]', next);
        btn.classList.toggle('dark:bg-[#D9A86C]', next);
        btn.classList.toggle('dark:text-[#4A1C28]', next);
        btn.classList.toggle('bg-white', !next);
        btn.classList.toggle('text-stone-700', !next);
        btn.classList.toggle('dark:bg-[#181314]', !next);
        btn.classList.toggle('dark:text-stone-200', !next);
        updateLivePreview();
      });
    });

    regionBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const isAny = btn.getAttribute('data-region') === 'any';
        if (isAny) {
          regionBtns.forEach(function (b) {
            const act = b === btn;
            b.setAttribute('aria-pressed', String(act));
            b.classList.toggle('bg-[#4A1C28]', act);
            b.classList.toggle('text-[#D9A86C]', act);
            b.classList.toggle('dark:bg-[#D9A86C]', act);
            b.classList.toggle('dark:text-[#4A1C28]', act);
          });
        } else {
          const anyBtn = document.querySelector('#sr-wizard-regions [data-region="any"]');
          if (anyBtn) {
            anyBtn.setAttribute('aria-pressed', 'false');
            anyBtn.classList.remove('bg-[#4A1C28]', 'text-[#D9A86C]', 'dark:bg-[#D9A86C]', 'dark:text-[#4A1C28]');
          }
          const next = btn.getAttribute('aria-pressed') !== 'true';
          btn.setAttribute('aria-pressed', String(next));
          btn.classList.toggle('bg-[#4A1C28]', next);
          btn.classList.toggle('text-[#D9A86C]', next);
          btn.classList.toggle('dark:bg-[#D9A86C]', next);
          btn.classList.toggle('dark:text-[#4A1C28]', next);
        }
        updateLivePreview();
      });
    });

    if (intensitySlider) {
      const updateInt = function () {
        const v = parseFloat(intensitySlider.value) || 4;
        wizardState.intensity = v;
        intensitySlider.style.setProperty('--slider-progress', (((v - 1) / 4) * 100) + '%');
        if (intensityBadge) {
          intensityBadge.textContent = v < 2 ? 'Делікатний' : v < 3 ? "М'який" : v < 3.8 ? 'Збалансований' : v < 4.5 ? 'Виразний' : 'Насичений';
        }
        updateLivePreview();
      };
      intensitySlider.addEventListener('input', updateInt);
      updateInt();
    }

    if (wizardForm) {
      wizardForm.addEventListener('submit', function (e) {
        e.preventDefault();
        syncWizardFilters();
        const ranked = rankPairs(wizardState).slice(0, 3);
        renderWizardResult(ranked, 0);
        if (resultBox) resultBox.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'nearest' });
      });
    }

    renderPicker();
    updateLivePreview();
    renderSavedPairs();

    // =========================================================================
    // PART B: TASTING CALCULATOR + DATE + HOME DELIVERY + REGEX VALIDATION
    // =========================================================================
    const guestsInput = document.getElementById('guests-count');
    const guestsError = document.getElementById('guests-error');
    const formatSelect = document.getElementById('tasting-format');
    const optSommelier = document.getElementById('opt-sommelier');
    const optOakBox = document.getElementById('opt-oak-box');
    const optDelivery = document.getElementById('opt-delivery');
    const totalPriceEl = document.getElementById('total-price');
    const perGuestEl = document.getElementById('per-guest-price');
    const cheeseWeightEl = document.getElementById('calc-cheese-weight');
    const wineBottlesEl = document.getElementById('calc-wine-bottles');
    const extrasWrap = document.getElementById('calc-selected-extras-wrap');
    const extrasListEl = document.getElementById('calc-selected-extras-list');
    const orderBtn = document.getElementById('order-tasting-btn');

    const dateInput = document.getElementById('tasting-date');
    const dateError = document.getElementById('date-error');
    const timeSlotBtns = document.querySelectorAll('#tasting-time-slots [data-time-slot]');
    const datetimeSummaryEl = document.getElementById('calc-delivery-datetime');
    const deliverySummaryEl = document.getElementById('calc-delivery-summary');

    const pickupBtn = document.getElementById('delivery-mode-pickup');
    const homeBtn = document.getElementById('delivery-mode-home');
    const pickupNote = document.getElementById('pickup-info-note');
    const homeFieldsWrap = document.getElementById('home-delivery-fields');
    const deliveryCity = document.getElementById('delivery-city');
    const deliveryStreet = document.getElementById('delivery-street');
    const deliveryStreetErr = document.getElementById('delivery-street-error');
    const deliveryApt = document.getElementById('delivery-apt');
    const deliveryAptErr = document.getElementById('delivery-apt-error');
    const deliveryName = document.getElementById('delivery-name');
    const deliveryNameErr = document.getElementById('delivery-name-error');
    const deliveryPhone = document.getElementById('delivery-phone');
    const deliveryPhoneErr = document.getElementById('delivery-phone-error');
    const deliveryComment = document.getElementById('delivery-comment');
    const deliveryCommentErr = document.getElementById('delivery-comment-error');
    const deliveryContactless = document.getElementById('delivery-contactless');

    const orderModal = document.getElementById('tasting-order-modal');
    const orderModalClose = document.getElementById('order-modal-close');
    const modalDoneBtn = document.getElementById('modal-done-btn');
    const modalCopyBtn = document.getElementById('modal-copy-btn');

    if (!guestsInput || !formatSelect || !totalPriceEl) return;

    const EXTRAS = [
      { key: 'sommelier', input: optSommelier, label: 'Послуги сомельє (2 год)', price: 1500 },
      { key: 'oakBox', input: optOakBox, label: 'Дубовий бокс та ніж', price: 600 },
      { key: 'delivery', input: optDelivery, label: 'Експрес-доставка (термобокс)', price: 250 }
    ];

    let isFirst = true;
    let isGuestsOk = true;
    let isDateOk = true;
    let deliveryMode = 'pickup';
    let selectedSlot = '18:00–21:00';
    let shownTotal = null;
    let receiptText = '';

    function formatLocalISO(d) {
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function addDays(d, n) {
      const copy = new Date(d.getFullYear(), d.getMonth(), d.getDate());
      copy.setDate(copy.getDate() + n);
      return copy;
    }

    function formatUaDate(iso) {
      if (!iso) return '—';
      const p = iso.split('-').map(Number);
      return new Intl.DateTimeFormat('uk-UA', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(p[0], p[1] - 1, p[2]));
    }

    function syncOrderBtn() {
      if (!orderBtn) return;
      const ok = isGuestsOk && isDateOk;
      orderBtn.disabled = !ok;
      orderBtn.classList.toggle('opacity-50', !ok);
      orderBtn.classList.toggle('cursor-not-allowed', !ok);
    }

    function shake(target) {
      if (!target || prefersReduced) return;
      target.classList.remove('input-shake');
      void target.offsetWidth;
      target.classList.add('input-shake');
    }

    function animateTotal(targetVal) {
      if (prefersReduced || isFirst || shownTotal === null || shownTotal === targetVal) {
        totalPriceEl.textContent = formatter.format(targetVal);
        shownTotal = targetVal;
        return;
      }
      const from = shownTotal;
      const start = performance.now();
      totalPriceEl.classList.remove('calc-price-flash');
      void totalPriceEl.offsetWidth;
      totalPriceEl.classList.add('calc-price-flash');

      function tick(now) {
        const p = Math.min(1, (now - start) / 360);
        const eased = 1 - Math.pow(1 - p, 3);
        const cur = Math.round(from + (targetVal - from) * eased);
        totalPriceEl.textContent = formatter.format(cur);
        shownTotal = cur;
        if (p < 1) window.requestAnimationFrame(tick);
      }
      window.requestAnimationFrame(tick);
    }

    function syncExtrasUI() {
      if (!extrasWrap || !extrasListEl) return;
      extrasListEl.textContent = '';
      let count = 0;

      EXTRAS.forEach(function (meta) {
        const checked = Boolean(meta.input && meta.input.checked);
        const card = meta.input ? meta.input.closest('.calc-option-card') : null;
        if (card) card.classList.toggle('is-checked', checked);

        if (checked) {
          count += 1;
          const li = el('li', 'calc-extra-item flex items-center justify-between px-3 py-1.5 rounded-lg bg-white/10 text-xs text-stone-100');
          li.appendChild(el('span', '', '• ' + meta.label));
          li.appendChild(el('span', 'font-bold text-[#D9A86C]', '+' + formatter.format(meta.price) + ' грн'));
          extrasListEl.appendChild(li);
        }
      });

      extrasWrap.classList.toggle('hidden', count === 0);
    }

    function calculateTotal() {
      syncExtrasUI();
      const raw = (guestsInput.value || '').trim();
      const num = parseFloat(raw);

      if (!raw || Number.isNaN(num) || !Number.isFinite(num) || num < 1 || num > 50) {
        isGuestsOk = false;
        const msg = !raw
          ? 'Введіть кількість гостей (1–50).'
          : num <= 0
            ? 'Мінімальна кількість гостей — 1 особа.'
            : num > 50
              ? 'Максимум 50 гостей для онлайн-калькулятора.'
              : 'Введіть ціле число від 1 до 50.';

        if (guestsError) {
          guestsError.textContent = msg;
          guestsError.classList.remove('hidden');
        }
        guestsInput.setAttribute('aria-invalid', 'true');
        if (!isFirst) shake(guestsInput);
        totalPriceEl.textContent = '—';
        if (perGuestEl) perGuestEl.textContent = '—';
        if (cheeseWeightEl) cheeseWeightEl.textContent = '—';
        if (wineBottlesEl) wineBottlesEl.textContent = '—';
        shownTotal = null;
        syncOrderBtn();
        isFirst = false;
        return;
      }

      if (!Number.isInteger(num)) {
        guestsInput.value = String(Math.round(num));
        calculateTotal();
        return;
      }

      isGuestsOk = true;
      if (guestsError) guestsError.classList.add('hidden');
      guestsInput.setAttribute('aria-invalid', 'false');
      syncOrderBtn();

      const tierPrice = parseFloat(formatSelect.value) || 590;
      const extrasSum = EXTRAS.reduce(function (s, m) {
        return s + (m.input && m.input.checked ? m.price : 0);
      }, 0);

      const total = Math.round(num * tierPrice + extrasSum);
      const perGuest = Math.round(total / num);
      const grams = num * 150;
      const bottles = Math.ceil(num * 0.5);

      animateTotal(total);
      if (perGuestEl) perGuestEl.textContent = formatter.format(perGuest);
      if (cheeseWeightEl) cheeseWeightEl.textContent = grams >= 1000 ? (grams / 1000).toFixed(1) + ' кг (150 г/ос.)' : grams + ' г (150 г/ос.)';
      if (wineBottlesEl) wineBottlesEl.textContent = bottles + (bottles === 1 ? ' пляшка' : bottles < 5 ? ' пляшки' : ' пляшок') + ' (~0.5 пл./ос.)';
      isFirst = false;
    }

    function validateDate() {
      if (!dateInput) return true;
      const now = new Date();
      const todayIso = formatLocalISO(now);
      const maxIso = formatLocalISO(addDays(now, 90));
      const val = (dateInput.value || '').trim();

      if (!val || val < todayIso || val > maxIso) {
        isDateOk = false;
        if (dateError) {
          dateError.textContent = !val ? 'Оберіть дату.' : val < todayIso ? 'Дата не може бути в минулому.' : 'Бронювання доступне до 90 днів.';
          dateError.classList.remove('hidden');
        }
        dateInput.setAttribute('aria-invalid', 'true');
        shake(dateInput);
        if (datetimeSummaryEl) datetimeSummaryEl.textContent = 'Оберіть дату';
        syncOrderBtn();
        return false;
      }

      isDateOk = true;
      if (dateError) dateError.classList.add('hidden');
      dateInput.setAttribute('aria-invalid', 'false');
      if (datetimeSummaryEl) datetimeSummaryEl.textContent = formatUaDate(val) + ', ' + selectedSlot;
      syncOrderBtn();
      return true;
    }

    // Strict Delivery Validators
    function validateStreet(raw) {
      const v = (raw || '').trim();
      if (!v) return { valid: false, message: 'Вкажіть вулицю та номер будинку (напр. вул. Хрещатик, 22).' };
      const letters = (v.match(/[А-Яа-яІіЇїЄєҐґA-Za-z]/gu) || []).length;
      const ok = /^[А-Яа-яІіЇїЄєҐґA-Za-z]/u.test(v) && letters >= 3 && /(?:[\s.,№/]+)\d+[А-Яа-яІіЇїЄєҐґA-Za-z]?/u.test(v) && !/(.)\1{3,}/iu.test(v);
      return ok ? { valid: true, message: '' } : { valid: false, message: 'Введіть назву вулиці та номер будинку через пробіл (напр. вул. Хрещатик, 22).' };
    }

    function validateApt(raw) {
      const v = (raw || '').trim();
      if (!v) return { valid: true, message: '' };
      const ok = /^[А-Яа-яІіЇїЄєҐґA-Za-z0-9\s.,\-/]+$/u.test(v) && /\d/.test(v) && !/\d{5,}/.test(v) && !/(.)\1{3,}/iu.test(v);
      return ok ? { valid: true, message: '' } : { valid: false, message: 'Вкажіть коректну квартиру або поверх (напр. кв. 14).' };
    }

    function validateFullName(raw) {
      const v = (raw || '').trim();
      if (!v) return { valid: false, message: "Вкажіть ім'я та прізвище отримувача." };
      if (!/^[А-Яа-яІіЇїЄєҐґA-Za-z\s'\-]+$/u.test(v)) return { valid: false, message: 'Допускаються лише літери, пробіли, дефіс та апостроф.' };
      const words = v.split(/\s+/).filter(Boolean);
      if (words.length < 2 || words.length > 4) return { valid: false, message: "Вкажіть і ім'я, і прізвище через пробіл (напр. Олена Коваленко)." };
      for (let i = 0; i < words.length; i += 1) {
        const w = words[i];
        const lCount = (w.match(/[А-Яа-яІіЇїЄєҐґA-Za-z]/gu) || []).length;
        if (lCount < 2 || !/[аеєиіїоуюяaeiouy]/iu.test(w) || /(.)\1{2,}/iu.test(w)) {
          return { valid: false, message: 'Перевірте написання імені та прізвища.' };
        }
      }
      return { valid: true, message: '' };
    }

    function validatePhone(raw) {
      const v = (raw || '').trim();
      if (!v) return { valid: false, message: 'Введіть номер телефону.' };
      if (!/^[+\d\s\-()]+$/.test(v)) return { valid: false, message: 'Лише цифри та символи + ( ) -' };
      const digits = v.replace(/\D/g, '');
      const ok = ((digits.length === 12 && digits.startsWith('380')) || (digits.length === 10 && digits.startsWith('0'))) && !/(.)\1{6,}/.test(digits);
      return ok ? { valid: true, message: '' } : { valid: false, message: 'Формат: +380 67 123 45 67 або 067 123 45 67.' };
    }

    function validateComment(raw) {
      const v = (raw || '').trim();
      if (!v) return { valid: true, message: '' };
      if (v.length < 4 || /(.)\1{3,}/iu.test(v)) return { valid: false, message: 'Мінімум 4 символи без повторів або залиште порожнім.' };
      return { valid: true, message: '' };
    }

    const DELIVERY_FIELDS = [
      { input: deliveryStreet, err: deliveryStreetErr, fn: validateStreet, req: true },
      { input: deliveryApt, err: deliveryAptErr, fn: validateApt, req: false },
      { input: deliveryName, err: deliveryNameErr, fn: validateFullName, req: true },
      { input: deliveryPhone, err: deliveryPhoneErr, fn: validatePhone, req: true },
      { input: deliveryComment, err: deliveryCommentErr, fn: validateComment, req: false }
    ];

    function checkField(cfg, showEmpty, doShake) {
      if (!cfg.input) return true;
      const val = (cfg.input.value || '').trim();
      if (!val && !showEmpty) {
        cfg.input.classList.remove('border-red-500', 'border-emerald-500');
        cfg.input.setAttribute('aria-invalid', 'false');
        if (cfg.err) cfg.err.classList.add('hidden');
        return !cfg.req;
      }
      const res = cfg.fn(cfg.input.value);
      if (!res.valid) {
        cfg.input.classList.remove('border-emerald-500');
        cfg.input.classList.add('border-red-500');
        cfg.input.setAttribute('aria-invalid', 'true');
        if (cfg.err) { cfg.err.textContent = res.message; cfg.err.classList.remove('hidden'); }
        if (doShake) shake(cfg.input);
        return false;
      }
      cfg.input.classList.remove('border-red-500');
      cfg.input.classList.toggle('border-emerald-500', val.length > 0);
      cfg.input.setAttribute('aria-invalid', 'false');
      if (cfg.err) cfg.err.classList.add('hidden');
      return true;
    }

    function setDeliveryMode(mode, syncOpt) {
      deliveryMode = mode === 'home' ? 'home' : 'pickup';
      if (pickupBtn) pickupBtn.setAttribute('aria-pressed', String(deliveryMode === 'pickup'));
      if (homeBtn) homeBtn.setAttribute('aria-pressed', String(deliveryMode === 'home'));
      if (pickupBtn) {
        pickupBtn.classList.toggle('border-[#C9A44C]', deliveryMode === 'pickup');
        pickupBtn.classList.toggle('bg-[#FDF9EF]', deliveryMode === 'pickup');
        pickupBtn.classList.toggle('dark:bg-[#321C22]', deliveryMode === 'pickup');
      }
      if (homeBtn) {
        homeBtn.classList.toggle('border-[#C9A44C]', deliveryMode === 'home');
        homeBtn.classList.toggle('bg-[#FDF9EF]', deliveryMode === 'home');
        homeBtn.classList.toggle('dark:bg-[#321C22]', deliveryMode === 'home');
      }
      if (homeFieldsWrap) homeFieldsWrap.classList.toggle('is-open', deliveryMode === 'home');
      if (pickupNote) pickupNote.classList.toggle('hidden', deliveryMode === 'home');

      if (syncOpt && optDelivery) {
        optDelivery.checked = deliveryMode === 'home';
        calculateTotal();
      }
      if (deliverySummaryEl) {
        if (deliveryMode === 'pickup') deliverySummaryEl.textContent = 'Самовивіз (Київ)';
        else {
          const c = deliveryCity ? deliveryCity.value : 'Київ';
          const s = deliveryStreet ? deliveryStreet.value.trim() : '';
          deliverySummaryEl.textContent = s ? 'На дім: ' + c + ', ' + s : 'Доставка на дім (' + c + ')';
        }
      }
    }

    if (dateInput) {
      const now = new Date();
      dateInput.min = formatLocalISO(now);
      dateInput.max = formatLocalISO(addDays(now, 90));
      dateInput.value = formatLocalISO(addDays(now, 1));
      dateInput.addEventListener('change', validateDate);
      validateDate();
    }

    timeSlotBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectedSlot = btn.getAttribute('data-time-slot') || '18:00–21:00';
        timeSlotBtns.forEach(function (b) {
          const act = b === btn;
          b.setAttribute('aria-pressed', String(act));
          b.classList.toggle('bg-[#4A1C28]', act);
          b.classList.toggle('text-[#D9A86C]', act);
          b.classList.toggle('dark:bg-[#D9A86C]', act);
          b.classList.toggle('dark:text-[#4A1C28]', act);
        });
        validateDate();
      });
    });

    if (pickupBtn) pickupBtn.addEventListener('click', function () { setDeliveryMode('pickup', true); });
    if (homeBtn) homeBtn.addEventListener('click', function () { setDeliveryMode('home', true); });
    if (deliveryCity) deliveryCity.addEventListener('change', function () { setDeliveryMode(deliveryMode, false); });

    DELIVERY_FIELDS.forEach(function (cfg) {
      if (!cfg.input) return;
      cfg.input.addEventListener('input', function () {
        checkField(cfg, false, false);
        if (cfg.input === deliveryStreet) setDeliveryMode(deliveryMode, false);
      });
      cfg.input.addEventListener('blur', function () {
        if (deliveryMode === 'home') checkField(cfg, true, false);
      });
    });

    guestsInput.addEventListener('input', calculateTotal);
    formatSelect.addEventListener('change', calculateTotal);
    if (optSommelier) optSommelier.addEventListener('change', calculateTotal);
    if (optOakBox) optOakBox.addEventListener('change', calculateTotal);
    if (optDelivery) {
      optDelivery.addEventListener('change', function () {
        setDeliveryMode(optDelivery.checked ? 'home' : 'pickup', false);
        calculateTotal();
      });
    }

    function closeModal() {
      if (!orderModal) return;
      orderModal.classList.remove('is-open');
      orderModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (orderModalClose) orderModalClose.addEventListener('click', closeModal);
    if (modalDoneBtn) modalDoneBtn.addEventListener('click', closeModal);
    if (orderModal) {
      orderModal.addEventListener('click', function (e) {
        if (e.target === orderModal) closeModal();
      });
    }

    if (modalCopyBtn) {
      modalCopyBtn.addEventListener('click', function () {
        if (navigator.clipboard && receiptText) {
          navigator.clipboard.writeText(receiptText).then(function () {
            modalCopyBtn.textContent = 'Скопійовано ✓';
            window.setTimeout(function () { modalCopyBtn.textContent = 'Скопіювати чек'; }, 1800);
          }).catch(function () {});
        }
      });
    }

    if (orderBtn) {
      orderBtn.addEventListener('click', function () {
        if (orderBtn.disabled || !validateDate()) return;
        if (deliveryMode === 'home') {
          let firstBad = null;
          let okAll = true;
          DELIVERY_FIELDS.forEach(function (cfg) {
            const ok = checkField(cfg, true, true);
            if (!ok) { okAll = false; if (!firstBad) firstBad = cfg.input; }
          });
          if (!okAll) {
            if (firstBad) firstBad.focus();
            return;
          }
        }

        const code = 'SML-' + Math.floor(1000 + Math.random() * 9000);
        const setTxt = formatSelect.options[formatSelect.selectedIndex].textContent.split('—')[0].trim();
        const dtTxt = formatUaDate(dateInput ? dateInput.value : '') + ', ' + selectedSlot;
        const delivTxt = deliveryMode === 'home'
          ? 'Доставка на дім: ' + (deliveryCity ? deliveryCity.value : 'Київ') + ', ' + deliveryStreet.value.trim() +
            (deliveryApt && deliveryApt.value.trim() ? ', ' + deliveryApt.value.trim() : '') +
            ' • ' + deliveryName.value.trim() + ' (' + deliveryPhone.value.trim() + ')' +
            (deliveryContactless && deliveryContactless.checked ? ' • Безконтактна доставка' : '')
          : 'Самовивіз: Київ, вул. Спаська, 12';
        const totalTxt = totalPriceEl.textContent + ' грн';

        const setEl = function (id, txt) { const n = document.getElementById(id); if (n) n.textContent = txt; };
        setEl('modal-order-number', code);
        setEl('modal-receipt-set', setTxt);
        setEl('modal-receipt-guests', guestsInput.value + ' ос. • ' + (cheeseWeightEl ? cheeseWeightEl.textContent : ''));
        setEl('modal-receipt-datetime', dtTxt);
        setEl('modal-receipt-delivery', delivTxt);
        setEl('modal-receipt-total', totalTxt);

        receiptText = ['SOMELIA ' + code, setTxt, dtTxt, delivTxt, 'Разом: ' + totalTxt].join('\n');

        try {
          const prev = JSON.parse(window.localStorage.getItem(ORDERS_KEY) || '[]');
          prev.unshift({ code: code, set: setTxt, datetime: dtTxt, delivery: delivTxt, total: totalTxt });
          window.localStorage.setItem(ORDERS_KEY, JSON.stringify(prev.slice(0, 10)));
        } catch (err) {
          // ignore
        }

        if (window.SomeliaAnalytics) {
          window.SomeliaAnalytics.trackEvent('order_submit', { code: code, mode: deliveryMode });
        }

        if (orderModal) {
          orderModal.classList.add('is-open');
          orderModal.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';
        }
      });
    }

    setDeliveryMode('pickup', false);
    calculateTotal();
  });
})();
