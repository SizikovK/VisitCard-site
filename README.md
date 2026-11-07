# Мой Персональный сайт

**Сайт:** [sizikovk.github.io/portfolio](https://sizikovk.github.io/portfolio/)

## Стек

- React
- TypeScript
- Vite
- CSS

## Локальный запуск

Понадобятся Node.js 24 и npm.

```bash
git clone git@github.com:SizikovK/portfolio.git
cd portfolio
npm ci
npm run dev
```

После запуска сайт будет доступен по адресу, который Vite выведет в терминале —
обычно `http://localhost:5173`.

## Команды

```bash
npm run dev      # запустить dev-сервер
npm run lint     # проверить код ESLint
npm run build    # собрать production-версию в dist
npm run preview  # локально открыть production-сборку
```

Перед отправкой изменений рекомендуется выполнить:

```bash
npm run lint
npm run build
```

## Контактная форма

По умолчанию форма отправляет сообщения в Yandex Cloud Function. Другой адрес
можно указать в `.env.local`:

```env
VITE_CONTACT_API_URL=https://functions.yandexcloud.net/function-id
```

Формат запроса:

```http
POST /
Content-Type: application/json
```

```json
{
  "name": "Иван",
  "replyTo": "@username или user@example.com",
  "message": "Текст сообщения"
}
```

Успешный ответ:

```json
{
  "ok": true
}
```

Сообщение записывается в Yandex Message Queue и затем асинхронно доставляется
в Telegram отдельной Cloud Function.

## Деплой

GitHub Actions проверяет и собирает проект после каждого push в `main`, а затем
публикует содержимое `dist` на GitHub Pages.

```bash
git add .
git commit -m "Описание изменений"
git push origin main
```

Статус публикации можно посмотреть во вкладке **Actions** репозитория.

## Портфолио

React + TypeScript. Локальный запуск: `npm run dev`, адрес:
`http://localhost:5173/portfolio/`. Проверки: `npm run build`, `npm run lint`.

### Где менять контент

- `src/data/portfolio.ts` — проекты, сертификаты, пути к фото и резюме.
- `src/data/contacts.ts` — контакты.
- `src/App.tsx` — навыки, опыт, образование и описание.
- `src/App.css`, `src/index.css` — оформление.

### Фото и резюме

Положите фото в `public/images/portrait.webp` и задайте
`profile.photo: 'images/portrait.webp'`. До этого отображается шаблон портрета.
Для резюме положите PDF в `public/documents/resume.pdf` и задайте
`profile.resume: 'documents/resume.pdf'`. Ссылки скачивания появятся в первом
экране и контактах. Пока файла нет, служебная заглушка не выводится.

### Документы

Три предоставленных PDF лежат в `public/documents/`, превью —
в `public/images/certificates/`. Каждая запись в `certificates` содержит
`title`, `description`, `file` и `preview`. Пути задаются относительно
`public/`, без начального слеша. Оригиналы PDF сохранены без изменений.
Документы открываются в новой вкладке или скачиваются отдельной ссылкой.
Встроенный просмотр PDF зависит от настроек браузера.

### Проекты

Проекты сохраняются в `projects`. Поля: `name`, `description`, `stack`,
необязательный `href`. Если ссылка отсутствует, проект обозначается как
приватный. Данные хранятся локально, запросов к API GitHub при просмотре нет.

### Дизайн

Лавандовая обложка, заголовки Oswald, основной текст Golos Text.
Шрифты и лицензии находятся в `public/fonts/`; внешних запросов к Google Fonts нет.
У первого проекта интерактивная схема работы с документами.
`src/components/ProjectVisual/ProjectVisual.tsx` содержит схемы проектов.
Шапки нет, футер: «Константин Сизиков 2026».
Концепция описана в `design-system/portfolio.md`.
