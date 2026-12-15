/**
 * SOMELIA Wine Atelier — Beginner-Friendly 7-Criteria Wine Configurator + Wine Tasting Calculator
 */
(function initSomeliaSrPlanner() {
  'use strict';

  const CATALOG_WINES = [
    {
      id: 'odeskyi-chornyi',
      name: 'Одеський Чорний 2021',
      styleKey: 'red',
      styleLabel: 'Червоне сухе',
      region: 'Одещина',
      price: 540,
      isSet: false,
      sweetnessKey: 'dry',
      sweetnessRank: 1,
      tanninsKey: 'high',
      temp: '16–18°C',
      intensity: 4.5,
      acidity: 3.2,
      agingKey: 'oak',
      agingLabel: 'У дубових бочках',
      pairings: ['meat', 'cheese', 'celebration'],
      pairingNote: 'Стейк на грилі, томлена яловичина, витримані сири',
      flavors: ['Ягоди', 'Деревні та пряні', 'Трави'],
      tier: '590',
      image: 'assets/images/bottle_red_studio.svg',
      companionId: 'telti-kuruk',
      desc: 'Флагманський український автохтон з нотами чорної шовковиці, терену, чорного перцю та делікатного дубу.'
    },
    {
      id: 'telti-kuruk',
      name: 'Тельті-Курук Резерв',
      styleKey: 'white',
      styleLabel: 'Біле сухе',
      region: 'Одещина',
      price: 490,
      isSet: false,
      sweetnessKey: 'dry',
      sweetnessRank: 1,
      tanninsKey: 'soft',
      temp: '8–10°C',
      intensity: 2.2,
      acidity: 4.2,
      agingKey: 'steel',
      agingLabel: 'У сталевих резервуарах',
      pairings: ['seafood', 'light_dinner', 'aperitif', 'poultry'],
      pairingNote: 'Чорноморські устриці, біла риба, легкі салати',
      flavors: ['Фрукти', 'Квіти', 'Цитрусові', 'Мінеральні'],
      tier: '350',
      image: 'assets/images/bottle_white_studio.svg',
      companionId: 'pinot-noir-rose',
      desc: 'Унікальний білий автохтон із піщаних схилів Шабо: біла акація, айва, морська сіль і хрустка свіжість.'
    },
    {
      id: 'riesling-amber',
      name: 'Рислінг Бессарабський Амбер',
      styleKey: 'amber',
      styleLabel: 'Оранжеве (Амбер)',
      region: 'Бессарабія',
      price: 580,
      isSet: false,
      sweetnessKey: 'dry',
      sweetnessRank: 2,
      tanninsKey: 'medium',
      temp: '12–14°C',
      intensity: 3.5,
      acidity: 3.7,
      agingKey: 'skin',
      agingLabel: 'З витримкою на шкірці',
      pairings: ['cheese', 'poultry', 'celebration'],
      pairingNote: 'Качка з айвою, пряна паста, тверді крафтові сири',
      flavors: ['Мед і сухофрукти', 'Фрукти', 'Трави', 'Мінеральні'],
      tier: '590',
      image: 'assets/images/bottle_amber_studio.svg',
      companionId: 'odeskyi-chornyi',
      desc: 'Бурштиновий Рислінг тривалої мацерації на меззі: курага, медові стільники, шафран і цедра апельсина.'
    },
    {
      id: 'pinot-noir-rose',
      name: 'Піно Нуар Розе 2023',
      styleKey: 'rose',
      styleLabel: 'Рожеве сухе',
      region: 'Поділля',
      price: 460,
      isSet: false,
      sweetnessKey: 'dry',
      sweetnessRank: 2,
      tanninsKey: 'soft',
      temp: '8–10°C',
      intensity: 2.4,
      acidity: 4.0,
      agingKey: 'steel',
      agingLabel: 'У сталевих резервуарах',
      pairings: ['light_dinner', 'aperitif', 'seafood', 'poultry'],
      pairingNote: 'Тартар із лосося, легка вечеря, ягідні закуски на терасі',
      flavors: ['Ягоди', 'Квіти', 'Цитрусові', 'Мінеральні'],
      tier: '350',
      image: 'assets/images/bottle_rose_studio.svg',
      companionId: 'chardonnay-brut',
      desc: 'Ніжне блідо-рожеве вино з вапнякових схилів Дністра: лісова суниця, пелюстки шипшини та рожевий грейпфрут.'
    },
    {
      id: 'chardonnay-brut',
      name: 'Шардоне Брют Натюр',
      styleKey: 'sparkling',
      styleLabel: 'Ігристе сухе (брют)',
      region: 'Київщина',
      price: 620,
      isSet: false,
      sweetnessKey: 'dry',
      sweetnessRank: 1,
      tanninsKey: 'soft',
      temp: '6–8°C',
      intensity: 2.8,
      acidity: 4.6,
      agingKey: 'classic',
      agingLabel: 'Класичним методом',
      pairings: ['aperitif', 'light_dinner', 'seafood', 'celebration'],
      pairingNote: 'Морепродукти, м’які вершкові сири, святковий аперитив',
      flavors: ['Цитрусові', 'Фрукти', 'Квіти', 'Мінеральні'],
      tier: '590',
      image: 'assets/images/bottle_sparkling_studio.svg',
      companionId: 'telti-kuruk',
      desc: 'Класична шампанізація в пляшці без дозажу: тонкий перляж, лайм, зелене яблуко та тепла скоринка бріоші.'
    },
    {
      id: 'cabernet-grand',
      name: 'Каберне Совіньйон Гранд',
      styleKey: 'red',
      styleLabel: 'Червоне витримане',
      region: 'Закарпаття',
      price: 650,
      isSet: false,
      sweetnessKey: 'dry',
      sweetnessRank: 1,
      tanninsKey: 'high',
      temp: '16–18°C',
      intensity: 4.8,
      acidity: 3.4,
      agingKey: 'oak',
      agingLabel: 'У дубових бочках',
      pairings: ['meat', 'cheese', 'gift'],
      pairingNote: 'Каре ягняти, дичина, витриманий козячий сир',
      flavors: ['Ягоди', 'Деревні та пряні', 'Трави'],
      tier: '890',
      image: 'assets/images/bottle_cabernet_studio.svg',
      companionId: 'riesling-amber',
      desc: 'Потужне резервне вино з вулканічних схилів Берегівщини: чорна смородина, тютюновий лист, какао й оксамитові таніни.'
    },
    {
      id: 'set-autochthon-trio',
      name: 'Сет «Автохтони України» (3 пляшки)',
      styleKey: 'set',
      styleLabel: 'Дегустаційний сет 3×750 мл',
      region: 'Одещина',
      price: 1490,
      isSet: true,
      sweetnessKey: 'dry',
      sweetnessRank: 2,
      tanninsKey: 'medium',
      temp: '8–18°C',
      intensity: 3.6,
      acidity: 3.8,
      agingKey: 'oak',
      agingLabel: 'Різні технології',
      pairings: ['gift', 'celebration', 'cheese', 'aperitif'],
      pairingNote: 'Дегустаційна вечеря на 4–6 гостей або статусний подарунок',
      flavors: ['Ягоди', 'Фрукти', 'Мед і сухофрукти', 'Мінеральні'],
      tier: '590',
      image: 'assets/images/bottle_hero.svg',
      companionId: 'chardonnay-brut',
      desc: 'Авторське тріо українських сортів: Тельті-Курук, Бессарабський Амбер та Одеський Чорний у подарунковому тубусі.'
    },
    {
      id: 'set-terroir-flight',
      name: 'Сет «П’ять терруарів Резерв» (5 пляшок)',
      styleKey: 'set',
      styleLabel: 'Колекційний сет 5×750 мл',
      region: 'Закарпаття',
      price: 2590,
      isSet: true,
      sweetnessKey: 'dry',
      sweetnessRank: 1,
      tanninsKey: 'high',
      temp: '6–18°C',
      intensity: 4.3,
      acidity: 3.9,
      agingKey: 'oak',
      agingLabel: 'У дубових бочках та класика',
      pairings: ['gift', 'celebration', 'meat'],
      pairingNote: 'Повна винна подорож п’ятьма регіонами України',
      flavors: ['Деревні та пряні', 'Фрукти', 'Мед і сухофрукти'],
      tier: '890',
      image: 'assets/images/bottle_saperavi_studio.svg',
      companionId: 'chardonnay-brut',
      desc: 'П’ять знакових релізів із Закарпаття, Поділля, Київщини, Бессарабії та Одещини з картками сомельє.'
    }
  ];

  const SAVED_WINES_KEY = 'somelia_sr_saved_wines';
  const ORDERS_KEY = 'somelia_sr_orders';
  const BUDGET_FORMATS = {
    any: { min: 400, max: 2600, step: 20, gap: 40, ticks: ['400 грн', '700 грн (пляшки)', '1 500 грн (сети)', '2 600 грн'] },
    bottle: { min: 400, max: 750, step: 10, gap: 30, ticks: ['400 грн', '500 грн', '600 грн', '750 грн'] },
    set: { min: 1400, max: 2600, step: 20, gap: 100, ticks: ['1 400 грн', '1 800 грн', '2 200 грн', '2 600 грн'] }
  };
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

  function getBudgetBounds(format) {
    return BUDGET_FORMATS[format] || BUDGET_FORMATS.any;
  }

  function isFullBudgetRange(state) {
    const b = getBudgetBounds(state.budgetFormat);
    return state.budgetMin <= b.min && state.budgetMax >= b.max;
  }

  function scoreWineByCriteria(wine, state) {
    let raw = 42;

    const styleAny = !state.styles.length || state.styles.indexOf('any') !== -1;
    if (styleAny) {
      raw += 10;
    } else if (state.styles.indexOf(wine.styleKey) !== -1) {
      raw += 26;
    } else {
      raw -= 22;
    }

    const pairingAny = !state.pairings.length || state.pairings.indexOf('any') !== -1;
    if (pairingAny) {
      raw += 8;
    } else {
      const pairingHits = intersect(state.pairings, wine.pairings);
      if (pairingHits > 0) {
        raw += 12 + (pairingHits / Math.min(state.pairings.length, wine.pairings.length)) * 6;
      } else {
        raw -= 10;
      }
    }

    const sweetAny = !state.sweetness.length || state.sweetness.indexOf('any') !== -1;
    if (sweetAny) {
      raw += 6;
    } else {
      let bestSweet = -6;
      state.sweetness.forEach(function (sw) {
        let pts = -6;
        if (sw === 'dry') pts = wine.sweetnessRank === 1 ? 14 : 10;
        else if (sw === 'semi-dry') pts = wine.sweetnessRank === 2 ? 12 : 4;
        else pts = wine.sweetnessRank === 2 ? 8 : -6;
        if (pts > bestSweet) bestSweet = pts;
      });
      raw += bestSweet;
    }

    if (state.flavors.length) {
      const flavorHits = intersect(state.flavors, wine.flavors);
      if (flavorHits > 0) {
        raw += 8 + (flavorHits / Math.min(3, state.flavors.length)) * 12;
      } else {
        raw -= 6;
      }
    } else {
      raw += 8;
    }

    const bodyDiff = Math.abs(wine.intensity - state.intensity);
    const acidDiff = Math.abs(wine.acidity - state.acidity);
    const textureWeight = (state.intensityTouched || state.acidityTouched) ? 1.25 : 0.65;
    const structureScore = (Math.max(0, 7 - bodyDiff * 2.2) + Math.max(0, 7 - acidDiff * 2.2)) * textureWeight;
    raw += structureScore;

    if (state.tannins !== 'any') {
      if (wine.tanninsKey === state.tannins) {
        raw += 12;
      } else {
        raw -= 8;
      }
    }

    const agingAny = !state.aging.length || state.aging.indexOf('any') !== -1;
    if (agingAny) {
      raw += 6;
    } else if (state.aging.indexOf(wine.agingKey) !== -1) {
      raw += 12;
    } else {
      raw -= 8;
    }

    const regionAny = !state.regions.length || state.regions.indexOf('any') !== -1;
    if (regionAny) {
      raw += 7;
    } else if (state.regions.indexOf(wine.region) !== -1) {
      raw += 15;
    } else {
      raw -= 10;
    }

    if (state.budgetFormat === 'bottle') {
      raw += !wine.isSet ? 16 : -26;
    } else if (state.budgetFormat === 'set') {
      raw += wine.isSet ? 18 : -26;
    }

    if (isFullBudgetRange(state)) {
      raw += 6;
    } else if (wine.price >= state.budgetMin && wine.price <= state.budgetMax) {
      raw += 18;
    } else {
      const dist = wine.price < state.budgetMin ? (state.budgetMin - wine.price) : (wine.price - state.budgetMax);
      raw -= Math.min(30, 14 + dist / 40);
    }

    const matchPct = Math.min(99, Math.max(72, Math.round(raw * 0.72 + 12)));
    const companion = CATALOG_WINES.find(function (c) { return c.id === wine.companionId; }) || CATALOG_WINES[0];

    const matchedReasons = [
      wine.styleLabel,
      wine.region,
      wine.agingLabel,
      'Подача ' + wine.temp,
      formatter.format(wine.price) + ' грн'
    ];

    return {
      wine: wine,
      companion: companion,
      title: wine.name,
      score: matchPct,
      rawScore: raw,
      tier: wine.tier,
      matchedReasons: matchedReasons
    };
  }

  function rankWines(state) {
    return CATALOG_WINES
      .map(function (wine) { return scoreWineByCriteria(wine, state); })
      .sort(function (a, b) {
        if (b.rawScore !== a.rawScore) return b.rawScore - a.rawScore;
        return b.score - a.score;
      });
  }

  function countActiveCriteria(state) {
    let count = 0;
    if (state.styles.length && state.styles.indexOf('any') === -1) count += 1;
    if (state.pairings.length && state.pairings.indexOf('any') === -1) count += 1;
    if (state.sweetness.length && state.sweetness.indexOf('any') === -1) count += 1;
    if (state.flavors.length) count += 1;
    if (state.intensityTouched || state.acidityTouched || (state.tannins && state.tannins !== 'any')) count += 1;
    if ((state.regions.length && state.regions.indexOf('any') === -1) || (state.aging.length && state.aging.indexOf('any') === -1)) count += 1;
    if ((state.budgetFormat && state.budgetFormat !== 'any') || !isFullBudgetRange(state)) count += 1;
    return count;
  }

  document.addEventListener('DOMContentLoaded', function () {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // =========================================================================
    // PART A: BEGINNER-FRIENDLY WINE CONFIGURATOR (7 OPTIONAL CRITERIA)
    // =========================================================================
    const wizardForm = document.getElementById('sr-wizard-form');
    const resetBtn = document.getElementById('sr-wizard-reset');
    const filledCountEl = document.getElementById('sr-filled-count');
    const styleBtns = document.querySelectorAll('#sr-wizard-styles [data-style]');
    const pairingBtns = document.querySelectorAll('#sr-wizard-pairings [data-pairing]');
    const sweetnessBtns = document.querySelectorAll('#sr-wizard-sweetness [data-sweetness]');
    const flavorBtns = document.querySelectorAll('#sr-wizard-flavors [data-flavor]');
    const tanninBtns = document.querySelectorAll('#sr-wizard-tannins [data-tannin]');
    const agingBtns = document.querySelectorAll('#sr-wizard-aging [data-aging]');
    const regionBtns = document.querySelectorAll('#sr-wizard-regions [data-region]');
    const formatBtns = document.querySelectorAll('#sr-budget-format [data-format]');
    const budgetMinInput = document.getElementById('sr-budget-min');
    const budgetMaxInput = document.getElementById('sr-budget-max');
    const budgetTrack = document.getElementById('sr-budget-track');
    const budgetBadge = document.getElementById('sr-budget-badge');
    const budgetMinLabel = document.getElementById('sr-budget-min-label');
    const budgetMaxLabel = document.getElementById('sr-budget-max-label');
    const budgetTicks = document.getElementById('sr-budget-ticks');
    const intensitySlider = document.getElementById('sr-intensity-slider');
    const intensityBadge = document.getElementById('sr-intensity-badge');
    const aciditySlider = document.getElementById('sr-acidity-slider');
    const acidityBadge = document.getElementById('sr-acidity-badge');
    const livePreview = document.getElementById('sr-live-preview');
    const resultBox = document.getElementById('sr-wizard-result');
    const savedListEl = document.getElementById('sr-saved-pairs-list');

    const ACTIVE_PILL_CLS = ['bg-[#4A5759]', 'text-[#FAF6F2]', 'border-[#4A5759]', 'dark:bg-[#DEC59E]', 'dark:text-[#202808]', 'dark:border-[#DEC59E]'];
    const INACTIVE_PILL_CLS = ['bg-white', 'text-[#5C686A]', 'border-[#DEDBD2]', 'dark:bg-[#202808]', 'dark:text-[#C5BFA8]', 'dark:border-[#6A784D]/50'];

    const wizardState = {
      styles: ['any'],
      pairings: ['any'],
      sweetness: ['any'],
      flavors: [],
      intensity: 3,
      acidity: 3,
      intensityTouched: false,
      acidityTouched: false,
      tannins: 'any',
      aging: ['any'],
      regions: ['any'],
      budgetFormat: 'any',
      budgetMin: BUDGET_FORMATS.any.min,
      budgetMax: BUDGET_FORMATS.any.max
    };

    function setPillActive(btn, isActive) {
      if (!btn) return;
      btn.setAttribute('aria-pressed', String(isActive));
      ACTIVE_PILL_CLS.forEach(function (cls) { btn.classList.toggle(cls, isActive); });
      INACTIVE_PILL_CLS.forEach(function (cls) { btn.classList.toggle(cls, !isActive); });
    }

    function readSelectedValues(nodeList, attrName) {
      return Array.from(nodeList)
        .filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })
        .map(function (b) { return b.getAttribute(attrName); });
    }

    function readSavedWines() {
      try {
        const raw = window.localStorage.getItem(SAVED_WINES_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
      } catch (err) {
        return [];
      }
    }

    function saveWineSelection(candidate) {
      try {
        const list = readSavedWines();
        const keyTitle = candidate.title;
        const exists = list.some(function (x) { return x.title === keyTitle; });
        if (!exists) {
          list.unshift({
            title: keyTitle,
            score: candidate.score
          });
          window.localStorage.setItem(SAVED_WINES_KEY, JSON.stringify(list.slice(0, 8)));
        }
      } catch (err) {
        // ignore
      }
      renderSavedWines();
    }

    function renderSavedWines() {
      if (!savedListEl) return;
      const list = readSavedWines();
      savedListEl.textContent = '';
      if (!list.length) {
        savedListEl.appendChild(el('span', 'text-xs text-[#5C686A] dark:text-[#C5BFA8]', 'Поки немає збережених винних добірок.'));
        return;
      }
      list.forEach(function (item) {
        savedListEl.appendChild(el('span', 'inline-flex items-center gap-1.5 px-3 py-1 bg-[#F7E1D7] dark:bg-[#202808] text-xs font-medium text-[#4A5759] dark:text-[#DEC59E] border border-[#EDAFB8] dark:border-[#6A784D]/50', '★ ' + item.title + ' (' + item.score + '%)'));
      });
    }

    function syncWizardFilters() {
      wizardState.styles = readSelectedValues(styleBtns, 'data-style');
      wizardState.pairings = readSelectedValues(pairingBtns, 'data-pairing');
      wizardState.sweetness = readSelectedValues(sweetnessBtns, 'data-sweetness');
      wizardState.flavors = readSelectedValues(flavorBtns, 'data-flavor');
      const activeTannin = readSelectedValues(tanninBtns, 'data-tannin');
      wizardState.tannins = activeTannin[0] || 'any';
      wizardState.aging = readSelectedValues(agingBtns, 'data-aging');
      wizardState.regions = readSelectedValues(regionBtns, 'data-region');
      const activeFmt = readSelectedValues(formatBtns, 'data-format');
      wizardState.budgetFormat = activeFmt[0] || 'any';
      const bounds = getBudgetBounds(wizardState.budgetFormat);
      const rawMin = budgetMinInput ? parseInt(budgetMinInput.value, 10) : bounds.min;
      const rawMax = budgetMaxInput ? parseInt(budgetMaxInput.value, 10) : bounds.max;
      wizardState.budgetMin = isNaN(rawMin) ? bounds.min : Math.min(rawMin, isNaN(rawMax) ? bounds.max : rawMax);
      wizardState.budgetMax = isNaN(rawMax) ? bounds.max : Math.max(wizardState.budgetMin, rawMax);
    }

    function updateLivePreview() {
      syncWizardFilters();
      const activeCount = countActiveCriteria(wizardState);
      if (filledCountEl) filledCountEl.textContent = activeCount + ' із 7';
      if (!livePreview) return;
      const top = rankWines(wizardState)[0];
      if (!top) return;
      const outOfPriceRange = !isFullBudgetRange(wizardState) && (top.wine.price < wizardState.budgetMin || top.wine.price > wizardState.budgetMax);
      livePreview.textContent = '';
      livePreview.appendChild(el('span', 'text-xs text-[#5C686A] dark:text-[#C5BFA8]', 'Рекомендація (' + activeCount + ' із 7 критеріїв): '));
      livePreview.appendChild(el('strong', 'text-xs sm:text-sm text-[#2C3537] dark:text-[#F3E7D3]', top.wine.name));
      livePreview.appendChild(el('span', 'text-xs text-[#5C686A] dark:text-[#C5BFA8]', '• ' + top.wine.region + ' • ' + formatter.format(top.wine.price) + ' грн' + (outOfPriceRange ? ' (найближча за ціною)' : '')));
      livePreview.appendChild(el('span', 'px-2.5 py-0.5 bg-[#4A5759] dark:bg-[#DEC59E] text-[#F7E1D7] dark:text-[#202808] text-xs uppercase tracking-[0.12em] font-semibold', top.score + '%'));
    }

    function wireAnyMultiGroup(btns, attrName) {
      btns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          const val = btn.getAttribute(attrName);
          if (val === 'any') {
            btns.forEach(function (b) { setPillActive(b, b === btn); });
          } else {
            const anyBtn = Array.prototype.find.call(btns, function (b) { return b.getAttribute(attrName) === 'any'; });
            const next = btn.getAttribute('aria-pressed') !== 'true';
            setPillActive(btn, next);
            const anySpecificActive = Array.prototype.some.call(btns, function (b) {
              return b.getAttribute(attrName) !== 'any' && b.getAttribute('aria-pressed') === 'true';
            });
            if (anyBtn) setPillActive(anyBtn, !anySpecificActive);
          }
          updateLivePreview();
        });
      });
    }

    function renderWizardResult(candidates, activeIdx) {
      if (!resultBox || !candidates.length) return;
      const choice = candidates[activeIdx] || candidates[0];
      const wine = choice.wine;
      const comp = choice.companion;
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
      cTrack.setAttribute('fill', 'none'); cTrack.setAttribute('stroke', 'rgba(255,255,255,0.18)'); cTrack.setAttribute('stroke-width', '7');
      const cProg = document.createElementNS(ns, 'circle');
      cProg.setAttribute('cx', '50'); cProg.setAttribute('cy', '50'); cProg.setAttribute('r', '42');
      cProg.setAttribute('fill', 'none'); cProg.setAttribute('stroke', '#C4866D'); cProg.setAttribute('stroke-width', '7');
      cProg.setAttribute('stroke-linecap', 'round');
      cProg.setAttribute('class', 'score-ring-progress');
      const circ = 2 * Math.PI * 42;
      cProg.style.strokeDasharray = String(circ);
      cProg.style.strokeDashoffset = String(circ * (1 - choice.score / 100));
      svg.appendChild(cTrack); svg.appendChild(cProg);
      ringWrap.appendChild(svg);
      ringWrap.appendChild(el('span', 'relative font-serif font-bold text-2xl text-[#DEC59E]', choice.score + '%'));
      ringWrap.appendChild(el('span', 'relative text-[10px] uppercase tracking-widest text-[#DEDBD2]', 'Збіг'));

      const textCol = el('div', 'text-center sm:text-left flex-1');
      textCol.appendChild(el('span', 'text-xs font-bold uppercase tracking-widest text-[#DEC59E]', 'РЕКОМЕНДАЦІЯ ВИННОГО АТЕЛЬЄ'));
      const titleRow = el('div', 'flex flex-wrap items-baseline justify-center sm:justify-start gap-x-4 gap-y-1 mt-1 mb-2');
      titleRow.appendChild(el('h3', 'font-serif font-bold text-2xl sm:text-3xl text-[#FAF6F2]', wine.name));
      titleRow.appendChild(el('span', 'font-serif text-2xl text-[#DEC59E]', formatter.format(wine.price) + ' грн'));
      textCol.appendChild(titleRow);
      textCol.appendChild(el('p', 'text-sm text-[#DEDBD2] leading-relaxed', wine.desc));

      const chips = el('div', 'flex flex-wrap justify-center sm:justify-start gap-1.5 mt-3');
      choice.matchedReasons.forEach(function (reason) {
        chips.appendChild(el('span', 'px-2.5 py-0.5 border border-[#DEC59E]/40 bg-white/5 text-xs text-[#F3E7D3]', reason));
      });
      textCol.appendChild(chips);

      topRow.appendChild(ringWrap);
      topRow.appendChild(textCol);
      resultBox.appendChild(topRow);

      // Top-3 Candidate Switcher
      if (candidates.length > 1) {
        const altWrap = el('div', 'flex flex-wrap gap-2 mb-6');
        candidates.forEach(function (cand, idx) {
          const isCur = idx === activeIdx;
          const b = el('button', 'px-3.5 py-1.5 text-xs font-medium border transition-colors cursor-pointer ' +
            (isCur ? 'bg-[#EDAFB8] text-[#2C3537] border-[#EDAFB8] dark:bg-[#DEC59E] dark:text-[#202808] dark:border-[#DEC59E]' : 'bg-white/5 text-[#FAF6F2] border-white/25 hover:border-[#EDAFB8]'),
            (idx + 1) + '. ' + cand.wine.name + ' (' + cand.score + '%)');
          b.type = 'button';
          b.addEventListener('click', function () { renderWizardResult(candidates, idx); });
          altWrap.appendChild(b);
        });
        resultBox.appendChild(altWrap);
      }

      // Main Release + Companion Flight Card
      const duo = el('div', 'grid grid-cols-1 md:grid-cols-2 gap-4 mb-6');
      const cards = [
        { img: wine.image, tag: 'Основний реліз • ' + wine.region, name: wine.name, meta: wine.styleLabel + ' • ' + wine.agingLabel, extra: 'Гастрономія: ' + wine.pairingNote },
        { img: comp.image, tag: 'Пара до дегустації • ' + comp.region, name: comp.name, meta: comp.styleLabel + ' • ' + formatter.format(comp.price) + ' грн', extra: 'Аромат: ' + comp.flavors.join(', ') }
      ];
      cards.forEach(function (cardData) {
        const c = el('div', 'flex items-center gap-4 p-4 bg-white/5 border border-[#B0C4B1]/40 dark:border-[#6A784D]/50');
        const im = document.createElement('img');
        im.src = cardData.img; im.alt = cardData.name;
        im.className = 'w-20 h-20 shrink-0 bg-[#DEDBD2]/15 ' + (cardData.img.indexOf('.svg') !== -1 ? 'object-contain p-1.5' : 'object-cover');
        const inf = el('div', 'min-w-0 space-y-0.5');
        inf.appendChild(el('span', 'text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DEC59E]', cardData.tag));
        inf.appendChild(el('div', 'font-serif text-xl text-[#FAF6F2]', cardData.name));
        inf.appendChild(el('div', 'text-xs text-[#DEDBD2]', cardData.meta));
        inf.appendChild(el('div', 'text-xs text-[#C5BFA8]', cardData.extra));
        c.appendChild(im); c.appendChild(inf);
        duo.appendChild(c);
      });
      resultBox.appendChild(duo);

      // Actions
      const actions = el('div', 'flex flex-wrap gap-3');
      const cartBtn = el('button', 'btn-shimmer px-5 py-2.5 bg-[#F7E1D7] hover:bg-[#EDAFB8] text-[#2C3537] dark:bg-[#DEC59E] dark:hover:bg-[#C4866D] dark:text-[#202808] text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer transition-colors', 'У кошик • ' + formatter.format(wine.price) + ' грн +');
      cartBtn.type = 'button';
      cartBtn.addEventListener('click', function () {
        if (window.SomeliaCart && typeof window.SomeliaCart.addItem === 'function') {
          window.SomeliaCart.addItem({
            id: wine.id,
            title: wine.name,
            price: wine.price,
            image: wine.image
          });
          cartBtn.textContent = 'Додано у кошик ✓';
        }
      });

      const saveBtn = el('button', 'px-5 py-2.5 bg-[#EDAFB8] hover:bg-[#F7E1D7] text-[#2C3537] text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer transition-colors', 'Зберегти в Обране ★');
      saveBtn.type = 'button';
      saveBtn.addEventListener('click', function () {
        saveWineSelection(choice);
        saveBtn.textContent = 'Збережено ✓';
      });

      const syncBtn = el('button', 'px-5 py-2.5 border border-[#B0C4B1]/70 text-[#F7E1D7] hover:bg-white/10 text-xs uppercase tracking-[0.16em] font-medium cursor-pointer', 'Розрахувати бюджет у калькуляторі ↓');
      syncBtn.type = 'button';
      syncBtn.addEventListener('click', function () {
        if (formatSelect && choice.tier) {
          formatSelect.value = choice.tier;
          calculateTotal();
        }
        const calcSection = document.getElementById('sr-calculator');
        if (calcSection) calcSection.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
      });

      actions.appendChild(cartBtn);
      actions.appendChild(saveBtn);
      actions.appendChild(syncBtn);
      resultBox.appendChild(actions);
    }

    wireAnyMultiGroup(styleBtns, 'data-style');
    wireAnyMultiGroup(pairingBtns, 'data-pairing');
    wireAnyMultiGroup(sweetnessBtns, 'data-sweetness');
    wireAnyMultiGroup(agingBtns, 'data-aging');
    wireAnyMultiGroup(regionBtns, 'data-region');

    tanninBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        tanninBtns.forEach(function (b) { setPillActive(b, b === btn); });
        updateLivePreview();
      });
    });

    flavorBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const next = btn.getAttribute('aria-pressed') !== 'true';
        setPillActive(btn, next);
        updateLivePreview();
      });
    });

    function applyBudgetFormatBounds(fmt, resetValues) {
      const bounds = getBudgetBounds(fmt);
      wizardState.budgetFormat = fmt;
      if (budgetMinInput && budgetMaxInput) {
        budgetMinInput.min = String(bounds.min);
        budgetMinInput.max = String(bounds.max);
        budgetMinInput.step = String(bounds.step);
        budgetMaxInput.min = String(bounds.min);
        budgetMaxInput.max = String(bounds.max);
        budgetMaxInput.step = String(bounds.step);
        if (resetValues) {
          budgetMinInput.value = String(bounds.min);
          budgetMaxInput.value = String(bounds.max);
        }
      }
      if (budgetTicks) {
        budgetTicks.textContent = '';
        bounds.ticks.forEach(function (label, idx) {
          const span = el('span', idx === 1 || idx === 2 ? 'hidden sm:inline' : '', label);
          budgetTicks.appendChild(span);
        });
      }
      syncBudgetRangeUI();
    }

    formatBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const fmt = btn.getAttribute('data-format') || 'any';
        formatBtns.forEach(function (b) { setPillActive(b, b === btn); });
        applyBudgetFormatBounds(fmt, true);
        updateLivePreview();
      });
    });

    function syncBudgetRangeUI(activeThumb) {
      if (!budgetMinInput || !budgetMaxInput) return;
      const bounds = getBudgetBounds(wizardState.budgetFormat);
      let minVal = parseInt(budgetMinInput.value, 10);
      let maxVal = parseInt(budgetMaxInput.value, 10);
      if (isNaN(minVal)) minVal = bounds.min;
      if (isNaN(maxVal)) maxVal = bounds.max;
      minVal = Math.max(bounds.min, Math.min(bounds.max - bounds.gap, minVal));
      maxVal = Math.min(bounds.max, Math.max(bounds.min + bounds.gap, maxVal));

      if (activeThumb === 'min' && minVal > maxVal - bounds.gap) {
        minVal = maxVal - bounds.gap;
      } else if (activeThumb === 'max' && maxVal < minVal + bounds.gap) {
        maxVal = minVal + bounds.gap;
      } else if (minVal > maxVal - bounds.gap) {
        minVal = maxVal - bounds.gap;
      }
      budgetMinInput.value = String(minVal);
      budgetMaxInput.value = String(maxVal);

      budgetMinInput.style.zIndex = minVal > bounds.max - bounds.gap * 4 ? '5' : '3';
      wizardState.budgetMin = minVal;
      wizardState.budgetMax = maxVal;

      const span = bounds.max - bounds.min;
      const startPct = ((minVal - bounds.min) / span) * 100;
      const endPct = ((maxVal - bounds.min) / span) * 100;
      if (budgetTrack) {
        budgetTrack.style.setProperty('--range-start', startPct + '%');
        budgetTrack.style.setProperty('--range-end', endPct + '%');
      }

      if (budgetMinLabel) budgetMinLabel.textContent = formatter.format(minVal) + ' грн';
      if (budgetMaxLabel) budgetMaxLabel.textContent = formatter.format(maxVal) + ' грн';

      const inRangeWines = CATALOG_WINES.filter(function (w) {
        if (wizardState.budgetFormat === 'bottle' && w.isSet) return false;
        if (wizardState.budgetFormat === 'set' && !w.isSet) return false;
        return w.price >= minVal && w.price <= maxVal;
      });
      const inRangeCount = inRangeWines.length;

      if (budgetBadge) {
        if (minVal <= bounds.min && maxVal >= bounds.max) {
          const allLabel = wizardState.budgetFormat === 'bottle' ? 'усі 6 пляшок' : wizardState.budgetFormat === 'set' ? 'обидва сети' : 'усі ' + CATALOG_WINES.length + ' позицій';
          budgetBadge.textContent = formatter.format(bounds.min) + ' – ' + formatter.format(bounds.max) + ' грн • ' + allLabel;
        } else {
          const countLabel = inRangeCount === 0
            ? 'найближчі за ціною'
            : inRangeCount + (inRangeCount === 1 ? ' позиція' : inRangeCount < 5 ? ' позиції' : ' позицій');
          budgetBadge.textContent = formatter.format(minVal) + ' – ' + formatter.format(maxVal) + ' грн • ' + countLabel;
        }
      }
    }

    if (budgetMinInput) {
      budgetMinInput.addEventListener('input', function () {
        syncBudgetRangeUI('min');
        updateLivePreview();
      });
    }
    if (budgetMaxInput) {
      budgetMaxInput.addEventListener('input', function () {
        syncBudgetRangeUI('max');
        updateLivePreview();
      });
    }
    applyBudgetFormatBounds('any', true);

    function wireStructureSlider(sliderEl, badgeEl, labels, stateKey, touchedKey, defaultVal) {
      if (!sliderEl) return function () {};
      const updateSlider = function (isUserInput) {
        const v = parseFloat(sliderEl.value) || defaultVal;
        wizardState[stateKey] = v;
        if (isUserInput === true) wizardState[touchedKey] = true;
        sliderEl.style.setProperty('--slider-progress', (((v - 1) / 4) * 100) + '%');
        if (badgeEl) {
          badgeEl.textContent = v < 2 ? labels[0] : v < 3 ? labels[1] : v < 3.8 ? labels[2] : v < 4.5 ? labels[3] : labels[4];
        }
        updateLivePreview();
      };
      sliderEl.addEventListener('input', function () { updateSlider(true); });
      updateSlider(false);
      return function () { updateSlider(false); };
    }

    const syncIntensityUI = wireStructureSlider(
      intensitySlider,
      intensityBadge,
      ['Легке', 'Досить легке', 'Середнє', 'Насичене', 'Дуже насичене'],
      'intensity',
      'intensityTouched',
      3
    );

    const syncAcidityUI = wireStructureSlider(
      aciditySlider,
      acidityBadge,
      ['М’яке', 'Досить м’яке', 'Збалансоване', 'Свіже', 'Виражено свіже'],
      'acidity',
      'acidityTouched',
      3
    );

    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        styleBtns.forEach(function (b) { setPillActive(b, b.getAttribute('data-style') === 'any'); });
        pairingBtns.forEach(function (b) { setPillActive(b, b.getAttribute('data-pairing') === 'any'); });
        sweetnessBtns.forEach(function (b) { setPillActive(b, b.getAttribute('data-sweetness') === 'any'); });
        flavorBtns.forEach(function (b) { setPillActive(b, false); });
        tanninBtns.forEach(function (b) { setPillActive(b, b.getAttribute('data-tannin') === 'any'); });
        agingBtns.forEach(function (b) { setPillActive(b, b.getAttribute('data-aging') === 'any'); });
        regionBtns.forEach(function (b) { setPillActive(b, b.getAttribute('data-region') === 'any'); });
        formatBtns.forEach(function (b) { setPillActive(b, b.getAttribute('data-format') === 'any'); });
        applyBudgetFormatBounds('any', true);
        wizardState.intensityTouched = false;
        wizardState.acidityTouched = false;
        if (intensitySlider) {
          intensitySlider.value = '3';
          syncIntensityUI();
        }
        if (aciditySlider) {
          aciditySlider.value = '3';
          syncAcidityUI();
        }
        if (resultBox) {
          resultBox.classList.add('hidden');
          resultBox.textContent = '';
        }
        updateLivePreview();
      });
    }

    if (wizardForm) {
      wizardForm.addEventListener('submit', function (e) {
        e.preventDefault();
        syncWizardFilters();
        const ranked = rankWines(wizardState).slice(0, 3);
        renderWizardResult(ranked, 0);
        if (resultBox) resultBox.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'nearest' });
      });
    }

    updateLivePreview();
    renderSavedWines();

    // Plain-language sommelier hint drawers ("? Простими словами")
    const hintToggleBtns = document.querySelectorAll('[data-hint-toggle]');
    const hintCloseBtns = document.querySelectorAll('[data-hint-close]');

    function setHintDrawerOpen(hintId, isOpen) {
      const panel = document.getElementById('hint-panel-' + hintId);
      const toggleBtn = document.querySelector('[data-hint-toggle="' + hintId + '"]');
      if (panel) {
        panel.classList.toggle('is-open', isOpen);
        panel.setAttribute('aria-hidden', String(!isOpen));
      }
      if (toggleBtn) {
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        toggleBtn.classList.toggle('bg-[#4A5759]', isOpen);
        toggleBtn.classList.toggle('text-[#FAF6F2]', isOpen);
        toggleBtn.classList.toggle('border-[#4A5759]', isOpen);
        toggleBtn.classList.toggle('dark:bg-[#DEC59E]', isOpen);
        toggleBtn.classList.toggle('dark:text-[#202808]', isOpen);
        toggleBtn.classList.toggle('bg-[#F7E1D7]/60', !isOpen);
        toggleBtn.classList.toggle('text-[#4A5759]', !isOpen);
        toggleBtn.classList.toggle('border-[#EDAFB8]', !isOpen);
        toggleBtn.classList.toggle('dark:bg-[#202808]', !isOpen);
        toggleBtn.classList.toggle('dark:text-[#DEC59E]', !isOpen);
      }
    }

    hintToggleBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-hint-toggle');
        const currentlyOpen = btn.getAttribute('aria-expanded') === 'true';
        setHintDrawerOpen(id, !currentlyOpen);
      });
    });

    hintCloseBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-hint-close');
        setHintDrawerOpen(id, false);
      });
    });

    // =========================================================================
    // PART B: WINE TASTING CALCULATOR + DATE + HOME DELIVERY + REGEX VALIDATION
    // =========================================================================
    const guestsInput = document.getElementById('guests-count');
    const guestsError = document.getElementById('guests-error');
    const formatSelect = document.getElementById('tasting-format');
    const optSommelier = document.getElementById('opt-sommelier');
    const optOakBox = document.getElementById('opt-oak-box');
    const optDelivery = document.getElementById('opt-delivery');
    const totalPriceEl = document.getElementById('total-price');
    const perGuestEl = document.getElementById('per-guest-price');
    const wineVolumeEl = document.getElementById('calc-wine-volume');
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
      { key: 'oakBox', input: optOakBox, label: 'Дубовий кейс та сомельє-штопор', price: 600 },
      { key: 'delivery', input: optDelivery, label: 'Експрес-доставка (винний термобокс)', price: 250 }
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
          const li = el('li', 'calc-extra-item flex items-center justify-between px-3 py-1.5 bg-white/10 text-xs text-stone-100');
          li.appendChild(el('span', '', '• ' + meta.label));
          li.appendChild(el('span', 'font-bold text-[#EDAFB8]', '+' + formatter.format(meta.price) + ' грн'));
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
        if (wineVolumeEl) wineVolumeEl.textContent = '—';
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
      const ml = num * 375;
      const bottles = Math.ceil(num * 0.5);

      animateTotal(total);
      if (perGuestEl) perGuestEl.textContent = formatter.format(perGuest);
      if (wineVolumeEl) wineVolumeEl.textContent = (ml >= 1000 ? (ml / 1000).toFixed(2) + ' л' : ml + ' мл') + ' (5 × 75 мл/ос.)';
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
        pickupBtn.classList.toggle('border-[#4A5759]', deliveryMode === 'pickup');
        pickupBtn.classList.toggle('bg-[#F7E1D7]', deliveryMode === 'pickup');
        pickupBtn.classList.toggle('dark:bg-[#33432B]', deliveryMode === 'pickup');
      }
      if (homeBtn) {
        homeBtn.classList.toggle('border-[#4A5759]', deliveryMode === 'home');
        homeBtn.classList.toggle('bg-[#F7E1D7]', deliveryMode === 'home');
        homeBtn.classList.toggle('dark:bg-[#33432B]', deliveryMode === 'home');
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
          b.classList.toggle('bg-[#4A5759]', act);
          b.classList.toggle('text-[#FAF6F2]', act);
          b.classList.toggle('border-[#4A5759]', act);
          b.classList.toggle('dark:bg-[#DEC59E]', act);
          b.classList.toggle('dark:text-[#202808]', act);
          b.classList.toggle('bg-white', !act);
          b.classList.toggle('text-[#5C686A]', !act);
          b.classList.toggle('border-[#DEDBD2]', !act);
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
        setEl('modal-receipt-guests', guestsInput.value + ' ос. • ' + (wineBottlesEl ? wineBottlesEl.textContent : ''));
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
