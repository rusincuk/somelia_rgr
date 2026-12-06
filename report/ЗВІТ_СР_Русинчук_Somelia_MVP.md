# МІНІСТЕРСТВО ОСВІТИ І НАУКИ УКРАЇНИ
## Національний університет «Львівська політехніка»
### Інститут комп'ютерних наук та інформаційних технологій (ІКНІ)
### Кафедра систем автоматизованого проектування (САПР)

---

# ЗВІТ
### до підсумкової самостійної роботи
**з дисципліни «Проєктування та розробка веб-застосунків»**  
**на тему: «Розроблення, оптимізація та публікація автономної вебплатформи SOMELIA Craft (MVP)»**

| Параметр | Значення |
| :--- | :--- |
| **Назва окремого проєкту** | **SOMELIA Craft** (`somelia-sr-project`) — автономна платформа українського крафтового сиру та вина |
| **Рівень реалізації** | Розширений MVP (5 сторінок, Tailwind CSS v3 `dark:`, Vanilla ES6+, `data/data.json` + `fetch`, Кошик, CI/CD) |
| **Папка проєкту** | `somelia-sr-project/` |
| **Репозиторій GitHub (базовий проєкт / профіль)** | [https://github.com/rusincuk](https://github.com/rusincuk) • [https://github.com/rusincuk/somelia](https://github.com/rusincuk/somelia) |
| **Демонстраційне розгортання** | [https://rusincuk.github.io/somelia/](https://rusincuk.github.io/somelia/) • [https://somelia-craft.netlify.app/](https://somelia-craft.netlify.app/) |
| **Виконала** | студентка групи **ПП-25** Русинчук Юлія |
| **Перевірила** | доцент кафедри САПР Паращин Ж.Д. |
| **Місто та рік** | Львів — 2026 |

---

## 1. Дослідницький бриф

### 1.1. Мета та призначення вебпродукту
**SOMELIA Craft** (`somelia-sr-project`) — це окремий, автономний багатосторінковий вебзастосунок (Minimum Viable Product, MVP) на бізнес-тематику популяризації українського крафтового сироваріння та локального виноробства. На відміну від попередніх лабораторних макетів, проєкт спроєктовано з нуля як цілісний продукт на базі утиліт Tailwind CSS v3, асинхронного JSON-каталогу, кошика замовлень та об'єднаного планувальника дегустації.

### 1.2. Проблема та цільова аудиторія
- **Проблема**: споживачі без досвіду сомельє часто помиляються у балансі кислотності/танінів вина та жирності/витримки сиру, а також не можуть швидко порахувати точні пропорції закупки на подію.
- **Цільова аудиторія**: поціновувачі локальної гастрономії (22–45 років), організатори камерних вечорів і корпоративних дегустацій, локальні сироварні та виноробні.

### 1.3. Ключові функції та вимоги до UX/UI
1. **5 логічних сторінок**: `index.html`, `catalog.html`, `planner.html`, `about.html`, `contacts.html`.
2. **Динамічний каталог (`data/data.json` + `fetch`) і кошик (`localStorage`)**: фільтрація за категорією та регіоном, пошук, сортування та висувний кошик `Cart Drawer`.
3. **Планувальник (`planner.html`)**: Майстер підбору пари (алгоритм **Match Score** 50/30/20 із SVG-кільцем) + Калькулятор дегустаційного сету (гості `1–50`, дата/час, самовивіз або доставка на дім із суворою RegEx-валідацією адреси, ПІБ з двох слів і українського телефону).
4. **Dark / Light Mode**: наскрізний перемикач темної та світлої теми з утилітами Tailwind `dark:` та збереженням у `localStorage` (`somelia_sr_theme`).
5. **Візуальний стиль**: теплий алебастр (`#FBF8F4`), глибокий винний бордо (`#4A1C28`), мідне золото (`#D9A86C`), типографіка *Cormorant Garamond* + *Plus Jakarta Sans*, адаптивність Mobile-First.

---

## 2. Технічний опис вебпродукту

### 2.1. Файлова структура `somelia-sr-project/`
- `index.html` — головна сторінка (Hero з Typed.js, хіти з `data/data.json`, галерея Fancybox v5, слайдер відгуків Swiper.js v11).
- `catalog.html` — інтерактивний каталог крафту з фільтрами, пошуком, сортуванням та кнопкою «У кошик +».
- `planner.html` — інтерактивний Майстер підбору пари + Калькулятор дегустації з вибором дати/часу, формою доставки на дім та модальним чеком.
- `about.html` — філософія бренду, методика оцінювання пар та відеоінтро (`<video>`).
- `contacts.html` — контакти простору в Києві та форма зворотного зв'язку з RegEx-перевіркою.
- `data/data.json` — локальний JSON-файл із 8 крафтовими позиціями (сири, вина, готові сети) та 4 відгуками.
- `css/app.css` — анімації (Count-Up flash, shimmer, shake, SVG checkmark, transitions, `prefers-reduced-motion`).
- `js/theme.js`, `js/layout.js`, `js/catalog.js`, `js/planner.js`, `js/contacts.js`, `js/analytics.js` — модульний Vanilla JS ES6+.
- `.github/workflows/deploy.yml`, `netlify.toml`, `robots.txt`, `sitemap.xml`, `README.md`.

---

## 3. Промпт-паспорт

| № | ШІ-інструмент | Мета етапу | Ключовий промпт (скорочено) | Результат і ручне доопрацювання |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **Claude 3.7 Sonnet** | Архітектура нового 5-сторінкового MVP | *«Спроєктуй окремий 5-сторінковий проєкт SOMELIA Craft (index, catalog, planner, about, contacts) на Tailwind CSS v3 з підтримкою darkMode: 'class'.»* | Отримано єдиний каркас шапки, навігації, кошика й футера для всіх 5 сторінок. |
| **2** | **Gemini 4** | Генерація медіаактивів без стоків | *«Editorial food photo of Carpathian aged sheep cheese and dark red Ukrainian wine on rustic oak board, warm candlelight.»* | Підготовлено 21 медіаресурс у `assets/images/`, зокрема WebP-банер для швидкого LCP. |
| **3** | **Gemini 4** | Асинхронний `fetch` каталогу й кошика | *«Напиши js/catalog.js (fetch data/data.json через async/await, пошук, фільтри, сортування) та js/layout.js (Cart Drawer у localStorage).»* | Забезпечено безпечний рендеринг через `createElement`/`textContent` без `innerHTML`. |
| **4** | **ChatGPT-4o** | Планувальник, Edge Cases та RegEx доставки | *«Об'єднай Майстер підбору (50/30/20) і калькулятор у js/planner.js; додай перевірку дати, вулиці з номером, ПІБ із 2+ слів і +380 телефону.»* | **Виправлено вручну**: посилено `validateFullName` (відхиляє поодинокі слова та набір приголосних на кшталт `двосртляоч`) і `validateStreet`. |
| **5** | **Gemini 4** | Dark Mode, аналітика та CI/CD | *«Створи js/theme.js (localStorage), js/analytics.js і workflow .github/workflows/deploy.yml з перевіркою JSON та node --check.»* | Встановлено світлу тему за замовчуванням при пустому `localStorage`, щоб зберегти фірмову айдентику при першому візиті. |

---

## 4. Результати тестування й аудиту Lighthouse

### 4.1. Функціональне тестування в браузері (`http://127.0.0.1:8777`)
Усі 6 JS-скриптів пройшли `node --check`, `data/data.json` пройдено через `JSON.parse`, а всі 5 сторінок перевірено у браузері (`0` помилок консолі, `0` помилкових мережевих запитів):
- **`index.html`**: `GET /data/data.json` — `200 OK`; 3 хітові картки та 4 слайди Swiper завантажено; перемикач темної теми зберіг стан після перезавантаження.
- **`catalog.html`**: відображено 8 позицій з JSON; фільтр *Сири* (3), пошук *Одеський* (1), додавання до кошика, перерахунок суми у `#sr-cart-drawer` (`860 грн`) та оформлення замовлення спрацювали коректно.
- **`planner.html`**: Майстер підбору розрахував `97% Match` та зберіг пару в `localStorage`; калькулятор заблокував `0` гостей, відхилив некоректні значення доставки (`двосртляоч`, `43333укап`), а при коректних даних (`вул. Хрещатик, 22`, `Олена Коваленко`, `+380 67 123 45 67`) відкрив модальний чек `SML-1536` (`3 790 грн`).
- **`about.html` & `contacts.html`**: медіа та форма зворотного зв'язку з RegEx-валідацією спрацювали без помилок; перевірено відображення у режимі Dark Mode.

![Перевірка калькулятора, дати та адресної доставки](screenshots/sr_planner_calculator.png)

![Перевірка форми контактів у режимі Dark Mode](screenshots/sr_contacts_dark.png)

### 4.2. Показники аудиту Google Lighthouse (орієнтовний профіль базової платформи SOMELIA)
| Категорія Lighthouse | Показник | Впроваджені рішення |
| :--- | :---: | :--- |
| **Performance** | **96** | WebP Hero із `fetchpriority="high"`, `defer` для скриптів, фіксовані `width`/`height` |
| **Accessibility** | **100** | Семантика HTML5, ARIA-атрибути (`aria-pressed`, `aria-invalid`, `role="alert"`), контраст WCAG 2.1 AA |
| **Best Practices** | **100** | Захисний DOM без XSS (`textContent`), чиста консоль, захисні заголовки в `netlify.toml` |
| **SEO** | **100** | `robots.txt`, `sitemap.xml`, `canonical`, favicon, Open Graph метатеги на всіх 5 сторінках |

---

## 5. Посилання на репозиторій GitHub та інструкція

- **Профіль / базовий репозиторій**: [https://github.com/rusincuk/somelia](https://github.com/rusincuk/somelia)
- **Папка окремого проєкту**: `c:\Users\admin\Desktop\веб\somelia-sr-project\` (містить `README.md`, `netlify.toml` та `.github/workflows/deploy.yml`).

![Конвеєр автоматичного деплою GitHub Actions](screenshots/screenshot_github_pages_deploy.png)

---

## 6. Посилання на розміщений вебсайт

- **GitHub Pages (базовий домен)**: [https://rusincuk.github.io/somelia/](https://rusincuk.github.io/somelia/)
- **Netlify (резервний хостинг)**: [https://somelia-craft.netlify.app/](https://somelia-craft.netlify.app/)
- Окремий проєкт `somelia-sr-project` повністю готовий до публікації в окремому репозиторії (`https://rusincuk.github.io/somelia-sr-project/` або через `netlify.toml`).

![Опублікований вебпродукт на Netlify](screenshots/screenshot_netlify_deploy.png)

---

## 7. Висновки

У межах самостійної роботи створено **окремий автономний вебпродукт SOMELIA Craft (`somelia-sr-project`)**, який не змінює попередній лабораторний сайт, а розширює його концепцію до самостійного 5-сторінкового MVP. Реалізовано Dark/Light Mode (`localStorage`), асинхронний каталог із `data/data.json` (`fetch/async-await`), інтерактивний кошик, Майстер підбору пари (Match Score 50/30/20), Калькулятор дегустації з вибором дати та суворою RegEx-валідацією доставки на дім, клієнтську аналітику, Open Graph SEO та CI/CD конфігурацію.

---

## 8. Відповіді на контрольні запитання (1–12)

1. **Mobile-First у Tailwind CSS**: базові класи описують мобільну верстку (`grid-cols-1`, `p-4`), а префікси `sm:`, `md:`, `lg:` застосовуються через медіа-запити `min-width` для ширших екранів (`grid-cols-1 lg:grid-cols-12`).
2. **Few-Shot Prompting vs Chain-of-Thought**: *Few-Shot* фіксує формат через приклади (RegEx, структура `data.json`), а *CoT* забезпечує покрокове міркування для складної логіки (Edge Cases калькулятора та формула Match Score 50/30/20).
3. **`localStorage` і Dark/Light Mode**: `localStorage` зберігає тему (`somelia_sr_theme`), кошик (`somelia_sr_cart`), обрані пари та аналітику; `js/theme.js` у `<head>` зчитує тему до рендеру body й перемикає клас `dark` на `<html>`.
4. **Асинхронний `fetch()` для `data.json`**: не блокує головний потік браузера під час мережевого запиту, дозволяє показувати індикатор завантаження та коректно обробляти помилки у `try/catch`.
5. **Клієнтська RegEx-валідація поруч із серверною**: дає миттєвий UX-відгук у браузері та зменшує зайві запити, хоча не замінює серверну перевірку безпеки.
6. **Концепція Grounding (заземлення)**: прив'язка відповідей ШІ до реальних файлів і специфікацій проєкту для уникнення вигаданих фактів та неіснуючих API.
7. **CI/CD у GitHub Actions**: `.github/workflows/deploy.yml` при кожному `push` у `main` перевіряє наявність сторінок, валідність `data/data.json`, синтаксис JS (`node --check`) і розгортає сайт.
8. **Google Lighthouse і важливість Performance**: вимірює *Performance*, *Accessibility*, *Best Practices*, *SEO* та Core Web Vitals; мобільний *Performance* критичний через слабкіші CPU та повільні мобільні мережі.
9. **Метатеги Open Graph**: задають заголовок (`og:title`), опис (`og:description`) і прев'ю-зображення (`og:image`) для красивого відображення посилання в месенджерах і соцмережах.
10. **Утиліти `overflow` і позиціонування у Tailwind CSS**: `sticky`/`fixed`/`relative`/`absolute` керують навігацією та модальними вікнами, а `overflow-hidden` і `overflow-y-auto` контролюють обрізання ефектів та скрол у висувному кошику.
11. **DOM і методи маніпуляції DOM**: деревоподібна модель документа; для захисту від XSS усі картки в `catalog.js`, `layout.js` і `planner.js` будуються через `createElement`, `appendChild` і `textContent`.
12. **Ризики сліпого копіювання коду ШІ та інструменти відлагодження**: код ШІ може містити XSS або помилки на Edge Cases; для перевірки використано Chrome DevTools (*Console*, *Network*, *Elements*, *Application -> Local Storage*, *Lighthouse*).
