# Облачный растр — эксперимент по Pinterest-референсам

Сохранённый синий портретный вариант: коммит b36e180.

## Разбор

Все девять pin-страниц загружены, их og:image просмотрены.
Особенно важны:
- https://ru.pinterest.com/pin/827888344047539583/ — узнаваемые облака,
  приглушённое серо-зелёное небо, квадратный растр в тенях и по контурам.
- https://ru.pinterest.com/pin/856458054171663872/ — фотографические облака,
  тёплый боковой свет, спокойный открытый участок неба.
Остальные — крупная типографика, тёмные поверхности, ясная иерархия.
Не копируем чужие UI, тексты, логотипы или композиции целиком.

## План

Палитра: тёмный фон #111B1B, поверхности #1C2928, текст #EEEDE4,
вторичный текст #B1BDB7, светлый акцент #D8DFBF, линии #3B4A44.
Локальный Golos Text, крупные заголовки без засечек. Выравнивание влево.
Главный акцент — оригинальный фон с облаками и квадратной растровой фактурой.

[ обложка с небом и облаками: крупное имя / описание / ссылки ]
[ каталог проектов: вкладки / подробности                    ]
[ опыт / инструменты / курсы                                ]
[ реальные дипломы                                         ]
[ портрет / личный текст и образование                      ]
[ контакты / общий тёмный футер                             ]

Проверка плана: не добавляем ещё одну абстрактную 'нейросеть' или график.
Пиксели входят в изображение облаков, а не в читаемый текст.
Никаких плавающих декоративных карточек поверх облаков, меню-шапки и мелких метрик.

## Фон

Встроенный image_gen, новый оригинальный фон по стилевым референсам.
Asset: public/images/clouds-dither.webp. Локальный WebP, сетевых запросов к Pinterest нет.
Форматирование PNG → WebP через ImageMagick, без изменения композиции.

Промпт:
Create a NEW ORIGINAL horizontal landscape background artwork for a personal
machine-learning engineer portfolio. The two input images are STYLE / ATMOSPHERE
REFERENCES ONLY, not edit targets. Input 1: recognizable clouds rendered with
a subtle ordered square-pixel halftone/dither screen; ignore UI. Input 2:
natural, quiet, late-day light on real cumulus clouds; ignore text and rotation.
Wide landscape. Muted smoky teal / slate-blue sky with luminous warm cream and
pale-gold cumulus clouds across the lower half, strongest towards the lower right.
Leave the upper half and upper left mostly dark quiet sky for typography.
Recognizable physical clouds with visible fine square-pixel halftone in shadows
and at edges. No cartoon blocks, glitch, ASCII, neon, text, UI, borders or people.

## Проверка

Build и ESLint проходят. Chromium: 320, 375, 600, 768, 850, 1024 и 1440 px,
без горизонтального скролла; проектные вкладки и клавиатура работают.
Все изображения декодируются, три PDF отвечают 200/application/pdf,
ошибок JavaScript нет. Просмотрены полный десктоп, мобильная версия и обложка.
Строка доступности перенесена выше, на тёмное небо, чтобы не теряться на облаках.
