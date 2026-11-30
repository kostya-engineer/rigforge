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

- В каталоге 28 реально существующих моделей. Цены условные, без подгрузки наличия или предложений магазинов.
- Расчёт складывает ориентировочную нагрузку выбранных компонентов. Рекомендованная мощность блока питания закладывает 25% запаса и округляется вверх до 50 Вт. Вывод учитывает также ориентир производителя видеокарты.
- Базовая проверка использует данные о сокетах, памяти, форм-факторе, NVMe, габаритах и питании. Версии BIOS, высота памяти, комбинированные зазоры, конкретные кабели и ограничения по установке требуют сверки с документацией производителя.
- Апгрейд использует правила и относительные уровни моделей. Каждый вариант заменяет один компонент и оценивается отдельно. Источник для подбора должен содержать все восемь категорий, а модели должны быть в демокаталоге.
- Черновик и сохранённые конфигурации хранятся в `localStorage` текущего браузера. Supabase, аккаунты и синхронизация относятся к следующему этапу.
- Типы локалей, общие строки и форматирование вынесены в `src/i18n`. Готовый интерфейс доступен на русском языке.

Фотографии комплектующих показывают примеры категорий. Оригиналы и лицензии перечислены на странице `/credits`. Иллюстрация главной страницы сгенерирована встроенным ImageGen для проекта.

## Запрос к ImageGen

> Photorealistic premium product photography hero for a Russian PC configurator brand. Wide 3:2 composition, single black high-end gaming PC tower filling most height in center of frame, three-quarter angle with front facing right, tempered glass side showing neatly assembled motherboard, large modern horizontal GPU and trio of icy cyan fans, cyan reflected highlights, sparse violet behind hardware. Grounded tower on very dark technical workshop floor with a subtle reflection, black-navy seamless backdrop (#080b12), restrained atmospheric blue haze, precision machined details, dark but clearly readable black case silhouette. No text, no logos, no watermarks, no headers, no graphics or floating annotations. Place edges in deep darkness to fade into web background. This is a concept illustration of a generic build, not a specific model.
