# SOMELIA Craft — Випускний проєкт (Самостійна робота MVP)

Окрема автономна вебплатформа українського крафтового сиру та локального вина, розроблена з використанням HTML5, Tailwind CSS v3 (`darkMode: 'class'`), Vanilla JavaScript ES6+ та сучасних веббібліотек.

## Структура сторінок (5 логічних сторінок)
1. `index.html` — Головний лендинг (Typed.js, динамічні хіти з `data/data.json`, Fancybox v5 галерея, слайдер відгуків Swiper.js v11).
2. `catalog.html` — Каталог крафту з асинхронним `fetch('data/data.json')`, пошуком, фільтрацією, сортуванням та висувним кошиком (`localStorage`).
3. `planner.html` — Майстер підбору гастрономічної пари (`Match Score` 50/30/20) + Калькулятор дегустаційного сету з вибором дати/часу, доставкою на дім і суворою RegEx-валідацією.
4. `about.html` — Історія бренду, українські терруари та відеоінтро.
5. `contacts.html` — Контакти та форма зворотного зв'язку з RegEx-валідацією.

## Інженерні можливості
- **Dark / Light Mode** (`js/theme.js`) зі збереженням у `localStorage` (`somelia_sr_theme`).
- **Mock JSON + `fetch/async-await`** (`data/data.json`, `js/catalog.js`) із безпечним рендерингом DOM.
- **Клієнтська веб-аналітика** (`js/analytics.js`) та Open Graph / SEO (`robots.txt`, `sitemap.xml`).
- **CI/CD** (`.github/workflows/deploy.yml`) із перевіркою JSON та `node --check` для всіх JS-модулів.

## Авторка
**Русинчук Юлія**, група ПП-25, НУ «Львівська політехніка» (2026).
