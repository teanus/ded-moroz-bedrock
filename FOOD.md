# Чайная «У самовара»

[На главную](README.md) · [Блоки чайной](BLOCKS.md#tearoom) · [Пряничная фабрика](BLOCKS.md#bakery) · [Каталог для браузера](https://github.com/teanus/ded-moroz-bedrock/releases/download/v5.0.0/Moroz_Catalog_250.html)

Попробуйте **15 новых угощений**. На обед возьмите пельмени, перед плаванием — красную икру, а перед спуском с башни — кусочек «Наполеона». В меню есть четыре напитка, в том числе лимонад «Буратино».

[![Все 15 угощений и очищенный мандарин](preview/festival_food.png)](preview/festival_food.png)

## Как заказать

1. В «Зимнем посаде 5.0» откройте путеводитель и выберите «Чайная». Можно зайти и в само кафе у точки X = −52, Z = 78. Официант Степан, стойка, чайник и меню на столе принимают заказы.
2. Выберите блюдо или напиток за **2 снежинки**. Оставьте свободную ячейку в инвентаре.
3. Возьмите предмет в руку и удерживайте «Использовать». Есть и пить можно даже с полной шкалой сытости. Эффект появляется в конце.

В своём мире включите пакет «Дед Мороз • Интерактив». Сделайте [меню на столе](behavior_pack/recipes/moroz_table_menu.json) на верстаке или выдайте его командой `/give @s moroz:table_menu`. Поставьте меню и нажмите на него пустой рукой.

**Как почистить мандарин.** Возьмите мандарины в руку и один раз нажмите «Использовать». Вся стопка в этой же ячейке сменится дольками. Теперь удерживайте «Использовать», чтобы съесть один мандарин. Чтобы очистить только один плод, положите его в сетку крафта без других ингредиентов.

## Рецепты и команды

Чтобы получить по одной порции всех 15 угощений, освободите 15 ячеек и с правами оператора введите команду

```mcfunction
/function moroz/food
```

В наборе есть целый мандарин. Очищенный показан отдельно, чтобы его можно было сразу выдать для проверки. Команда `/function moroz/feast` выдаёт [декор праздничного стола и игрушки](BLOCKS.md#feast).

На верстаке раскладывайте ингредиенты в любом порядке, по одной единице в ячейке. «Выход» показывает количество порций. Две единицы сытости заполняют один значок на шкале голода. Все эффекты первого уровня. Если у вас уже действует более сильный или более долгий эффект того же вида, он сохранится.

### Мандарины

| Блюдо и команда выдачи | Ингредиенты | Выход | Сытость | Эффект |
| --- | --- | :---: | :---: | --- |
| <img src="resource_pack/textures/items/moroz_food_mandarin.png" width="32" alt=""> [**Мандарин**](fun_pack/items/moroz_food_mandarin.json)<br>`/give @s moroz:food_mandarin` | [яблоко + сахар + оранжевый краситель](fun_pack/recipes/moroz_food_mandarin.json) | 3 | — | Сначала очистите |
| <img src="resource_pack/textures/items/moroz_food_peeled.png" width="32" alt=""> [**Очищенный мандарин**](fun_pack/items/moroz_food_peeled.json)<br>`/give @s moroz:food_peeled` | [мандарин](fun_pack/recipes/moroz_food_peeled.json) | 1 | 4 | Скорость · 20 с |

### За праздничным столом

| Блюдо и команда выдачи | Ингредиенты | Выход | Сытость | Эффект |
| --- | --- | :---: | :---: | --- |
| <img src="resource_pack/textures/items/moroz_food_olivier.png" width="32" alt=""> [**Салат оливье**](fun_pack/items/moroz_food_olivier.json)<br>`/give @s moroz:food_olivier` | [миска + печёный картофель + яйцо + морковь](fun_pack/recipes/moroz_food_olivier.json) | 2 | 6 | Регенерация · 6 с |
| <img src="resource_pack/textures/items/moroz_food_shuba.png" width="32" alt=""> [**Селёдка под шубой**](fun_pack/items/moroz_food_shuba.json)<br>`/give @s moroz:food_shuba` | [миска + свёкла + сырой лосось + морковь](fun_pack/recipes/moroz_food_shuba.json) | 2 | 6 | Подводное дыхание · 35 с |
| <img src="resource_pack/textures/items/moroz_food_caviar.png" width="32" alt=""> [**Красная икра**](fun_pack/items/moroz_food_caviar.json)<br>`/give @s moroz:food_caviar` | [сырой лосось + пузырёк + яйцо](fun_pack/recipes/moroz_food_caviar.json) | 2 | 5 | Подводное дыхание · 45 с |
| <img src="resource_pack/textures/items/moroz_food_pelmeni.png" width="32" alt=""> [**Пельмени**](fun_pack/items/moroz_food_pelmeni.json)<br>`/give @s moroz:food_pelmeni` | [миска + жареная говядина + пшеница](fun_pack/recipes/moroz_food_pelmeni.json) | 2 | 8 | Сила · 12 с |
| <img src="resource_pack/textures/items/moroz_food_kholodets.png" width="32" alt=""> [**Холодец**](fun_pack/items/moroz_food_kholodets.json)<br>`/give @s moroz:food_kholodets` | [миска + кость + жареная свинина](fun_pack/recipes/moroz_food_kholodets.json) | 2 | 7 | Сопротивление · 18 с |

### Выпечка и сладости

| Блюдо и команда выдачи | Ингредиенты | Выход | Сытость | Эффект |
| --- | --- | :---: | :---: | --- |
| <img src="resource_pack/textures/items/moroz_food_medovik.png" width="32" alt=""> [**Медовик**](fun_pack/items/moroz_food_medovik.json)<br>`/give @s moroz:food_medovik` | [бутылочка мёда + пшеница + яйцо + ведро молока](fun_pack/recipes/moroz_food_medovik.json) | 4 | 6 | Поглощение · 25 с |
| <img src="resource_pack/textures/items/moroz_food_napoleon.png" width="32" alt=""> [**Торт «Наполеон»**](fun_pack/items/moroz_food_napoleon.json)<br>`/give @s moroz:food_napoleon` | [пшеница + сахар + ведро молока + яйцо](fun_pack/recipes/moroz_food_napoleon.json) | 4 | 6 | Плавное падение · 18 с |
| <img src="resource_pack/textures/items/moroz_food_sushki.png" width="32" alt=""> [**Сушки**](fun_pack/items/moroz_food_sushki.json)<br>`/give @s moroz:food_sushki` | [3 × пшеница + сахар](fun_pack/recipes/moroz_food_sushki.json) | 4 | 3 | Спешка · 18 с |
| <img src="resource_pack/textures/items/moroz_food_baranka.png" width="32" alt=""> [**Баранка с маком**](fun_pack/items/moroz_food_baranka.json)<br>`/give @s moroz:food_baranka` | [пшеница + сахар + яйцо + семена тыквы](fun_pack/recipes/moroz_food_baranka.json) | 4 | 4 | Ночное зрение · 35 с |
| <img src="resource_pack/textures/items/moroz_food_lollipop.png" width="32" alt=""> [**Петушок на палочке**](fun_pack/items/moroz_food_lollipop.json)<br>`/give @s moroz:food_lollipop` | [2 × сахар + палка](fun_pack/recipes/moroz_food_lollipop.json) | 3 | 2 | Прыгучесть · 25 с |

### Напитки

| Блюдо и команда выдачи | Ингредиенты | Выход | Сытость | Эффект |
| --- | --- | :---: | :---: | --- |
| <img src="resource_pack/textures/items/moroz_food_cocoa.png" width="32" alt=""> [**Горячий шоколад**](fun_pack/items/moroz_food_cocoa.json)<br>`/give @s moroz:food_cocoa` | [ведро молока + какао-бобы + сахар](fun_pack/recipes/moroz_food_cocoa.json) | 2 | 4 | Регенерация · 8 с |
| <img src="resource_pack/textures/items/moroz_food_mors.png" width="32" alt=""> [**Клюквенный морс**](fun_pack/items/moroz_food_mors.json)<br>`/give @s moroz:food_mors` | [яблоко + сладкие ягоды + пузырёк](fun_pack/recipes/moroz_food_mors.json) | 2 | 3 | Скорость · 20 с |
| <img src="resource_pack/textures/items/moroz_food_sbiten.png" width="32" alt=""> [**Пряный сбитень**](fun_pack/items/moroz_food_sbiten.json)<br>`/give @s moroz:food_sbiten` | [бутылочка мёда + яблоко + пузырёк](fun_pack/recipes/moroz_food_sbiten.json) | 2 | 3 | Сопротивление · 25 с |
| <img src="resource_pack/textures/items/moroz_food_buratino.png" width="32" alt=""> [**Лимонад «Буратино»**](fun_pack/items/moroz_food_buratino.json)<br>`/give @s moroz:food_buratino` | [сахар + морковь + пузырёк](fun_pack/recipes/moroz_food_buratino.json) | 2 | 3 | Прыгучесть · 30 с |

## Чай и тульский пряник

У двух знакомых угощений свои команды. Чашку можно получить у самовара или чайного сервиза. Пряник испеките в русской печи, возьмите с подноса или нажмите на пряничный пресс. Если отнести пряник к упаковочному столу, его обменяют на подарок и три снежинки.

| Предмет | Как получить | Сытость | Эффект |
| --- | --- | :---: | --- |
| [Чай из самовара](fun_pack/items/moroz_tea.json)<br>`/give @s moroz:tea` | [Тульский самовар](behavior_pack/recipes/moroz_samovar.json) или [сервиз «Гжель»](behavior_pack/recipes/moroz_tea_tray.json) | 2 | Регенерация · 6 с |
| [Тульский пряник](fun_pack/items/moroz_tula_pryanik.json)<br>`/give @s moroz:tula_pryanik` | [2 × пшеница + яйцо + сахар + бутылочка мёда](fun_pack/recipes/moroz_tula_pryanik.json) → 4 пряника | 5 | — |

## Как накрыть стол

Для сервировки используйте [группу «Угощения»](BLOCKS.md#treats). Например, `/give @s moroz:olivier` выдаёт салатницу для установки на стол. Чтобы взять порцию с собой, введите `/give @s moroz:food_olivier`.
