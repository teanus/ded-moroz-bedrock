# Мастерская Деда Мороза 3.0

**С картой.** Скачайте [Зимний посад](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Zimniy_Posad_3.mcworld), откройте файл в Minecraft и выберите «Зимний посад» в списке миров. Внутри уже есть все наборы, 108 экспонатов, ежедневная почта и поиск подарков. У входа нажмите «Использовать» на почтовом ящике. [Путеводитель](https://github.com/teanus/ded-moroz-bedrock/blob/v3.0.0/WORLD.md)

**Без карты.** Откройте [Ded_Moroz_3.mcaddon](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Ded_Moroz_3.mcaddon) и дождитесь импорта. В настройках своего мира активируйте «Дед Мороз • Поведение» и «Дед Мороз • Ресурсы». Версия 3.0 обновляет предыдущие версии этих наборов. Сундуки и зимнюю отделку можно включать независимо от основных моделей. Оба набора текстур входят в аддон. При конфликте текстур поднимите нужный набор выше в списке ресурсов.

## Дополнительные файлы

| Файл | Что внутри |
| --- | --- |
| [Moroz_Fun.mcpack](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Moroz_Fun.mcpack) | Для своего мира. После установки аддона включите «Дед Мороз • Новогодняя почта» в наборах поведения. Блок `moroz:winter_mail` выдаёт по посылке в сутки каждому игроку. Поиск пяти подарков привязан к карте. |
| [Moroz_Chests.mcpack](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Moroz_Chests.mcpack) | Пять текстур сундуков для отдельной установки |
| [Moroz_Winter.mcpack](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Moroz_Winter.mcpack) | Зимняя отделка бочки, печи, верстака, воронки, рамки портала Края и наковальни |
| [Moroz_Blocks_108.zip](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Moroz_Blocks_108.zip) | 108 проектов блоков со встроенными текстурами для Blockbench |
| [Moroz_Catalog_108.html](https://github.com/teanus/ded-moroz-bedrock/releases/download/v3.0.0/Moroz_Catalog_108.html) | Скачайте и откройте в браузере для поиска блоков по названию, ID и ингредиентам |

Для ручной установки скачайте [исходники](https://github.com/teanus/ded-moroz-bedrock/archive/refs/tags/v3.0.0.zip). Поместите `behavior_pack` и по желанию `fun_pack` в `behavior_packs`. В `resource_packs` поместите `resource_pack` и при желании `chest_pack` и `winter_pack`. Сохраните отдельную папку с файлом manifest.json для каждого набора.

## Быстрый старт в своём мире

Найдите блок по названию в творческом инвентаре или используйте [рецепты](https://github.com/teanus/ded-moroz-bedrock/blob/v3.0.0/BLOCKS.md). Для команд включите читы и используйте права оператора.

- `/function moroz/duo` — Дед Мороз и Снегурочка в четырёх блоках к северу.
- `/function moroz/kit` — набор из девяти блоков.
- `/give @s moroz:winter_mail` — новогодняя почта.
- `/give @s moroz:gift_red` — алый подарок.

## Версии

В манифестах основных наборов и текстур указана Bedrock 1.21.30+, для карты и новогодней почты выбрана 1.21.40+. Проверен импорт карты в Minecraft for Windows v26.71. В Amulet проверены 100 чанков мира и 108 видов блоков. Прохождение квеста в клиенте, отдельный импорт аддона и открытие проектов в Blockbench пока не проверялись.
