# شطّب بيتك وأنت مطمّن مع الخزف السعودي
كتالوج تفاعلي ثلاثي الأبعاد لفريق المبيعات الخارجية (Outdoor Team).

- الموقع: `index.html` + `img/` + `data/` (يُنشر عبر GitHub Pages من الفرع main).
- المصدر وأدوات البناء: `classic.html` + `src/app.css` + `src/app.js`، والبناء `python3 src/build.py` (ينتج `index.html`).
- سجل العملاء: `src/customer_log_apps_script.gs` (Google Apps Script)، ورابطه يوضع في `src/scratchpad/track_url.txt`.


## البناء
`index.html` ينبني من `classic.html` + `src/app.css` + `src/app.js`: عدّل هذي الملفات ثم `python3 src/build.py`. النسخة القديمة شغالة على `classic.html`.
