# Декоративные модели

[На главную](README.md) · [Проекты Blockbench](blockbench)

## Быстрая расстановка

Нужны права оператора и включённые читы. Встаньте на ровную площадку и смотрите на север, в сторону уменьшения Z. Команды используют мировые оси и высоту ваших ног. Оставьте свободное место над площадкой. Персонажи остаются на месте. Упряжка служит декорацией.

| Команда | Что появится |
| --- | --- |
| `/function moroz/duo` | Дед Мороз и Снегурочка в четырёх блоках к северу |
| `/function moroz/troika` | Три белых коня и сани |
| `/function moroz/scene` | Весь набор и второй фонарь. Нужно 18 блоков в ширину, 13 к северу и 7 в высоту |

Повторный запуск создаёт ещё один комплект.

![Дед Мороз и Снегурочка](preview/duo.png)

## По одной модели

В конце команды задаются поворот по горизонтали и наклон в градусах. Для размещения перед собой удобно использовать относительные координаты. Например, команда ниже ставит Деда Мороза на три блока к северу от вас, лицом на юг.

```mcfunction
/summon anexy:ded_moroz ~ ~ ~-3 0 0
```

| Модель | Команда | Проект Blockbench |
| --- | --- | --- |
| [Дед Мороз](preview/ded_moroz.png) | `/summon anexy:ded_moroz ~ ~ ~` | [ded_moroz.bbmodel](blockbench/ded_moroz.bbmodel) |
| [Снегурочка](preview/snegurochka.png) | `/summon anexy:snegurochka ~ ~ ~` | [snegurochka.bbmodel](blockbench/snegurochka.bbmodel) |
| [Белый конь](preview/horse.png) | `/summon anexy:moroz_horse ~ ~ ~` | [horse.bbmodel](blockbench/horse.bbmodel) |
| [Расписные сани](preview/sleigh.png) | `/summon anexy:moroz_sleigh ~ ~ ~` | [sleigh.bbmodel](blockbench/sleigh.bbmodel) |
| [Ёлка](preview/tree.png) | `/summon anexy:moroz_tree ~ ~ ~` | [tree.bbmodel](blockbench/tree.bbmodel) |
| [Фонарь](preview/lamp.png) | `/summon anexy:moroz_lamp ~ ~ ~` | [lamp.bbmodel](blockbench/lamp.bbmodel) |
| [Снеговик](preview/snowman.png) | `/summon anexy:moroz_snowman ~ ~ ~` | [snowman.bbmodel](blockbench/snowman.bbmodel) |
| [Подарки](preview/gifts.png) | `/summon anexy:moroz_gifts ~ ~ ~` | [gifts.bbmodel](blockbench/gifts.bbmodel) |
| [Гирлянда](preview/garland.png) | `/summon anexy:moroz_garland ~ ~3 ~ -90 0` | [garland_static.bbmodel](blockbench/garland_static.bbmodel) |

Чтобы убрать ближайшего Деда Мороза в пределах пяти блоков, используйте команду ниже. Для другой декорации подставьте её идентификатор. У гирлянды нужно находиться рядом с началом провода.

```mcfunction
/event entity @e[type=anexy:ded_moroz,r=5,c=1] anexy:remove
```

## Гирлянда

По умолчанию длина составляет шесть блоков, а концы находятся на одной высоте. Угол −90° направляет провод на восток. Пример ниже меняет длину ближайшей гирлянды на десять блоков и приподнимает дальний конец на два блока.

```mcfunction
/event entity @e[type=anexy:moroz_garland,c=1] anexy:l20
/event entity @e[type=anexy:moroz_garland,c=1] anexy:m28
```

- `anexy:l4` … `anexy:l48` задают длину от 2 до 24 блоков с шагом в полблока. Первая буква — латинская строчная L.
- `anexy:m0` … `anexy:m48` задают перепад высоты от −12 до +12 блоков. `anexy:m24` возвращает концы на один уровень.

## Редактирование

Откройте нужный файл из `blockbench` в Blockbench 5. Текстуры встроены в проекты. В них сохранены статические позы. В наборе ресурсов геометрия лежит в `models/entity`, текстуры и карты свечения — в `textures/entity`, а движения — в `animations`. Для сохранения анимаций при правках оставьте имена костей без изменений.

Проект гирлянды показывает статичный шестиблочный вариант. Для настройки динамической гирлянды в игре используйте её исходные файлы `moroz_garland.geo.json` и `moroz_garland.animation.json`. Для динамической версии сохраните исходные файлы геометрии и анимации.

У девяти моделей из первой версии свечение декоративное. В `preview` находятся рендеры экспортированных моделей. Снег, дальний лес и студийные тени добавлены для превью. Импорт готовой карты проверен в Minecraft for Windows v26.71. Открытие проектов в Blockbench пока не проверялось.

[Форматы паков Bedrock](https://learn.microsoft.com/en-us/minecraft/creator/documents/minecraftfileextensions) · [Синтаксис команды summon](https://learn.microsoft.com/en-us/minecraft/creator/commands/commands/summon?view=minecraft-bedrock-stable)
