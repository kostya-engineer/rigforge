# RIGFORGE

Локальная версия платформы для сборки, сравнения и модернизации ПК. Интерфейс на русском, валюта UZS.

## Запуск

Требуется Node.js 20.9 или новее.

```powershell
npm.cmd ci
npm.cmd run dev
```

Откройте [локальный сайт](http://localhost:3000). В macOS, Linux и командной строке Windows команды можно запускать через `npm`.

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run start
```

`start` запускает проверенную production-сборку после `build`.

## Маршруты

| Адрес | Возможности |
| --- | --- |
| `/` | Возможности сервиса, порядок сборки и подбор по задаче |
| `/builder` | Восемь категорий, фильтр совместимости, сводка, черновик и сохранённые сборки |
| `/components` | Каталог, поиск, фильтры и сортировка |
| `/components/[id]` | Характеристики модели и добавление в конфигуратор |
| `/builds` | Spark, Pulse, Studio и Apex с полным списком деталей |
| `/upgrade` | Подбор совместимой замены отдельного компонента по задаче и бюджету |
| `/compare` | Сравнение двух готовых, сохранённых или текущих конфигураций |
| `/credits` | Авторы фотографий, оригиналы и лицензии |

## Структура

```text
src/
  app/          Маршруты Next.js, SEO и стили
  components/   Общие компоненты и UI-примитивы shadcn/ui
  data/         Демокаталог и готовые конфигурации
  domain/       Типы, смета, совместимость и алгоритм апгрейда
  features/     Конфигуратор, каталог, сборки, апгрейд, сравнение
  i18n/         Базовый словарь и форматирование ru-UZ / uz-Latn-UZ
  lib/          Объединение классов компонентов
  store/        Zustand и сохранение черновиков в браузере
public/images/  Локальные изображения WebP
tests/          Проверки правил совместимости и апгрейда
```

## Данные текущего этапа

- В каталоге 59 моделей по восьми категориям. Карточки содержат ссылки на данные производителя. Неподтверждённые характеристики хранятся как `null`. Цены в UZS — демонстрационные оценки со своим источником и датой. Если цены части деталей отсутствуют, смета показывает известную сумму и отмечает её как неполную.
- Расчёт мощности складывает доступные данные о CPU и GPU с ориентировочными 75 Вт на остальную платформу. При отсутствии лимита CPU используется базовая мощность как промежуточная оценка. Ориентир БП учитывает 25% запаса с округлением вверх до 50 Вт и рекомендацию производителя GPU. Если нет лимита CPU или мощности конкретной видеокарты, оценка отмечается как неполная.
- Модуль совместимости принимает характеристики независимо от каталога. Он различает `COMPATIBLE`, `INCOMPATIBLE`, `WARNING` и `UNKNOWN`. BIOS сверяется с внесёнными строками официальных списков для конкретной платы. Фильтр учитывает проверки детали относительно выбранного состава и исключает неподтверждённые варианты. Каталог поддерживает один накопитель и один комплект RAM на запись сборки. Зазоры при совместной установке радиатора и GPU требуют ручной проверки.
- Апгрейд использует правила и относительные уровни моделей. Каждый вариант заменяет один компонент и оценивается отдельно. Источник для подбора должен содержать все восемь категорий, а модели должны быть в демокаталоге.
- Черновик, бюджет и указанная версия BIOS хранятся в `localStorage` текущего браузера. Именованные сохранения включают детали и BIOS. Замена платы очищает её предыдущую версию BIOS. Supabase, аккаунты и синхронизация относятся к следующему этапу.
- Типы локалей, общие строки и форматирование вынесены в `src/i18n`. Готовый интерфейс доступен на русском языке.

Фотографии комплектующих показывают примеры категорий. Оригиналы и лицензии перечислены на странице `/credits`. Иллюстрация главной страницы сгенерирована встроенным ImageGen для проекта.

## Запрос к ImageGen

> Photorealistic premium product photography hero for a Russian PC configurator brand. Wide 3:2 composition, single black high-end gaming PC tower filling most height in center of frame, three-quarter angle with front facing right, tempered glass side showing neatly assembled motherboard, large modern horizontal GPU and trio of icy cyan fans, cyan reflected highlights, sparse violet behind hardware. Grounded tower on very dark technical workshop floor with a subtle reflection, black-navy seamless backdrop (#080b12), restrained atmospheric blue haze, precision machined details, dark but clearly readable black case silhouette. No text, no logos, no watermarks, no headers, no graphics or floating annotations. Place edges in deep darkness to fade into web background. This is a concept illustration of a generic build, not a specific model.
