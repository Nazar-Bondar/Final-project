# Chip & Byte — Сервісний портал ремонту техніки

Багатосторінковий вебпроєкт, виконаний у межах підсумкової самостійної роботи з дисципліни **«Технології веброзробки та дизайну»** (НУ «Львівська політехніка», каф. САП, гр. ПП-22-1, Бондар Н. В.).

## Структура (5 сторінок)
- `index.html` — Головна сторінка (Hero з `Typed.js` та слайдер відгуків `Swiper.js` із `data/data.json`).
- `services.html` — Каталог послуг і галерея виконаних ремонтів (`Fancybox`), завантажуються з `data/data.json`.
- `calculator.html` — Інтерактивний калькулятор (режими «Ремонт» та «Апгрейд», обробка Edge Cases, кроссторінковий Data Injection у заявку).
- `about.html` — Про майстерню та YouTube-фасад промо-відео.
- `contacts.html` — Форма запису на діагностику з клієнтською валідацією (RegEx), автопідстановкою даних із калькулятора та модальним вікном підтвердження.

## Технології
- HTML5 (семантика, ARIA, Open Graph SEO)
- Tailwind CSS (CDN + `assets/js/tailwind-config.js`) + Dark/Light Mode (`localStorage`)
- Vanilla JavaScript (`fetch` / `async-await` для `data/data.json`, валідація, калькулятор, бургер-меню)
- CDN-бібліотеки: `Typed.js`, `Swiper.js`, `Fancybox`
- GitHub Actions CI/CD (`.github/workflows/deploy.yml`) + Vercel Web Analytics

## Локальний запуск
Відкрийте проєкт через **Live Server** у VS Code або запустіть локальний сервер (`npx serve .`), щоб коректно працював `fetch('data/data.json')`.
