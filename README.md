# Let's Code

Сайт школы frontend-разработки: курсы на YouTube и статьи на Habr.

## Ссылки

- https://letscode-dev.vercel.app - Приложение
- https://www.youtube.com/c/letscode-dev - Курсы на YouTube
- https://www.npmjs.com/package/nordmann-ui - Ui-Kit Nordmann UI

---

## Команды

```bash
npm run dev      # Разработка на http://localhost:5173
npm run build    # Проверка типов и сборка в dist
npm run preview  # Посмотреть собранный сайт
npm run lint     # ESLint вместе с Prettier
npm run format   # Форматирование Prettier
npm run ui:local # Подключить локальную nordmann-ui
npm run commit   # Локальный коммит в Git
npm run push     # Коммит и отправка на GitHub
```

---

## Структура

```
├─ public/         # Файлы, доступные по прямой ссылке
└─ src/            # Код приложения
   ├─ routes/      # Пункты меню
   ├─ pages/       # Страницы
   ├─ components/  # Общие компоненты
   ├─ data/        # Контакты и соцсети
   ├─ hooks/       # React-хуки
   └─ styles.css   # Шрифты и акцентный цвет
```

---

## Деплой

- Vercel собирает сайт сам после отправки изменений на GitHub. В `vercel.json` все адреса, кроме файлов, ведут на `index.html`: страницы открывает React Router.

---

## Инструкции

- **Добавить курс** — положить обложку в `src/pages/Home/components/SectionCourses/data/img` и добавить запись в `courses.ts` рядом.
- **Добавить статью** — добавить запись в `src/pages/Home/components/SectionPublications/data/publications.ts`.
- **Поменять ссылку на соцсеть** — исправить `src/data/contacts.ts`: меню и футер берут адреса оттуда.
- **Добавить страницу** — создать её в `src/pages`, указать адрес в `src/router.tsx`. Если она нужна в меню, добавить пункт с тем же адресом в `src/routes/routes.tsx`.
- **Поменять акцентный цвет** — исправить `--color-accent`, `--color-accent-lighter` и `--color-focus` в `src/styles.css`.
