# ПИШПЕК — демо сайта ресторана

Премиум-сайт для ресторана традиционной кыргызской кухни в Бишкеке.
Сделан как демо-версия для согласования с заказчиком.

**Live demo:** https://rjv-vi.github.io/pishpek-restaurant/

## Стек

- **Next.js 16** (App Router, static export)
- **TypeScript**
- **Tailwind CSS v4** (CSS-config)
- **Motion (Framer Motion)** — для cinematic-анимаций
- **Lenis** — smooth scroll
- **Lucide React** — иконки

## Структура

```
src/
  app/
    layout.tsx          # Root layout: шрифты, провайдеры, header/footer
    page.tsx            # Главная: Hero + Story + Menu + Gallery + Events + Reviews + Contact
    menu/page.tsx       # Полная страница меню
    globals.css         # Дизайн-система: цвета, типографика, утилиты
  components/
    layout/
      Header.tsx        # Sticky-навигация + мобильное меню
      Footer.tsx        # Подвал
      SmoothScroll.tsx  # Lenis smooth scroll
      MotionProvider.tsx
    ui/                 # Reusable: Logo, Button, SectionHeader, Ornament, ScrollProgress
    sections/           # Секции сайта
  data/                 # Контент: restaurant info, menu, reviews, gallery
  lib/                  # Утилиты (cn, asset path)
```

## Локальный запуск

```bash
npm install
npm run dev
```

Открыть http://localhost:3000

## Билд для GitHub Pages

```bash
npm run build
```

Результат в папке `out/`. Деплой выполняется автоматически через GitHub Actions
при пуше в `main`.

## Конфигурация деплоя

В `next.config.ts`:
- `output: "export"` — статический экспорт
- `basePath: "/pishpek-restaurant"` — путь репозитория (только в prod)
- `images.unoptimized: true` — без серверной оптимизации (требование статики)
- `trailingSlash: true` — для GitHub Pages

## Замена изображений

Все ссылки на изображения собраны в:
- `src/data/menu.ts` — фото блюд
- `src/data/content.ts` — фото галереи, событий, hero-фоны

Сейчас используются URLs с Unsplash как плейсхолдеры — легко заменить на
финальные фото от заказчика (загруженные в `public/images/` или хранилище).

## Дизайн-токены

Цветовая палитра, типографика и анимационные кривые определены в
`src/app/globals.css` через Tailwind v4 `@theme`. Главные токены:
- `--color-night` / `--color-coal` — фоны
- `--color-gold` / `--color-ember` — акценты
- `--color-cream` — текст
- `--font-display` (Cormorant) / `--font-script` (Marck) / `--font-sans` (Manrope)
