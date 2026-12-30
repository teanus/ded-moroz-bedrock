# 285 моделей для Blockbench

[На главную](README.md) · [Проекты Blockbench](blockbench) · [Каталог блоков](BLOCKS.md) · [Установка](INSTALL.md)

В наборе девять декоративных моделей. Их можно поставить по одной, расставить группой или открыть в Blockbench. В «Зимнем посаде» Дед Мороз, Снегурочка и тройка уже встречают вас на площади.

**[Скачать все 285 моделей для Blockbench одним архивом](https://github.com/teanus/ded-moroz-bedrock/releases/download/v5.0.0/Moroz_Blockbench_285.zip)**. Распакуйте ZIP и откройте файл `.bbmodel` в Blockbench. 35 проектов жителей, транспорта, костюмов и декораций находятся в папке `models`, 250 блоков — в `blocks`. Текстуры встроены в каждый проект. Для редактирования Minecraft не требуется.

Чтобы скачать одну модель, нажмите на имя файла в таблице и выберите на GitHub **Download raw file**.

[![Зимняя сцена с Дедом Морозом и Снегурочкой](preview/scene.png)](preview/scene.png)

## Жители, транспорт и костюмы

У 26 новых проектов имена начинаются с `festival_`. Один проект можно использовать для нескольких жителей, например для четырёх купчих. Файлы содержат геометрию и текстуры. Движение, диалоги и прокат в игре обеспечивают наборы ресурсов и поведения. [Команды, прогулки и позирование](ACTORS.md)

[![Жители посада](preview/festival_people.png)](ACTORS.md)

- [festival_baker.bbmodel](blockbench/festival_baker.bbmodel)
- [festival_coach.bbmodel](blockbench/festival_coach.bbmodel)
- [festival_coat_berry.bbmodel](blockbench/festival_coat_berry.bbmodel)
- [festival_coat_pine.bbmodel](blockbench/festival_coat_pine.bbmodel)
- [festival_coat_royal.bbmodel](blockbench/festival_coat_royal.bbmodel)
- [festival_ded.bbmodel](blockbench/festival_ded.bbmodel)
- [festival_fox.bbmodel](blockbench/festival_fox.bbmodel)
- [festival_hare.bbmodel](blockbench/festival_hare.bbmodel)
- [festival_hat_berry.bbmodel](blockbench/festival_hat_berry.bbmodel)
- [festival_hat_pine.bbmodel](blockbench/festival_hat_pine.bbmodel)
- [festival_hat_royal.bbmodel](blockbench/festival_hat_royal.bbmodel)
- [festival_ice_boss.bbmodel](blockbench/festival_ice_boss.bbmodel)
- [festival_postman.bbmodel](blockbench/festival_postman.bbmodel)
- [festival_scooter.bbmodel](blockbench/festival_scooter.bbmodel)
- [festival_skates.bbmodel](blockbench/festival_skates.bbmodel)
- [festival_skis.bbmodel](blockbench/festival_skis.bbmodel)
- [festival_sled.bbmodel](blockbench/festival_sled.bbmodel)
- [festival_sneg.bbmodel](blockbench/festival_sneg.bbmodel)
- [festival_snowman.bbmodel](blockbench/festival_snowman.bbmodel)
- [festival_squirrel.bbmodel](blockbench/festival_squirrel.bbmodel)
- [festival_thief.bbmodel](blockbench/festival_thief.bbmodel)
- [festival_train.bbmodel](blockbench/festival_train.bbmodel)
- [festival_troika.bbmodel](blockbench/festival_troika.bbmodel)
- [festival_vendor.bbmodel](blockbench/festival_vendor.bbmodel)
- [festival_waiter.bbmodel](blockbench/festival_waiter.bbmodel)
- [festival_yaga.bbmodel](blockbench/festival_yaga.bbmodel)

## Быстрая расстановка декораций

Нужны права оператора и включённые читы. Встаньте на ровную площадку и смотрите на север, в сторону уменьшения Z. Команды используют мировые оси и высоту ваших ног. Оставьте свободное место над площадкой. Персонажи остаются на месте. Упряжка служит декорацией.

| Команда | Что появится |
| --- | --- |
| `/function moroz/duo` | Дед Мороз и Снегурочка в четырёх блоках к северу |
| `/function moroz/troika` | Три белых коня и сани |
| `/function moroz/scene` | Весь набор и второй фонарь. Нужно 18 блоков в ширину, 13 к северу и 7 в высоту |

Повторный запуск создаёт ещё один комплект.

![Дед Мороз и Снегурочка](preview/duo.png)

## По одной модели

В конце команды задаются поворот по горизонтали и наклон в градусах. Три знака `~ ~ ~` означают вашу позицию по X, Y и Z. Чтобы поставить модель на три блока к северу, замените последний знак на `~-3`. В этом примере Дед Мороз смотрит на юг.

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

![Провисание и подвески световой гирлянды](preview/garland.png)

По умолчанию длина составляет шесть блоков, а концы находятся на одной высоте. Угол −90° направляет провод на восток. Пример ниже меняет длину ближайшей гирлянды на десять блоков и приподнимает дальний конец на два блока.

```mcfunction
/event entity @e[type=anexy:moroz_garland,c=1] anexy:l20
/event entity @e[type=anexy:moroz_garland,c=1] anexy:m28
```

- `anexy:l4` … `anexy:l48` задают длину от 2 до 24 блоков с шагом в полблока. Первая буква — латинская строчная L.
- `anexy:m0` … `anexy:m48` задают перепад высоты от −12 до +12 блоков. `anexy:m24` возвращает концы на один уровень.

Чтобы вернуть начальные настройки, встаньте у начала нужной гирлянды и выполните обе команды.

```mcfunction
/event entity @e[type=anexy:moroz_garland,r=5,c=1] anexy:l12
/event entity @e[type=anexy:moroz_garland,r=5,c=1] anexy:m24
```

Гирлянда `anexy:moroz_garland` — отдельная модель. Для переключаемого освещения на стене подойдут блоки «Хвойная гирлянда» и «Разноцветные огоньки» из [настенного декора](BLOCKS.md#walls).

## Редактирование

| Что редактировать | Где искать |
| --- | --- |
| Девять моделей и их встроенные текстуры | [Проекты Blockbench](blockbench) |
| Декоративные блоки | [250 отдельных проектов](blockbench/blocks) |
| Внешний вид моделей в игре | [Объявления клиентских сущностей](resource_pack/entity), [геометрия](resource_pack/models/entity), [текстуры](resource_pack/textures/entity), [анимации](resource_pack/animations) |
| Свойства моделей и события | [Сущности в наборе поведения](behavior_pack/entities) |
| Групповые команды | [Расстановка сцены](behavior_pack/functions/moroz/scene.mcfunction), [тройка](behavior_pack/functions/moroz/troika.mcfunction), [пара](behavior_pack/functions/moroz/duo.mcfunction) |
| Календарь с подвижными дверцами | [Проект блока](blockbench/blocks/advent_calendar.bbmodel), [кадры открывания](resource_pack/models/blocks/advent_frames), [управление](fun_pack/scripts/calendar.js) |

Откройте нужный файл из `blockbench` в Blockbench 5. Текстуры встроены в проекты. В них сохранены статические позы. В наборе ресурсов геометрия лежит в `models/entity`, текстуры и карты свечения — в `textures/entity`, а движения — в `animations`. Для сохранения анимаций при правках оставьте имена костей без изменений.

Проект гирлянды показывает статичный шестиблочный вариант. Чтобы сохранить возможность менять длину и перепад высоты в игре, редактируйте [геометрию гирлянды](resource_pack/models/entity/moroz_garland.geo.json) вместе с её [анимацией](resource_pack/animations/moroz_garland.animation.json).

У девяти моделей из первой версии свечение декоративное. В `preview` находятся рендеры экспортированных моделей. Снег, дальний лес и студийные тени добавлены для превью. Импорт готовой карты проверен в Minecraft for Windows v26.71. Открытие проектов в Blockbench пока не проверялось.

[Форматы паков Bedrock](https://learn.microsoft.com/en-us/minecraft/creator/documents/minecraftfileextensions) · [Синтаксис команды summon](https://learn.microsoft.com/en-us/minecraft/creator/commands/commands/summon?view=minecraft-bedrock-stable)
