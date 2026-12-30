<div align="center">

# Мастерская Деда Мороза

**Minecraft Bedrock** · **Зимний посад** · **108 блоков** · **9 моделей** · **Версия 3.0**

<a href="WORLD.md"><img src="preview/town.png" width="920" alt="Зимний посад с резиденцией, катком, ярмаркой и новогодней ёлкой"></a>

**[Скачать карту](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Zimniy_Posad_3.mcworld)** · **[Скачать аддон без карты](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Ded_Moroz_3.mcaddon)** · [Все файлы выпуска](https://github.com/teanus/ded-moroz-bedrock/releases/tag/v3.0.0) · [Установка](INSTALL.md) · [Модели](MODELS.md) · [Каталог блоков](BLOCKS.md)

</div>

Поставьте на площади ёлку, протяните гирлянду между фонарями и вызовите Деда Мороза со Снегурочкой. Для дома есть камин с еловой веткой, тульский самовар, расписные коврики и десять вариантов подарков.

## Готовая карта или свой мир

| Вариант | Как начать |
| --- | --- |
| [Карта «Зимний посад»](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Zimniy_Posad_3.mcworld) · Bedrock 1.21.40+ | Откройте файл в Minecraft и войдите в новый мир. Всё уже внутри, включая поиск пяти подарков. [Путеводитель](WORLD.md) |
| [Аддон без карты](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Ded_Moroz_3.mcaddon) · Bedrock 1.21.30+ | Добавьте наборы к своему миру. [Новогодняя почта](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Moroz_Fun.mcpack) устанавливается по желанию и требует Bedrock 1.21.40+. |

Импорт готового мира проверен на Minecraft for Windows **v26.71**. На обложке показана иллюстрация, построенная по данным карты.

## Установка в свой мир

1. Откройте [Ded_Moroz_3.mcaddon](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Ded_Moroz_3.mcaddon) в Minecraft. В настройках мира активируйте «Дед Мороз • Поведение» и «Дед Мороз • Ресурсы».
2. По желанию включите «Дед Мороз • Праздничные сундуки». Этот набор и «Дед Мороз • Зимняя отделка» уже входят в аддон.
3. Для первой сцены встаньте на ровной площадке и посмотрите на север, в сторону уменьшения Z. Оставьте свободное пространство шириной 18 блоков, глубиной 13 и высотой 7.

```mcfunction
/function moroz/scene
```

Для команд нужны читы и права оператора. Сами блоки доступны в творческом инвентаре и по [рецептам](BLOCKS.md). Версия 3.0 обновляет предыдущие версии этого пака. [Ручная установка и статус проверки](INSTALL.md)

## Декоративные модели

![Новогодняя площадь](preview/scene.png)

Нажмите на превью, чтобы открыть исходник для Blockbench. Все девять моделей остаются на месте. Длину и высоту гирлянды можно настроить.

<table>
  <tr>
    <td align="center" width="33%"><a href="blockbench/ded_moroz.bbmodel"><img width="260" src="preview/ded_moroz.png" alt="Дед Мороз"></a><br><b>Дед Мороз</b><br><code>anexy:ded_moroz</code></td>
    <td align="center" width="33%"><a href="blockbench/snegurochka.bbmodel"><img width="260" src="preview/snegurochka.png" alt="Снегурочка"></a><br><b>Снегурочка</b><br><code>anexy:snegurochka</code></td>
    <td align="center" width="33%"><a href="blockbench/tree.bbmodel"><img width="260" src="preview/tree.png" alt="Новогодняя ёлка"></a><br><b>Новогодняя ёлка</b><br><code>anexy:moroz_tree</code></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="blockbench/horse.bbmodel"><img width="260" src="preview/horse.png" alt="Белый конь"></a><br><b>Белый конь</b><br><code>anexy:moroz_horse</code></td>
    <td align="center" width="33%"><a href="blockbench/sleigh.bbmodel"><img width="260" src="preview/sleigh.png" alt="Расписные сани"></a><br><b>Расписные сани</b><br><code>anexy:moroz_sleigh</code></td>
    <td align="center" width="33%"><a href="blockbench/snowman.bbmodel"><img width="260" src="preview/snowman.png" alt="Снеговик"></a><br><b>Снеговик</b><br><code>anexy:moroz_snowman</code></td>
  </tr>
  <tr>
    <td align="center" width="33%"><a href="blockbench/lamp.bbmodel"><img width="260" src="preview/lamp.png" alt="Уличный фонарь"></a><br><b>Уличный фонарь</b><br><code>anexy:moroz_lamp</code></td>
    <td align="center" width="33%"><a href="blockbench/garland_static.bbmodel"><img width="260" src="preview/garland.png" alt="Световая гирлянда"></a><br><b>Световая гирлянда</b><br><code>anexy:moroz_garland</code></td>
    <td align="center" width="33%"><a href="blockbench/gifts.bbmodel"><img width="260" src="preview/gifts.png" alt="Подарки под ёлкой"></a><br><b>Подарки под ёлкой</b><br><code>anexy:moroz_gifts</code></td>
  </tr>
</table>

| Команда | Что появится |
| --- | --- |
| `/function moroz/duo` | Дед Мороз и Снегурочка |
| `/function moroz/troika` | Три белых коня и сани |
| `/function moroz/scene` | Новогодняя площадь, как на превью с ёлкой |
| `/summon anexy:moroz_tree ~ ~ ~-3` | Одна ёлка в трёх блоках к северу |

Повторный вызов создаёт ещё один комплект. [Команды для каждой модели, удаление и настройка гирлянды](MODELS.md)

## Блоки и рецепты

[![Подарки с объёмными бантами, праздничные сундуки и светильники](preview/Moroz_Chest_Gifts.png)](BLOCKS.md)

У каждого блока есть свой рецепт и проект Blockbench. **37 блоков дают свет.** Блоки можно повернуть при установке. Коврики стелятся на пол, а венки и гирлянды крепятся на стену.

| Набор | Блоков | Что входит | Выдать группу |
| --- | ---: | --- | --- |
| [Подарки](BLOCKS.md#gifts) | 10 | Коробки с бантами, пирамидка и набор под ёлку | `/function moroz/gifts` |
| [Светильники](BLOCKS.md#lights) | 10 | Фонари, миниатюрные ёлки и домик со светом в окнах | `/function moroz/lights` |
| [Праздничный стол и игрушки](BLOCKS.md#feast) | 10 | Самовар, сервиз, сладости, почта и Щелкунчик | `/function moroz/feast` |
| [Настенный декор](BLOCKS.md#walls) | 6 | Венок, снежинка, носки, бубенцы и две гирлянды | `/function moroz/walls` |
| [Интерьер](BLOCKS.md#home) | 6 | Четыре коврика, камин и корзина с поленьями | `/function moroz/home` |
| [Строительные блоки](BLOCKS.md#tiles) | 6 | Резные панели, пряничная кладка, изразцы, шерсть и полка | `/function moroz/tiles` |
| [Улица](BLOCKS.md#street) | 10 | Часы, лавка, санки, ограда и карусель | `/function moroz/street` |
| [Мебель](BLOCKS.md#furniture) | 10 | Трон, стол и стул, граммофон и игрушки | `/function moroz/furniture` |
| [Угощения](BLOCKS.md#treats) | 10 | Оливье, блины, бутерброды с икрой и клюквенный морс | `/function moroz/treats` |
| [Фигурки](BLOCKS.md#figurines) | 10 | Заяц, лебедь, белка, Жар-птица и пингвин | `/function moroz/figurines` |
| [Настенные украшения](BLOCKS.md#ornaments) | 10 | Три шара, плакат, часы с кукушкой и тёплый фонарь | `/function moroz/ornaments` |
| [Фасады](BLOCKS.md#facades) | 10 | Окна, черепица, кедровый сруб и ледяная кладка | `/function moroz/facades` |

**[Все 108 рецептов с картинками](BLOCKS.md)** · [Скачать интерактивный каталог](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Moroz_Catalog_108.html) · [Скачать 108 проектов Blockbench](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Moroz_Blocks_108.zip)

<details>
<summary>Показать все 108 блоков на одном изображении</summary>

![Полный каталог новогодних блоков](preview/Moroz_Catalog.png)

</details>

### Как посмотреть блоки в мире

- `/function moroz/kit` выдаёт девять блоков для знакомства с набором.
- `/give @s moroz:gift_red` выдаёт один алый подарок.
- `/function moroz/showcase` выставляет все 108 образцов с подставками. Нужна отдельная ровная площадка на 37 блоков вперёд к северу и по 9 блоков слева и справа. Оставьте 3 блока по высоте. Команда занимает только пустые клетки. Разобрать выставку нужно вручную.

## Праздничные сундуки

[![Обычный, двойной и эндер-сундук, одиночная и двойная ловушки](preview/chests.png)](chest_pack/textures/entity/chest)

У сундуков-ловушек красная отметка на замке. Пак меняет только текстуры, сохраняя обычное открывание и хранение вещей. Коробки с бантами из каталога блоков служат декорациями.

[Скачать только оформление сундуков](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Moroz_Chests.mcpack) · [Посмотреть текстуры](chest_pack/textures/entity/chest)

## Зимняя отделка

[![Бочка, печь, верстак, воронка, наковальня и рамка портала Края](preview/winter.png)](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Moroz_Winter.mcpack)

[Отдельный набор текстур](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Moroz_Winter.mcpack) меняет внешний вид шести типов блоков. У печи есть два состояния, у наковальни — три степени износа.

## Структура проекта

| Папка | Содержимое |
| --- | --- |
| [resource_pack](resource_pack) | Геометрия, текстуры, анимации и названия на русском и английском |
| [behavior_pack](behavior_pack) | Сущности, блоки, рецепты, таблицы добычи и команды |
| [chest_pack](chest_pack) | Отдельный набор ресурсов для сундуков |
| [winter_pack](winter_pack) | Зимняя отделка обычных блоков |
| [fun_pack](fun_pack) | Скрипт ежедневных подарков и поиска посылок |
| [world](world) | Данные карты, параметры мира и стартовые команды |
| [blockbench](blockbench) | 117 редактируемых проектов `.bbmodel` со встроенными текстурами |
| [preview](preview) | Рендеры сцены, моделей и блоков |

Для совместимости с первой версией сохранены идентификаторы моделей `anexy:`. Новые блоки используют `moroz:`. Пак устанавливается самостоятельно. Изображения показывают рендеры моделей, освещение в игре зависит от настроек мира.
