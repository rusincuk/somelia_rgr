/**
 * SOMELIA — Інтерактивний гід терруарами України на сторінці «Про нас»
 */
(function initSomeliaAboutTerroirs() {
  'use strict';

  const TERROIRS = {
    karpaty: {
      eyebrow: 'ВИСОКОГІРНИЙ ТЕРРУАР',
      title: 'Карпати & Полонини',
      climate: 'Висота 800–1400 м, альпійське різнотрав’я, чисте гірське повітря та традиційне визрівання в дерев’яних коморах.',
      signature: 'Гуцульський овечий сир (витримка 18 місяців)',
      pairing: 'Найкраще розкривається з танінним Одеським Чорним або витриманим Каберне.',
      notes: ['Смажений фундук', 'Полонинські трави', 'Пікантна пряність'],
      image: 'assets/images/cheese_hutsul.png',
      alt: 'Гуцульський овечий сир на тлі Карпат'
    },
    zakarpattya: {
      eyebrow: 'ВУЛКАНІЧНІ СХИЛИ',
      title: 'Закарпаття',
      climate: 'М’який сонячний мікроклімат Берегівщини та вулканічні ґрунти, захищені Карпатським хребтом від північних вітрів.',
      signature: 'Закарпатський напівтвердий & Шардоне Резерв',
      pairing: 'Вершкова маслянистість сиру гармонійно поєднується з білими витриманими винами регіону.',
      notes: ['Вершкове масло', 'Квітковий мед', 'Стигле яблуко'],
      image: 'assets/images/cheese_zakarpattya.png',
      alt: 'Закарпатський напівтвердий сир з келихом вина'
    },
    odeshchyna: {
      eyebrow: 'ЧОРНОМОРСЬКИЙ БЕРЕГ',
      title: 'Одещина & Придунав’я',
      climate: 'Щедре південне сонце, морські бризи Чорного моря та мінеральні вапнякові ґрунти для автохтонних сортів винограду.',
      signature: 'Одеський Чорний 2021 & Тельті-Курук',
      pairing: 'Створює бездоганний баланс із витриманими твердими та блакитними сирами.',
      notes: ['Чорнослив', 'Біла акація', 'Морська мінеральність'],
      image: 'assets/images/pairing_3.png',
      alt: 'Одеський Чорний та витриманий сир'
    },
    poltava: {
      eyebrow: 'СТЕПОВІ ЛУГИ',
      title: 'Полтавщина',
      climate: 'Різнотрав’я прирічкових лук та сімейні козині ферми з делікатною технологією швидкого дозрівання.',
      signature: 'Полтавський ніжний & Крафтовий Брі',
      pairing: 'Ідеально поєднується з легкими білими сухими винами та хрустким Тельті-Курук.',
      notes: ['Свіжі вершки', 'Лаванда', 'Цитрусова свіжість'],
      image: 'assets/images/cheese_poltava.png',
      alt: 'Полтавський ніжний козячий сир з травами'
    },
    bessarabia: {
      eyebrow: 'ПІВДЕННА БЕССАРАБІЯ',
      title: 'Бессарабія',
      climate: 'Спекотні дні й прохолодні ночі біля лиманів дають винограду високу концентрацію ароматів для оранж-вин.',
      signature: 'Рислінг Бессарабський Амбер',
      pairing: 'Складна терпкість мацерованого вина підкреслює горіхові ноти напівтвердих сирів.',
      notes: ['Курага', 'Волоський горіх', 'Апельсинова цедра'],
      image: 'assets/images/pairing_2.png',
      alt: 'Рислінг Бессарабський Амбер і сир'
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    const buttons = document.querySelectorAll('[data-terroir-key]');
    const imgEl = document.getElementById('terroir-img');
    const eyebrowEl = document.getElementById('terroir-eyebrow');
    const titleEl = document.getElementById('terroir-title');
    const climateEl = document.getElementById('terroir-climate');
    const sigEl = document.getElementById('terroir-signature');
    const pairEl = document.getElementById('terroir-pairing');
    const notesWrap = document.getElementById('terroir-notes');

    if (!buttons.length || !titleEl) return;

    function renderTerroir(key) {
      const data = TERROIRS[key] || TERROIRS.karpaty;

      if (imgEl) {
        imgEl.src = data.image;
        imgEl.alt = data.alt;
      }
      if (eyebrowEl) eyebrowEl.textContent = data.eyebrow;
      if (titleEl) titleEl.textContent = data.title;
      if (climateEl) climateEl.textContent = data.climate;
      if (sigEl) sigEl.textContent = data.signature;
      if (pairEl) pairEl.textContent = data.pairing;

      if (notesWrap) {
        notesWrap.textContent = '';
        data.notes.forEach(function (note) {
        const pill = document.createElement('span');
        pill.className = 'px-3 py-1 rounded-full text-xs font-semibold bg-[#F4EDE5] dark:bg-stone-800 text-[#4A1C28] dark:text-[#D9A86C] border border-stone-200 dark:border-stone-700';
        pill.textContent = note;
        notesWrap.appendChild(pill);
      });
      }

      buttons.forEach(function (btn) {
        const active = btn.getAttribute('data-terroir-key') === key;
        btn.setAttribute('aria-pressed', String(active));
        btn.classList.toggle('bg-[#4A1C28]', active);
        btn.classList.toggle('text-[#D9A86C]', active);
        btn.classList.toggle('border-[#4A1C28]', active);
        btn.classList.toggle('dark:bg-[#D9A86C]', active);
        btn.classList.toggle('dark:text-[#36121C]', active);
        btn.classList.toggle('dark:border-[#D9A86C]', active);
        btn.classList.toggle('bg-white', !active);
        btn.classList.toggle('text-stone-700', !active);
        btn.classList.toggle('dark:bg-[#241D1F]', !active);
        btn.classList.toggle('dark:text-stone-200', !active);
      });
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderTerroir(btn.getAttribute('data-terroir-key'));
      });
    });

    renderTerroir('karpaty');
  });
})();
