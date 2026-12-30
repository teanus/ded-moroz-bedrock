<div align="center">

# Мастерская Деда Мороза

<p align="center">
  <a href="https://github.com/teanus/ded-moroz-bedrock/releases/download/v4.0.0/Zimniy_Posad_4.mcworld"><img src="preview/download-world.png" width="398" alt="Скачать готовый мир (.mcworld, 4,14 МБ)"></a>
  <a href="https://github.com/teanus/ded-moroz-bedrock/releases/download/v4.0.0/Ded_Moroz_4.mcaddon"><img src="preview/download-addon.png" width="398" alt="Скачать аддон без карты (.mcaddon, 3,64 МБ)"></a>
  <a href="https://github.com/teanus/ded-moroz-bedrock/releases/download/v4.0.0/Moroz_Blockbench_129.zip"><img src="preview/download-blockbench.png" width="398" alt="Скачать все 129 моделей для Blockbench одним ZIP-архивом"></a>
</p>

**Minecraft Bedrock** · **Зимний посад 4.0** · 120 блоков · 9 моделей · 31 подарок · [Все файлы выпуска](https://github.com/teanus/ded-moroz-bedrock/releases/tag/v4.0.0)

<a href="WORLD.md"><img src="preview/town.png" width="920" alt="Зимний посад с ярмаркой, катком, выставкой, ёлкой и резиденцией Деда Мороза"></a>

[Установка](INSTALL.md) · [Схема посада](preview/plan.png) · [Путеводитель](WORLD.md) · [Календарь](ADVENT.md) · [Действия](INTERACTIONS.md) · [Рецепты](BLOCKS.md) · [Модели](MODELS.md)

</div>

На входе в «Зимний посад» откройте первую дверцу календаря и возьмите тульский пряник с подноса. Между торговыми рядами видна ёлка. Под ней вас ждут Дед Мороз и Снегурочка, а в пяти местах посада спрятаны посылки. Почтовый ящик подскажет, где искать первую.

## С чего начать

| Хочу | Как играть |
| --- | --- |
| [Прогуляться по посаду](https://github.com/teanus/ded-moroz-bedrock/releases/download/v4.0.0/Zimniy_Posad_4.mcworld) | Откройте файл `.mcworld` в Minecraft и выберите **«Зимний посад 4.0»**. Все шесть наборов включены. Новая карта появится как отдельный мир. [Маршрут от входа](WORLD.md#walk) |
| [Украсить свой мир](https://github.com/teanus/ded-moroz-bedrock/releases/download/v4.0.0/Ded_Moroz_4.mcaddon) | Откройте `.mcaddon`. В настройках мира включите «Дед Мороз • Ресурсы», «Дед Мороз • Поведение» и «Дед Мороз • Интерактив». Внутри также два набора оформления. [Как подключить](INSTALL.md) |
| [Посмотреть модели и рецепты](https://github.com/teanus/ded-moroz-bedrock/releases/download/v4.0.0/Moroz_Catalog_120.html) | Скачайте HTML-каталог и откройте в браузере. Он работает офлайн. Ищите по названию, ингредиенту или идентификатору и копируйте команды выдачи. [Версия на GitHub](BLOCKS.md) |
| [Скачать все 129 моделей для Blockbench](https://github.com/teanus/ded-moroz-bedrock/releases/download/v4.0.0/Moroz_Blockbench_129.zip) | Распакуйте ZIP и откройте нужный файл `.bbmodel`. В папке `blocks` лежат [120 блоков](BLOCKS.md), в `models` — [9 моделей сцены](MODELS.md). Текстуры уже встроены. |

**Совместимость.** В манифестах основных наборов указана Bedrock 1.21.40. Импорт готовой карты с шестью наборами проверен в Minecraft for Windows v26.71. Игровые действия в клиенте и отдельный импорт аддона пока не проверялись. [Установка, обновление с 3.0 и решение проблем](INSTALL.md)

## Что нового в 4.0

### Пряничная лавка, мастерская игрушек и ледяной павильон

[![Три новых дома и координаты их входов](preview/houses.png)](WORLD.md#houses)

От катка идите на юг за пряниками или на север к ледяному куполу. На востоке за выставкой поднимите взгляд, чтобы найти башню с четырьмя циферблатами. Нажмите на указатель у ярмарки `-2 64 -23`, чтобы узнать направление и расстояние до следующей остановки.

**[Открыть схему с координатами](preview/plan.png)** · [Как попасть в каждый дом](WORLD.md#houses) · [Где начать поиск пяти посылок](WORLD.md#quest)

### Адвент-календарь на 31 день

<a href="ADVENT.md"><img align="right" width="280" src="preview/advent.gif" alt="Открываются дверцы 9 и 10, под ними видны зелёные галочки"></a>

В трёх блоках от точки появления, на столе в `0 65 -27`, стоит календарь. Начать можно в любой день года.

1. Выберите пустую ячейку и нажмите **«Использовать»** на цифре 1. Дверца откроется, а подарок попадёт в инвентарь.
2. Нажмите на рамку, чтобы посмотреть личный список. Из меню тоже можно забрать подарок.
3. Возвращайтесь после **00:00 UTC**. У календаря и почты одна ежедневная награда на игрока. После пропуска продолжите с той же дверцы.

[Как читать галочки и начать новый круг](ADVENT.md) · [Список наград под спойлером](ADVENT.md#rewards)

<br clear="right">

### Чаепитие и зимние забавы

[![Календарь, поднос с тульскими пряниками, шкатулка пожеланий, хлопушка, снежный шар и бочонок мёда](preview/festive.png)](BLOCKS.md#festive)

**У 67 блоков есть действия.** Подойдите и нажмите «Использовать» пустой рукой. На компьютере по умолчанию это правая кнопка мыши.

| Что попробовать | Как это работает |
| --- | --- |
| [Налить чай](INTERACTIONS.md#tea) | Нажмите на самовар или сервиз. Выберите чашку и удерживайте «Использовать». Чай даёт регенерацию на 6 секунд |
| [Испечь четыре пряника](fun_pack/recipes/moroz_tula_pryanik.json) | Разложите по пяти ячейкам верстака две единицы пшеницы, яйцо, сахар и бутылочку мёда. Один пряник восстанавливает 5 единиц голода |
| [Сесть на лавку](INTERACTIONS.md#seats) | Нажмите на свободное сиденье. Чтобы встать, нажмите «Присесть». В наборе семь видов сидений, включая трон, санки и коня-качалку |
| [Зажечь огни](INTERACTIONS.md#lights) | Из 45 блоков со светом 17 можно включать и выключать. Попробуйте камин, фонарь и гирлянду |
| [Открыть матрёшку](INTERACTIONS.md#toys) | Нажмите пять раз примерно раз в секунду. За последнюю матрёшку получите плавное падение на 15 секунд |
| [Выбрать блюдо](INTERACTIONS.md#food) | 15 угощений дают временные эффекты. Пельмени восстанавливают здоровье, а маковый рулет помогает видеть в темноте |

[Как работают все предметы, игрушки и подсказки](INTERACTIONS.md)

### Шесть светящихся миниатюр

[![Теремок, башня с часами, избушка на курьих ножках, почта, снежная мельница и пряничная лавка](preview/miniatures.png)](BLOCKS.md#miniatures)

Ищите миниатюры в [последнем ряду выставки](WORLD.md#exhibition). В готовом мире каждый домик подсказывает координаты одной остановки. В своём мире можно поставить их на полку и собрать маленькую улицу.

## Команды для своего мира

Сами блоки доступны в творческом инвентаре и по [рецептам](BLOCKS.md). Для команд нужны читы и права оператора.

| Команда | Результат |
| --- | --- |
| `/function moroz/kit` | Девять блоков для первой сцены, в том числе календарь, самовар, поднос, фонарь и лавка |
| `/function moroz/festive` | Календарь, тульские пряники на подносе, шкатулка, хлопушка, снежный шар и бочонок мёда |
| `/function moroz/miniatures` | Все шесть миниатюр |
| `/give @s moroz:advent_calendar` | Один календарь |
| `/give @s moroz:tula_pryanik 4` | Четыре съедобных пряника. Включите «Интерактив» |
| `/function moroz/duo` | Дед Мороз и Снегурочка в четырёх блоках к северу |
| `/function moroz/troika` | Тройка белых коней с санями |
| `/function moroz/scene` | Площадь с ёлкой, персонажами и гирляндой. Оставьте 18 блоков в ширину, 13 к северу и 7 в высоту |

Команды расстановки ориентированы на север, в сторону уменьшения Z. Повторный вызов добавляет новый комплект моделей. На готовой карте герои появляются автоматически.

<details>
<summary>Все 14 групп блоков и команды выдачи</summary>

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
| [Календарь и забавы](BLOCKS.md#festive) | 6 | Адвент, тульские пряники, шкатулка, хлопушка, снежный шар и мёд | `/function moroz/festive` |
| [Сказочные домики](BLOCKS.md#miniatures) | 6 | Теремок, башня с часами, избушка, почта, мельница и лавка | `/function moroz/miniatures` |

`/function moroz/showcase` размещает 120 экспонатов. Выберите отдельную ровную площадку шириной 19 блоков, глубиной 43 блока к северу и высотой 3 блока. Команда заполняет только пустые клетки. Разбирать выставку придётся вручную.

</details>

<details>
<summary>Все 120 блоков на одной картинке</summary>

[![Общий каталог](preview/Moroz_Catalog.png)](preview/Moroz_Catalog.png)

</details>

## Девять моделей для Blockbench

[![Новогодняя площадь с гирляндой, ёлкой, персонажами и санями](preview/scene.png)](MODELS.md)

Выберите модель, чтобы открыть её проект `.bbmodel`. Персонажи остаются на месте. [Вызов отдельных моделей, настройка гирлянды и удаление](MODELS.md)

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

## Праздничные сундуки

[![Обычный, двойной и эндер-сундук, одиночная и двойная ловушки](preview/chests.png)](chest_pack/textures/entity/chest)

У сундуков-ловушек красная отметка на замке. Пак меняет только текстуры, сохраняя обычное открывание и хранение вещей. Коробки с бантами из каталога блоков служат декорациями.

[Скачать только оформление сундуков](https://github.com/teanus/ded-moroz-bedrock/releases/download/v4.0.0/Moroz_Chests.mcpack) · [Посмотреть текстуры](chest_pack/textures/entity/chest)

## Зимняя отделка

[![Бочка, печь, верстак, воронка, наковальня и рамка портала Края](preview/winter.png)](https://github.com/teanus/ded-moroz-bedrock/releases/download/v4.0.0/Moroz_Winter.mcpack)

[Отдельный набор текстур](https://github.com/teanus/ded-moroz-bedrock/releases/download/v4.0.0/Moroz_Winter.mcpack) меняет внешний вид шести типов блоков. У печи есть два состояния, у наковальни — три степени износа.

## Исходники

| Папка | Содержимое |
| --- | --- |
| [resource_pack](resource_pack) | Геометрия, текстуры, анимации и названия на русском и английском |
| [behavior_pack](behavior_pack) | Сущности, блоки, рецепты, таблицы добычи и команды |
| [chest_pack](chest_pack) | Отдельный набор ресурсов для сундуков |
| [winter_pack](winter_pack) | Зимняя отделка обычных блоков |
| [fun_pack](fun_pack) | Календарь, поиск подарков, еда, посадка на мебель и выключатели |
| [world](world) | Данные карты, параметры мира и стартовые команды |
| [blockbench](blockbench) | 129 редактируемых проектов `.bbmodel` со встроенными текстурами |
| [preview](preview) | Рендеры сцены, моделей и блоков |

У девяти моделей сохранены идентификаторы `anexy:` первой версии. Блоки и предметы используют `moroz:`. Превью созданы по геометрии моделей и данным мира. Освещение в игре зависит от настроек. [Как собрать карту из этих папок](WORLD.md#build)
