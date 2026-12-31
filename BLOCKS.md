# 250 блоков «Зимнего посада»

[На главную](README.md) · [Скачать каталог для браузера](https://github.com/teanus/ded-moroz-bedrock/releases/download/v5.0.0/Moroz_Catalog_250.html) · [Блюда и напитки](FOOD.md) · [Адвент-календарь](ADVENT.md)

В версии 5.0 появились **130 блоков в 13 новых группах**. Поставьте в гостиной проигрыватель, позвоните Деду Морозу или соберите пряничную фабрику с прессом и упаковочным столом. Чтобы воспользоваться предметом, освободите руку и нажмите «Использовать». Для этого в мире нужен пакет «Дед Мороз • Интерактив».

[![130 новых блоков](preview/festival_blocks.png)](preview/festival_blocks.png)

## Где искать блоки

- **На карте** откройте «Маршруты по карте» в путеводителе. Новая выставка находится у точки X = 0, Z = 66, а первые 120 блоков собраны у X = 17, Z = −21.
- **В своём мире** поставьте афишу фестиваля. Команда для выдачи одной афиши — `/give @s moroz:festival_board`. Нажмите на неё пустой рукой и откройте «Задания и коллекция» → «Книга коллекции».
- **Для коллекции** поставьте блок или используйте его пустой рукой. Одного экземпляра достаточно. За каждые десять открытий полагается 5 снежинок, за последнюю десятку — 125.

<details>
<summary>Как поставить выставку в своём мире</summary>

Чтобы попробовать девять предметов, освободите девять ячеек и введите `/function moroz/kit`.

Для полной выставки встаньте у южной кромки ровной площадки. Освободите по 9 блоков справа и слева вдоль оси X и 82 блока на север, в сторону убывания Z. Оставьте не меньше трёх блоков в высоту.

```mcfunction
/function moroz/showcase
```

Команда расставит 250 образцов. В режиме `keep` занятые клетки пропускаются, поэтому за препятствиями могут остаться пробелы. Разобрать выставку можно вручную.

</details>

## Наборы и команды

Для команд нужны читы и права оператора. Освободите в инвентаре по ячейке на каждый вид блока. Нажмите на название набора, чтобы открыть превью и рецепты.

- [Новинки 5.0](#festival) · [Первые 120 блоков](#classic)
- На верстаке кладите каждую единицу материала в отдельную ячейку. Порядок свободный.
- В таблицах название блока открывает проект Blockbench, а список ингредиентов ведёт к файлу рецепта. «Выход» означает количество за один крафт. «Свет» показывает уровень освещения от 0 до 15 в исходном состоянии.
- Коврики кладите на верхнюю грань, настенные украшения крепите к боковой. У новых моделей можно выбрать одну из четырёх сторон, повернувшись перед установкой.

<a name="festival"></a>

### 130 новинок

| Набор | Блоков | Что входит | Выдать набор |
| --- | ---: | --- | --- |
| [Гостиная](#lounge) | 10 | Телевизор «Искра», телефон, проигрыватель и кресло-качалка | `/function moroz/lounge` |
| [Зимняя улица](#snowstreet) | 10 | Арка, гирлянда, сосульки, кормушка и ящик для писем | `/function moroz/snowstreet` |
| [Игрушечная мастерская](#workshop) | 10 | Заводной паровозик, медведь, солдатик и робот | `/function moroz/workshop` |
| [Фестиваль](#fair) | 10 | Афиша, старт гонки, обмен подарками и небесные фонарики | `/function moroz/fair` |
| [Русская баня](#steam) | 10 | Каменка, купель, веник и банный полок | `/function moroz/steam` |
| [Пряничная фабрика](#bakery) | 10 | Пряничный пресс, тесто, глазурь и упаковочный стол | `/function moroz/bakery` |
| [Почтовый двор](#postal) | 10 | Письменный стол, сургуч, весы и сумка почтальона | `/function moroz/postal` |
| [Вокзал](#railway) | 10 | Остановка, семафор, рельсы и станционный колокол | `/function moroz/railway` |
| [Чайная](#tearoom) | 10 | Стойка, чайник, стакан в подстаканнике и меню | `/function moroz/tearoom` |
| [Цирк](#circus) | 10 | Барабан, булавы, шляпа фокусника и кукольная сцена | `/function moroz/circus` |
| [У Бабы-яги](#mystic) | 10 | Котёл, зелья, книга загадок и хрустальный шар | `/function moroz/mystic` |
| [Обсерватория](#skywatch) | 10 | Телескоп, звёздная карта, модель планет и солнечные часы | `/function moroz/skywatch` |
| [Ледяной дворец](#palace) | 10 | Трон, дракон, корона, сокровища и метка лабиринта | `/function moroz/palace` |

<a name="classic"></a>

### Первые 120 блоков

| Набор | Блоков | Что входит | Выдать набор |
| --- | ---: | --- | --- |
| [Подарки](#gifts) | 10 | Коробки с бантами, пирамидка и набор под ёлку | `/function moroz/gifts` |
| [Светильники](#lights) | 10 | Фонари, миниатюрные ёлки и домик со светом в окнах | `/function moroz/lights` |
| [Праздничный стол и игрушки](#feast) | 10 | Самовар, сервиз, сладости, почта и Щелкунчик | `/function moroz/feast` |
| [Настенный декор](#walls) | 6 | Венок, снежинка, носки, бубенцы и две гирлянды | `/function moroz/walls` |
| [Интерьер](#home) | 6 | Четыре коврика, камин и корзина с поленьями | `/function moroz/home` |
| [Строительные блоки](#tiles) | 6 | Резные панели, пряничная кладка, изразцы, шерсть и полка | `/function moroz/tiles` |
| [Улица](#street) | 10 | Часы, лавка, санки, ограда и карусель | `/function moroz/street` |
| [Мебель](#furniture) | 10 | Трон, стол и стул, граммофон и игрушки | `/function moroz/furniture` |
| [Угощения](#treats) | 10 | Оливье, блины, бутерброды с икрой и клюквенный морс | `/function moroz/treats` |
| [Фигурки](#figurines) | 10 | Заяц, лебедь, белка, Жар-птица и пингвин | `/function moroz/figurines` |
| [Настенные украшения](#ornaments) | 10 | Три шара, плакат, часы с кукушкой и тёплый фонарь | `/function moroz/ornaments` |
| [Фасады](#facades) | 10 | Окна, черепица, кедровый сруб и ледяная кладка | `/function moroz/facades` |
| [Календарь и забавы](#festive) | 6 | Адвент, тульские пряники, шкатулка, хлопушка, снежный шар и мёд | `/function moroz/festive` |
| [Сказочные домики](#miniatures) | 6 | Теремок, башня с часами, избушка, почта, мельница и лавка | `/function moroz/miniatures` |

<a name="lounge"></a>

## Гостиная

`/function moroz/lounge` · [К наборам](#festival)

Нажмите на телевизор, чтобы запустить показ. В музыкальной шкатулке и проигрывателе можно выбрать музыку, а на полке — прочитать одну из трёх сказок.

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/retro_tv.png" width="108" alt="Советский телевизор «Искра»"> | [**Советский телевизор «Искра»**](blockbench/blocks/retro_tv.bbmodel)<br>`/give @s moroz:retro_tv` | [палка + медный слиток + стекло + красный краситель](behavior_pack/recipes/moroz_retro_tv.json) | 1 | 6 |
| <img src="preview/blocks/vinyl_player.png" width="108" alt="Проигрыватель винила"> | [**Проигрыватель винила**](blockbench/blocks/vinyl_player.bbmodel)<br>`/give @s moroz:vinyl_player` | [палка + медный слиток + стекло + синий краситель](behavior_pack/recipes/moroz_vinyl_player.json) | 1 | 0 |
| <img src="preview/blocks/russian_oven.png" width="108" alt="Русская печь с заслонкой"> | [**Русская печь с заслонкой**](blockbench/blocks/russian_oven.bbmodel)<br>`/give @s moroz:russian_oven` | [палка + медный слиток + стекло + зелёный краситель](behavior_pack/recipes/moroz_russian_oven.json) | 1 | 4 |
| <img src="preview/blocks/rocking_chair.png" width="108" alt="Кресло-качалка"> | [**Кресло-качалка**](blockbench/blocks/rocking_chair.bbmodel)<br>`/give @s moroz:rocking_chair` | [палка + медный слиток + стекло + фиолетовый краситель](behavior_pack/recipes/moroz_rocking_chair.json) | 1 | 0 |
| <img src="preview/blocks/aquarium.png" width="108" alt="Аквариум с золотыми рыбками"> | [**Аквариум с золотыми рыбками**](blockbench/blocks/aquarium.bbmodel)<br>`/give @s moroz:aquarium` | [палка + медный слиток + стекло + жёлтый краситель](behavior_pack/recipes/moroz_aquarium.json) | 1 | 8 |
| <img src="preview/blocks/fairy_books.png" width="108" alt="Полка со сказками"> | [**Полка со сказками**](blockbench/blocks/fairy_books.bbmodel)<br>`/give @s moroz:fairy_books` | [палка + медный слиток + стекло + голубой краситель](behavior_pack/recipes/moroz_fairy_books.json) | 1 | 0 |
| <img src="preview/blocks/telephone.png" width="108" alt="Телефон Деда Мороза"> | [**Телефон Деда Мороза**](blockbench/blocks/telephone.bbmodel)<br>`/give @s moroz:telephone` | [палка + медный слиток + стекло + бирюзовый краситель](behavior_pack/recipes/moroz_telephone.json) | 1 | 0 |
| <img src="preview/blocks/desk_calendar.png" width="108" alt="Перекидной календарь"> | [**Перекидной календарь**](blockbench/blocks/desk_calendar.bbmodel)<br>`/give @s moroz:desk_calendar` | [палка + медный слиток + стекло + розовый краситель](behavior_pack/recipes/moroz_desk_calendar.json) | 1 | 0 |
| <img src="preview/blocks/music_box.png" width="108" alt="Музыкальная шкатулка"> | [**Музыкальная шкатулка**](blockbench/blocks/music_box.bbmodel)<br>`/give @s moroz:music_box` | [палка + медный слиток + стекло + оранжевый краситель](behavior_pack/recipes/moroz_music_box.json) | 1 | 5 |
| <img src="preview/blocks/chess.png" width="108" alt="Шахматы"> | [**Шахматы**](blockbench/blocks/chess.bbmodel)<br>`/give @s moroz:chess` | [палка + медный слиток + стекло + белый краситель](behavior_pack/recipes/moroz_chess.json) | 1 | 0 |

<a name="snowstreet"></a>

## Зимняя улица

`/function moroz/snowstreet` · [К наборам](#festival)

Ящик открывает почту. У кормушки послушайте птиц, а на снежном ангеле получите плавное падение на 8 секунд.

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/street_arch.png" width="108" alt="Светящаяся арка"> | [**Светящаяся арка**](blockbench/blocks/street_arch.bbmodel)<br>`/give @s moroz:street_arch` | [палка + нить + факел + фиолетовый краситель](behavior_pack/recipes/moroz_street_arch.json) | 1 | 13 |
| <img src="preview/blocks/fairy_lights.png" width="108" alt="Электрогирлянда «Радуга»"> | [**Электрогирлянда «Радуга»**](blockbench/blocks/fairy_lights.bbmodel)<br>`/give @s moroz:fairy_lights` | [палка + нить + факел + жёлтый краситель](behavior_pack/recipes/moroz_fairy_lights.json) | 1 | 14 |
| <img src="preview/blocks/icicles.png" width="108" alt="Хрустальные сосульки"> | [**Хрустальные сосульки**](blockbench/blocks/icicles.bbmodel)<br>`/give @s moroz:icicles` | [палка + нить + факел + голубой краситель](behavior_pack/recipes/moroz_icicles.json) | 1 | 5 |
| <img src="preview/blocks/snow_angel.png" width="108" alt="Снежный ангел"> | [**Снежный ангел**](blockbench/blocks/snow_angel.bbmodel)<br>`/give @s moroz:snow_angel` | [палка + нить + факел + бирюзовый краситель](behavior_pack/recipes/moroz_snow_angel.json) | 1 | 0 |
| <img src="preview/blocks/winter_feeder.png" width="108" alt="Кормушка со снегирём"> | [**Кормушка со снегирём**](blockbench/blocks/winter_feeder.bbmodel)<br>`/give @s moroz:winter_feeder` | [палка + нить + факел + розовый краситель](behavior_pack/recipes/moroz_winter_feeder.json) | 1 | 0 |
| <img src="preview/blocks/snow_lamp.png" width="108" alt="Фонарь со снегопадом"> | [**Фонарь со снегопадом**](blockbench/blocks/snow_lamp.bbmodel)<br>`/give @s moroz:snow_lamp` | [палка + нить + факел + оранжевый краситель](behavior_pack/recipes/moroz_snow_lamp.json) | 1 | 14 |
| <img src="preview/blocks/parcel_box.png" width="108" alt="Ящик для писем"> | [**Ящик для писем**](blockbench/blocks/parcel_box.bbmodel)<br>`/give @s moroz:parcel_box` | [палка + нить + факел + белый краситель](behavior_pack/recipes/moroz_parcel_box.json) | 1 | 0 |
| <img src="preview/blocks/snow_gate.png" width="108" alt="Заснеженные ворота"> | [**Заснеженные ворота**](blockbench/blocks/snow_gate.bbmodel)<br>`/give @s moroz:snow_gate` | [палка + нить + факел + красный краситель](behavior_pack/recipes/moroz_snow_gate.json) | 1 | 5 |
| <img src="preview/blocks/yard_clock.png" width="108" alt="Часы на столбе"> | [**Часы на столбе**](blockbench/blocks/yard_clock.bbmodel)<br>`/give @s moroz:yard_clock` | [палка + нить + факел + синий краситель](behavior_pack/recipes/moroz_yard_clock.json) | 1 | 8 |
| <img src="preview/blocks/bird_table.png" width="108" alt="Столик для птиц"> | [**Столик для птиц**](blockbench/blocks/bird_table.bbmodel)<br>`/give @s moroz:bird_table` | [палка + нить + факел + зелёный краситель](behavior_pack/recipes/moroz_bird_table.json) | 1 | 0 |

<a name="workshop"></a>

## Игрушечная мастерская

`/function moroz/workshop` · [К наборам](#festival)

Нажмите на игрушечный паровозик, чтобы открыть меню транспорта. Плюшевый медведь ведёт в лавку.

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/toy_train.png" width="108" alt="Заводной паровозик"> | [**Заводной паровозик**](blockbench/blocks/toy_train.bbmodel)<br>`/give @s moroz:toy_train` | [палка + нить + комок глины + бирюзовый краситель](behavior_pack/recipes/moroz_toy_train.json) | 1 | 4 |
| <img src="preview/blocks/plush_bear.png" width="108" alt="Плюшевый мишка"> | [**Плюшевый мишка**](blockbench/blocks/plush_bear.bbmodel)<br>`/give @s moroz:plush_bear` | [палка + нить + комок глины + розовый краситель](behavior_pack/recipes/moroz_plush_bear.json) | 1 | 0 |
| <img src="preview/blocks/bauble_box.png" width="108" alt="Коробка ёлочных игрушек"> | [**Коробка ёлочных игрушек**](blockbench/blocks/bauble_box.bbmodel)<br>`/give @s moroz:bauble_box` | [палка + нить + комок глины + оранжевый краситель](behavior_pack/recipes/moroz_bauble_box.json) | 1 | 0 |
| <img src="preview/blocks/toy_drum.png" width="108" alt="Игрушечный барабан"> | [**Игрушечный барабан**](blockbench/blocks/toy_drum.bbmodel)<br>`/give @s moroz:toy_drum` | [палка + нить + комок глины + белый краситель](behavior_pack/recipes/moroz_toy_drum.json) | 1 | 0 |
| <img src="preview/blocks/tin_soldier.png" width="108" alt="Оловянный солдатик"> | [**Оловянный солдатик**](blockbench/blocks/tin_soldier.bbmodel)<br>`/give @s moroz:tin_soldier` | [палка + нить + комок глины + красный краситель](behavior_pack/recipes/moroz_tin_soldier.json) | 1 | 0 |
| <img src="preview/blocks/doll_bunny.png" width="108" alt="Плюшевая зайка"> | [**Плюшевая зайка**](blockbench/blocks/doll_bunny.bbmodel)<br>`/give @s moroz:doll_bunny` | [палка + нить + комок глины + синий краситель](behavior_pack/recipes/moroz_doll_bunny.json) | 1 | 0 |
| <img src="preview/blocks/building_cubes.png" width="108" alt="Кубики с буквами"> | [**Кубики с буквами**](blockbench/blocks/building_cubes.bbmodel)<br>`/give @s moroz:building_cubes` | [палка + нить + комок глины + зелёный краситель](behavior_pack/recipes/moroz_building_cubes.json) | 1 | 0 |
| <img src="preview/blocks/nesting_tower.png" width="108" alt="Детская пирамидка"> | [**Детская пирамидка**](blockbench/blocks/nesting_tower.bbmodel)<br>`/give @s moroz:nesting_tower` | [палка + нить + комок глины + фиолетовый краситель](behavior_pack/recipes/moroz_nesting_tower.json) | 1 | 0 |
| <img src="preview/blocks/toy_robot.png" width="108" alt="Заводной робот"> | [**Заводной робот**](blockbench/blocks/toy_robot.bbmodel)<br>`/give @s moroz:toy_robot` | [палка + нить + комок глины + жёлтый краситель](behavior_pack/recipes/moroz_toy_robot.json) | 1 | 5 |
| <img src="preview/blocks/puzzle_cube.png" width="108" alt="Кубик-головоломка"> | [**Кубик-головоломка**](blockbench/blocks/puzzle_cube.bbmodel)<br>`/give @s moroz:puzzle_cube` | [палка + нить + комок глины + голубой краситель](behavior_pack/recipes/moroz_puzzle_cube.json) | 1 | 0 |

<a name="fair"></a>

## Фестиваль

`/function moroz/fair` · [К наборам](#festival)

Поставьте афишу у входа в городок. Она открывает путеводитель. В готовом мире 5.4.1 старт гонки, снежная крепость и кубок победителя открывают [девять игр для одного](FESTIVAL.md#solo).

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/festival_board.png" width="108" alt="Афиша фестиваля"> | [**Афиша фестиваля**](blockbench/blocks/festival_board.bbmodel)<br>`/give @s moroz:festival_board` | [палка + бумага + факел + белый краситель](behavior_pack/recipes/moroz_festival_board.json) | 1 | 11 |
| <img src="preview/blocks/gift_exchange.png" width="108" alt="Обмен подарками"> | [**Обмен подарками**](blockbench/blocks/gift_exchange.bbmodel)<br>`/give @s moroz:gift_exchange` | [палка + бумага + факел + красный краситель](behavior_pack/recipes/moroz_gift_exchange.json) | 1 | 4 |
| <img src="preview/blocks/race_start.png" width="108" alt="Старт гонки"> | [**Старт гонки**](blockbench/blocks/race_start.bbmodel)<br>`/give @s moroz:race_start` | [палка + бумага + факел + синий краситель](behavior_pack/recipes/moroz_race_start.json) | 1 | 10 |
| <img src="preview/blocks/snow_fort.png" width="108" alt="Снежная крепость"> | [**Снежная крепость**](blockbench/blocks/snow_fort.bbmodel)<br>`/give @s moroz:snow_fort` | [палка + бумага + факел + зелёный краситель](behavior_pack/recipes/moroz_snow_fort.json) | 1 | 0 |
| <img src="preview/blocks/tree_stand.png" width="108" alt="Стойка с украшениями"> | [**Стойка с украшениями**](blockbench/blocks/tree_stand.bbmodel)<br>`/give @s moroz:tree_stand` | [палка + бумага + факел + фиолетовый краситель](behavior_pack/recipes/moroz_tree_stand.json) | 1 | 6 |
| <img src="preview/blocks/market_sign.png" width="108" alt="Вывеска ярмарки"> | [**Вывеска ярмарки**](blockbench/blocks/market_sign.bbmodel)<br>`/give @s moroz:market_sign` | [палка + бумага + факел + жёлтый краситель](behavior_pack/recipes/moroz_market_sign.json) | 1 | 7 |
| <img src="preview/blocks/firework_rack.png" width="108" alt="Стойка с ракетами"> | [**Стойка с ракетами**](blockbench/blocks/firework_rack.bbmodel)<br>`/give @s moroz:firework_rack` | [палка + бумага + факел + голубой краситель](behavior_pack/recipes/moroz_firework_rack.json) | 1 | 0 |
| <img src="preview/blocks/lantern_stand.png" width="108" alt="Небесные фонарики"> | [**Небесные фонарики**](blockbench/blocks/lantern_stand.bbmodel)<br>`/give @s moroz:lantern_stand` | [палка + бумага + факел + бирюзовый краситель](behavior_pack/recipes/moroz_lantern_stand.json) | 1 | 13 |
| <img src="preview/blocks/prize_cup.png" width="108" alt="Кубок победителя"> | [**Кубок победителя**](blockbench/blocks/prize_cup.bbmodel)<br>`/give @s moroz:prize_cup` | [палка + бумага + факел + розовый краситель](behavior_pack/recipes/moroz_prize_cup.json) | 1 | 6 |
| <img src="preview/blocks/festival_ticket.png" width="108" alt="Билеты на праздник"> | [**Билеты на праздник**](blockbench/blocks/festival_ticket.bbmodel)<br>`/give @s moroz:festival_ticket` | [палка + бумага + факел + оранжевый краситель](behavior_pack/recipes/moroz_festival_ticket.json) | 1 | 0 |

<a name="steam"></a>

## Русская баня

`/function moroz/steam` · [К наборам](#festival)

Сядьте на полок или поддайте пару у каменки. Баня даёт регенерацию на 8 секунд.

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/bath_stove.png" width="108" alt="Каменка"> | [**Каменка**](blockbench/blocks/bath_stove.bbmodel)<br>`/give @s moroz:bath_stove` | [миска + палка + кирпич + зелёный краситель](behavior_pack/recipes/moroz_bath_stove.json) | 1 | 8 |
| <img src="preview/blocks/steam_tub.png" width="108" alt="Дубовая купель"> | [**Дубовая купель**](blockbench/blocks/steam_tub.bbmodel)<br>`/give @s moroz:steam_tub` | [миска + палка + кирпич + фиолетовый краситель](behavior_pack/recipes/moroz_steam_tub.json) | 1 | 0 |
| <img src="preview/blocks/bath_broom.png" width="108" alt="Берёзовый веник"> | [**Берёзовый веник**](blockbench/blocks/bath_broom.bbmodel)<br>`/give @s moroz:bath_broom` | [миска + палка + кирпич + жёлтый краситель](behavior_pack/recipes/moroz_bath_broom.json) | 1 | 0 |
| <img src="preview/blocks/towel_rack.png" width="108" alt="Стойка с полотенцами"> | [**Стойка с полотенцами**](blockbench/blocks/towel_rack.bbmodel)<br>`/give @s moroz:towel_rack` | [миска + палка + кирпич + голубой краситель](behavior_pack/recipes/moroz_towel_rack.json) | 1 | 0 |
| <img src="preview/blocks/wash_basin.png" width="108" alt="Медный таз"> | [**Медный таз**](blockbench/blocks/wash_basin.bbmodel)<br>`/give @s moroz:wash_basin` | [миска + палка + кирпич + бирюзовый краситель](behavior_pack/recipes/moroz_wash_basin.json) | 1 | 0 |
| <img src="preview/blocks/bath_bench.png" width="108" alt="Банный полок"> | [**Банный полок**](blockbench/blocks/bath_bench.bbmodel)<br>`/give @s moroz:bath_bench` | [миска + палка + кирпич + розовый краситель](behavior_pack/recipes/moroz_bath_bench.json) | 1 | 0 |
| <img src="preview/blocks/steam_bucket.png" width="108" alt="Запарник с ковшиком"> | [**Запарник с ковшиком**](blockbench/blocks/steam_bucket.bbmodel)<br>`/give @s moroz:steam_bucket` | [миска + палка + кирпич + оранжевый краситель](behavior_pack/recipes/moroz_steam_bucket.json) | 1 | 0 |
| <img src="preview/blocks/birch_shelf.png" width="108" alt="Полочка из берёзы"> | [**Полочка из берёзы**](blockbench/blocks/birch_shelf.bbmodel)<br>`/give @s moroz:birch_shelf` | [миска + палка + кирпич + белый краситель](behavior_pack/recipes/moroz_birch_shelf.json) | 1 | 0 |
| <img src="preview/blocks/felt_hat.png" width="108" alt="Банная шапка"> | [**Банная шапка**](blockbench/blocks/felt_hat.bbmodel)<br>`/give @s moroz:felt_hat` | [миска + палка + кирпич + красный краситель](behavior_pack/recipes/moroz_felt_hat.json) | 1 | 0 |
| <img src="preview/blocks/bath_screen.png" width="108" alt="Ширма из липы"> | [**Ширма из липы**](blockbench/blocks/bath_screen.bbmodel)<br>`/give @s moroz:bath_screen` | [миска + палка + кирпич + синий краситель](behavior_pack/recipes/moroz_bath_screen.json) | 1 | 0 |

<a name="bakery"></a>

## Пряничная фабрика

`/function moroz/bakery` · [К наборам](#festival)

Испеките тульский пряник на прессе, затем отнесите его к упаковочному столу. Взамен получите подарок и три снежинки.

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/ginger_press.png" width="108" alt="Печатная доска для пряника"> | [**Печатная доска для пряника**](blockbench/blocks/ginger_press.bbmodel)<br>`/give @s moroz:ginger_press` | [пшеница + кирпич + сахар + голубой краситель](behavior_pack/recipes/moroz_ginger_press.json) | 1 | 0 |
| <img src="preview/blocks/flour_sack.png" width="108" alt="Мешок с мукой"> | [**Мешок с мукой**](blockbench/blocks/flour_sack.bbmodel)<br>`/give @s moroz:flour_sack` | [пшеница + кирпич + сахар + бирюзовый краситель](behavior_pack/recipes/moroz_flour_sack.json) | 1 | 0 |
| <img src="preview/blocks/mixing_bowl.png" width="108" alt="Миска с тестом"> | [**Миска с тестом**](blockbench/blocks/mixing_bowl.bbmodel)<br>`/give @s moroz:mixing_bowl` | [пшеница + кирпич + сахар + розовый краситель](behavior_pack/recipes/moroz_mixing_bowl.json) | 1 | 0 |
| <img src="preview/blocks/rolling_pin.png" width="108" alt="Скалка для выпечки"> | [**Скалка для выпечки**](blockbench/blocks/rolling_pin.bbmodel)<br>`/give @s moroz:rolling_pin` | [пшеница + кирпич + сахар + оранжевый краситель](behavior_pack/recipes/moroz_rolling_pin.json) | 1 | 0 |
| <img src="preview/blocks/dough_tray.png" width="108" alt="Противень с тестом"> | [**Противень с тестом**](blockbench/blocks/dough_tray.bbmodel)<br>`/give @s moroz:dough_tray` | [пшеница + кирпич + сахар + белый краситель](behavior_pack/recipes/moroz_dough_tray.json) | 1 | 0 |
| <img src="preview/blocks/candy_jar.png" width="108" alt="Банка с леденцами"> | [**Банка с леденцами**](blockbench/blocks/candy_jar.bbmodel)<br>`/give @s moroz:candy_jar` | [пшеница + кирпич + сахар + красный краситель](behavior_pack/recipes/moroz_candy_jar.json) | 1 | 0 |
| <img src="preview/blocks/icing_pot.png" width="108" alt="Глазурь для пряников"> | [**Глазурь для пряников**](blockbench/blocks/icing_pot.bbmodel)<br>`/give @s moroz:icing_pot` | [пшеница + кирпич + сахар + синий краситель](behavior_pack/recipes/moroz_icing_pot.json) | 1 | 0 |
| <img src="preview/blocks/packing_desk.png" width="108" alt="Упаковочный стол"> | [**Упаковочный стол**](blockbench/blocks/packing_desk.bbmodel)<br>`/give @s moroz:packing_desk` | [пшеница + кирпич + сахар + зелёный краситель](behavior_pack/recipes/moroz_packing_desk.json) | 1 | 0 |
| <img src="preview/blocks/cake_case.png" width="108" alt="Витрина с тортами"> | [**Витрина с тортами**](blockbench/blocks/cake_case.bbmodel)<br>`/give @s moroz:cake_case` | [пшеница + кирпич + сахар + фиолетовый краситель](behavior_pack/recipes/moroz_cake_case.json) | 1 | 5 |
| <img src="preview/blocks/bread_rack.png" width="108" alt="Стеллаж с хлебом"> | [**Стеллаж с хлебом**](blockbench/blocks/bread_rack.bbmodel)<br>`/give @s moroz:bread_rack` | [пшеница + кирпич + сахар + жёлтый краситель](behavior_pack/recipes/moroz_bread_rack.json) | 1 | 0 |

<a name="postal"></a>

## Почтовый двор

`/function moroz/postal` · [К наборам](#festival)

Начните за письменным столом. Меню почты открывается также у сумки и стойки с открытками.

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/letter_desk.png" width="108" alt="Письменный стол"> | [**Письменный стол**](blockbench/blocks/letter_desk.bbmodel)<br>`/give @s moroz:letter_desk` | [палка + перо + бумага + оранжевый краситель](behavior_pack/recipes/moroz_letter_desk.json) | 1 | 0 |
| <img src="preview/blocks/quill_ink.png" width="108" alt="Перо и чернильница"> | [**Перо и чернильница**](blockbench/blocks/quill_ink.bbmodel)<br>`/give @s moroz:quill_ink` | [палка + перо + бумага + белый краситель](behavior_pack/recipes/moroz_quill_ink.json) | 1 | 0 |
| <img src="preview/blocks/wax_seal.png" width="108" alt="Печать с сургучом"> | [**Печать с сургучом**](blockbench/blocks/wax_seal.bbmodel)<br>`/give @s moroz:wax_seal` | [палка + перо + бумага + красный краситель](behavior_pack/recipes/moroz_wax_seal.json) | 1 | 0 |
| <img src="preview/blocks/letter_stack.png" width="108" alt="Стопка писем"> | [**Стопка писем**](blockbench/blocks/letter_stack.bbmodel)<br>`/give @s moroz:letter_stack` | [палка + перо + бумага + синий краситель](behavior_pack/recipes/moroz_letter_stack.json) | 1 | 0 |
| <img src="preview/blocks/parcel_scale.png" width="108" alt="Почтовые весы"> | [**Почтовые весы**](blockbench/blocks/parcel_scale.bbmodel)<br>`/give @s moroz:parcel_scale` | [палка + перо + бумага + зелёный краситель](behavior_pack/recipes/moroz_parcel_scale.json) | 1 | 0 |
| <img src="preview/blocks/parcel_pile.png" width="108" alt="Посылки с бечёвкой"> | [**Посылки с бечёвкой**](blockbench/blocks/parcel_pile.bbmodel)<br>`/give @s moroz:parcel_pile` | [палка + перо + бумага + фиолетовый краситель](behavior_pack/recipes/moroz_parcel_pile.json) | 1 | 0 |
| <img src="preview/blocks/postcard_rack.png" width="108" alt="Стойка открыток"> | [**Стойка открыток**](blockbench/blocks/postcard_rack.bbmodel)<br>`/give @s moroz:postcard_rack` | [палка + перо + бумага + жёлтый краситель](behavior_pack/recipes/moroz_postcard_rack.json) | 1 | 0 |
| <img src="preview/blocks/sorting_shelf.png" width="108" alt="Сортировочный шкаф"> | [**Сортировочный шкаф**](blockbench/blocks/sorting_shelf.bbmodel)<br>`/give @s moroz:sorting_shelf` | [палка + перо + бумага + голубой краситель](behavior_pack/recipes/moroz_sorting_shelf.json) | 1 | 0 |
| <img src="preview/blocks/post_horn.png" width="108" alt="Почтовый рожок"> | [**Почтовый рожок**](blockbench/blocks/post_horn.bbmodel)<br>`/give @s moroz:post_horn` | [палка + перо + бумага + бирюзовый краситель](behavior_pack/recipes/moroz_post_horn.json) | 1 | 0 |
| <img src="preview/blocks/mailbag.png" width="108" alt="Сумка почтальона"> | [**Сумка почтальона**](blockbench/blocks/mailbag.bbmodel)<br>`/give @s moroz:mailbag` | [палка + перо + бумага + розовый краситель](behavior_pack/recipes/moroz_mailbag.json) | 1 | 0 |

<a name="railway"></a>

## Вокзал

`/function moroz/railway` · [К наборам](#festival)

Для посадки на поезд в «Зимнем посаде» нажмите на остановку. Зимние рельсы служат декором. Команда набора выдаёт сразу восемь секций.

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/train_stop.png" width="108" alt="Вокзальный указатель"> | [**Вокзальный указатель**](blockbench/blocks/train_stop.bbmodel)<br>`/give @s moroz:train_stop` | [палка + кусочек железа + кирпич + синий краситель](behavior_pack/recipes/moroz_train_stop.json) | 1 | 9 |
| <img src="preview/blocks/luggage_stack.png" width="108" alt="Чемоданы на перроне"> | [**Чемоданы на перроне**](blockbench/blocks/luggage_stack.bbmodel)<br>`/give @s moroz:luggage_stack` | [палка + кусочек железа + кирпич + зелёный краситель](behavior_pack/recipes/moroz_luggage_stack.json) | 1 | 0 |
| <img src="preview/blocks/rail_signal.png" width="108" alt="Семафор"> | [**Семафор**](blockbench/blocks/rail_signal.bbmodel)<br>`/give @s moroz:rail_signal` | [палка + кусочек железа + кирпич + фиолетовый краситель](behavior_pack/recipes/moroz_rail_signal.json) | 1 | 12 |
| <img src="preview/blocks/station_clock.png" width="108" alt="Вокзальные часы"> | [**Вокзальные часы**](blockbench/blocks/station_clock.bbmodel)<br>`/give @s moroz:station_clock` | [палка + кусочек железа + кирпич + жёлтый краситель](behavior_pack/recipes/moroz_station_clock.json) | 1 | 11 |
| <img src="preview/blocks/railway_bell.png" width="108" alt="Станционный колокол"> | [**Станционный колокол**](blockbench/blocks/railway_bell.bbmodel)<br>`/give @s moroz:railway_bell` | [палка + кусочек железа + кирпич + голубой краситель](behavior_pack/recipes/moroz_railway_bell.json) | 1 | 2 |
| <img src="preview/blocks/station_seat.png" width="108" alt="Вокзальная скамья"> | [**Вокзальная скамья**](blockbench/blocks/station_seat.bbmodel)<br>`/give @s moroz:station_seat` | [палка + кусочек железа + кирпич + бирюзовый краситель](behavior_pack/recipes/moroz_station_seat.json) | 1 | 0 |
| <img src="preview/blocks/coal_bunker.png" width="108" alt="Ящик с углём"> | [**Ящик с углём**](blockbench/blocks/coal_bunker.bbmodel)<br>`/give @s moroz:coal_bunker` | [палка + кусочек железа + кирпич + розовый краситель](behavior_pack/recipes/moroz_coal_bunker.json) | 1 | 0 |
| <img src="preview/blocks/train_rail.png" width="108" alt="Зимние рельсы"> | [**Зимние рельсы**](blockbench/blocks/train_rail.bbmodel)<br>`/give @s moroz:train_rail` | [палка + кусочек железа + кирпич + оранжевый краситель](behavior_pack/recipes/moroz_train_rail.json) | 8 | 0 |
| <img src="preview/blocks/rail_buffer.png" width="108" alt="Путевой упор"> | [**Путевой упор**](blockbench/blocks/rail_buffer.bbmodel)<br>`/give @s moroz:rail_buffer` | [палка + кусочек железа + кирпич + белый краситель](behavior_pack/recipes/moroz_rail_buffer.json) | 1 | 4 |
| <img src="preview/blocks/conductor_cap.png" width="108" alt="Фуражка проводника"> | [**Фуражка проводника**](blockbench/blocks/conductor_cap.bbmodel)<br>`/give @s moroz:conductor_cap` | [палка + кусочек железа + кирпич + красный краситель](behavior_pack/recipes/moroz_conductor_cap.json) | 1 | 0 |

<a name="tearoom"></a>

## Чайная

`/function moroz/tearoom` · [К наборам](#festival)

Меню на столе, чайник и стойка открывают [чайную с 15 угощениями](FOOD.md).

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/tea_counter.png" width="108" alt="Стойка чайной"> | [**Стойка чайной**](blockbench/blocks/tea_counter.bbmodel)<br>`/give @s moroz:tea_counter` | [миска + палка + комок глины + жёлтый краситель](behavior_pack/recipes/moroz_tea_counter.json) | 1 | 0 |
| <img src="preview/blocks/cafe_chair.png" width="108" alt="Стул в чайной"> | [**Стул в чайной**](blockbench/blocks/cafe_chair.bbmodel)<br>`/give @s moroz:cafe_chair` | [миска + палка + комок глины + голубой краситель](behavior_pack/recipes/moroz_cafe_chair.json) | 1 | 0 |
| <img src="preview/blocks/tea_kettle.png" width="108" alt="Заварочный чайник"> | [**Заварочный чайник**](blockbench/blocks/tea_kettle.bbmodel)<br>`/give @s moroz:tea_kettle` | [миска + палка + комок глины + бирюзовый краситель](behavior_pack/recipes/moroz_tea_kettle.json) | 1 | 0 |
| <img src="preview/blocks/tea_tower.png" width="108" alt="Этажерка со сладостями"> | [**Этажерка со сладостями**](blockbench/blocks/tea_tower.bbmodel)<br>`/give @s moroz:tea_tower` | [миска + палка + комок глины + розовый краситель](behavior_pack/recipes/moroz_tea_tower.json) | 1 | 0 |
| <img src="preview/blocks/amber_tea.png" width="108" alt="Чашка с янтарным чаем"> | [**Чашка с янтарным чаем**](blockbench/blocks/amber_tea.bbmodel)<br>`/give @s moroz:amber_tea` | [миска + палка + комок глины + оранжевый краситель](behavior_pack/recipes/moroz_amber_tea.json) | 1 | 0 |
| <img src="preview/blocks/tea_glass.png" width="108" alt="Чай в подстаканнике"> | [**Чай в подстаканнике**](blockbench/blocks/tea_glass.bbmodel)<br>`/give @s moroz:tea_glass` | [миска + палка + комок глины + белый краситель](behavior_pack/recipes/moroz_tea_glass.json) | 1 | 0 |
| <img src="preview/blocks/snack_plate.png" width="108" alt="Тарелка с сушками"> | [**Тарелка с сушками**](blockbench/blocks/snack_plate.bbmodel)<br>`/give @s moroz:snack_plate` | [миска + палка + комок глины + красный краситель](behavior_pack/recipes/moroz_snack_plate.json) | 1 | 0 |
| <img src="preview/blocks/jam_jar.png" width="108" alt="Малиновое варенье"> | [**Малиновое варенье**](blockbench/blocks/jam_jar.bbmodel)<br>`/give @s moroz:jam_jar` | [миска + палка + комок глины + синий краситель](behavior_pack/recipes/moroz_jam_jar.json) | 1 | 0 |
| <img src="preview/blocks/sugar_cube_jar.png" width="108" alt="Сахарница"> | [**Сахарница**](blockbench/blocks/sugar_cube_jar.bbmodel)<br>`/give @s moroz:sugar_cube_jar` | [миска + палка + комок глины + зелёный краситель](behavior_pack/recipes/moroz_sugar_cube_jar.json) | 1 | 0 |
| <img src="preview/blocks/table_menu.png" width="108" alt="Меню чайной"> | [**Меню чайной**](blockbench/blocks/table_menu.bbmodel)<br>`/give @s moroz:table_menu` | [миска + палка + комок глины + фиолетовый краситель](behavior_pack/recipes/moroz_table_menu.json) | 1 | 0 |

<a name="circus"></a>

## Цирк

`/function moroz/circus` · [К наборам](#festival)

У кукольной сцены, барабана или циркового мяча можно сыграть в игру на память.

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/striped_drum.png" width="108" alt="Тумба артиста"> | [**Тумба артиста**](blockbench/blocks/striped_drum.bbmodel)<br>`/give @s moroz:striped_drum` | [палка + бумага + нить + розовый краситель](behavior_pack/recipes/moroz_striped_drum.json) | 1 | 0 |
| <img src="preview/blocks/circus_ball.png" width="108" alt="Цирковой мяч"> | [**Цирковой мяч**](blockbench/blocks/circus_ball.bbmodel)<br>`/give @s moroz:circus_ball` | [палка + бумага + нить + оранжевый краситель](behavior_pack/recipes/moroz_circus_ball.json) | 1 | 0 |
| <img src="preview/blocks/juggling_clubs.png" width="108" alt="Булавы жонглёра"> | [**Булавы жонглёра**](blockbench/blocks/juggling_clubs.bbmodel)<br>`/give @s moroz:juggling_clubs` | [палка + бумага + нить + белый краситель](behavior_pack/recipes/moroz_juggling_clubs.json) | 1 | 0 |
| <img src="preview/blocks/magician_hat.png" width="108" alt="Цилиндр фокусника"> | [**Цилиндр фокусника**](blockbench/blocks/magician_hat.bbmodel)<br>`/give @s moroz:magician_hat` | [палка + бумага + нить + красный краситель](behavior_pack/recipes/moroz_magician_hat.json) | 1 | 4 |
| <img src="preview/blocks/circus_hoop.png" width="108" alt="Огненный обруч"> | [**Огненный обруч**](blockbench/blocks/circus_hoop.bbmodel)<br>`/give @s moroz:circus_hoop` | [палка + бумага + нить + синий краситель](behavior_pack/recipes/moroz_circus_hoop.json) | 1 | 14 |
| <img src="preview/blocks/puppet_stage.png" width="108" alt="Кукольный театр"> | [**Кукольный театр**](blockbench/blocks/puppet_stage.bbmodel)<br>`/give @s moroz:puppet_stage` | [палка + бумага + нить + зелёный краситель](behavior_pack/recipes/moroz_puppet_stage.json) | 1 | 6 |
| <img src="preview/blocks/circus_banner.png" width="108" alt="Цирковой штандарт"> | [**Цирковой штандарт**](blockbench/blocks/circus_banner.bbmodel)<br>`/give @s moroz:circus_banner` | [палка + бумага + нить + фиолетовый краситель](behavior_pack/recipes/moroz_circus_banner.json) | 1 | 0 |
| <img src="preview/blocks/ticket_counter.png" width="108" alt="Билетная касса"> | [**Билетная касса**](blockbench/blocks/ticket_counter.bbmodel)<br>`/give @s moroz:ticket_counter` | [палка + бумага + нить + жёлтый краситель](behavior_pack/recipes/moroz_ticket_counter.json) | 1 | 8 |
| <img src="preview/blocks/clown_plush.png" width="108" alt="Кукла-клоун"> | [**Кукла-клоун**](blockbench/blocks/clown_plush.bbmodel)<br>`/give @s moroz:clown_plush` | [палка + бумага + нить + голубой краситель](behavior_pack/recipes/moroz_clown_plush.json) | 1 | 0 |
| <img src="preview/blocks/circus_spot.png" width="108" alt="Цирковой прожектор"> | [**Цирковой прожектор**](blockbench/blocks/circus_spot.bbmodel)<br>`/give @s moroz:circus_spot` | [палка + бумага + нить + бирюзовый краситель](behavior_pack/recipes/moroz_circus_spot.json) | 1 | 14 |

<a name="mystic"></a>

## У Бабы-яги

`/function moroz/mystic` · [К наборам](#festival)

Начните с книги загадок. Для зелья у котла приготовьте сладкие ягоды и сахар.

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/magic_cauldron.png" width="108" alt="Колдовской котёл"> | [**Колдовской котёл**](blockbench/blocks/magic_cauldron.bbmodel)<br>`/give @s moroz:magic_cauldron` | [миска + стекло + перо + красный краситель](behavior_pack/recipes/moroz_magic_cauldron.json) | 1 | 10 |
| <img src="preview/blocks/broomstick.png" width="108" alt="Летающая метла"> | [**Летающая метла**](blockbench/blocks/broomstick.bbmodel)<br>`/give @s moroz:broomstick` | [миска + стекло + перо + синий краситель](behavior_pack/recipes/moroz_broomstick.json) | 1 | 0 |
| <img src="preview/blocks/potion_red.png" width="108" alt="Алое зелье"> | [**Алое зелье**](blockbench/blocks/potion_red.bbmodel)<br>`/give @s moroz:potion_red` | [миска + стекло + перо + зелёный краситель](behavior_pack/recipes/moroz_potion_red.json) | 1 | 6 |
| <img src="preview/blocks/potion_green.png" width="108" alt="Изумрудное зелье"> | [**Изумрудное зелье**](blockbench/blocks/potion_green.bbmodel)<br>`/give @s moroz:potion_green` | [миска + стекло + перо + фиолетовый краситель](behavior_pack/recipes/moroz_potion_green.json) | 1 | 6 |
| <img src="preview/blocks/potion_blue.png" width="108" alt="Лазурное зелье"> | [**Лазурное зелье**](blockbench/blocks/potion_blue.bbmodel)<br>`/give @s moroz:potion_blue` | [миска + стекло + перо + жёлтый краситель](behavior_pack/recipes/moroz_potion_blue.json) | 1 | 6 |
| <img src="preview/blocks/riddle_book.png" width="108" alt="Книга загадок"> | [**Книга загадок**](blockbench/blocks/riddle_book.bbmodel)<br>`/give @s moroz:riddle_book` | [миска + стекло + перо + голубой краситель](behavior_pack/recipes/moroz_riddle_book.json) | 1 | 8 |
| <img src="preview/blocks/raven_perch.png" width="108" alt="Ворон на жерди"> | [**Ворон на жерди**](blockbench/blocks/raven_perch.bbmodel)<br>`/give @s moroz:raven_perch` | [миска + стекло + перо + бирюзовый краситель](behavior_pack/recipes/moroz_raven_perch.json) | 1 | 0 |
| <img src="preview/blocks/mortar_pestle.png" width="108" alt="Ступа и пест"> | [**Ступа и пест**](blockbench/blocks/mortar_pestle.bbmodel)<br>`/give @s moroz:mortar_pestle` | [миска + стекло + перо + розовый краситель](behavior_pack/recipes/moroz_mortar_pestle.json) | 1 | 0 |
| <img src="preview/blocks/crystal_orb.png" width="108" alt="Магический шар"> | [**Магический шар**](blockbench/blocks/crystal_orb.bbmodel)<br>`/give @s moroz:crystal_orb` | [миска + стекло + перо + оранжевый краситель](behavior_pack/recipes/moroz_crystal_orb.json) | 1 | 11 |
| <img src="preview/blocks/spell_shelf.png" width="108" alt="Шкаф колдуньи"> | [**Шкаф колдуньи**](blockbench/blocks/spell_shelf.bbmodel)<br>`/give @s moroz:spell_shelf` | [миска + стекло + перо + белый краситель](behavior_pack/recipes/moroz_spell_shelf.json) | 1 | 4 |

<a name="skywatch"></a>

## Обсерватория

`/function moroz/skywatch` · [К наборам](#festival)

В «Зимнем посаде» 5.4.1 нажмите на телескоп с 19:00 до 05:00 и посмотрите на север чуть выше горизонта. Сияние видно даже между событиями. Днём Ася подскажет часы наблюдения. Телескоп больше не даёт ночное зрение. Отметка за посещение засчитывается в любое время.

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/telescope.png" width="108" alt="Телескоп"> | [**Телескоп**](blockbench/blocks/telescope.bbmodel)<br>`/give @s moroz:telescope` | [палка + стекло + кусочек золота + фиолетовый краситель](behavior_pack/recipes/moroz_telescope.json) | 1 | 0 |
| <img src="preview/blocks/star_map.png" width="108" alt="Карта звёздного неба"> | [**Карта звёздного неба**](blockbench/blocks/star_map.bbmodel)<br>`/give @s moroz:star_map` | [палка + стекло + кусочек золота + жёлтый краситель](behavior_pack/recipes/moroz_star_map.json) | 1 | 8 |
| <img src="preview/blocks/planet_model.png" width="108" alt="Планета с кольцами"> | [**Планета с кольцами**](blockbench/blocks/planet_model.bbmodel)<br>`/give @s moroz:planet_model` | [палка + стекло + кусочек золота + голубой краситель](behavior_pack/recipes/moroz_planet_model.json) | 1 | 6 |
| <img src="preview/blocks/orrery.png" width="108" alt="Модель Солнечной системы"> | [**Модель Солнечной системы**](blockbench/blocks/orrery.bbmodel)<br>`/give @s moroz:orrery` | [палка + стекло + кусочек золота + бирюзовый краситель](behavior_pack/recipes/moroz_orrery.json) | 1 | 9 |
| <img src="preview/blocks/moon_lamp.png" width="108" alt="Лунный светильник"> | [**Лунный светильник**](blockbench/blocks/moon_lamp.bbmodel)<br>`/give @s moroz:moon_lamp` | [палка + стекло + кусочек золота + розовый краситель](behavior_pack/recipes/moroz_moon_lamp.json) | 1 | 13 |
| <img src="preview/blocks/sun_lamp.png" width="108" alt="Солнечный светильник"> | [**Солнечный светильник**](blockbench/blocks/sun_lamp.bbmodel)<br>`/give @s moroz:sun_lamp` | [палка + стекло + кусочек золота + оранжевый краситель](behavior_pack/recipes/moroz_sun_lamp.json) | 1 | 15 |
| <img src="preview/blocks/stardust_vial.png" width="108" alt="Флакон звёздной пыли"> | [**Флакон звёздной пыли**](blockbench/blocks/stardust_vial.bbmodel)<br>`/give @s moroz:stardust_vial` | [палка + стекло + кусочек золота + белый краситель](behavior_pack/recipes/moroz_stardust_vial.json) | 1 | 10 |
| <img src="preview/blocks/meteorite.png" width="108" alt="Осколок метеорита"> | [**Осколок метеорита**](blockbench/blocks/meteorite.bbmodel)<br>`/give @s moroz:meteorite` | [палка + стекло + кусочек золота + красный краситель](behavior_pack/recipes/moroz_meteorite.json) | 1 | 6 |
| <img src="preview/blocks/compass.png" width="108" alt="Компас полярника"> | [**Компас полярника**](blockbench/blocks/compass.bbmodel)<br>`/give @s moroz:compass` | [палка + стекло + кусочек золота + синий краситель](behavior_pack/recipes/moroz_compass.json) | 1 | 0 |
| <img src="preview/blocks/sundial.png" width="108" alt="Солнечные часы"> | [**Солнечные часы**](blockbench/blocks/sundial.bbmodel)<br>`/give @s moroz:sundial` | [палка + стекло + кусочек золота + зелёный краситель](behavior_pack/recipes/moroz_sundial.json) | 1 | 0 |

<a name="palace"></a>

## Ледяной дворец

`/function moroz/palace` · [К наборам](#festival)

На карте начните поиск сокровищ у метки лабиринта. Нажмите на ледяной трон, чтобы сесть.

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/ice_throne.png" width="108" alt="Ледяной трон"> | [**Ледяной трон**](blockbench/blocks/ice_throne.bbmodel)<br>`/give @s moroz:ice_throne` | [стекло + снежок + кусочек золота + бирюзовый краситель](behavior_pack/recipes/moroz_ice_throne.json) | 1 | 6 |
| <img src="preview/blocks/ice_chandelier.png" width="108" alt="Люстра изо льда"> | [**Люстра изо льда**](blockbench/blocks/ice_chandelier.bbmodel)<br>`/give @s moroz:ice_chandelier` | [стекло + снежок + кусочек золота + розовый краситель](behavior_pack/recipes/moroz_ice_chandelier.json) | 1 | 15 |
| <img src="preview/blocks/ice_column.png" width="108" alt="Ледяная колонна"> | [**Ледяная колонна**](blockbench/blocks/ice_column.bbmodel)<br>`/give @s moroz:ice_column` | [стекло + снежок + кусочек золота + оранжевый краситель](behavior_pack/recipes/moroz_ice_column.json) | 1 | 8 |
| <img src="preview/blocks/ice_dragon.png" width="108" alt="Ледяной дракон"> | [**Ледяной дракон**](blockbench/blocks/ice_dragon.bbmodel)<br>`/give @s moroz:ice_dragon` | [стекло + снежок + кусочек золота + белый краситель](behavior_pack/recipes/moroz_ice_dragon.json) | 1 | 8 |
| <img src="preview/blocks/ice_bear.png" width="108" alt="Ледяной медведь"> | [**Ледяной медведь**](blockbench/blocks/ice_bear.bbmodel)<br>`/give @s moroz:ice_bear` | [стекло + снежок + кусочек золота + красный краситель](behavior_pack/recipes/moroz_ice_bear.json) | 1 | 6 |
| <img src="preview/blocks/ice_fish.png" width="108" alt="Ледяная рыбка"> | [**Ледяная рыбка**](blockbench/blocks/ice_fish.bbmodel)<br>`/give @s moroz:ice_fish` | [стекло + снежок + кусочек золота + синий краситель](behavior_pack/recipes/moroz_ice_fish.json) | 1 | 6 |
| <img src="preview/blocks/ice_fox.png" width="108" alt="Ледяная лиса"> | [**Ледяная лиса**](blockbench/blocks/ice_fox.bbmodel)<br>`/give @s moroz:ice_fox` | [стекло + снежок + кусочек золота + зелёный краситель](behavior_pack/recipes/moroz_ice_fox.json) | 1 | 6 |
| <img src="preview/blocks/frozen_crown.png" width="108" alt="Снежная корона"> | [**Снежная корона**](blockbench/blocks/frozen_crown.bbmodel)<br>`/give @s moroz:frozen_crown` | [стекло + снежок + кусочек золота + фиолетовый краситель](behavior_pack/recipes/moroz_frozen_crown.json) | 1 | 11 |
| <img src="preview/blocks/treasure_vault.png" width="108" alt="Сундук сокровищ"> | [**Сундук сокровищ**](blockbench/blocks/treasure_vault.bbmodel)<br>`/give @s moroz:treasure_vault` | [стекло + снежок + кусочек золота + жёлтый краситель](behavior_pack/recipes/moroz_treasure_vault.json) | 1 | 6 |
| <img src="preview/blocks/maze_marker.png" width="108" alt="Маяк лабиринта"> | [**Маяк лабиринта**](blockbench/blocks/maze_marker.bbmodel)<br>`/give @s moroz:maze_marker` | [стекло + снежок + кусочек золота + голубой краситель](behavior_pack/recipes/moroz_maze_marker.json) | 1 | 14 |

<a name="gifts"></a>

## Подарки

`/function moroz/gifts` · [К наборам](#festival)

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/gift_red.png" width="108" alt="Подарок «Алая звезда»"> | [**Подарок «Алая звезда»**](blockbench/blocks/gift_red.bbmodel)<br>`/give @s moroz:gift_red` | [бумага + нить + красный краситель](behavior_pack/recipes/moroz_gift_red.json) | 1 | 0 |
| <img src="preview/blocks/gift_blue.png" width="108" alt="Подарок «Гжель»"> | [**Подарок «Гжель»**](blockbench/blocks/gift_blue.bbmodel)<br>`/give @s moroz:gift_blue` | [бумага + нить + синий краситель](behavior_pack/recipes/moroz_gift_blue.json) | 1 | 0 |
| <img src="preview/blocks/gift_emerald.png" width="108" alt="Подарок «Еловый лес»"> | [**Подарок «Еловый лес»**](blockbench/blocks/gift_emerald.bbmodel)<br>`/give @s moroz:gift_emerald` | [бумага + нить + зелёный краситель](behavior_pack/recipes/moroz_gift_emerald.json) | 1 | 0 |
| <img src="preview/blocks/gift_violet.png" width="108" alt="Подарок «Сиреневый вечер»"> | [**Подарок «Сиреневый вечер»**](blockbench/blocks/gift_violet.bbmodel)<br>`/give @s moroz:gift_violet` | [бумага + нить + фиолетовый краситель](behavior_pack/recipes/moroz_gift_violet.json) | 1 | 0 |
| <img src="preview/blocks/gift_gold.png" width="108" alt="Подарок «Золотая парча»"> | [**Подарок «Золотая парча»**](blockbench/blocks/gift_gold.bbmodel)<br>`/give @s moroz:gift_gold` | [бумага + нить + жёлтый краситель](behavior_pack/recipes/moroz_gift_gold.json) | 1 | 0 |
| <img src="preview/blocks/gift_ice.png" width="108" alt="Подарок «Первый лёд»"> | [**Подарок «Первый лёд»**](blockbench/blocks/gift_ice.bbmodel)<br>`/give @s moroz:gift_ice` | [бумага + нить + голубой краситель](behavior_pack/recipes/moroz_gift_ice.json) | 1 | 6 |
| <img src="preview/blocks/gift_ender.png" width="108" alt="Подарок «Полярное сияние»"> | [**Подарок «Полярное сияние»**](blockbench/blocks/gift_ender.bbmodel)<br>`/give @s moroz:gift_ender` | [бумага + нить + бирюзовый краситель](behavior_pack/recipes/moroz_gift_ender.json) | 1 | 8 |
| <img src="preview/blocks/gift_berry.png" width="108" alt="Подарок «Карамель»"> | [**Подарок «Карамель»**](blockbench/blocks/gift_berry.bbmodel)<br>`/give @s moroz:gift_berry` | [бумага + нить + розовый краситель](behavior_pack/recipes/moroz_gift_berry.json) | 1 | 0 |
| <img src="preview/blocks/gift_tower.png" width="108" alt="Пирамидка подарков"> | [**Пирамидка подарков**](blockbench/blocks/gift_tower.bbmodel)<br>`/give @s moroz:gift_tower` | [бумага + нить + оранжевый краситель](behavior_pack/recipes/moroz_gift_tower.json) | 1 | 0 |
| <img src="preview/blocks/gift_pile.png" width="108" alt="Подарки под ёлку"> | [**Подарки под ёлку**](blockbench/blocks/gift_pile.bbmodel)<br>`/give @s moroz:gift_pile` | [бумага + нить + лаймовый краситель](behavior_pack/recipes/moroz_gift_pile.json) | 1 | 0 |

<a name="lights"></a>

## Светильники

`/function moroz/lights` · [К наборам](#festival)

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/frost_lantern.png" width="108" alt="Морозный фонарь"> | [**Морозный фонарь**](blockbench/blocks/frost_lantern.bbmodel)<br>`/give @s moroz:frost_lantern` | [факел + кусочек железа + голубой краситель](behavior_pack/recipes/moroz_frost_lantern.json) | 1 | 13 |
| <img src="preview/blocks/gilded_lantern.png" width="108" alt="Золотой фонарь"> | [**Золотой фонарь**](blockbench/blocks/gilded_lantern.bbmodel)<br>`/give @s moroz:gilded_lantern` | [факел + кусочек железа + оранжевый краситель](behavior_pack/recipes/moroz_gilded_lantern.json) | 1 | 14 |
| <img src="preview/blocks/candle_wreath.png" width="108" alt="Еловый венок со свечами"> | [**Еловый венок со свечами**](blockbench/blocks/candle_wreath.bbmodel)<br>`/give @s moroz:candle_wreath` | [факел + кусочек железа + лаймовый краситель](behavior_pack/recipes/moroz_candle_wreath.json) | 1 | 12 |
| <img src="preview/blocks/star_lamp.png" width="108" alt="Светильник «Полярная звезда»"> | [**Светильник «Полярная звезда»**](blockbench/blocks/star_lamp.bbmodel)<br>`/give @s moroz:star_lamp` | [факел + кусочек железа + жёлтый краситель](behavior_pack/recipes/moroz_star_lamp.json) | 1 | 15 |
| <img src="preview/blocks/tabletop_fir.png" width="108" alt="Настольная ёлочка"> | [**Настольная ёлочка**](blockbench/blocks/tabletop_fir.bbmodel)<br>`/give @s moroz:tabletop_fir` | [факел + кусочек железа + зелёный краситель](behavior_pack/recipes/moroz_tabletop_fir.json) | 1 | 10 |
| <img src="preview/blocks/snowman_lamp.png" width="108" alt="Снеговик с фонариком"> | [**Снеговик с фонариком**](blockbench/blocks/snowman_lamp.bbmodel)<br>`/give @s moroz:snowman_lamp` | [факел + кусочек железа + белый краситель](behavior_pack/recipes/moroz_snowman_lamp.json) | 1 | 11 |
| <img src="preview/blocks/window_arch.png" width="108" alt="Рождественская горка"> | [**Рождественская горка**](blockbench/blocks/window_arch.bbmodel)<br>`/give @s moroz:window_arch` | [факел + кусочек железа + коричневый краситель](behavior_pack/recipes/moroz_window_arch.json) | 1 | 14 |
| <img src="preview/blocks/winter_house.png" width="108" alt="Заснеженный домик"> | [**Заснеженный домик**](blockbench/blocks/winter_house.bbmodel)<br>`/give @s moroz:winter_house` | [факел + кусочек железа + красный краситель](behavior_pack/recipes/moroz_winter_house.json) | 1 | 12 |
| <img src="preview/blocks/crystal_tree.png" width="108" alt="Хрустальная ель"> | [**Хрустальная ель**](blockbench/blocks/crystal_tree.bbmodel)<br>`/give @s moroz:crystal_tree` | [факел + кусочек железа + бирюзовый краситель](behavior_pack/recipes/moroz_crystal_tree.json) | 1 | 13 |
| <img src="preview/blocks/northern_brazier.png" width="108" alt="Чаша северного огня"> | [**Чаша северного огня**](blockbench/blocks/northern_brazier.bbmodel)<br>`/give @s moroz:northern_brazier` | [факел + кусочек железа + синий краситель](behavior_pack/recipes/moroz_northern_brazier.json) | 1 | 15 |

<a name="feast"></a>

## Праздничный стол и игрушки

`/function moroz/feast` · [К наборам](#festival)

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/samovar.png" width="108" alt="Тульский самовар"> | [**Тульский самовар**](blockbench/blocks/samovar.bbmodel)<br>`/give @s moroz:samovar` | [миска + медный слиток + жёлтый краситель](behavior_pack/recipes/moroz_samovar.json) | 1 | 0 |
| <img src="preview/blocks/tea_tray.png" width="108" alt="Чайный сервиз «Гжель»"> | [**Чайный сервиз «Гжель»**](blockbench/blocks/tea_tray.bbmodel)<br>`/give @s moroz:tea_tray` | [миска + комок глины + синий краситель](behavior_pack/recipes/moroz_tea_tray.json) | 1 | 0 |
| <img src="preview/blocks/mandarins.png" width="108" alt="Ваза с мандаринами"> | [**Ваза с мандаринами**](blockbench/blocks/mandarins.bbmodel)<br>`/give @s moroz:mandarins` | [миска + яблоко + оранжевый краситель](behavior_pack/recipes/moroz_mandarins.json) | 1 | 0 |
| <img src="preview/blocks/gingerbread.png" width="108" alt="Пряничный домик"> | [**Пряничный домик**](blockbench/blocks/gingerbread.bbmodel)<br>`/give @s moroz:gingerbread` | [пшеница + кирпич + коричневый краситель](behavior_pack/recipes/moroz_gingerbread.json) | 1 | 0 |
| <img src="preview/blocks/hot_cocoa.png" width="108" alt="Какао с зефиром"> | [**Какао с зефиром**](blockbench/blocks/hot_cocoa.bbmodel)<br>`/give @s moroz:hot_cocoa` | [миска + какао-бобы + красный краситель](behavior_pack/recipes/moroz_hot_cocoa.json) | 1 | 0 |
| <img src="preview/blocks/holiday_cake.png" width="108" alt="Торт «Зимняя ягода»"> | [**Торт «Зимняя ягода»**](blockbench/blocks/holiday_cake.bbmodel)<br>`/give @s moroz:holiday_cake` | [сахар + пшеница + розовый краситель](behavior_pack/recipes/moroz_holiday_cake.json) | 1 | 0 |
| <img src="preview/blocks/cookies.png" width="108" alt="Блюдо с имбирным печеньем"> | [**Блюдо с имбирным печеньем**](blockbench/blocks/cookies.bbmodel)<br>`/give @s moroz:cookies` | [миска + пшеница + лаймовый краситель](behavior_pack/recipes/moroz_cookies.json) | 1 | 0 |
| <img src="preview/blocks/winter_mail.png" width="108" alt="Почта Деда Мороза"> | [**Почта Деда Мороза**](blockbench/blocks/winter_mail.bbmodel)<br>`/give @s moroz:winter_mail` | [бумага + перо + красный краситель](behavior_pack/recipes/moroz_winter_mail.json) | 1 | 0 |
| <img src="preview/blocks/nutcracker.png" width="108" alt="Деревянный Щелкунчик"> | [**Деревянный Щелкунчик**](blockbench/blocks/nutcracker.bbmodel)<br>`/give @s moroz:nutcracker` | [палка + кусочек золота + чёрный краситель](behavior_pack/recipes/moroz_nutcracker.json) | 1 | 0 |
| <img src="preview/blocks/felt_boots.png" width="108" alt="Расписные валенки"> | [**Расписные валенки**](blockbench/blocks/felt_boots.bbmodel)<br>`/give @s moroz:felt_boots` | [нить + перо + голубой краситель](behavior_pack/recipes/moroz_felt_boots.json) | 1 | 0 |

<a name="walls"></a>

## Настенный декор

`/function moroz/walls` · [К наборам](#festival)

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/wreath.png" width="108" alt="Венок с алым бантом"> | [**Венок с алым бантом**](blockbench/blocks/wreath.bbmodel)<br>`/give @s moroz:wreath` | [палка + нить + зелёный краситель](behavior_pack/recipes/moroz_wreath.json) | 1 | 0 |
| <img src="preview/blocks/ice_star.png" width="108" alt="Ледяная снежинка"> | [**Ледяная снежинка**](blockbench/blocks/ice_star.bbmodel)<br>`/give @s moroz:ice_star` | [палка + нить + голубой краситель](behavior_pack/recipes/moroz_ice_star.json) | 1 | 10 |
| <img src="preview/blocks/stockings.png" width="108" alt="Пара носков для подарков"> | [**Пара носков для подарков**](blockbench/blocks/stockings.bbmodel)<br>`/give @s moroz:stockings` | [палка + нить + красный краситель](behavior_pack/recipes/moroz_stockings.json) | 1 | 0 |
| <img src="preview/blocks/bells.png" width="108" alt="Золотые бубенцы"> | [**Золотые бубенцы**](blockbench/blocks/bells.bbmodel)<br>`/give @s moroz:bells` | [палка + нить + жёлтый краситель](behavior_pack/recipes/moroz_bells.json) | 1 | 0 |
| <img src="preview/blocks/pine_swags.png" width="108" alt="Хвойная гирлянда"> | [**Хвойная гирлянда**](blockbench/blocks/pine_swags.bbmodel)<br>`/give @s moroz:pine_swags` | [палка + нить + лаймовый краситель](behavior_pack/recipes/moroz_pine_swags.json) | 1 | 7 |
| <img src="preview/blocks/fairy_chain.png" width="108" alt="Разноцветные огоньки"> | [**Разноцветные огоньки**](blockbench/blocks/fairy_chain.bbmodel)<br>`/give @s moroz:fairy_chain` | [палка + нить + фиолетовый краситель](behavior_pack/recipes/moroz_fairy_chain.json) | 1 | 12 |

<a name="home"></a>

## Интерьер

`/function moroz/home` · [К наборам](#festival)

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/rug_red.png" width="108" alt="Коврик «Рябина»"> | [**Коврик «Рябина»**](blockbench/blocks/rug_red.bbmodel)<br>`/give @s moroz:rug_red` | [2 × нить + красный краситель](behavior_pack/recipes/moroz_rug_red.json) | 1 | 0 |
| <img src="preview/blocks/rug_blue.png" width="108" alt="Коврик «Синий иней»"> | [**Коврик «Синий иней»**](blockbench/blocks/rug_blue.bbmodel)<br>`/give @s moroz:rug_blue` | [2 × нить + синий краситель](behavior_pack/recipes/moroz_rug_blue.json) | 1 | 0 |
| <img src="preview/blocks/rug_spruce.png" width="108" alt="Коврик «Хвойный бор»"> | [**Коврик «Хвойный бор»**](blockbench/blocks/rug_spruce.bbmodel)<br>`/give @s moroz:rug_spruce` | [2 × нить + зелёный краситель](behavior_pack/recipes/moroz_rug_spruce.json) | 1 | 0 |
| <img src="preview/blocks/rug_cream.png" width="108" alt="Коврик «Топлёное молоко»"> | [**Коврик «Топлёное молоко»**](blockbench/blocks/rug_cream.bbmodel)<br>`/give @s moroz:rug_cream` | [2 × нить + белый краситель](behavior_pack/recipes/moroz_rug_cream.json) | 1 | 0 |
| <img src="preview/blocks/hearth.png" width="108" alt="Камин с еловой веткой"> | [**Камин с еловой веткой**](blockbench/blocks/hearth.bbmodel)<br>`/give @s moroz:hearth` | [кирпич + факел + оранжевый краситель](behavior_pack/recipes/moroz_hearth.json) | 1 | 14 |
| <img src="preview/blocks/log_basket.png" width="108" alt="Корзина с поленьями"> | [**Корзина с поленьями**](blockbench/blocks/log_basket.bbmodel)<br>`/give @s moroz:log_basket` | [миска + палка + коричневый краситель](behavior_pack/recipes/moroz_log_basket.json) | 1 | 0 |

<a name="tiles"></a>

## Строительные блоки

`/function moroz/tiles` · [К наборам](#festival)

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/izba.png" width="108" alt="Резные панели"> | [**Резные панели**](blockbench/blocks/izba.bbmodel)<br>`/give @s moroz:izba` | [палка + кирпич + коричневый краситель](behavior_pack/recipes/moroz_izba.json) | 4 | 0 |
| <img src="preview/blocks/ginger_wall.png" width="108" alt="Пряничная кладка"> | [**Пряничная кладка**](blockbench/blocks/ginger_wall.bbmodel)<br>`/give @s moroz:ginger_wall` | [кирпич + сахар + оранжевый краситель](behavior_pack/recipes/moroz_ginger_wall.json) | 4 | 0 |
| <img src="preview/blocks/blue_tile.png" width="108" alt="Изразец «Гжель»"> | [**Изразец «Гжель»**](blockbench/blocks/blue_tile.bbmodel)<br>`/give @s moroz:blue_tile` | [кирпич + комок глины + синий краситель](behavior_pack/recipes/moroz_blue_tile.json) | 4 | 0 |
| <img src="preview/blocks/star_tile.png" width="108" alt="Световой блок «Морозко»"> | [**Световой блок «Морозко»**](blockbench/blocks/star_tile.bbmodel)<br>`/give @s moroz:star_tile` | [стекло + факел + бирюзовый краситель](behavior_pack/recipes/moroz_star_tile.json) | 4 | 15 |
| <img src="preview/blocks/knit_block.png" width="108" alt="Узорчатая шерсть"> | [**Узорчатая шерсть**](blockbench/blocks/knit_block.bbmodel)<br>`/give @s moroz:knit_block` | [2 × нить + бумага + красный краситель](behavior_pack/recipes/moroz_knit_block.json) | 4 | 0 |
| <img src="preview/blocks/toy_shelf.png" width="108" alt="Полка с игрушками"> | [**Полка с игрушками**](blockbench/blocks/toy_shelf.bbmodel)<br>`/give @s moroz:toy_shelf` | [палка + книга + зелёный краситель](behavior_pack/recipes/moroz_toy_shelf.json) | 1 | 0 |

<a name="street"></a>

## Улица

`/function moroz/street` · [К наборам](#festival)

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/midnight_clock.png" width="108" alt="Полуночные куранты"> | [**Полуночные куранты**](blockbench/blocks/midnight_clock.bbmodel)<br>`/give @s moroz:midnight_clock` | [палка + кусочек железа + синий краситель](behavior_pack/recipes/moroz_midnight_clock.json) | 1 | 11 |
| <img src="preview/blocks/park_bench.png" width="108" alt="Заснеженная лавка"> | [**Заснеженная лавка**](blockbench/blocks/park_bench.bbmodel)<br>`/give @s moroz:park_bench` | [палка + кусочек железа + зелёный краситель](behavior_pack/recipes/moroz_park_bench.json) | 1 | 0 |
| <img src="preview/blocks/kids_sled.png" width="108" alt="Детские санки"> | [**Детские санки**](blockbench/blocks/kids_sled.bbmodel)<br>`/give @s moroz:kids_sled` | [палка + кусочек железа + красный краситель](behavior_pack/recipes/moroz_kids_sled.json) | 1 | 0 |
| <img src="preview/blocks/fir_fence.png" width="108" alt="Праздничная ограда"> | [**Праздничная ограда**](blockbench/blocks/fir_fence.bbmodel)<br>`/give @s moroz:fir_fence` | [палка + кусочек железа + коричневый краситель](behavior_pack/recipes/moroz_fir_fence.json) | 1 | 7 |
| <img src="preview/blocks/plaza_lamp.png" width="108" alt="Фонарь на площади"> | [**Фонарь на площади**](blockbench/blocks/plaza_lamp.bbmodel)<br>`/give @s moroz:plaza_lamp` | [палка + кусочек железа + чёрный краситель](behavior_pack/recipes/moroz_plaza_lamp.json) | 1 | 15 |
| <img src="preview/blocks/ice_stag.png" width="108" alt="Ледяной олень"> | [**Ледяной олень**](blockbench/blocks/ice_stag.bbmodel)<br>`/give @s moroz:ice_stag` | [палка + кусочек железа + голубой краситель](behavior_pack/recipes/moroz_ice_stag.json) | 1 | 9 |
| <img src="preview/blocks/trail_sign.png" width="108" alt="Зимний указатель"> | [**Зимний указатель**](blockbench/blocks/trail_sign.bbmodel)<br>`/give @s moroz:trail_sign` | [палка + кусочек железа + бирюзовый краситель](behavior_pack/recipes/moroz_trail_sign.json) | 1 | 0 |
| <img src="preview/blocks/fair_stall.png" width="108" alt="Новогодняя ярмарка"> | [**Новогодняя ярмарка**](blockbench/blocks/fair_stall.bbmodel)<br>`/give @s moroz:fair_stall` | [палка + кусочек железа + оранжевый краситель](behavior_pack/recipes/moroz_fair_stall.json) | 1 | 10 |
| <img src="preview/blocks/bird_feeder.png" width="108" alt="Кормушка со снегирями"> | [**Кормушка со снегирями**](blockbench/blocks/bird_feeder.bbmodel)<br>`/give @s moroz:bird_feeder` | [палка + кусочек железа + белый краситель](behavior_pack/recipes/moroz_bird_feeder.json) | 1 | 0 |
| <img src="preview/blocks/carousel.png" width="108" alt="Карусель с лошадками"> | [**Карусель с лошадками**](blockbench/blocks/carousel.bbmodel)<br>`/give @s moroz:carousel` | [палка + кусочек железа + жёлтый краситель](behavior_pack/recipes/moroz_carousel.json) | 1 | 9 |

<a name="furniture"></a>

## Мебель

`/function moroz/furniture` · [К наборам](#festival)

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/carved_table.png" width="108" alt="Резной стол"> | [**Резной стол**](blockbench/blocks/carved_table.bbmodel)<br>`/give @s moroz:carved_table` | [2 × палка + бумага + коричневый краситель](behavior_pack/recipes/moroz_carved_table.json) | 1 | 0 |
| <img src="preview/blocks/carved_chair.png" width="108" alt="Резной стул"> | [**Резной стул**](blockbench/blocks/carved_chair.bbmodel)<br>`/give @s moroz:carved_chair` | [2 × палка + бумага + зелёный краситель](behavior_pack/recipes/moroz_carved_chair.json) | 1 | 0 |
| <img src="preview/blocks/frost_throne.png" width="108" alt="Трон Деда Мороза"> | [**Трон Деда Мороза**](blockbench/blocks/frost_throne.bbmodel)<br>`/give @s moroz:frost_throne` | [2 × палка + бумага + голубой краситель](behavior_pack/recipes/moroz_frost_throne.json) | 1 | 8 |
| <img src="preview/blocks/gramophone.png" width="108" alt="Граммофон с золотой трубой"> | [**Граммофон с золотой трубой**](blockbench/blocks/gramophone.bbmodel)<br>`/give @s moroz:gramophone` | [2 × палка + бумага + жёлтый краситель](behavior_pack/recipes/moroz_gramophone.json) | 1 | 0 |
| <img src="preview/blocks/accordion.png" width="108" alt="Праздничная гармонь"> | [**Праздничная гармонь**](blockbench/blocks/accordion.bbmodel)<br>`/give @s moroz:accordion` | [2 × палка + бумага + чёрный краситель](behavior_pack/recipes/moroz_accordion.json) | 1 | 0 |
| <img src="preview/blocks/rocking_horse.png" width="108" alt="Конь-качалка"> | [**Конь-качалка**](blockbench/blocks/rocking_horse.bbmodel)<br>`/give @s moroz:rocking_horse` | [2 × палка + бумага + оранжевый краситель](behavior_pack/recipes/moroz_rocking_horse.json) | 1 | 0 |
| <img src="preview/blocks/matryoshka.png" width="108" alt="Зимняя матрёшка"> | [**Зимняя матрёшка**](blockbench/blocks/matryoshka.bbmodel)<br>`/give @s moroz:matryoshka` | [2 × палка + бумага + красный краситель](behavior_pack/recipes/moroz_matryoshka.json) | 1 | 0 |
| <img src="preview/blocks/armchair.png" width="108" alt="Бархатное кресло"> | [**Бархатное кресло**](blockbench/blocks/armchair.bbmodel)<br>`/give @s moroz:armchair` | [2 × палка + бумага + фиолетовый краситель](behavior_pack/recipes/moroz_armchair.json) | 1 | 0 |
| <img src="preview/blocks/painted_cabinet.png" width="108" alt="Расписной буфет"> | [**Расписной буфет**](blockbench/blocks/painted_cabinet.bbmodel)<br>`/give @s moroz:painted_cabinet` | [2 × палка + бумага + синий краситель](behavior_pack/recipes/moroz_painted_cabinet.json) | 1 | 0 |
| <img src="preview/blocks/winter_sofa.png" width="108" alt="Диван «Хвойная сказка»"> | [**Диван «Хвойная сказка»**](blockbench/blocks/winter_sofa.bbmodel)<br>`/give @s moroz:winter_sofa` | [2 × палка + бумага + бирюзовый краситель](behavior_pack/recipes/moroz_winter_sofa.json) | 1 | 0 |

<a name="treats"></a>

## Угощения

`/function moroz/treats` · [К наборам](#festival)

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/olivier.png" width="108" alt="Салат оливье"> | [**Салат оливье**](blockbench/blocks/olivier.bbmodel)<br>`/give @s moroz:olivier` | [миска + сахар + лаймовый краситель](behavior_pack/recipes/moroz_olivier.json) | 1 | 0 |
| <img src="preview/blocks/caviar.png" width="108" alt="Бутерброды с красной икрой"> | [**Бутерброды с красной икрой**](blockbench/blocks/caviar.bbmodel)<br>`/give @s moroz:caviar` | [миска + сахар + красный краситель](behavior_pack/recipes/moroz_caviar.json) | 1 | 0 |
| <img src="preview/blocks/pirozhki.png" width="108" alt="Пирожки с капустой"> | [**Пирожки с капустой**](blockbench/blocks/pirozhki.bbmodel)<br>`/give @s moroz:pirozhki` | [миска + сахар + коричневый краситель](behavior_pack/recipes/moroz_pirozhki.json) | 1 | 0 |
| <img src="preview/blocks/citrus_crate.png" width="108" alt="Ящик абхазских мандаринов"> | [**Ящик абхазских мандаринов**](blockbench/blocks/citrus_crate.bbmodel)<br>`/give @s moroz:citrus_crate` | [миска + сахар + оранжевый краситель](behavior_pack/recipes/moroz_citrus_crate.json) | 1 | 0 |
| <img src="preview/blocks/shuba.png" width="108" alt="Селёдка под шубой"> | [**Селёдка под шубой**](blockbench/blocks/shuba.bbmodel)<br>`/give @s moroz:shuba` | [миска + сахар + фиолетовый краситель](behavior_pack/recipes/moroz_shuba.json) | 1 | 0 |
| <img src="preview/blocks/blini.png" width="108" alt="Блины с мёдом и ягодами"> | [**Блины с мёдом и ягодами**](blockbench/blocks/blini.bbmodel)<br>`/give @s moroz:blini` | [миска + сахар + жёлтый краситель](behavior_pack/recipes/moroz_blini.json) | 1 | 0 |
| <img src="preview/blocks/mors.png" width="108" alt="Кувшин клюквенного морса"> | [**Кувшин клюквенного морса**](blockbench/blocks/mors.bbmodel)<br>`/give @s moroz:mors` | [миска + сахар + розовый краситель](behavior_pack/recipes/moroz_mors.json) | 1 | 0 |
| <img src="preview/blocks/pelmeni.png" width="108" alt="Пельмени со сметаной"> | [**Пельмени со сметаной**](blockbench/blocks/pelmeni.bbmodel)<br>`/give @s moroz:pelmeni` | [миска + сахар + белый краситель](behavior_pack/recipes/moroz_pelmeni.json) | 1 | 0 |
| <img src="preview/blocks/poppy_roll.png" width="108" alt="Рулет с маком"> | [**Рулет с маком**](blockbench/blocks/poppy_roll.bbmodel)<br>`/give @s moroz:poppy_roll` | [миска + сахар + чёрный краситель](behavior_pack/recipes/moroz_poppy_roll.json) | 1 | 0 |
| <img src="preview/blocks/caramel_roosters.png" width="108" alt="Леденцы-петушки"> | [**Леденцы-петушки**](blockbench/blocks/caramel_roosters.bbmodel)<br>`/give @s moroz:caramel_roosters` | [миска + сахар + бирюзовый краситель](behavior_pack/recipes/moroz_caramel_roosters.json) | 1 | 0 |

<a name="figurines"></a>

## Фигурки

`/function moroz/figurines` · [К наборам](#festival)

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/squirrel.png" width="108" alt="Белка с золотым орешком"> | [**Белка с золотым орешком**](blockbench/blocks/squirrel.bbmodel)<br>`/give @s moroz:squirrel` | [снежок + комок глины + коричневый краситель](behavior_pack/recipes/moroz_squirrel.json) | 1 | 0 |
| <img src="preview/blocks/bullfinch.png" width="108" alt="Снегирь на рябине"> | [**Снегирь на рябине**](blockbench/blocks/bullfinch.bbmodel)<br>`/give @s moroz:bullfinch` | [снежок + комок глины + красный краситель](behavior_pack/recipes/moroz_bullfinch.json) | 1 | 0 |
| <img src="preview/blocks/ice_swan.png" width="108" alt="Ледяной лебедь"> | [**Ледяной лебедь**](blockbench/blocks/ice_swan.bbmodel)<br>`/give @s moroz:ice_swan` | [снежок + комок глины + голубой краситель](behavior_pack/recipes/moroz_ice_swan.json) | 1 | 8 |
| <img src="preview/blocks/scarf_hare.png" width="108" alt="Заяц в вязаном шарфе"> | [**Заяц в вязаном шарфе**](blockbench/blocks/scarf_hare.bbmodel)<br>`/give @s moroz:scarf_hare` | [снежок + комок глины + белый краситель](behavior_pack/recipes/moroz_scarf_hare.json) | 1 | 0 |
| <img src="preview/blocks/firebird.png" width="108" alt="Сказочная Жар-птица"> | [**Сказочная Жар-птица**](blockbench/blocks/firebird.bbmodel)<br>`/give @s moroz:firebird` | [снежок + комок глины + оранжевый краситель](behavior_pack/recipes/moroz_firebird.json) | 1 | 12 |
| <img src="preview/blocks/fox.png" width="108" alt="Лисичка в розовой шали"> | [**Лисичка в розовой шали**](blockbench/blocks/fox.bbmodel)<br>`/give @s moroz:fox` | [снежок + комок глины + розовый краситель](behavior_pack/recipes/moroz_fox.json) | 1 | 0 |
| <img src="preview/blocks/pine_bauble.png" width="108" alt="Ёлочная игрушка «Шишка»"> | [**Ёлочная игрушка «Шишка»**](blockbench/blocks/pine_bauble.bbmodel)<br>`/give @s moroz:pine_bauble` | [снежок + комок глины + зелёный краситель](behavior_pack/recipes/moroz_pine_bauble.json) | 1 | 6 |
| <img src="preview/blocks/polar_bear.png" width="108" alt="Медвежонок на льдине"> | [**Медвежонок на льдине**](blockbench/blocks/polar_bear.bbmodel)<br>`/give @s moroz:polar_bear` | [снежок + комок глины + бирюзовый краситель](behavior_pack/recipes/moroz_polar_bear.json) | 1 | 0 |
| <img src="preview/blocks/chimes.png" width="108" alt="Новогодние куранты"> | [**Новогодние куранты**](blockbench/blocks/chimes.bbmodel)<br>`/give @s moroz:chimes` | [снежок + комок глины + жёлтый краситель](behavior_pack/recipes/moroz_chimes.json) | 1 | 10 |
| <img src="preview/blocks/penguin.png" width="108" alt="Пингвин на коньках"> | [**Пингвин на коньках**](blockbench/blocks/penguin.bbmodel)<br>`/give @s moroz:penguin` | [снежок + комок глины + чёрный краситель](behavior_pack/recipes/moroz_penguin.json) | 1 | 0 |

<a name="ornaments"></a>

## Настенные украшения

`/function moroz/ornaments` · [К наборам](#festival)

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/bauble_trio.png" width="108" alt="Подвеска «Три шара»"> | [**Подвеска «Три шара»**](blockbench/blocks/bauble_trio.bbmodel)<br>`/give @s moroz:bauble_trio` | [нить + стекло + фиолетовый краситель](behavior_pack/recipes/moroz_bauble_trio.json) | 1 | 4 |
| <img src="preview/blocks/winter_print.png" width="108" alt="Плакат «С Новым годом!»"> | [**Плакат «С Новым годом!»**](blockbench/blocks/winter_print.bbmodel)<br>`/give @s moroz:winter_print` | [нить + стекло + синий краситель](behavior_pack/recipes/moroz_winter_print.json) | 1 | 0 |
| <img src="preview/blocks/tinsel_tree.png" width="108" alt="Ёлка из мишуры"> | [**Ёлка из мишуры**](blockbench/blocks/tinsel_tree.bbmodel)<br>`/give @s moroz:tinsel_tree` | [нить + стекло + лаймовый краситель](behavior_pack/recipes/moroz_tinsel_tree.json) | 1 | 10 |
| <img src="preview/blocks/rowan_branch.png" width="108" alt="Панно «Снегирь на рябине»"> | [**Панно «Снегирь на рябине»**](blockbench/blocks/rowan_branch.bbmodel)<br>`/give @s moroz:rowan_branch` | [нить + стекло + зелёный краситель](behavior_pack/recipes/moroz_rowan_branch.json) | 1 | 0 |
| <img src="preview/blocks/candy_cross.png" width="108" alt="Скрещённые леденцы"> | [**Скрещённые леденцы**](blockbench/blocks/candy_cross.bbmodel)<br>`/give @s moroz:candy_cross` | [нить + стекло + розовый краситель](behavior_pack/recipes/moroz_candy_cross.json) | 1 | 0 |
| <img src="preview/blocks/wall_lantern.png" width="108" alt="Настенный фонарь «Зимний вечер»"> | [**Настенный фонарь «Зимний вечер»**](blockbench/blocks/wall_lantern.bbmodel)<br>`/give @s moroz:wall_lantern` | [нить + стекло + оранжевый краситель](behavior_pack/recipes/moroz_wall_lantern.json) | 1 | 14 |
| <img src="preview/blocks/northern_star.png" width="108" alt="Полярная звезда"> | [**Полярная звезда**](blockbench/blocks/northern_star.bbmodel)<br>`/give @s moroz:northern_star` | [нить + стекло + жёлтый краситель](behavior_pack/recipes/moroz_northern_star.json) | 1 | 12 |
| <img src="preview/blocks/wall_clock.png" width="108" alt="Часы с кукушкой"> | [**Часы с кукушкой**](blockbench/blocks/wall_clock.bbmodel)<br>`/give @s moroz:wall_clock` | [нить + стекло + коричневый краситель](behavior_pack/recipes/moroz_wall_clock.json) | 1 | 0 |
| <img src="preview/blocks/snow_crystal.png" width="108" alt="Подвеска «Хрустальный звон»"> | [**Подвеска «Хрустальный звон»**](blockbench/blocks/snow_crystal.bbmodel)<br>`/give @s moroz:snow_crystal` | [нить + стекло + голубой краситель](behavior_pack/recipes/moroz_snow_crystal.json) | 1 | 7 |
| <img src="preview/blocks/gift_bow.png" width="108" alt="Бархатный бант с брошью"> | [**Бархатный бант с брошью**](blockbench/blocks/gift_bow.bbmodel)<br>`/give @s moroz:gift_bow` | [нить + стекло + красный краситель](behavior_pack/recipes/moroz_gift_bow.json) | 1 | 0 |

<a name="facades"></a>

## Фасады

`/function moroz/facades` · [К наборам](#festival)

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/window_amber.png" width="108" alt="Окно «Янтарный огонёк»"> | [**Окно «Янтарный огонёк»**](blockbench/blocks/window_amber.bbmodel)<br>`/give @s moroz:window_amber` | [кирпич + стекло + жёлтый краситель](behavior_pack/recipes/moroz_window_amber.json) | 4 | 11 |
| <img src="preview/blocks/window_gzhel.png" width="108" alt="Окно «Снегурочка»"> | [**Окно «Снегурочка»**](blockbench/blocks/window_gzhel.bbmodel)<br>`/give @s moroz:window_gzhel` | [кирпич + стекло + синий краситель](behavior_pack/recipes/moroz_window_gzhel.json) | 4 | 10 |
| <img src="preview/blocks/window_holly.png" width="108" alt="Окно «Святки»"> | [**Окно «Святки»**](blockbench/blocks/window_holly.bbmodel)<br>`/give @s moroz:window_holly` | [кирпич + стекло + зелёный краситель](behavior_pack/recipes/moroz_window_holly.json) | 4 | 12 |
| <img src="preview/blocks/cedar_logs.png" width="108" alt="Кедровый сруб"> | [**Кедровый сруб**](blockbench/blocks/cedar_logs.bbmodel)<br>`/give @s moroz:cedar_logs` | [кирпич + стекло + коричневый краситель](behavior_pack/recipes/moroz_cedar_logs.json) | 4 | 0 |
| <img src="preview/blocks/carved_post.png" width="108" alt="Столб «Золотая хохлома»"> | [**Столб «Золотая хохлома»**](blockbench/blocks/carved_post.bbmodel)<br>`/give @s moroz:carved_post` | [кирпич + стекло + оранжевый краситель](behavior_pack/recipes/moroz_carved_post.json) | 4 | 0 |
| <img src="preview/blocks/shingle_red.png" width="108" alt="Багряная черепица"> | [**Багряная черепица**](blockbench/blocks/shingle_red.bbmodel)<br>`/give @s moroz:shingle_red` | [кирпич + стекло + красный краситель](behavior_pack/recipes/moroz_shingle_red.json) | 4 | 0 |
| <img src="preview/blocks/shingle_snow.png" width="108" alt="Заснеженный лемех"> | [**Заснеженный лемех**](blockbench/blocks/shingle_snow.bbmodel)<br>`/give @s moroz:shingle_snow` | [кирпич + стекло + белый краситель](behavior_pack/recipes/moroz_shingle_snow.json) | 4 | 0 |
| <img src="preview/blocks/lapis_tile.png" width="108" alt="Мозаика «Северное сияние»"> | [**Мозаика «Северное сияние»**](blockbench/blocks/lapis_tile.bbmodel)<br>`/give @s moroz:lapis_tile` | [кирпич + стекло + фиолетовый краситель](behavior_pack/recipes/moroz_lapis_tile.json) | 4 | 0 |
| <img src="preview/blocks/blue_ice.png" width="108" alt="Лёд Байкала"> | [**Лёд Байкала**](blockbench/blocks/blue_ice.bbmodel)<br>`/give @s moroz:blue_ice` | [кирпич + стекло + бирюзовый краситель](behavior_pack/recipes/moroz_blue_ice.json) | 4 | 5 |
| <img src="preview/blocks/frost_bricks.png" width="108" alt="Кладка Снежной королевы"> | [**Кладка Снежной королевы**](blockbench/blocks/frost_bricks.bbmodel)<br>`/give @s moroz:frost_bricks` | [кирпич + стекло + голубой краситель](behavior_pack/recipes/moroz_frost_bricks.json) | 4 | 0 |

<a name="festive"></a>

## Календарь и забавы

`/function moroz/festive` · [К наборам](#festival)

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/advent_calendar.png" width="108" alt="Адвент-календарь"> | [**Адвент-календарь**](blockbench/blocks/advent_calendar.bbmodel)<br>`/give @s moroz:advent_calendar` | [бумага + кусочек золота + палка + красный краситель](behavior_pack/recipes/moroz_advent_calendar.json) | 1 | 5 |
| <img src="preview/blocks/tula_tray.png" width="108" alt="Поднос с тульскими пряниками"> | [**Поднос с тульскими пряниками**](blockbench/blocks/tula_tray.bbmodel)<br>`/give @s moroz:tula_tray` | [миска + бутылочка мёда + пшеница + коричневый краситель](behavior_pack/recipes/moroz_tula_tray.json) | 1 | 0 |
| <img src="preview/blocks/fortune_box.png" width="108" alt="Шкатулка пожеланий"> | [**Шкатулка пожеланий**](blockbench/blocks/fortune_box.bbmodel)<br>`/give @s moroz:fortune_box` | [бумага + палка + кусочек золота + зелёный краситель](behavior_pack/recipes/moroz_fortune_box.json) | 1 | 0 |
| <img src="preview/blocks/confetti.png" width="108" alt="Праздничная хлопушка"> | [**Праздничная хлопушка**](blockbench/blocks/confetti.bbmodel)<br>`/give @s moroz:confetti` | [бумага + сахар + нить + фиолетовый краситель](behavior_pack/recipes/moroz_confetti.json) | 1 | 0 |
| <img src="preview/blocks/snow_dome.png" width="108" alt="Снежный шар «Север»"> | [**Снежный шар «Север»**](blockbench/blocks/snow_dome.bbmodel)<br>`/give @s moroz:snow_dome` | [стекло + снежок + палка + голубой краситель](behavior_pack/recipes/moroz_snow_dome.json) | 1 | 8 |
| <img src="preview/blocks/honey_pot.png" width="108" alt="Бочонок мёда"> | [**Бочонок мёда**](blockbench/blocks/honey_pot.bbmodel)<br>`/give @s moroz:honey_pot` | [миска + бутылочка мёда + жёлтый краситель](behavior_pack/recipes/moroz_honey_pot.json) | 1 | 0 |

<a name="miniatures"></a>

## Сказочные домики

`/function moroz/miniatures` · [К наборам](#festival)

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/terembox.png" width="108" alt="Сказочный теремок"> | [**Сказочный теремок**](blockbench/blocks/terembox.bbmodel)<br>`/give @s moroz:terembox` | [палка + комок глины + факел + красный краситель](behavior_pack/recipes/moroz_terembox.json) | 1 | 12 |
| <img src="preview/blocks/clock_tower.png" width="108" alt="Башня со звёздными часами"> | [**Башня со звёздными часами**](blockbench/blocks/clock_tower.bbmodel)<br>`/give @s moroz:clock_tower` | [палка + комок глины + факел + синий краситель](behavior_pack/recipes/moroz_clock_tower.json) | 1 | 13 |
| <img src="preview/blocks/forest_hut.png" width="108" alt="Избушка на курьих ножках"> | [**Избушка на курьих ножках**](blockbench/blocks/forest_hut.bbmodel)<br>`/give @s moroz:forest_hut` | [палка + комок глины + факел + зелёный краситель](behavior_pack/recipes/moroz_forest_hut.json) | 1 | 10 |
| <img src="preview/blocks/winter_post.png" width="108" alt="Почтовая станция"> | [**Почтовая станция**](blockbench/blocks/winter_post.bbmodel)<br>`/give @s moroz:winter_post` | [палка + комок глины + факел + голубой краситель](behavior_pack/recipes/moroz_winter_post.json) | 1 | 11 |
| <img src="preview/blocks/windmill.png" width="108" alt="Снежная мельница"> | [**Снежная мельница**](blockbench/blocks/windmill.bbmodel)<br>`/give @s moroz:windmill` | [палка + комок глины + факел + жёлтый краситель](behavior_pack/recipes/moroz_windmill.json) | 1 | 10 |
| <img src="preview/blocks/sweet_shop.png" width="108" alt="Пряничная лавка"> | [**Пряничная лавка**](blockbench/blocks/sweet_shop.bbmodel)<br>`/give @s moroz:sweet_shop` | [палка + комок глины + факел + розовый краситель](behavior_pack/recipes/moroz_sweet_shop.json) | 1 | 12 |
