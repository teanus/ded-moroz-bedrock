# Дед Мороз и Снегурочка для Minecraft Bedrock

В выпуск вошли **9 декоративных моделей, 48 блоков с рецептами и 5 текстур сундуков**. В манифестах указана минимальная версия Bedrock 1.21.30. Сборка обновляет первую версию этого набора.

## Что скачать

| Файл | Для чего |
| --- | --- |
| [Ded_Moroz_2.mcaddon](https://github.com/teanus/ded-moroz-bedrock/releases/download/v2.0.0/Ded_Moroz_2.mcaddon) | Полный аддон со всеми тремя наборами |
| [Moroz_Chests.mcpack](https://github.com/teanus/ded-moroz-bedrock/releases/download/v2.0.0/Moroz_Chests.mcpack) | Отдельная установка праздничных текстур сундуков |
| [Moroz_Blocks_48.zip](https://github.com/teanus/ded-moroz-bedrock/releases/download/v2.0.0/Moroz_Blocks_48.zip) | 48 проектов блоков с текстурами для Blockbench |
| [Moroz_Catalog.html](https://github.com/teanus/ded-moroz-bedrock/releases/download/v2.0.0/Moroz_Catalog.html) | Офлайн-каталог с фильтрами, рецептами и командами. Сохраните и откройте в браузере |

## Установка

1. Откройте `Ded_Moroz_2.mcaddon` в Minecraft и дождитесь импорта.
2. В настройках мира включите «Дед Мороз • Поведение» и проверьте, что включён набор «Дед Мороз • Ресурсы».
3. Для праздничного оформления сундуков активируйте «Дед Мороз • Праздничные сундуки» и поднимите его выше других наборов, меняющих сундуки. Отдельно скачивать `.mcpack` при установке полного аддона не требуется.

**Для установки вручную** скачайте [исходники версии 2.0](https://github.com/teanus/ded-moroz-bedrock/archive/refs/tags/v2.0.0.zip), распакуйте архив и скопируйте `behavior_pack` в каталог игры `behavior_packs`. Поместите `resource_pack` и по желанию `chest_pack` в `resource_packs`. В каждой папке набора должен лежать свой `manifest.json`. Активируйте наборы в настройках мира.

## Первый запуск

Найдите блок по названию в творческом инвентаре или воспользуйтесь [рецептами](https://github.com/teanus/ded-moroz-bedrock/blob/v2.0.0/BLOCKS.md). Для команд включите читы и используйте учётную запись с правами оператора.

- `/function moroz/duo` поставит Деда Мороза и Снегурочку в четырёх блоках к северу от игрока.
- `/function moroz/kit` выдаст девять разных блоков. Освободите девять ячеек инвентаря.
- `/give @s moroz:gift_red` выдаст один подарок с золотым бантом.

Архивы и связи между файлами проверены. Импорт в клиент Minecraft и открытие проектов в Blockbench пока не проверялись.
