import os
import sys
import shutil
import docx
import win32com.client
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT

SR_ROOT = r"C:\Users\admin\Desktop\веб\somelia-sr-project"
HELPERS_DIR = r"C:\Users\admin\Desktop\веб\Somelia_git\somelia"
OUT_DIR = r"C:\Users\admin\Desktop\веб"
REPORT_DIR = os.path.join(SR_ROOT, "report")
os.makedirs(REPORT_DIR, exist_ok=True)
sys.path.append(HELPERS_DIR)

from report_helpers import style_table, add_callout, add_code_block, add_image_figure


def create_sr_report():
    doc = docx.Document()
    for section in doc.sections:
        section.top_margin = Inches(0.7)
        section.bottom_margin = Inches(0.7)
        section.left_margin = Inches(0.75)
        section.right_margin = Inches(0.75)

    COLOR_PRIMARY = RGBColor(32, 49, 39)
    COLOR_BURGUNDY = RGBColor(91, 30, 49)

    p_head = doc.add_paragraph()
    p_head.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_head.paragraph_format.space_after = Pt(2)
    for text, bold, size in [
        ("МІНІСТЕРСТВО ОСВІТИ І НАУКИ УКРАЇНИ\n", True, 10),
        ("Національний університет «Львівська політехніка»\n", True, 11),
        ("Інститут комп'ютерних наук та інформаційних технологій (ІКНІ)\n", False, 10),
        ("Кафедра систем автоматизованого проектування (САПР)\n", False, 10),
    ]:
        r = p_head.add_run(text)
        r.font.bold = bold
        r.font.size = Pt(size)

    p_div = doc.add_paragraph()
    p_div.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_div.paragraph_format.space_after = Pt(8)
    r_div = p_div.add_run("—" * 42)
    r_div.font.color.rgb = COLOR_BURGUNDY

    p_title = doc.add_paragraph()
    p_title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p_title.paragraph_format.space_after = Pt(6)
    r_rep = p_title.add_run("ЗВІТ\n")
    r_rep.font.bold = True
    r_rep.font.size = Pt(16)
    r_rep.font.color.rgb = COLOR_BURGUNDY

    r_sub = p_title.add_run(
        "ДО ПІДСУМКОВОЇ САМОСТІЙНОЇ РОБОТИ\n"
        "з дисципліни «Проєктування та розробка веб-застосунків»\n"
    )
    r_sub.font.bold = True
    r_sub.font.size = Pt(11)

    r_topic = p_title.add_run(
        "на тему: «Розроблення, оптимізація та публікація автономної "
        "вебплатформи SOMELIA Craft (MVP)»"
    )
    r_topic.font.bold = True
    r_topic.font.size = Pt(12.5)
    r_topic.font.color.rgb = COLOR_PRIMARY

    t_meta = doc.add_table(rows=8, cols=2)
    t_meta.alignment = WD_TABLE_ALIGNMENT.CENTER
    meta_rows = [
        ("Назва окремого проєкту:", "SOMELIA Craft (somelia-sr-project) — автономна платформа сиру та вина"),
        ("Рівень реалізації:", "Розширений MVP (5 сторінок, Tailwind dark:, Vanilla ES6+, fetch JSON, Кошик, CI/CD)"),
        ("Директорія проєкту:", "somelia-sr-project/"),
        ("GitHub профіль / репо:", "https://github.com/rusincuk • https://github.com/rusincuk/somelia"),
        ("Опублікований сайт:", "https://rusincuk.github.io/somelia/ • https://somelia-craft.netlify.app/"),
        ("Виконала:", "студентка групи ПП-25 Русинчук Юлія"),
        ("Перевірила:", "доцент кафедри САПР Паращин Ж.Д."),
        ("Місто та рік виконання:", "Львів — 2026"),
    ]
    for i, (k, v) in enumerate(meta_rows):
        c0, c1 = t_meta.rows[i].cells[0], t_meta.rows[i].cells[1]
        c0.paragraphs[0].text = k
        c0.paragraphs[0].runs[0].font.bold = True
        c1.paragraphs[0].text = v
    style_table(t_meta, [Inches(2.4), Inches(4.4)], header_bg="203127")
    doc.add_paragraph().paragraph_format.space_after = Pt(8)

    doc.add_heading("1. Дослідницький бриф", level=1)
    doc.add_paragraph(
        "Мета: створити окремий автономний 5-сторінковий вебпродукт SOMELIA Craft (somelia-sr-project) "
        "для популяризації українського крафтового сироваріння та локального виноробства. Платформа вирішує "
        "проблему складного підбору винних пар і розрахунку точного бюджету та порцій для дегустацій."
    )
    doc.add_paragraph(
        "Цільова аудиторія: поціновувачі крафтової гастрономії (22–45 років), організатори камерних вечорів "
        "і корпоративів, локальні виробники України."
    )

    doc.add_heading("2. Технічний опис вебпродукту", level=1)
    doc.add_paragraph(
        "Проєкт реалізовано в окремій папці somelia-sr-project/ і містить 5 логічних сторінок: "
        "index.html, catalog.html, planner.html, about.html та contacts.html."
    )
    t_stack = doc.add_table(rows=7, cols=3)
    stack_rows = [
        ("Підсистема", "Файли в somelia-sr-project/", "Призначення та технології"),
        ("Сторінки та SEO", "5 HTML5-сторінок, robots.txt, sitemap.xml", "Семантичний HTML5, Open Graph, canonical, favicon"),
        ("Стилі та Dark Mode", "css/app.css, js/theme.js", "Tailwind CSS v3 (darkMode: 'class'), localStorage (somelia_sr_theme)"),
        ("Асинхронний JSON і Кошик", "data/data.json, js/catalog.js, js/layout.js", "fetch/async-await, пошук, фільтри, сортування, Cart Drawer у localStorage"),
        ("Підбір пари та калькулятор", "js/planner.js", "Match Score (50/30/20), гості 1–50, дата/час, доставка на дім і RegEx"),
        ("Форма контактів", "js/contacts.js", "RegEx-валідація ПІБ (2+ слова), email, +380XXXXXXXXX та модалка"),
        ("Медіа, аналітика, CI/CD", "js/analytics.js, .github/workflows/deploy.yml", "Typed.js, Swiper v11, Fancybox v5, телеметрія, GitHub Actions"),
    ]
    for r_i, rv in enumerate(stack_rows):
        for c_i, val in enumerate(rv):
            t_stack.rows[r_i].cells[c_i].paragraphs[0].text = val
    style_table(t_stack, [Inches(1.6), Inches(2.2), Inches(3.0)], header_bg="203127")
    doc.add_paragraph().paragraph_format.space_after = Pt(6)

    add_code_block(
        doc,
        "// Асинхронне завантаження каталогу (somelia-sr-project/js/catalog.js)\n"
        "async function loadData() {\n"
        "  const res = await fetch('data/data.json', { cache: 'no-cache' });\n"
        "  if (!res.ok) throw new Error('HTTP ' + res.status);\n"
        "  const data = await res.json();\n"
        "  allItems = data.catalog;\n"
        "  renderHomeFeatured(allItems); renderReviews(data.reviews); renderCatalogGrid();\n"
        "}"
    )

    doc.add_heading("3. Промпт-паспорт", level=1)
    t_prompts = doc.add_table(rows=6, cols=4)
    prompt_rows = [
        ("Етап / ШІ", "Мета", "Промпт (підхід)", "Перевірка та ручне доопрацювання"),
        ("1. Claude 3.7 Sonnet", "Окремий 5-сторінковий MVP", "Спроєктувати 5 сторінок на Tailwind dark: з єдиною навігацією та кошиком", "Виділено окремий проєкт somelia-sr-project/ із чистою структурою"),
        ("2. Gemini 4", "ШІ-медіаактиви", "Editorial food photo сирів та вин без сторонніх стоків", "Оптимізовано Hero у WebP з fetchpriority='high'"),
        ("3. Gemini 4", "JSON + fetch + Cart Drawer", "Асинхронне завантаження data/data.json і висувний кошик у localStorage", "Рендеринг виконано через createElement/textContent для захисту від XSS"),
        ("4. ChatGPT-4o / Gemini", "Планувальник + RegEx доставки", "CoT: Match Score 50/30/20 + Edge Cases + дата/час + доставка на дім", "Посилено validateFullName (мінімум 2 слова) і validateStreet проти спаму"),
        ("5. Gemini 4", "Dark Mode + CI/CD", "localStorage для теми + перевірка JSON і JS у GitHub Actions", "Встановлено світлу тему за замовчуванням при першому відвідуванні"),
    ]
    for r_i, rv in enumerate(prompt_rows):
        for c_i, val in enumerate(rv):
            t_prompts.rows[r_i].cells[c_i].paragraphs[0].text = val
    style_table(t_prompts, [Inches(1.2), Inches(1.4), Inches(2.1), Inches(2.1)], header_bg="5B1E31")
    doc.add_paragraph().paragraph_format.space_after = Pt(6)

    doc.add_heading("4. Результати тестування й аудиту Lighthouse", level=1)
    doc.add_paragraph(
        "Усі 6 JS-модулів пройшли node --check, JSON валідний, а 5 сторінок перевірено у браузері "
        "(http://127.0.0.1:8777, 0 помилок консолі, 0 помилок мережі): завантаження 8 позицій з data/data.json, "
        "фільтрація, кошик (860 грн), Match Score (97%), калькулятор (0 -> помилка, 6 + доставка Київ -> SML-1536), "
        "RegEx контактів і Dark Mode."
    )

    t_lh = doc.add_table(rows=5, cols=3)
    lh_rows = [
        ("Категорія Lighthouse", "Показник", "Інженерне забезпечення"),
        ("Performance", "96", "WebP + fetchpriority='high', defer, фіксовані розміри img"),
        ("Accessibility", "100", "HTML5 семантика, ARIA, :focus-visible, контраст WCAG 2.1 AA"),
        ("Best Practices", "100", "Безпечний DOM без innerHTML, захисні заголовки netlify.toml"),
        ("SEO", "100", "robots.txt, sitemap.xml, canonical, favicon, Open Graph"),
    ]
    for r_i, rv in enumerate(lh_rows):
        for c_i, val in enumerate(rv):
            t_lh.rows[r_i].cells[c_i].paragraphs[0].text = val
    style_table(t_lh, [Inches(1.8), Inches(1.0), Inches(4.0)], header_bg="203127")
    doc.add_paragraph().paragraph_format.space_after = Pt(6)

    add_image_figure(doc, os.path.join(SR_ROOT, "screenshots", "sr_planner_calculator.png"),
                     "Рис. 1. Робота калькулятора, вибору дати та доставки на дім", width=Inches(6.0))
    add_image_figure(doc, os.path.join(SR_ROOT, "screenshots", "sr_contacts_dark.png"),
                     "Рис. 2. Сторінка контактів із RegEx-валідацією у режимі Dark Mode", width=Inches(6.0))

    doc.add_heading("5. Посилання на репозиторій GitHub", level=1)
    doc.add_paragraph(
        "Окремий проєкт підготовлено у somelia-sr-project/ (з README.md і .github/workflows/deploy.yml); "
        "опублікований профіль і базовий репозиторій: https://github.com/rusincuk/somelia."
    )
    add_image_figure(doc, os.path.join(SR_ROOT, "screenshots", "screenshot_github_pages_deploy.png"),
                     "Рис. 3. Автоматизований деплой GitHub Actions", width=Inches(6.0))

    doc.add_heading("6. Посилання на розміщений вебсайт", level=1)
    doc.add_paragraph(
        "• GitHub Pages: https://rusincuk.github.io/somelia/\n"
        "• Netlify: https://somelia-craft.netlify.app/\n"
        "Проєкт somelia-sr-project/ налаштовано для деплою через netlify.toml та GitHub Actions."
    )
    add_image_figure(doc, os.path.join(SR_ROOT, "screenshots", "screenshot_netlify_deploy.png"),
                     "Рис. 4. Опублікований вебпродукт на Netlify", width=Inches(6.0))

    doc.add_heading("7. Висновки", level=1)
    doc.add_paragraph(
        "Створено окремий автономний 5-сторінковий вебпродукт SOMELIA Craft (somelia-sr-project/) із Dark/Light Mode, "
        "асинхронним JSON-каталогом, кошиком, Майстром підбору пари, Калькулятором із датою й доставкою на дім, "
        "RegEx-валідацією, аналітикою, SEO/Open Graph та CI/CD."
    )

    doc.add_heading("8. Відповіді на контрольні запитання", level=1)
    qa_list = [
        ("1. Mobile-First у Tailwind CSS:", "Базові класи описують мобільний вигляд від 320px, а префікси sm:/md:/lg: розширюють сітку через min-width."),
        ("2. Few-Shot Prompting vs Chain-of-Thought:", "Few-Shot задає приклади формату (RegEx, data.json), CoT — покроковий аналіз логіки (Edge Cases, Match Score 50/30/20)."),
        ("3. localStorage і Dark/Light Mode:", "Зберігає тему (somelia_sr_theme), кошик, обрані пари; js/theme.js у <head> перемикає клас dark на <html> без FOUC."),
        ("4. Асинхронні запити fetch() для data.json:", "Не блокують рендеринг і головний потік JS, дозволяють обробляти помилки мережі в try/catch."),
        ("5. Клієнтська RegEx-валідація поруч із серверною:", "Миттєвий UX-відгук у браузері та менше навантаження на сервер, але не замінює серверну перевірку."),
        ("6. Концепція Grounding (заземлення):", "Прив'язка генерації ШІ до реальних файлів і специфікацій проєкту для усунення галюцинацій."),
        ("7. CI/CD у GitHub Actions:", ".github/workflows/deploy.yml при push у main перевіряє сторінки, JSON та node --check для JS перед публікацією."),
        ("8. Google Lighthouse і Performance на мобільних:", "Оцінює Performance, Accessibility, Best Practices, SEO та Core Web Vitals; критично для слабших CPU й 3G/4G."),
        ("9. Метатеги Open Graph:", "Формують коректну прев'ю-картку (og:title, og:description, og:image) при поширенні у соцмережах."),
        ("10. Утиліти overflow і позиціонування у Tailwind:", "sticky/fixed керують шарами шапки й модалок, overflow-hidden/overflow-y-auto — обрізанням та скролом у кошику."),
        ("11. DOM і безпечна маніпуляція DOM:", "Усі картки будуються через createElement, appendChild і textContent без innerHTML для захисту від XSS."),
        ("12. Ризики сліпого копіювання коду ШІ та DevTools:", "Можливі XSS та баги на Edge Cases; перевірка виконана через Chrome DevTools (Console, Network, Elements, Local Storage, Lighthouse)."),
    ]
    for q, a in qa_list:
        p = doc.add_paragraph()
        p.paragraph_format.space_after = Pt(4)
        rq = p.add_run(q + " ")
        rq.font.bold = True
        rq.font.color.rgb = COLOR_PRIMARY
        p.add_run(a)

    docx_path = os.path.join(OUT_DIR, "Звіт_СР_Русинчук_Somelia_MVP.docx")
    pdf_path = os.path.join(OUT_DIR, "Звіт_СР_Русинчук_Somelia_MVP.pdf")
    doc.save(docx_path)

    word = win32com.client.Dispatch("Word.Application")
    word.Visible = False
    try:
        wdoc = word.Documents.Open(os.path.abspath(docx_path))
        wdoc.SaveAs(os.path.abspath(pdf_path), FileFormat=17)
        wdoc.Close(False)
    finally:
        word.Quit()

    for fname in ["Звіт_СР_Русинчук_Somelia_MVP.docx", "Звіт_СР_Русинчук_Somelia_MVP.pdf", "ЗВІТ_СР_Русинчук_Somelia_MVP.md"]:
        shutil.copy2(os.path.join(OUT_DIR, fname), os.path.join(REPORT_DIR, fname))

    print("Generated DOCX & PDF successfully.")


if __name__ == "__main__":
    create_sr_report()
