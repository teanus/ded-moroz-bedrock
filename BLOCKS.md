# Все 120 блоков

[На главную](README.md) · [Скачать каталог для браузера](https://github.com/teanus/ded-moroz-bedrock/releases/download/v4.0.0/Moroz_Catalog_120.html) · [Открыть общую картинку](preview/Moroz_Catalog.png)

На верстаке порядок ингредиентов свободный. На каждую единицу материала нужна отдельная ячейка. Число в столбце «Свет» показывает уровень освещения от 0 до 15. Название блока ведёт к его проекту Blockbench, а список ингредиентов — к рецепту в JSON.

Настенные украшения крепятся к боковой грани блока. Коврики ставятся на верхнюю грань. Чтобы сесть, взять угощение или получить подарок, включите «Дед Мороз • Интерактив» и нажмите «Использовать» пустой рукой.

## Быстрый переход

[Как пользоваться 67 блоками](INTERACTIONS.md) · [Рецепт съедобных пряников](INTERACTIONS.md#tea) · [Как открыть календарь](ADVENT.md) · [Стенды на карте](WORLD.md#exhibition) · [Скачать 120 проектов Blockbench](https://github.com/teanus/ded-moroz-bedrock/releases/download/v4.0.0/Moroz_Blocks_120.zip)

Нажмите на название группы в таблице. Если играете с читами и правами оператора, можно выдать весь набор командой из последнего столбца. Оставьте достаточно места для всех предметов. В «Зимнем посаде» полная коллекция уже выставлена к востоку от площади.

| Раздел | Блоков| Что входит | Выдать группу |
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

<details>
<summary>Как поставить выставку в своём мире</summary>

Для первого знакомства освободите девять ячеек и выполните `/function moroz/kit`. Чтобы расставить все 120 образцов на отдельной площадке, оставьте свободными 9 блоков с каждой стороны от вас и 43 блока на север, в сторону уменьшения Z. Нужна высота 3 блока.

```mcfunction
/function moroz/showcase
```

Команда использует режим `keep` и ставит блоки только в свободных клетках. Препятствия оставят пробелы. Разобрать стенды можно вручную.

</details>

<a name="gifts"></a>

## Подарки

Выдать всю группу можно командой `/function moroz/gifts`.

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

Выдать всю группу можно командой `/function moroz/lights`.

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

Выдать всю группу можно командой `/function moroz/feast`.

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

Выдать всю группу можно командой `/function moroz/walls`.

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

Выдать всю группу можно командой `/function moroz/home`.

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

Выдать всю группу можно командой `/function moroz/tiles`.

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

Выдать всю группу можно командой `/function moroz/street`.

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

Выдать всю группу можно командой `/function moroz/furniture`.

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

Выдать всю группу можно командой `/function moroz/treats`.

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

Выдать всю группу можно командой `/function moroz/figurines`.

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

Выдать всю группу можно командой `/function moroz/ornaments`.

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

Выдать всю группу можно командой `/function moroz/facades`.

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

Выдать всю группу можно командой `/function moroz/festive`.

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

Выдать всю группу можно командой `/function moroz/miniatures`.

| Превью | Блок и команда выдачи | Ингредиенты | Выход | Свет |
| :---: | --- | --- | :---: | :---: |
| <img src="preview/blocks/terembox.png" width="108" alt="Сказочный теремок"> | [**Сказочный теремок**](blockbench/blocks/terembox.bbmodel)<br>`/give @s moroz:terembox` | [палка + комок глины + факел + красный краситель](behavior_pack/recipes/moroz_terembox.json) | 1 | 12 |
| <img src="preview/blocks/clock_tower.png" width="108" alt="Башня со звёздными часами"> | [**Башня со звёздными часами**](blockbench/blocks/clock_tower.bbmodel)<br>`/give @s moroz:clock_tower` | [палка + комок глины + факел + синий краситель](behavior_pack/recipes/moroz_clock_tower.json) | 1 | 13 |
| <img src="preview/blocks/forest_hut.png" width="108" alt="Избушка на курьих ножках"> | [**Избушка на курьих ножках**](blockbench/blocks/forest_hut.bbmodel)<br>`/give @s moroz:forest_hut` | [палка + комок глины + факел + зелёный краситель](behavior_pack/recipes/moroz_forest_hut.json) | 1 | 10 |
| <img src="preview/blocks/winter_post.png" width="108" alt="Почтовая станция"> | [**Почтовая станция**](blockbench/blocks/winter_post.bbmodel)<br>`/give @s moroz:winter_post` | [палка + комок глины + факел + голубой краситель](behavior_pack/recipes/moroz_winter_post.json) | 1 | 11 |
| <img src="preview/blocks/windmill.png" width="108" alt="Снежная мельница"> | [**Снежная мельница**](blockbench/blocks/windmill.bbmodel)<br>`/give @s moroz:windmill` | [палка + комок глины + факел + жёлтый краситель](behavior_pack/recipes/moroz_windmill.json) | 1 | 10 |
| <img src="preview/blocks/sweet_shop.png" width="108" alt="Пряничная лавка"> | [**Пряничная лавка**](blockbench/blocks/sweet_shop.bbmodel)<br>`/give @s moroz:sweet_shop` | [палка + комок глины + факел + розовый краситель](behavior_pack/recipes/moroz_sweet_shop.json) | 1 | 12 |
