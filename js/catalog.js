/**
 * SOMELIA Redesign — Async Wine Catalog Loader (data/data.json), Big Five Pedestals, Filters & Reviews
 */
(function initSomeliaSrCatalog() {
  'use strict';

  const formatter = new Intl.NumberFormat('uk-UA');

  const FALLBACK_PAYLOAD = {
    catalog: [
      {
        id: 'odeskyi-chornyi',
        category: 'red',
        categoryLabel: 'Червоне сухе',
        title: 'Одеський Чорний 2021',
        region: 'Одещина',
        style: 'Червоне сухе',
        aging: 'Витримка в дубі 12 міс.',
        intensity: 4.5,
        flavors: ['Ягідний', 'Пряний', 'Дубовий'],
        price: 540,
        weight: '750 мл',
        matchScore: 98,
        image: 'assets/images/bottle_red_studio.svg',
        desc: "Український автохтон Придунав'я з нотами чорносливу, ожини, чорного перцю та оксамитовими танінами."
      },
      {
        id: 'telti-kuruk',
        category: 'white',
        categoryLabel: 'Біле сухе',
        title: 'Тельті-Курук Резерв',
        region: 'Одещина',
        style: 'Біле сухе',
        aging: 'Врожай 2022',
        intensity: 2.2,
        flavors: ['Фруктовий', 'Мінеральний', 'Квітковий'],
        price: 490,
        weight: '750 мл',
        matchScore: 96,
        image: 'assets/images/bottle_white_studio.svg',
        desc: "Рідкісний піщаний терруар Чорномор'я. Аромат стиглої айви, білої акації та хрустка цитрусова мінеральність."
      },
      {
        id: 'riesling-amber',
        category: 'amber-rose',
        categoryLabel: 'Оранж / Амбер',
        title: 'Рислінг Бессарабський Амбер',
        region: 'Бессарабія',
        style: 'Оранж / Амбер',
        aging: 'Мацерація 45 днів',
        intensity: 3.4,
        flavors: ['Фруктовий', 'Пряний', 'Мінеральний'],
        price: 580,
        weight: '750 мл',
        matchScore: 95,
        image: 'assets/images/bottle_amber_studio.svg',
        desc: 'Глибокий мідний колір, аромати кураги, медових сотів, апельсинової цедри та благородна терпкість.'
      },
      {
        id: 'pinot-noir-rose',
        category: 'amber-rose',
        categoryLabel: 'Розе сухе',
        title: 'Піно Нуар Розе 2023',
        region: 'Поділля',
        style: 'Розе сухе',
        aging: 'Сталеві танки • 6 міс.',
        intensity: 2.4,
        flavors: ['Ягідний', 'Квітковий', 'Мінеральний'],
        price: 460,
        weight: '750 мл',
        matchScore: 97,
        image: 'assets/images/bottle_rose_studio.svg',
        desc: 'Витончене розе кольору пелюсток сакури з нотами суниці, рожевого грейпфрута та живою кислотністю.'
      },
      {
        id: 'chardonnay-brut',
        category: 'white',
        categoryLabel: 'Ігристе брют',
        title: 'Шардоне Брют Натюр',
        region: 'Київщина',
        style: 'Ігристе екстра брют',
        aging: 'Класична метода • 18 міс.',
        intensity: 2.8,
        flavors: ['Мінеральний', 'Фруктовий', 'Квітковий'],
        price: 620,
        weight: '750 мл',
        matchScore: 96,
        image: 'assets/images/bottle_sparkling_studio.svg',
        desc: 'Тонкий перляж, відтінки білого персика, бріоші та вапнякової свіжості без доданого цукру.'
      },
      {
        id: 'cabernet-grand',
        category: 'red',
        categoryLabel: 'Червоне витримане',
        title: 'Каберне Совіньйон Гранд',
        region: 'Закарпаття',
        style: 'Червоне витримане',
        aging: 'Французький дуб 18 міс.',
        intensity: 4.8,
        flavors: ['Дубовий', 'Пряний', 'Ягідний'],
        price: 650,
        weight: '750 мл',
        matchScore: 95,
        image: 'assets/images/bottle_cabernet_studio.svg',
        desc: 'Насичене вино вулканічних схилів Берегівщини з нотами чорної смородини, кедра, какао та тривалим фінішем.'
      },
      {
        id: 'set-autochthon-trio',
        category: 'set',
        categoryLabel: 'Винний сет',
        title: 'Сет «Автохтони України»',
        region: 'Одещина',
        style: 'Дегустаційний флайт',
        aging: '3 × 750 мл • 2021–2023',
        intensity: 3.6,
        flavors: ['Ягідний', 'Фруктовий', 'Мінеральний'],
        price: 1490,
        weight: '3 × 750 мл',
        matchScore: 99,
        image: 'assets/images/bottle_hero.svg',
        desc: 'Колекційна трійка локальних сортів: Одеський Чорний, Тельті-Курук та Бессарабський Амбер із нотатками сомельє.'
      },
      {
        id: 'set-terroir-flight',
        category: 'set',
        categoryLabel: 'Винний сет',
        title: "Сет «П'ять терруарів Резерв»",
        region: 'Закарпаття',
        style: 'Великий винний сет',
        aging: '5 × 750 мл • Колекція',
        intensity: 4.4,
        flavors: ['Дубовий', 'Пряний', 'Фруктовий'],
        price: 2590,
        weight: '5 × 750 мл',
        matchScore: 98,
        image: 'assets/images/bottle_saperavi_studio.svg',
        desc: "Повна дегустаційна панорама з п'яти регіонів України: від ігристого брют-натюр до витриманого Каберне Резерв."
      }
    ],
    reviews: [
      {
        author: 'Олександр Литвин',
        role: 'Шеф-сомельє, м. Київ',
        rating: '5.0',
        text: 'Алгоритм точно підібрав флайт із Тельті-Курук та Одеського Чорного — гості вечора відкрили для себе нові українські виноробні.'
      },
      {
        author: 'Марія Ковальчук',
        role: 'Винна критикиня та рестораторка, Львів',
        rating: '5.0',
        text: 'Зручний калькулятор мілілітрів і пляшок економить купу часу перед кожною камерною винною дегустацією.'
      },
      {
        author: 'Ірина Савченко',
        role: 'Поціновувачка натуральних вин, Одеса',
        rating: '4.9',
        text: 'Замовляли сет із трьох автохтонів на суботу — пляшки приїхали у винному термобоксі ідеальної температури.'
      },
      {
        author: 'Дмитро Бондар',
        role: 'Організатор винних вечорів, Київ',
        rating: '5.0',
        text: 'Користуємося планувальником SOMELIA для корпоративних дегустацій. Прозорий розрахунок і сильні локальні релізи.'
      }
    ]
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  function isBottleSvg(path) {
    return typeof path === 'string' && path.indexOf('.svg') !== -1;
  }

  document.addEventListener('DOMContentLoaded', function () {
    const homeFeaturedGrid = document.getElementById('sr-home-featured-grid');
    const reviewsWrapper = document.getElementById('sr-reviews-wrapper');
    const catalogGrid = document.getElementById('sr-catalog-grid');
    const catalogStatus = document.getElementById('sr-catalog-status');
    const searchInput = document.getElementById('sr-catalog-search');
    const regionSelect = document.getElementById('sr-catalog-region');
    const sortSelect = document.getElementById('sr-catalog-sort');
    const filterButtons = document.querySelectorAll('[data-cat-filter]');

    let allItems = [];
    let activeCategory = 'all';

    function buildBigFiveCard(item) {
      const card = el('article', 'big-five-card bigfive-slide group flex flex-col justify-between');

      const topBar = el('div', 'big-five-topbar px-3 py-2 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em]');
      topBar.appendChild(el('span', 'truncate font-medium', item.title));
      topBar.appendChild(el('span', 'shrink-0 text-[#EDAFB8] font-semibold', item.price + ' ₴'));
      card.appendChild(topBar);

      const cavity = el('div', 'relative overflow-hidden bg-[#DEDBD2]/75 dark:bg-[#33432B] flex items-center justify-center h-72 sm:h-80');
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.title;
      img.width = isBottleSvg(item.image) ? 240 : 800;
      img.height = isBottleSvg(item.image) ? 560 : 600;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.className = isBottleSvg(item.image)
        ? 'h-full w-auto max-h-[88%] object-contain p-3'
        : 'w-full h-full object-cover';
      cavity.appendChild(img);
      card.appendChild(cavity);

      const foot = el('div', 'px-3 py-2.5 border-t border-[#4A5759]/15 dark:border-[#6A784D]/30 bg-[#FAF6F2] dark:bg-[#202808] flex items-center justify-between gap-2 relative z-10');
      foot.appendChild(el('span', 'text-[10px] uppercase tracking-[0.16em] text-[#5C686A] dark:text-[#C5BFA8] truncate', item.region));

      const addBtn = el('button', 'text-[10px] uppercase tracking-[0.16em] font-semibold text-[#4A5759] dark:text-[#DEC59E] hover:underline cursor-pointer shrink-0', 'У кошик +');
      addBtn.type = 'button';
      addBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (window.SomeliaCart) {
          window.SomeliaCart.addItem(item);
          addBtn.textContent = 'Додано ✓';
          window.setTimeout(function () { addBtn.textContent = 'У кошик +'; }, 1200);
        }
      });
      foot.appendChild(addBtn);
      card.appendChild(foot);

      return card;
    }

    function buildCatalogCard(item) {
      const card = el('article', 'big-five-card group flex flex-col justify-between');

      const topBar = el('div', 'big-five-topbar px-4 py-2.5 flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em]');
      topBar.appendChild(el('span', 'truncate font-medium', item.categoryLabel));
      topBar.appendChild(el('span', 'shrink-0 text-[#EDAFB8] font-semibold', item.matchScore + '% Match'));
      card.appendChild(topBar);

      const imgWrap = el('div', 'relative h-64 overflow-hidden bg-[#DEDBD2]/75 dark:bg-[#33432B] flex items-center justify-center');
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.title;
      img.width = isBottleSvg(item.image) ? 240 : 800;
      img.height = isBottleSvg(item.image) ? 560 : 600;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.className = isBottleSvg(item.image)
        ? 'h-full w-auto max-h-[88%] object-contain p-3 group-hover:scale-[1.04] transition-transform duration-500'
        : 'w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500';
      imgWrap.appendChild(img);
      card.appendChild(imgWrap);

      const body = el('div', 'p-5 flex-1 flex flex-col justify-between gap-4 bg-[#FAF6F2] dark:bg-[#202808]');
      const top = el('div', '');

      const meta = el('div', 'flex items-center justify-between gap-2 mb-2 text-[10px] uppercase tracking-[0.18em] text-[#4A5759] dark:text-[#DEC59E]');
      meta.appendChild(el('span', '', item.region));
      meta.appendChild(el('span', 'text-[#5C686A] dark:text-[#C5BFA8]', item.weight));
      top.appendChild(meta);

      top.appendChild(el('h3', 'font-serif text-2xl text-[#2C3537] dark:text-[#F3E7D3] mb-1 leading-tight', item.title));
      top.appendChild(el('p', 'text-[11px] font-medium text-[#4A5759] dark:text-[#DEC59E]/90 mb-2', (item.style || item.categoryLabel) + ' • ' + item.aging));
      top.appendChild(el('p', 'text-xs text-[#5C686A] dark:text-[#C5BFA8] leading-relaxed', item.desc));

      const tags = el('div', 'flex flex-wrap gap-1.5 mt-3');
      (item.flavors || []).forEach(function (fl) {
        tags.appendChild(el('span', 'text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 border border-[#B0C4B1] dark:border-[#6A784D]/35 bg-[#F7E1D7]/45 dark:bg-transparent text-[#4A5759] dark:text-[#C5BFA8]', fl));
      });
      top.appendChild(tags);

      const footer = el('div', 'pt-4 border-t border-[#4A5759]/15 dark:border-[#6A784D]/30 flex items-center justify-between gap-2');
      footer.appendChild(el('span', 'font-serif text-2xl text-[#4A5759] dark:text-[#DEC59E]', formatter.format(item.price) + ' грн'));

      const addBtn = el('button', 'px-4 py-2 bg-[#4A5759] hover:bg-[#394446] dark:bg-[#DEC59E] dark:hover:bg-[#C4866D] text-[#FAF6F2] dark:text-[#202808] text-[10px] uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer', 'У кошик +');
      addBtn.type = 'button';
      addBtn.addEventListener('click', function () {
        if (window.SomeliaCart) {
          window.SomeliaCart.addItem(item);
          addBtn.textContent = 'Додано ✓';
          window.setTimeout(function () { addBtn.textContent = 'У кошик +'; }, 1200);
        }
      });

      footer.appendChild(addBtn);
      body.appendChild(top);
      body.appendChild(footer);
      card.appendChild(body);
      return card;
    }

    function renderHomeFeatured(items) {
      if (!homeFeaturedGrid || !Array.isArray(items) || !items.length) return;
      homeFeaturedGrid.textContent = '';

      const desiredOrder = ['telti-kuruk', 'pinot-noir-rose', 'riesling-amber', 'odeskyi-chornyi', 'chardonnay-brut'];
      const primary = desiredOrder.map(function (id) {
        return items.find(function (x) { return x.id === id; });
      }).filter(Boolean);
      const rest = items.filter(function (x) {
        return desiredOrder.indexOf(x.id) === -1;
      });
      const ordered = primary.concat(rest);
      const total = ordered.length;
      let activeIndex = Math.min(2, total - 1);

      const stage = document.getElementById('sr-bigfive-stage');
      const prevBtn = document.getElementById('sr-bigfive-prev');
      const nextBtn = document.getElementById('sr-bigfive-next');
      const dotsWrap = document.getElementById('sr-bigfive-dots');
      const counterEl = document.getElementById('sr-bigfive-counter');

      const slides = ordered.map(function (item, idx) {
        const card = buildBigFiveCard(item);
        card.setAttribute('data-index', String(idx));
        card.addEventListener('click', function () {
          const slot = card.getAttribute('data-slot');
          if (slot && slot !== '0' && slot.indexOf('hidden') === -1) {
            goToIndex(idx);
          }
        });
        homeFeaturedGrid.appendChild(card);
        return card;
      });

      const dots = [];
      if (dotsWrap) {
        dotsWrap.textContent = '';
        ordered.forEach(function (item, idx) {
          const dot = el('button', 'h-1.5 transition-all duration-300 cursor-pointer bg-[#B0C4B1] dark:bg-[#6A784D]/35 w-4');
          dot.type = 'button';
          dot.setAttribute('role', 'tab');
          dot.setAttribute('aria-label', 'Обрати ' + item.title);
          dot.addEventListener('click', function () { goToIndex(idx); });
          dotsWrap.appendChild(dot);
          dots.push(dot);
        });
      }

      function computeSlot(idx, center) {
        let diff = idx - center;
        const half = Math.floor(total / 2);
        if (diff > half) diff -= total;
        if (diff < -half) diff += total;
        if (diff < -2) return 'hidden-left';
        if (diff > 2) return 'hidden-right';
        return String(diff);
      }

      function updateCarousel(animate) {
        const half = Math.floor(total / 2);
        const slotOf = slides.map(function (_, idx) {
          return computeSlot(idx, activeIndex);
        });

        const teleporting = [];
        slides.forEach(function (card, idx) {
          const prevSlot = card.getAttribute('data-slot');
          const nextSlot = slotOf[idx];
          if (animate && prevSlot && ((prevSlot === 'hidden-left' && nextSlot === 'hidden-right') || (prevSlot === 'hidden-right' && nextSlot === 'hidden-left') || (prevSlot === 'hidden-left' && nextSlot === '2') || (prevSlot === 'hidden-right' && nextSlot === '-2') || (prevSlot === '-2' && nextSlot === 'hidden-right') || (prevSlot === '2' && nextSlot === 'hidden-left'))) {
            // Instant wrap-around offscreen so hidden cards never fly across the center
            card.style.transition = 'none';
            card.setAttribute('data-slot', nextSlot === '2' ? 'hidden-right' : nextSlot === '-2' ? 'hidden-left' : nextSlot);
            teleporting.push(card);
          }
        });

        if (teleporting.length) {
          void homeFeaturedGrid.offsetWidth;
          teleporting.forEach(function (card) { card.style.transition = ''; });
        }

        slides.forEach(function (card, idx) {
          const nextSlot = slotOf[idx];
          card.setAttribute('data-slot', nextSlot);
          const isCenter = nextSlot === '0';
          card.setAttribute('aria-current', isCenter ? 'true' : 'false');
          const priceSpan = card.querySelector('.big-five-topbar span:last-child');
          if (priceSpan) {
            priceSpan.className = 'shrink-0 ' + (isCenter ? 'text-[#EDAFB8]' : 'text-[#F7E1D7]') + ' font-semibold';
          }
        });

        dots.forEach(function (dot, idx) {
          const isAct = idx === activeIndex;
          dot.setAttribute('aria-selected', String(isAct));
          dot.className = isAct
            ? 'h-1.5 w-8 transition-all duration-300 cursor-pointer bg-[#4A5759] dark:bg-[#DEC59E]'
            : 'h-1.5 w-3.5 transition-all duration-300 cursor-pointer bg-[#B0C4B1] dark:bg-[#6A784D]/35 hover:bg-[#EDAFB8]';
        });

        if (counterEl) {
          const curStr = String(activeIndex + 1).padStart(2, '0');
          const totStr = String(total).padStart(2, '0');
          counterEl.textContent = curStr + ' / ' + totStr;
        }
        void half;
      }

      function stepCarousel(delta) {
        activeIndex = (activeIndex + delta + total) % total;
        updateCarousel(true);
      }

      function goToIndex(idx) {
        if (idx === activeIndex) return;
        activeIndex = ((idx % total) + total) % total;
        updateCarousel(true);
      }

      if (prevBtn) prevBtn.addEventListener('click', function () { stepCarousel(-1); });
      if (nextBtn) nextBtn.addEventListener('click', function () { stepCarousel(1); });

      if (stage) {
        stage.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowLeft') { e.preventDefault(); stepCarousel(-1); }
          else if (e.key === 'ArrowRight') { e.preventDefault(); stepCarousel(1); }
        });

        let touchStartX = null;
        stage.addEventListener('touchstart', function (e) {
          if (e.changedTouches && e.changedTouches.length) touchStartX = e.changedTouches[0].clientX;
        }, { passive: true });
        stage.addEventListener('touchend', function (e) {
          if (touchStartX === null || !e.changedTouches || !e.changedTouches.length) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          touchStartX = null;
          if (Math.abs(dx) >= 40) stepCarousel(dx < 0 ? 1 : -1);
        }, { passive: true });
      }

      updateCarousel(false);
    }

    function renderReviews(reviews) {
      if (!reviewsWrapper || !Array.isArray(reviews)) return;
      reviewsWrapper.textContent = '';
      reviews.forEach(function (rev) {
        const slide = el('div', 'swiper-slide');
        const card = el('article', 'h-full p-6 border border-[#B0C4B1] dark:border-[#6A784D]/35 bg-[#F7E1D7]/55 dark:bg-[#33432B] flex flex-col justify-between gap-5');
        card.appendChild(el('div', 'text-[10px] uppercase tracking-[0.22em] text-[#4A5759] dark:text-[#C4866D] font-semibold', '★ ' + rev.rating + ' / 5.0'));
        card.appendChild(el('p', 'font-serif text-lg sm:text-xl text-[#2C3537] dark:text-[#F3E7D3] leading-snug italic', '«' + rev.text + '»'));
        const meta = el('div', 'pt-4 border-t border-[#4A5759]/15 dark:border-[#6A784D]/30');
        meta.appendChild(el('div', 'text-xs font-semibold uppercase tracking-[0.14em] text-[#4A5759] dark:text-[#DEC59E]', rev.author));
        meta.appendChild(el('div', 'text-[11px] text-[#5C686A] dark:text-[#C5BFA8] mt-0.5', rev.role));
        card.appendChild(meta);
        slide.appendChild(card);
        reviewsWrapper.appendChild(slide);
      });

      window.__initSomeliaReviewsSwiper = function () {
        if (typeof window.Swiper !== 'undefined' && !window.__someliaSwiperMounted) {
          window.__someliaSwiperMounted = true;
          new window.Swiper('.reviews-swiper', {
            loop: true,
            speed: 650,
            spaceBetween: 20,
            autoplay: { delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true },
            pagination: { el: '.swiper-pagination', clickable: true },
            breakpoints: {
              320: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }
          });
        }
      };
      window.__initSomeliaReviewsSwiper();
    }

    function renderCatalogGrid() {
      if (!catalogGrid) return;
      const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      const regionVal = regionSelect ? regionSelect.value : 'all';
      const sortVal = sortSelect ? sortSelect.value : 'match';

      const filtered = allItems.filter(function (item) {
        const catOk = activeCategory === 'all' || item.category === activeCategory;
        const regOk = regionVal === 'all' || item.region === regionVal;
        const haystack = (item.title + ' ' + item.region + ' ' + item.desc + ' ' + (item.style || '') + ' ' + (item.flavors || []).join(' ')).toLowerCase();
        const qOk = !query || haystack.indexOf(query) !== -1;
        return catOk && regOk && qOk;
      }).slice();

      if (sortVal === 'price-asc') filtered.sort(function (a, b) { return a.price - b.price; });
      else if (sortVal === 'price-desc') filtered.sort(function (a, b) { return b.price - a.price; });
      else filtered.sort(function (a, b) { return b.matchScore - a.matchScore; });

      catalogGrid.textContent = '';

      if (!filtered.length) {
        const empty = el('div', 'sm:col-span-2 lg:col-span-4 py-14 px-6 border border-dashed border-[#B0C4B1] dark:border-[#6A784D]/50 text-center bg-[#DEDBD2]/45 dark:bg-[#33432B]');
        empty.appendChild(el('p', 'font-serif text-2xl text-[#4A5759] dark:text-[#DEC59E] mb-2', 'Нічого не знайдено'));
        empty.appendChild(el('p', 'text-xs text-[#5C686A] dark:text-[#C5BFA8]', 'Спробуйте змінити фільтри або пошуковий запит.'));
        catalogGrid.appendChild(empty);
      } else {
        filtered.forEach(function (item) {
          catalogGrid.appendChild(buildCatalogCard(item));
        });
      }

      if (catalogStatus) {
        catalogStatus.textContent = 'Показано позицій: ' + filtered.length + ' з ' + allItems.length;
      }
    }

    function applyPayload(data) {
      allItems = data.catalog;
      renderHomeFeatured(allItems);
      renderReviews(data.reviews);
      renderCatalogGrid();
    }

    async function loadData() {
      if (!homeFeaturedGrid && !catalogGrid && !reviewsWrapper) return;
      try {
        const res = await fetch('data/data.json', { cache: 'no-cache' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const data = await res.json();
        if (!data || !Array.isArray(data.catalog)) throw new Error('Invalid JSON');
        applyPayload(data);
      } catch (err) {
        applyPayload(FALLBACK_PAYLOAD);
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        activeCategory = btn.getAttribute('data-cat-filter') || 'all';
        filterButtons.forEach(function (item) {
          const isAct = item === btn;
          item.classList.toggle('bg-[#4A5759]', isAct);
          item.classList.toggle('text-[#FAF6F2]', isAct);
          item.classList.toggle('border-[#4A5759]', isAct);
          item.classList.toggle('dark:bg-[#DEC59E]', isAct);
          item.classList.toggle('dark:text-[#202808]', isAct);
          item.classList.toggle('dark:border-[#DEC59E]', isAct);
          item.classList.toggle('bg-transparent', !isAct);
          item.classList.toggle('text-[#5C686A]', !isAct);
          item.classList.toggle('dark:text-[#C5BFA8]', !isAct);
          item.setAttribute('aria-pressed', String(isAct));
        });
        renderCatalogGrid();
      });
    });

    if (searchInput) searchInput.addEventListener('input', renderCatalogGrid);
    if (regionSelect) regionSelect.addEventListener('change', renderCatalogGrid);
    if (sortSelect) sortSelect.addEventListener('change', renderCatalogGrid);

    const AROMA_ATLAS = [
      {
        key: 'berry',
        bouquetLabel: 'ягідний',
        wineId: 'pinot-noir-rose',
        wineName: 'Піно Нуар Розе 2023',
        wineMeta: 'Поділля • Розе сухе',
        notes: 'Лісова суниця, червона смородина, рожевий грейпфрут',
        temp: '8–10°C',
        bgImage: 'assets/images/aroma_berry.jpg',
        bgAlt: 'Макро текстура ягідного аромату: ожина, малина та суниця',
        bottleImg: 'assets/images/bottle_rose_studio.svg'
      },
      {
        key: 'floral',
        bouquetLabel: 'квітковий',
        wineId: 'telti-kuruk',
        wineName: 'Тельті-Курук Резерв',
        wineMeta: 'Одещина • Біле сухе',
        notes: 'Біла акація, цвіт липи, стигла айва й пелюстки троянди',
        temp: '8–10°C',
        bgImage: 'assets/images/aroma_floral.jpg',
        bgAlt: 'Макро текстура квіткового аромату: біла акація, липа та троянда',
        bottleImg: 'assets/images/bottle_white_studio.svg'
      },
      {
        key: 'spicy',
        bouquetLabel: 'пряний',
        wineId: 'riesling-amber',
        wineName: 'Рислінг Бессарабський Амбер',
        wineMeta: 'Бессарабія • Оранж / Амбер',
        notes: 'Апельсинова цедра, кардамон, курага та медові соти',
        temp: '11–13°C',
        bgImage: 'assets/images/aroma_spicy.jpg',
        bgAlt: 'Макро текстура пряного аромату: кардамон, кориця, бадьян і цитрус',
        bottleImg: 'assets/images/bottle_amber_studio.svg'
      },
      {
        key: 'mineral',
        bouquetLabel: 'мінеральний',
        wineId: 'chardonnay-brut',
        wineName: 'Шардоне Брют Натюр',
        wineMeta: 'Київщина • Ігристе екстра брют',
        notes: 'Мокрий вапняк, морська сіль, білий персик і бріош',
        temp: '6–8°C',
        bgImage: 'assets/images/aroma_mineral.jpg',
        bgAlt: 'Макро текстура мінерального аромату: вологий вапняк і морська сіль',
        bottleImg: 'assets/images/bottle_sparkling_studio.svg'
      },
      {
        key: 'oaky',
        bouquetLabel: 'дубовий',
        wineId: 'cabernet-grand',
        wineName: 'Каберне Совіньйон Гранд',
        wineMeta: 'Закарпаття • Червоне витримане',
        notes: 'Французький дуб, кедр, темне какао та чорна смородина',
        temp: '16–18°C',
        bgImage: 'assets/images/aroma_oaky.jpg',
        bgAlt: 'Макро текстура дубового аромату: витримана дубова клепка, кедр і какао',
        bottleImg: 'assets/images/bottle_cabernet_studio.svg'
      }
    ];

    function initAromaAtlas() {
      const stage = document.getElementById('aroma-stage');
      const wheel = document.getElementById('sr-aroma-wheel');
      const sectors = document.querySelectorAll('#sr-aroma-wheel [data-aroma]');
      const pills = document.querySelectorAll('#sr-aroma-pills [data-aroma]');
      if (!stage || (!sectors.length && !pills.length)) return;

      const bgMainEl = document.getElementById('aroma-bg-main');
      const bgStripEl = document.getElementById('aroma-bg-strip');
      const bottleEl = document.getElementById('aroma-bottle-img');
      const wineNameEl = document.getElementById('aroma-wine-name');
      const bouquetPillEl = document.getElementById('aroma-bouquet-pill');
      const wineMetaEl = document.getElementById('aroma-wine-meta');
      const notesEl = document.getElementById('aroma-notes');
      const tempEl = document.getElementById('aroma-temp');
      const wheelTempEl = document.getElementById('aroma-wheel-temp');
      const addCartBtn = document.getElementById('aroma-add-cart');

      let activeIdx = 0;

      function renderAroma(idx, animate) {
        activeIdx = ((idx % AROMA_ATLAS.length) + AROMA_ATLAS.length) % AROMA_ATLAS.length;
        const a = AROMA_ATLAS[activeIdx];

        stage.setAttribute('data-active-aroma', a.key);

        sectors.forEach(function (sec) {
          const isAct = sec.getAttribute('data-aroma') === a.key;
          sec.setAttribute('aria-selected', String(isAct));
        });

        pills.forEach(function (btn) {
          const isAct = btn.getAttribute('data-aroma') === a.key;
          btn.setAttribute('aria-pressed', String(isAct));
        });

        if (bgMainEl) {
          bgMainEl.src = a.bgImage;
          bgMainEl.alt = a.bgAlt;
        }
        if (bgStripEl) {
          bgStripEl.src = a.bgImage;
          bgStripEl.alt = a.bgAlt;
        }
        if (bottleEl) {
          bottleEl.src = a.bottleImg;
          bottleEl.alt = a.wineName;
        }
        if (wineNameEl) wineNameEl.textContent = a.wineName;
        if (bouquetPillEl) bouquetPillEl.textContent = a.bouquetLabel;
        if (wineMetaEl) wineMetaEl.textContent = a.wineMeta;
        if (notesEl) notesEl.textContent = a.notes;
        if (tempEl) tempEl.textContent = a.temp;
        if (wheelTempEl) wheelTempEl.textContent = a.temp;

        if (animate && bgMainEl) {
          bgMainEl.classList.remove('aroma-animating');
          void bgMainEl.offsetWidth;
          bgMainEl.classList.add('aroma-animating');
        }
      }

      sectors.forEach(function (sec, idx) {
        sec.addEventListener('click', function () {
          renderAroma(idx, true);
        });
        sec.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            renderAroma(idx, true);
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            const nextIdx = (idx - 1 + AROMA_ATLAS.length) % AROMA_ATLAS.length;
            renderAroma(nextIdx, true);
            if (sectors[nextIdx]) sectors[nextIdx].focus();
          } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            const nextIdx = (idx + 1) % AROMA_ATLAS.length;
            renderAroma(nextIdx, true);
            if (sectors[nextIdx]) sectors[nextIdx].focus();
          }
        });
      });

      pills.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          renderAroma(idx, true);
        });
      });

      if (wheel) {
        wheel.addEventListener('keydown', function (e) {
          if (e.target === wheel) {
            if (e.key === 'ArrowLeft') { e.preventDefault(); renderAroma(activeIdx - 1, true); }
            else if (e.key === 'ArrowRight') { e.preventDefault(); renderAroma(activeIdx + 1, true); }
          }
        });
      }

      if (addCartBtn) {
        addCartBtn.addEventListener('click', function () {
          const current = AROMA_ATLAS[activeIdx];
          const sourceList = allItems.length ? allItems : FALLBACK_PAYLOAD.catalog;
          const matchedItem = sourceList.find(function (item) {
            return item.id === current.wineId;
          });
          if (window.SomeliaCart && matchedItem) {
            window.SomeliaCart.addItem(matchedItem);
            addCartBtn.textContent = 'Додано ✓';
            window.setTimeout(function () { addCartBtn.textContent = 'У кошик +'; }, 1200);
          }
        });
      }

      renderAroma(0, false);
    }

    initAromaAtlas();
    loadData();
  });
})();
