/**
 * SOMELIA SR MVP — Async Catalog Loader (data/data.json), Filters, Search & Reviews
 */
(function initSomeliaSrCatalog() {
  'use strict';

  const formatter = new Intl.NumberFormat('uk-UA');

  // Резервні дані для автономного перегляду при відкритті напряму через file://
  const FALLBACK_PAYLOAD = {
    catalog: [
      {
        id: 'hutsul-sheep',
        category: 'cheese',
        categoryLabel: 'Крафтовий сир',
        title: 'Гуцульський овечий',
        region: 'Карпати',
        milk: 'Овече молоко',
        aging: 'Витриманий 18 міс.',
        flavors: ['Горіховий', 'Пряний', 'Землистий'],
        price: 380,
        weight: '250 г',
        matchScore: 96,
        image: 'assets/images/cheese_hutsul.png',
        desc: 'Твердий полонинський сир із виразними нотами смаженого фундука, гірських трав та пікантним післясмаком.'
      },
      {
        id: 'poltava-goat',
        category: 'cheese',
        categoryLabel: 'Крафтовий сир',
        title: 'Полтавський ніжний',
        region: 'Полтавщина',
        milk: 'Козяче молоко',
        aging: 'Молодий • 14 днів',
        flavors: ['Вершковий', 'Фруктовий', 'Мінеральний'],
        price: 290,
        weight: '200 г',
        matchScore: 95,
        image: 'assets/images/cheese_poltava.png',
        desc: 'Делікатний козячий сир із ніжною вершковою текстурою, легкими квітковими акцентами та свіжою кислинкою.'
      },
      {
        id: 'zakarpattya-semi',
        category: 'cheese',
        categoryLabel: 'Крафтовий сир',
        title: 'Закарпатський напівтвердий',
        region: 'Закарпаття',
        milk: "Коров'яче молоко",
        aging: 'Витриманий 6 міс.',
        flavors: ['Вершковий', 'Горіховий', 'Фруктовий'],
        price: 340,
        weight: '250 г',
        matchScore: 94,
        image: 'assets/images/cheese_zakarpattya.png',
        desc: 'Маслянистий напівтвердий сир з ароматом альпійських трав і приємним карамельно-солодкуватим шлейфом.'
      },
      {
        id: 'odeskyi-chornyi',
        category: 'wine',
        categoryLabel: 'Локальне вино',
        title: 'Одеський Чорний 2021',
        region: 'Одещина',
        milk: 'Червоне сухе',
        aging: 'Витримка в дубі 12 міс.',
        flavors: ['Пряний', 'Горіховий', 'Землистий'],
        price: 540,
        weight: '750 мл',
        matchScore: 96,
        image: 'assets/images/pairing_3.png',
        desc: "Український автохтон Придунав'я з нотами чорносливу, темного шоколаду, чорного перцю та оксамитовими танінами."
      },
      {
        id: 'telti-kuruk',
        category: 'wine',
        categoryLabel: 'Локальне вино',
        title: 'Тельті-Курук Резерв',
        region: 'Одещина',
        milk: 'Біле сухе',
        aging: 'Врожай 2022',
        flavors: ['Фруктовий', 'Мінеральний', 'Вершковий'],
        price: 490,
        weight: '750 мл',
        matchScore: 95,
        image: 'assets/images/pairing_1.png',
        desc: "Рідкісний піщаний терруар Чорномор'я. Аромат стиглої айви, білої акації та хрустка цитрусова мінеральність."
      },
      {
        id: 'riesling-amber',
        category: 'wine',
        categoryLabel: 'Локальне вино',
        title: 'Рислінг Бессарабський Амбер',
        region: 'Бессарабія',
        milk: 'Оранж / Амбер',
        aging: 'Мацерація 45 днів',
        flavors: ['Горіховий', 'Фруктовий', 'Пряний'],
        price: 580,
        weight: '750 мл',
        matchScore: 94,
        image: 'assets/images/pairing_2.png',
        desc: 'Глибокий мідний колір, аромати кураги, волоського горіха, апельсинової цедри та оксамитова терпкість.'
      },
      {
        id: 'set-brie-chardonnay',
        category: 'set',
        categoryLabel: 'Готовий сет',
        title: 'Сет «Класика Брі & Шардоне»',
        region: 'Закарпаття',
        milk: 'Сет на 2–3 гостей',
        aging: '350 г сиру + 1 пл. вина',
        flavors: ['Вершковий', 'Фруктовий', 'Горіховий'],
        price: 860,
        weight: 'Набір',
        matchScore: 98,
        image: 'assets/images/card_brie_chardonnay.jpg',
        desc: 'Ніжний крафтовий Брі, витримане Шардоне, волоські горіхи, квітковий мед та інструкція подачі від сомельє.'
      },
      {
        id: 'set-grand-reserve',
        category: 'set',
        categoryLabel: 'Готовий сет',
        title: 'Сет «Карпатський Гранд Резерв»',
        region: 'Карпати',
        milk: 'Сет на 4–6 гостей',
        aging: '650 г сирів + 2 пл. вина',
        flavors: ['Горіховий', 'Пряний', 'Мінеральний'],
        price: 1790,
        weight: 'Набір',
        matchScore: 97,
        image: 'assets/images/card_parmesan_sauvignon.jpg',
        desc: 'Преміальна дегустація витриманих сирів Карпат (18–24 міс.) з колекційним червоним і білим вином.'
      }
    ],
    reviews: [
      {
        author: 'Олександр Литвин',
        role: 'Шеф-кухар, м. Київ',
        rating: '5.0',
        text: 'Алгоритм підбору точно поєднав Гуцульський овечий сир із Одеським Чорним — гості вечора були в захваті.'
      },
      {
        author: 'Марія Ковальчук',
        role: 'Сомельє та рестораторка, Львів',
        rating: '5.0',
        text: 'Зручний калькулятор грамів і пляшок економить купу часу перед кожною камерною дегустацією.'
      },
      {
        author: 'Ірина Савченко',
        role: 'Поціновувачка крафту, Одеса',
        rating: '4.9',
        text: 'Замовляли сет із доставкою додому на суботу — усе приїхало у термобоксі ідеальної температури.'
      },
      {
        author: 'Дмитро Бондар',
        role: 'Організатор подій, Київ',
        rating: '5.0',
        text: 'Користуємося планувальником SOMELIA для корпоративних дегустацій. Прозорий розрахунок і чудові українські бренди.'
      }
    ]
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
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

    function buildProductCard(item) {
      const card = el('article', 'group rounded-2xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#241D1F] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col');

      const imgWrap = el('div', 'relative h-52 overflow-hidden bg-stone-100 dark:bg-stone-900');
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.title;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.width = 600;
      img.height = 400;
      img.className = 'w-full h-full object-cover group-hover:scale-105 transition-transform duration-500';
      imgWrap.appendChild(img);

      imgWrap.appendChild(el('span', 'absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold bg-[#4A1C28]/90 text-[#D9A86C] border border-[#D9A86C]/30', item.matchScore + '% Match'));

      const body = el('div', 'p-5 flex-1 flex flex-col justify-between gap-4');
      const top = el('div', '');

      const meta = el('div', 'flex items-center justify-between gap-2 mb-2');
      meta.appendChild(el('span', 'text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F4EDE5] dark:bg-stone-800 text-[#4A1C28] dark:text-[#D9A86C]', item.categoryLabel));
      meta.appendChild(el('span', 'text-xs font-medium text-stone-500 dark:text-stone-400', item.region));
      top.appendChild(meta);

      top.appendChild(el('h3', 'font-serif font-bold text-xl text-[#4A1C28] dark:text-white mb-1', item.title));
      top.appendChild(el('p', 'text-xs font-medium text-[#9A632C] dark:text-[#D9A86C]/90 mb-2', item.milk + ' • ' + item.aging));
      top.appendChild(el('p', 'text-xs sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed', item.desc));

      const tags = el('div', 'flex flex-wrap gap-1.5 mt-3');
      (item.flavors || []).forEach(function (fl) {
        tags.appendChild(el('span', 'text-[11px] px-2 py-0.5 rounded-md border border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-300', fl));
      });
      top.appendChild(tags);

      const footer = el('div', 'pt-3 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between gap-2');
      const priceBox = el('div', '');
      priceBox.appendChild(el('span', 'font-serif font-bold text-lg text-[#4A1C28] dark:text-[#D9A86C]', formatter.format(item.price) + ' грн'));
      priceBox.appendChild(el('span', 'block text-[11px] text-stone-500 dark:text-stone-400', item.weight));

      const addBtn = el('button', 'px-4 py-2 rounded-full bg-[#4A1C28] hover:bg-[#36121C] dark:bg-[#D9A86C] dark:hover:bg-[#C79357] text-white dark:text-[#4A1C28] text-xs font-semibold transition-colors cursor-pointer', 'У кошик +');
      addBtn.type = 'button';
      addBtn.addEventListener('click', function () {
        if (window.SomeliaCart) {
          window.SomeliaCart.addItem(item);
          addBtn.textContent = 'Додано ✓';
          window.setTimeout(function () { addBtn.textContent = 'У кошик +'; }, 1200);
        }
      });

      footer.appendChild(priceBox);
      footer.appendChild(addBtn);

      body.appendChild(top);
      body.appendChild(footer);
      card.appendChild(imgWrap);
      card.appendChild(body);
      return card;
    }

    function renderHomeFeatured(items) {
      if (!homeFeaturedGrid) return;
      homeFeaturedGrid.textContent = '';
      items.slice(0, 3).forEach(function (item) {
        homeFeaturedGrid.appendChild(buildProductCard(item));
      });
    }

    function renderReviews(reviews) {
      if (!reviewsWrapper || !Array.isArray(reviews)) return;
      reviewsWrapper.textContent = '';
      reviews.forEach(function (rev) {
        const slide = el('div', 'swiper-slide');
        const card = el('article', 'h-full p-6 rounded-2xl bg-white dark:bg-[#241D1F] border border-stone-200 dark:border-stone-800 shadow-sm flex flex-col justify-between gap-4');
        card.appendChild(el('div', 'text-xs font-bold text-[#9A632C] dark:text-[#D9A86C]', '★★★★★ ' + rev.rating));
        card.appendChild(el('p', 'text-sm text-stone-700 dark:text-stone-300 leading-relaxed italic', '«' + rev.text + '»'));
        const meta = el('div', 'pt-3 border-t border-stone-100 dark:border-stone-800');
        meta.appendChild(el('div', 'font-serif font-bold text-sm text-[#4A1C28] dark:text-white', rev.author));
        meta.appendChild(el('div', 'text-xs text-stone-500 dark:text-stone-400', rev.role));
        card.appendChild(meta);
        slide.appendChild(card);
        reviewsWrapper.appendChild(slide);
      });

      if (typeof window.Swiper !== 'undefined') {
        new window.Swiper('.reviews-swiper', {
          loop: true,
          speed: 650,
          spaceBetween: 20,
          autoplay: { delay: 3800, disableOnInteraction: false, pauseOnMouseEnter: true },
          pagination: { el: '.swiper-pagination', clickable: true },
          breakpoints: {
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }
        });
      }
    }

    function renderCatalogGrid() {
      if (!catalogGrid) return;
      const query = searchInput ? searchInput.value.trim().toLowerCase() : '';
      const regionVal = regionSelect ? regionSelect.value : 'all';
      const sortVal = sortSelect ? sortSelect.value : 'match';

      const filtered = allItems.filter(function (item) {
        const catOk = activeCategory === 'all' || item.category === activeCategory;
        const regOk = regionVal === 'all' || item.region === regionVal;
        const haystack = (item.title + ' ' + item.region + ' ' + item.desc + ' ' + (item.flavors || []).join(' ')).toLowerCase();
        const qOk = !query || haystack.indexOf(query) !== -1;
        return catOk && regOk && qOk;
      }).slice();

      if (sortVal === 'price-asc') filtered.sort(function (a, b) { return a.price - b.price; });
      else if (sortVal === 'price-desc') filtered.sort(function (a, b) { return b.price - a.price; });
      else filtered.sort(function (a, b) { return b.matchScore - a.matchScore; });

      catalogGrid.textContent = '';

      if (!filtered.length) {
        const empty = el('div', 'md:col-span-3 py-12 px-6 rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 text-center bg-white dark:bg-[#241D1F]');
        empty.appendChild(el('p', 'font-serif text-lg font-semibold text-[#4A1C28] dark:text-[#D9A86C] mb-2', 'Нічого не знайдено'));
        empty.appendChild(el('p', 'text-sm text-stone-500 dark:text-stone-400', 'Спробуйте змінити фільтри або пошуковий запит.'));
        catalogGrid.appendChild(empty);
      } else {
        filtered.forEach(function (item) {
          catalogGrid.appendChild(buildProductCard(item));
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
          item.classList.toggle('bg-[#4A1C28]', isAct);
          item.classList.toggle('text-[#D9A86C]', isAct);
          item.classList.toggle('dark:bg-[#D9A86C]', isAct);
          item.classList.toggle('dark:text-[#4A1C28]', isAct);
          item.classList.toggle('bg-white', !isAct);
          item.classList.toggle('text-stone-700', !isAct);
          item.classList.toggle('dark:bg-[#241D1F]', !isAct);
          item.classList.toggle('dark:text-stone-200', !isAct);
          item.setAttribute('aria-pressed', String(isAct));
        });
        renderCatalogGrid();
      });
    });

    if (searchInput) searchInput.addEventListener('input', renderCatalogGrid);
    if (regionSelect) regionSelect.addEventListener('change', renderCatalogGrid);
    if (sortSelect) sortSelect.addEventListener('change', renderCatalogGrid);

    loadData();
  });
})();
