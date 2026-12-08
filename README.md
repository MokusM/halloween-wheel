# Midnight Wheel

Концепт геловінської промо-сторінки з колесом фортуни: перший екран, кроки, колесо зі станами, рівні, призи, фінал.

Жива сторінка: https://mokusm.github.io/halloween-wheel/, англійською — https://mokusm.github.io/halloween-wheel/?lang=en

## Стек

Nuxt 4 (статична збірка), Vue 3, SCSS, GSAP + ScrollTrigger, PixiJS 8, VueUse. Шрифти — Old Standard TT (заголовки) і Fira Sans Condensed (решта тексту).

## Команди

- `npm run dev` — розробка на порту 5193
- `npm run generate` — статична збірка
- `npm run lint` — перевірка коду
- `node scripts/prepare-art.mjs` — перетворює вихідні кадри з `frames/` на WebP в `app/assets/img/`

Сторінку публікує GitHub Actions (`.github/workflows/pages.yml`) після кожного пушу в `main`.

## Як влаштовано

- `app/app.vue` — порядок секцій.
- `app/components/HeroSection.vue` — перший екран: крихти, перемикач мови, летеринг, підзаголовок, кнопка до колеса, правила.
- `app/components/WheelSection.vue` — колесо з лічильниками, таймерами, станами, історією й модалкою призу.
- `app/components/StepsSection.vue`, `TiersSection.vue`, `PrizesSection.vue`, `FooterSection.vue` — решта секцій.
- `app/components/SectionShell.vue` — оболонка звичайної секції: фон, заголовок, поява.
- `app/components/PosterTitle.vue` — заголовок у стилі логотипа: кістяна грань, золотий обідок, сливова тінь, завиток.
- `app/components/AccentText.vue` — текст із виділеним словом.
- `app/components/PixiScene.vue` — монтує сцену Pixi.
- `app/components/BaseModal.vue`, `PrizeModal.vue`, `HistoryModal.vue` — модалки.
- `app/components/TicketButton.vue` — кнопка-квиток, із `href` стає посиланням.
- `app/scene/createStage.js` — спільна основа сцен; зупиняє сцену, коли вона поза екраном.
- `app/scene/createWheel.js` — диск із секторами намальований кодом і крутиться під нерухомою рамою; стрілка смикається на кожному кілочку; після оберту виграшний сектор блимає, а колесо стоїть, доки модалку не закрито.
- `app/scene/createHeroScene.js`, `createWheelScene.js` — сцени першого екрана й секції колеса.
- `app/scene/createHost.js` — ведучий на сітці вершин: дихання, рука, ліхтар, поли фрака.
- `app/composables/useWheelGame.js` — стан гри: спіни, ліміт на день, пауза, історія.
- `app/composables/useReveal.js` — поява блоків на прокрутці.
- `app/constants/` — тексти обох мов, сектори колеса, налаштування гри.
- `app/utils/language.js` — мова сторінки: `?lang=en` вмикає англійську, інакше українська. Перемикач — у правому верхньому куті першого екрана.

Розкладка залежить від пропорцій екрана, а не від ширини: вертикальна, коли вікно не ширше за 3:2. На планшеті кроки й рівні стоять у ряд, на телефоні кроки — слайдер. Зі спокійною версією (`prefers-reduced-motion`) сцени нерухомі, оберт показує результат одразу.

## Ілюстрації

Згенеровані в Higgsfield для цього концепту. Вихідні PNG у репозиторій не входять.
