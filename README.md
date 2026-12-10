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
- `src/data/development.ts` — командный опыт, образование и навыки.
- `src/components/Development/Development.tsx` — опыт, обучение и практика хакатонов.
- `src/components/Skills/Skills.tsx` — задачи и инструменты.
- `src/App.tsx` — остальные разделы и описание.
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

### Дизайн: облачный растр

Синий портретный вариант сохранён коммитом `b36e180`.
Лавандовая версия — коммит `6578e7d`.

Текущий эксперимент основан на Pinterest-референсах пользователя:
фотографические облака с квадратной растровой фактурой на всей странице,
приглушённая зелёно-серая палитра, тёплый светлый текст и локальные тёмные
поверхности. Фиксированный фон остаётся видимым при прокрутке.

- `public/images/clouds-dither.webp` — оригинальный фон, созданный встроенным
  imagegen по стилевым референсам; около 174 КБ, хранится локально.
- `design-system/experiment-clouds.md` — разбор референсов, палитра и промпт.
- `src/components/ProjectGallery/ProjectGallery.tsx` — открытая подборка проектов.
  Два основных проекта выделены размером, все пять доступны без переключения.
- `src/components/ProjectVisual/ProjectVisual.tsx` — визуализации проектов.

Все блоки, фото, курсы и PDF сохранены. В первом экране нет интерактивных
графиков. Фото находится в блоке обо мне, футер объединён с контактной секцией.
Golos Text хранится локально. Запросов к Pinterest, Google Fonts и imagegen
при просмотре сайта нет.
