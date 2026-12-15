/**
 * SOMELIA Wine Atelier — Orbital Semi-Circle Terroir Explorer, Interactive History Timeline & Journey Video
 */
(function initSomeliaAboutInteractive() {
  'use strict';

  const TERROIRS = {
    odeshchyna: {
      eyebrow: 'ЧОРНОМОРСЬКИЙ БЕРЕГ',
      title: 'Одещина & Придунав’я',
      climate: 'Щедре південне сонце, морські бризи Чорного моря та мінеральні вапнякові ґрунти для автохтонних сортів винограду.',
      signature: 'Одеський Чорний 2021 & Тельті-Курук',
      pairing: 'Ідеальна гармонія насичених автохтонних червоних та хрустких мінеральних білих резервів.',
      notes: ['Чорнослив', 'Біла акація', 'Морська мінеральність'],
      lat: 46.128,
      lng: 30.385,
      zoom: 11,
      radius: 11000,
      coordsLabel: '46.13° N, 30.39° E • Шабо',
      pinLabel: 'Одещина • Шабо',
      oblastIso: 'UA-51',
      oblastName: 'Одеська обл.',
      reliefLabel: 'Дністровський лиман і морські тераси',
      tooltipDir: 'right'
    },
    zakarpattya: {
      eyebrow: 'ВУЛКАНІЧНІ СХИЛИ',
      title: 'Закарпаття',
      climate: 'М’який сонячний мікроклімат Берегівщини та вулканічні ґрунти, захищені Карпатським хребтом від північних вітрів.',
      signature: 'Каберне Совіньйон Гранд 2020',
      pairing: 'Витримані у французькому дубі червоні та елегантні резервні білі вина для камерних дегустацій.',
      notes: ['Чорна смородина', 'Кедр і дуб', 'Вулканічна мінеральність'],
      lat: 48.204,
      lng: 22.644,
      zoom: 11,
      radius: 9500,
      coordsLabel: '48.20° N, 22.64° E • Берегове',
      pinLabel: 'Закарпаття • Берегове',
      oblastIso: 'UA-21',
      oblastName: 'Закарпатська обл.',
      reliefLabel: 'Вулканічні передгір’я Карпат',
      tooltipDir: 'right'
    },
    bessarabia: {
      eyebrow: 'ПІВДЕННА БЕССАРАБІЯ',
      title: 'Бессарабія',
      climate: 'Спекотні дні й прохолодні ночі біля лиманів дають винограду високу концентрацію ароматів для оранж-вин.',
      signature: 'Рислінг Бессарабський Амбер',
      pairing: 'Тривала мацерація на шкірці створює складну структуру бурштинових та витриманих вин.',
      notes: ['Курага', 'Медові соти', 'Апельсинова цедра'],
      lat: 45.605,
      lng: 28.610,
      zoom: 10.5,
      radius: 13000,
      coordsLabel: '45.61° N, 28.61° E • Ялпуг',
      pinLabel: 'Бессарабія • Ялпуг',
      oblastIso: 'UA-51',
      oblastName: 'Пд. Одещина',
      reliefLabel: 'Придунайські озера • озеро Ялпуг',
      tooltipDir: 'bottom'
    },
    podillya: {
      eyebrow: 'СХИЛИ ПОДІЛЛЯ',
      title: 'Поділля & Дністер',
      climate: 'Прохолодні каньйонні бризи Дністра та вапняково-глинисті схили зберігають тонку кислотність сортів Піно Нуар і Совіньйон.',
      signature: 'Піно Нуар Розе 2023',
      pairing: 'Ніжні рожеві й елегантні сухі вина зі свіжим ягідно-квітковим букетом.',
      notes: ['Лісова суниця', 'Рожевий грейпфрут', 'Свіжість'],
      lat: 48.587,
      lng: 26.979,
      zoom: 11.5,
      radius: 8500,
      coordsLabel: '48.59° N, 26.98° E • Бакота',
      pinLabel: 'Поділля • Бакота',
      oblastIso: 'UA-68',
      oblastName: 'Хмельницька обл.',
      reliefLabel: 'Каньйон Дністра • Бакотська затока',
      tooltipDir: 'top'
    },
    kyivshchyna: {
      eyebrow: 'ПІВНІЧНА ПРОХОЛОДА',
      title: 'Київщина & Трипілля',
      climate: 'Континентальні перепади температур на дніпровських схилах формують ідеальну базу для класичного ігристого брют-натюр.',
      signature: 'Шардоне Брют Натюр 2022',
      pairing: 'Витримка на осаді 18 місяців розкриває кремову текстуру, тони бріоші та білого персика.',
      notes: ['Білий персик', 'Свіжа випічка', 'Тонкий перляж'],
      lat: 50.116,
      lng: 30.768,
      zoom: 11.5,
      radius: 8500,
      coordsLabel: '50.12° N, 30.77° E • Трипілля',
      pinLabel: 'Київщина • Трипілля',
      oblastIso: 'UA-32',
      oblastName: 'Київська обл.',
      reliefLabel: 'Правобережні кручі Дніпра',
      tooltipDir: 'top'
    }
  };

  const TIMELINE = [
    {
      year: '2019',
      caption: 'ПЕРШІ ЕКСПЕДИЦІЇ ВИНОРОБНЯМИ',
      image: 'assets/images/history_2019_harvest_hd.jpg',
      alt: 'Дерев’яні діжки зі свіжозібраним темним і білим виноградом',
      pos: '50% 50%',
      col1: 'У 2019 році команда SOMELIA вирушила в перші експедиції Причорномор’ям і Закарпаттям, знайомлячись із сімейними виноробнями нової хвилі.',
      col2: 'Саме тоді сформувався принцип прямого партнерства: чесна підтримка незалежного винороба та відбір лімітованих урожаїв для поціновувачів.'
    },
    {
      year: '2021',
      caption: 'ФОКУС НА УКРАЇНСЬКИХ АВТОХТОНАХ',
      image: 'assets/images/history_2021_fermentation_hd.jpg',
      alt: 'Винороб перемішує виноградну мезгу у дубовому ферментаційному чані',
      pos: '50% 42%',
      col1: 'Ми зібрали колекцію рідкісних локальних сортів — Тельті-Курук, Одеський Чорний та мацеровані бессарабські ріслінги.',
      col2: 'Перші сліпі дегустації довели: українські автохтони впевнено конкурують із класичними європейськими апелласьйонами.'
    },
    {
      year: '2022',
      caption: 'ТЕМПЕРАТУРНІ ПОГРЕБИ ТА СТІЙКІСТЬ',
      image: 'assets/images/history_2022_cellar_hd.jpg',
      alt: 'Кам’яний винний погріб із підсвіченими нішами та колекцією пляшок',
      pos: '50% 50%',
      col1: 'Попри виклики часу, винороби зберегли лози та вінтажі. SOMELIA відкрила власні винні погреби та систему доставки у термобоксах.',
      col2: 'Того ж року ми заклали індивідуальний алгоритм сомельє-підбору, щоб кожен гість міг безпомилково обрати вино під власні смаки.'
    },
    {
      year: '2024',
      caption: 'ДЕГУСТАЦІЙНИЙ ДІМ НА ПОДОЛІ',
      image: 'assets/images/history_2024_tasting_hd.jpg',
      alt: 'Сомельє наливає вино для дегустації біля великих дубових бочок',
      pos: '50% 38%',
      col1: 'У Києві на вулиці Спаській з’явився камерний винний дім SOMELIA для приватних дегустацій, вертикальних сетів та зустрічей із виноробами.',
      col2: 'Колекція виросла до 18 незалежних виноробень та 36 авторських винних флайтів із п’яти ключових терруарів країни.'
    },
    {
      year: '2026',
      caption: 'ЦИФРОВА ВИННА ПЛАТФОРМА SOMELIA CRAFT',
      image: 'assets/images/history_2026_vineyard_hd.jpg',
      alt: 'Сонячні винні схили українських виноградників',
      pos: '50% 50%',
      col1: 'Нова редакційна платформа об’єднує інтерактивний сомельє-підбір, калькулятор дегустаційних пляшок та миттєве замовлення в один клік.',
      col2: 'Наша мета залишається незмінною: перетворити кожен келих на маленьку подорож винними схилами України.'
    }
  ];

  document.addEventListener('DOMContentLoaded', function () {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 1. Orbital Semi-Circle, Live Google Maps & GeoJSON Ukraine Minimap Terroir Explorer
    const terroirBtns = document.querySelectorAll('[data-terroir-key]');
    const gmapIframe = document.getElementById('terroir-gmap');
    const gmapLink = document.getElementById('terroir-gmap-link');
    const miniOblastEl = document.getElementById('terroir-minimap-oblast');
    const miniSvg = document.getElementById('terroir-minimap-svg');
    const eyebrowEl = document.getElementById('terroir-eyebrow');
    const titleEl = document.getElementById('terroir-title');
    const climateEl = document.getElementById('terroir-climate');
    const sigEl = document.getElementById('terroir-signature');
    const pairEl = document.getElementById('terroir-pairing');
    const notesWrap = document.getElementById('terroir-notes');

    let currentKey = 'odeshchyna';
    let isDraggingOrbital = false;
    let gmapDebounceTimer = 0;

    // GeoJSON Ukraine corner locator minimap (cosine-corrected equirectangular projection in 240x156 viewBox)
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const UA_BOUNDS = { minLon: 22.0, maxLon: 40.3, minLat: 44.3, maxLat: 52.5 };
    const UA_COS_LAT = Math.cos((48.4 * Math.PI) / 180);
    const oblastPaths = [];
    const miniPinNodes = {};

    function projectUaPoint(lon, lat) {
      const spanX = (UA_BOUNDS.maxLon - UA_BOUNDS.minLon) * UA_COS_LAT;
      const spanY = UA_BOUNDS.maxLat - UA_BOUNDS.minLat;
      const drawW = 224;
      const drawH = 140;
      const scale = Math.min(drawW / spanX, drawH / spanY);
      const offsetX = (240 - spanX * scale) / 2;
      const offsetY = (156 - spanY * scale) / 2;
      const x = offsetX + (lon - UA_BOUNDS.minLon) * UA_COS_LAT * scale;
      const y = offsetY + (UA_BOUNDS.maxLat - lat) * scale;
      return [Number(x.toFixed(1)), Number(y.toFixed(1))];
    }

    function ringToPath(ring) {
      if (!Array.isArray(ring) || !ring.length) return '';
      return ring.map(function (pt, idx) {
        const xy = projectUaPoint(pt[0], pt[1]);
        return (idx === 0 ? 'M' : 'L') + xy[0] + ',' + xy[1];
      }).join('') + 'Z';
    }

    function geometryToPathD(geometry) {
      if (!geometry || !geometry.coordinates) return '';
      if (geometry.type === 'Polygon') {
        return geometry.coordinates.map(ringToPath).join(' ');
      }
      if (geometry.type === 'MultiPolygon') {
        return geometry.coordinates.map(function (poly) {
          return poly.map(ringToPath).join(' ');
        }).join(' ');
      }
      return '';
    }

    function updateUkraineMinimap(activeKey) {
      const reg = TERROIRS[activeKey];
      if (!reg) return;
      if (miniOblastEl && reg.oblastName) miniOblastEl.textContent = reg.oblastName;

      const isDark = document.documentElement.classList.contains('dark');
      oblastPaths.forEach(function (entry) {
        const isMatch = entry.iso && entry.iso === reg.oblastIso;
        entry.el.setAttribute('fill', isMatch ? (isDark ? '#C4866D' : '#EDAFB8') : (isDark ? '#33432B' : '#B0C4B1'));
        entry.el.setAttribute('fill-opacity', isMatch ? '0.72' : '0.38');
        entry.el.setAttribute('stroke', isMatch ? (isDark ? '#DEC59E' : '#8C4752') : (isDark ? '#6A784D' : '#4A5759'));
        entry.el.setAttribute('stroke-width', isMatch ? '1.35' : '0.65');
      });

      Object.keys(miniPinNodes).forEach(function (k) {
        const isAct = k === activeKey;
        const nodes = miniPinNodes[k];
        if (!nodes) return;
        nodes.halo.setAttribute('r', isAct ? '10' : '0');
        nodes.halo.setAttribute('opacity', isAct ? '0.45' : '0');
        nodes.core.setAttribute('r', isAct ? '4.2' : '2.6');
        nodes.core.setAttribute('fill', isAct ? (isDark ? '#DEC59E' : '#4A5759') : (isDark ? '#C5BFA8' : '#5C686A'));
        nodes.core.setAttribute('stroke', isDark ? '#202808' : '#FAF6F2');
        nodes.core.setAttribute('stroke-width', isAct ? '1.6' : '1');
        if (isAct && nodes.group && nodes.group.parentNode) {
          nodes.group.parentNode.appendChild(nodes.group);
        }
      });
    }

    function initUkraineMinimap() {
      if (!miniSvg) return;
      const oblastsGroup = document.createElementNS(SVG_NS, 'g');
      oblastsGroup.setAttribute('id', 'ua-oblasts-layer');
      const pinsGroup = document.createElementNS(SVG_NS, 'g');
      pinsGroup.setAttribute('id', 'ua-pins-layer');
      miniSvg.appendChild(oblastsGroup);
      miniSvg.appendChild(pinsGroup);

      Object.keys(TERROIRS).forEach(function (regKey) {
        const reg = TERROIRS[regKey];
        const pt = projectUaPoint(reg.lng, reg.lat);
        const g = document.createElementNS(SVG_NS, 'g');
        g.setAttribute('transform', 'translate(' + pt[0] + ',' + pt[1] + ')');
        g.setAttribute('class', 'cursor-pointer');

        const titleElSvg = document.createElementNS(SVG_NS, 'title');
        titleElSvg.textContent = reg.pinLabel;
        g.appendChild(titleElSvg);

        const halo = document.createElementNS(SVG_NS, 'circle');
        halo.setAttribute('fill', '#EDAFB8');
        halo.setAttribute('r', '0');
        halo.setAttribute('opacity', '0');
        g.appendChild(halo);

        const core = document.createElementNS(SVG_NS, 'circle');
        core.setAttribute('r', '2.6');
        g.appendChild(core);

        const hit = document.createElementNS(SVG_NS, 'circle');
        hit.setAttribute('r', '9');
        hit.setAttribute('fill', 'transparent');
        g.appendChild(hit);

        g.addEventListener('click', function () {
          renderTerroir(regKey, true);
        });

        pinsGroup.appendChild(g);
        miniPinNodes[regKey] = { group: g, halo: halo, core: core };
      });

      const loadGeo = function (url) {
        return window.fetch(url).then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          return res.json();
        });
      };

      loadGeo('https://cdn.jsdelivr.net/gh/EugeneBorshch/ukraine_geojson@master/UA_FULL_Ukraine.geojson')
        .catch(function () {
          return loadGeo('https://cdn.jsdelivr.net/gh/johan/world.geo.json@master/countries/UKR.geo.json');
        })
        .then(function (geo) {
          if (!geo || !Array.isArray(geo.features)) return;
          geo.features.forEach(function (feature) {
            const d = geometryToPathD(feature.geometry);
            if (!d) return;
            const iso = feature.properties ? (feature.properties['iso3166-2'] || '') : '';
            const path = document.createElementNS(SVG_NS, 'path');
            path.setAttribute('d', d);
            path.setAttribute('data-oblast-iso', iso);
            const matchedRegion = Object.keys(TERROIRS).find(function (k) {
              return TERROIRS[k].oblastIso === iso;
            });
            if (matchedRegion) {
              path.setAttribute('class', 'cursor-pointer transition-opacity');
              path.addEventListener('click', function () {
                renderTerroir(matchedRegion, true);
              });
            }
            oblastsGroup.appendChild(path);
            oblastPaths.push({ el: path, iso: iso });
          });
          updateUkraineMinimap(currentKey);
        })
        .catch(function () {
          updateUkraineMinimap(currentKey);
        });

      updateUkraineMinimap(currentKey);
    }

    initUkraineMinimap();
    if (typeof MutationObserver !== 'undefined') {
      new MutationObserver(function () { updateUkraineMinimap(currentKey); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    }

    function updateGoogleMap(data, immediate) {
      if (!data) return;
      const gmapUrl = 'https://www.google.com/maps/search/?api=1&query=' + data.lat + ',' + data.lng;
      const embedUrl = 'https://maps.google.com/maps?q=' + data.lat + ',' + data.lng + '&hl=uk&z=' + Math.round(data.zoom || 10) + '&output=embed';
      if (gmapLink) gmapLink.href = gmapUrl;
      if (!gmapIframe) return;

      if (gmapDebounceTimer) {
        window.clearTimeout(gmapDebounceTimer);
        gmapDebounceTimer = 0;
      }

      if (immediate || !isDraggingOrbital) {
        if (gmapIframe.getAttribute('src') !== embedUrl) {
          gmapIframe.setAttribute('src', embedUrl);
        }
      } else {
        gmapDebounceTimer = window.setTimeout(function () {
          gmapDebounceTimer = 0;
          if (gmapIframe.getAttribute('src') !== embedUrl) {
            gmapIframe.setAttribute('src', embedUrl);
          }
        }, 240);
      }
    }

    function renderTerroir(key, animate) {
      currentKey = TERROIRS[key] ? key : 'odeshchyna';
      const data = TERROIRS[currentKey];

      if (eyebrowEl) eyebrowEl.textContent = data.eyebrow;
      if (titleEl) titleEl.textContent = data.title;
      if (climateEl) climateEl.textContent = data.climate;
      if (sigEl) sigEl.textContent = data.signature;
      if (pairEl) pairEl.textContent = data.pairing;

      if (notesWrap) {
        notesWrap.textContent = '';
        data.notes.forEach(function (note) {
          const pill = document.createElement('span');
          pill.className = 'px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] border border-[#EDAFB8]/60 dark:border-[#C4866D]/50 text-[#FAF6F2] bg-white/5';
          pill.textContent = note;
          notesWrap.appendChild(pill);
        });
      }

      terroirBtns.forEach(function (btn) {
        const active = btn.getAttribute('data-terroir-key') === currentKey;
        btn.setAttribute('aria-pressed', String(active));
        if (btn.classList.contains('orbital-node-btn')) {
          const label = btn.querySelector('span:last-child');
          if (label) {
            label.classList.toggle('text-[#4A5759]', active);
            label.classList.toggle('dark:text-[#DEC59E]', active);
            label.classList.toggle('font-medium', active);
            label.classList.toggle('text-[#5C686A]', !active);
            label.classList.toggle('dark:text-[#C5BFA8]', !active);
          }
        } else {
          btn.classList.toggle('bg-[#4A5759]', active);
          btn.classList.toggle('text-[#FAF6F2]', active);
          btn.classList.toggle('border-[#4A5759]', active);
          btn.classList.toggle('dark:bg-[#DEC59E]', active);
          btn.classList.toggle('dark:text-[#202808]', active);
          btn.classList.toggle('dark:border-[#DEC59E]', active);
        }
      });

      updateGoogleMap(data, !isDraggingOrbital);
      updateUkraineMinimap(currentKey);

      if (typeof syncOrbitalKnobToKey === 'function') {
        syncOrbitalKnobToKey(currentKey, animate);
      }
    }

    // Smooth draggable Orbital Semi-Circle Arc knob
    const orbitalStage = document.getElementById('orbital-arc-stage');
    const orbitalKnob = document.getElementById('orbital-drag-knob');
    const TERROIR_KEYS = ['odeshchyna', 'zakarpattya', 'bessarabia', 'podillya', 'kyivshchyna'];
    const ORBITAL_ANGLES = [-66, -33, 0, 33, 66];
    let orbitalAngle = -66;
    let orbitalAnimId = 0;

    function positionOrbitalKnob(deg) {
      if (!orbitalKnob) return;
      orbitalAngle = Math.max(-66, Math.min(66, deg));
      const rad = (orbitalAngle * Math.PI) / 180;
      const x = 215 * Math.cos(rad);
      const y = 235 + 215 * Math.sin(rad);
      orbitalKnob.style.left = x.toFixed(2) + 'px';
      orbitalKnob.style.top = y.toFixed(2) + 'px';
    }

    function animateOrbitalKnobTo(targetDeg) {
      if (!orbitalKnob) return;
      if (orbitalAnimId) {
        window.cancelAnimationFrame(orbitalAnimId);
        orbitalAnimId = 0;
      }
      if (prefersReduced || Math.abs(targetDeg - orbitalAngle) < 0.25) {
        positionOrbitalKnob(targetDeg);
        return;
      }
      const startDeg = orbitalAngle;
      const startTime = performance.now();
      const duration = 300;
      function step(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        positionOrbitalKnob(startDeg + (targetDeg - startDeg) * eased);
        if (t < 1) {
          orbitalAnimId = window.requestAnimationFrame(step);
        } else {
          orbitalAnimId = 0;
        }
      }
      orbitalAnimId = window.requestAnimationFrame(step);
    }

    function syncOrbitalKnobToKey(key, animate) {
      if (!orbitalKnob) return;
      const idx = TERROIR_KEYS.indexOf(key);
      if (idx === -1) return;
      orbitalKnob.setAttribute('aria-valuenow', String(idx));
      orbitalKnob.setAttribute('aria-valuetext', TERROIRS[key].title);
      if (isDraggingOrbital) return;
      const targetDeg = ORBITAL_ANGLES[idx];
      if (animate) animateOrbitalKnobTo(targetDeg);
      else positionOrbitalKnob(targetDeg);
    }

    if (orbitalStage && orbitalKnob) {
      positionOrbitalKnob(ORBITAL_ANGLES[0]);

      let orbitalPending = false;
      let startClientX = 0;
      let startClientY = 0;

      function angleFromClient(cx, cy) {
        const rect = orbitalStage.getBoundingClientRect();
        const lx = cx - rect.left;
        const ly = cy - rect.top;
        const deg = (Math.atan2(ly - 235, Math.max(12, lx)) * 180) / Math.PI;
        return Math.max(-66, Math.min(66, deg));
      }

      orbitalKnob.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        if (orbitalAnimId) { window.cancelAnimationFrame(orbitalAnimId); orbitalAnimId = 0; }
        isDraggingOrbital = true;
        orbitalKnob.classList.add('is-dragging');
        if (orbitalKnob.setPointerCapture) orbitalKnob.setPointerCapture(e.pointerId);
      });

      orbitalKnob.addEventListener('pointermove', function (e) {
        if (!isDraggingOrbital) return;
        const deg = angleFromClient(e.clientX, e.clientY);
        positionOrbitalKnob(deg);
        const nearestIdx = Math.max(0, Math.min(4, Math.round((deg + 66) / 33)));
        const targetKey = TERROIR_KEYS[nearestIdx];
        if (targetKey && targetKey !== currentKey) {
          renderTerroir(targetKey, true);
        }
      });

      function endOrbitalDrag() {
        if (!isDraggingOrbital) return;
        isDraggingOrbital = false;
        orbitalKnob.classList.remove('is-dragging');
        const idx = TERROIR_KEYS.indexOf(currentKey);
        animateOrbitalKnobTo(ORBITAL_ANGLES[idx >= 0 ? idx : 0]);
        updateGoogleMap(TERROIRS[currentKey], true);
      }

      orbitalKnob.addEventListener('pointerup', endOrbitalDrag);
      orbitalKnob.addEventListener('pointercancel', endOrbitalDrag);

      orbitalStage.addEventListener('pointerdown', function (e) {
        if (e.target === orbitalKnob || e.target.closest('button')) return;
        orbitalPending = true;
        startClientX = e.clientX;
        startClientY = e.clientY;
        const deg = angleFromClient(e.clientX, e.clientY);
        positionOrbitalKnob(deg);
        const nearestIdx = Math.max(0, Math.min(4, Math.round((deg + 66) / 33)));
        if (TERROIR_KEYS[nearestIdx] !== currentKey) renderTerroir(TERROIR_KEYS[nearestIdx], true);
      });

      window.addEventListener('pointermove', function (e) {
        if (!orbitalPending) return;
        if (!isDraggingOrbital && Math.hypot(e.clientX - startClientX, e.clientY - startClientY) > 4) {
          isDraggingOrbital = true;
          orbitalKnob.classList.add('is-dragging');
        }
        if (isDraggingOrbital) {
          const deg = angleFromClient(e.clientX, e.clientY);
          positionOrbitalKnob(deg);
          const nearestIdx = Math.max(0, Math.min(4, Math.round((deg + 66) / 33)));
          if (TERROIR_KEYS[nearestIdx] !== currentKey) renderTerroir(TERROIR_KEYS[nearestIdx], true);
        }
      });

      window.addEventListener('pointerup', function () {
        if (!orbitalPending) return;
        orbitalPending = false;
        isDraggingOrbital = false;
        orbitalKnob.classList.remove('is-dragging');
        const idx = TERROIR_KEYS.indexOf(currentKey);
        animateOrbitalKnobTo(ORBITAL_ANGLES[idx >= 0 ? idx : 0]);
      });

      orbitalKnob.addEventListener('keydown', function (e) {
        const idx = TERROIR_KEYS.indexOf(currentKey);
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
          e.preventDefault();
          renderTerroir(TERROIR_KEYS[Math.min(4, idx + 1)], true);
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
          e.preventDefault();
          renderTerroir(TERROIR_KEYS[Math.max(0, idx - 1)], true);
        }
      });
    }

    if (terroirBtns.length && titleEl) {
      terroirBtns.forEach(function (btn) {
        btn.addEventListener('click', function () {
          renderTerroir(btn.getAttribute('data-terroir-key'), true);
        });
      });
      renderTerroir('odeshchyna', false);
    }

    // 2. Interactive Horizontal History Timeline + Smooth Draggable Scrubber
    const yearBtns = document.querySelectorAll('[data-history-year]');
    const historyTrackWrap = document.getElementById('history-track-wrap');
    const historyKnob = document.getElementById('history-drag-knob');
    const histImg = document.getElementById('history-img');
    const histTag = document.getElementById('history-year-tag');
    const histCap = document.getElementById('history-caption');
    const histCol1 = document.getElementById('history-col1');
    const histCol2 = document.getElementById('history-col2');
    const prevBtn = document.getElementById('history-prev');
    const nextBtn = document.getElementById('history-next');
    let activeIdx = 2; // 2022 default
    let isDraggingHistory = false;

    function getHistoryStopPct(idx) {
      if (historyTrackWrap && yearBtns[idx]) {
        const dot = yearBtns[idx].querySelector('.timeline-dot');
        if (dot) {
          const wrapRect = historyTrackWrap.getBoundingClientRect();
          const dotRect = dot.getBoundingClientRect();
          if (wrapRect.width > 0 && dotRect.width > 0) {
            return ((dotRect.left + dotRect.width / 2 - wrapRect.left) / wrapRect.width) * 100;
          }
        }
      }
      return 10 + idx * 20;
    }

    function setHistoryKnobPct(pct, instant) {
      if (!historyKnob) return;
      historyKnob.classList.toggle('is-dragging', Boolean(instant));
      historyKnob.style.left = Math.max(8, Math.min(92, pct)).toFixed(2) + '%';
    }

    function renderTimeline(idx, fromDrag) {
      activeIdx = (idx + TIMELINE.length) % TIMELINE.length;
      const item = TIMELINE[activeIdx];
      if (histImg) {
        histImg.src = item.image;
        histImg.alt = item.alt || item.caption;
        histImg.style.objectPosition = item.pos || '50% 50%';
      }
      if (histTag) histTag.textContent = item.year;
      if (histCap) histCap.textContent = item.caption;
      if (histCol1) histCol1.textContent = item.col1;
      if (histCol2) histCol2.textContent = item.col2;

      yearBtns.forEach(function (btn) {
        const isAct = btn.getAttribute('data-history-year') === item.year;
        btn.setAttribute('aria-pressed', String(isAct));
        const txt = btn.querySelector('span:last-child');
        if (txt) {
          txt.classList.toggle('font-semibold', isAct);
          txt.classList.toggle('text-[#4A5759]', isAct);
          txt.classList.toggle('dark:text-[#DEC59E]', isAct);
          txt.classList.toggle('text-[#5C686A]', !isAct);
          txt.classList.toggle('dark:text-[#C5BFA8]', !isAct);
        }
      });

      if (historyKnob) {
        historyKnob.setAttribute('aria-valuenow', String(activeIdx));
        historyKnob.setAttribute('aria-valuetext', item.year + ' — ' + item.caption);
        if (!fromDrag && !isDraggingHistory) {
          setHistoryKnobPct(getHistoryStopPct(activeIdx), false);
        }
      }
    }

    if (yearBtns.length) {
      yearBtns.forEach(function (btn, idx) {
        btn.addEventListener('click', function () { renderTimeline(idx, false); });
      });
      if (prevBtn) prevBtn.addEventListener('click', function () { renderTimeline(activeIdx - 1, false); });
      if (nextBtn) nextBtn.addEventListener('click', function () { renderTimeline(activeIdx + 1, false); });
      renderTimeline(2, false);
      TIMELINE.forEach(function (t) {
        const pre = new Image();
        pre.src = t.image;
      });
    }

    if (historyTrackWrap && historyKnob) {
      function pctFromClientX(clientX) {
        const rect = historyTrackWrap.getBoundingClientRect();
        if (!rect.width) return 50;
        const p = ((clientX - rect.left) / rect.width) * 100;
        return Math.max(10, Math.min(90, p));
      }

      function nearestIdxFromPct(pct) {
        return Math.max(0, Math.min(TIMELINE.length - 1, Math.round((pct - 10) / 20)));
      }

      historyKnob.addEventListener('pointerdown', function (e) {
        e.preventDefault();
        isDraggingHistory = true;
        historyKnob.classList.add('is-dragging');
        if (historyKnob.setPointerCapture) historyKnob.setPointerCapture(e.pointerId);
      });

      historyKnob.addEventListener('pointermove', function (e) {
        if (!isDraggingHistory) return;
        const pct = pctFromClientX(e.clientX);
        setHistoryKnobPct(pct, true);
        const idx = nearestIdxFromPct(pct);
        if (idx !== activeIdx) renderTimeline(idx, true);
      });

      function endHistoryDrag() {
        if (!isDraggingHistory) return;
        isDraggingHistory = false;
        setHistoryKnobPct(getHistoryStopPct(activeIdx), false);
      }

      historyKnob.addEventListener('pointerup', endHistoryDrag);
      historyKnob.addEventListener('pointercancel', endHistoryDrag);

      historyTrackWrap.addEventListener('pointerdown', function (e) {
        if (e.target === historyKnob || e.target.closest('button')) return;
        isDraggingHistory = true;
        const pct = pctFromClientX(e.clientX);
        setHistoryKnobPct(pct, true);
        const idx = nearestIdxFromPct(pct);
        if (idx !== activeIdx) renderTimeline(idx, true);
      });

      window.addEventListener('pointermove', function (e) {
        if (!isDraggingHistory || (e.buttons === 0)) return;
        const pct = pctFromClientX(e.clientX);
        setHistoryKnobPct(pct, true);
        const idx = nearestIdxFromPct(pct);
        if (idx !== activeIdx) renderTimeline(idx, true);
      });

      window.addEventListener('pointerup', endHistoryDrag);

      historyKnob.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          renderTimeline(Math.min(TIMELINE.length - 1, activeIdx + 1), false);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          renderTimeline(Math.max(0, activeIdx - 1), false);
        }
      });

      window.addEventListener('resize', function () {
        if (!isDraggingHistory) setHistoryKnobPct(getHistoryStopPct(activeIdx), true);
      });

      window.requestAnimationFrame(function () {
        if (!isDraggingHistory) setHistoryKnobPct(getHistoryStopPct(activeIdx), true);
      });
    }

    // 3. Journey in a Minute Video Trigger
    const playBtn = document.getElementById('journey-play-btn');
    const posterWrap = document.getElementById('journey-poster-wrap');
    const videoWrap = document.getElementById('journey-video-wrap');
    const videoEl = document.getElementById('journey-video');
    if (playBtn && posterWrap && videoWrap && videoEl) {
      playBtn.addEventListener('click', function () {
        posterWrap.classList.add('hidden');
        videoWrap.classList.remove('hidden');
        videoEl.play().catch(function () {});
      });
    }
  });
})();
