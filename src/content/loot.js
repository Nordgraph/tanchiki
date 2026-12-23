// Реликвии и проклятия: «имя|иконка|эффект». Звёздочка в начале: только вдвоём.
export const RELICS2 = `
Бабушкин ковёр-самолёт|red-carpet|spd+20 dash:rush1.5,40
Самовар бессмертия|teapot|regen+2 fix:healp15
Чёрный кот|cat|crit+15 taken+10
Ведро отборных гаек|full-metal-bucket|shot4:ring3,0.6
Пульт от люстры|tv-remote|every10:stun9,1.4
Рыцарский шлем|visored-helm|start:shield5
Перо жар-птицы|feather|low@25:healp50 low@25:nova6,2.5
Кубик судьбы|perspective-dice-six|luck+3 reroll+1
Карманная чёрная дыра|black-hole-bolas|every11:vortex7,2.2
Наковальня с неба|anvil|every7:barrage2,3
Поющая рыба на стене|tropical-fish|hurt@4:fast4,50
Двуглавый снаряд|twin-shell|barrel+1
Магический шар|crystal-ball|crit+12 critx+30
Ржавый якорь|anchor|spd-15 dmg+45
Горшочек, вари|cauldron|every5:fire3,4
Морозко|frozen-block|every8:stun10,1 every8:chill12
Билет в один конец|ticket|dmg+60 hpm-30
Пасхальное яйцо|easter-egg|kill20:healp20
Бензопила «Дружба»|chainsaw|saw+2 ram+100
Сырный запас|cheese-wedge|hpm+30 spd-6
Кактус на приборке|cactus|hurt:ring16,0.9
Ласты|flip-flops|spd+12 dashes+1
Пчелиный улей|beehive|every4:missile2,0.8
Диско-шар|abstract-024|every6:ring20,0.7
Старый будильник|alarm-clock|cool+35
Мешок Деда Мороза|knapsack|gads+1 gcool+25
Счастливая монета|coins|scrap+40 luck+1
Калькулятор завсклада|calculator|price-30
Гипс|broken-bone|hp+60 dash-20
Огнетушитель|fire-extinguisher|taken-15 hurt@5:chill9
Гитара с тремя струнами|guitar|abil:rally6 abil:nova6,1.5
Ключ от всех танков|key|cool+15 gcool+15 spd+8
Чертёж безумца|scroll-unfurled|pow+60
Пушечное ядро Мюнхгаузена|cannon-ball|shot12:snipe6
Батарея из лимонов|lemon|cool+20 hit~5:bolt2
Ртутный градусник|thermometer-hot|burn+40 ?burn:dmg+20
Снежный шар|snow-bottle|frost+1 ?cold:dmg+35
Баночка с чем-то зелёным|round-potion|hit~25:acidt ?acid:dmg+25
Уголь из топки паровоза|steam-locomotive|?move:dmg+30,spd+8
Памятник самому себе|stone-bust|?still:dmg+45,taken-15
Перчатка без пары|gloves|?solo:dmg+35
Бинокль без линз|binoculars|?far:dmg+45
Боксёрская груша|punching-bag|?near:dmg+45
Волчий билет|wolf-head|?elite:dmg+50 ?boss:dmg+20
Карта острова|treasure-map|kill~12:scrap6
Табуретка|bar-stool|?first:taken-60,dmg+25
Шапка-невидимка|invisible|kill10:ghost2.5
Штопор|corkscrew|pierce+2
Мячик-попрыгунчик|beach-ball|ric+3
Телескопический ствол|telescopic-baton|life+60 bspd+40 acc+30
Горка черепков|broken-pottery|kill~30:ring10,0.7
Микроволновка|chicken-oven|aura+1 burnm+30
Пожарный гидрант|water-gun|every6:push7
Орден Сутулого|medal|dmg+18 rate+12 spd+6 hp+20
Кирпич|brick-pile|hp+40 every15:wall
Батон из запасов|bread|heal+80 hearts+60
Спутниковая тарелка|radar-dish|hom+1 dmg+12
Телефон спецсвязи|phone|every14:air1.4
Зонтик|umbrella|dodge+14
Зубная щётка|toothbrush|crit:cd0.5
Йо-йо|metal-disc|saw+1 dash:saws5
Метла|broom|every12:loot kill12:push6
Рогатка|slingshot|shot3:fan2,0.8
Гантеля|weight-lifting-up|dmg+30 rate-10
Энергетик|soda-can|rate+30 regen-1
Мумифицированная лапа|mummy-head|kill~18:turret8
Кукла экипажа|voodoo-doll|hurt@3:bolt5,1.8
Песочные часы|hourglass|gcool+45
Колокольчик|ringing-bell|start:rage12,60
Гнездо дронов|bird-house|drone+3
Жестяной робот|robot-helmet|start:drone5,20 every18:turret8
Ржавый капкан|wolf-trap|every4:mine2
Коробка с динамитом|dynamite|kill8:barrage5,1.4 boomr+15
Рыбий глаз|dead-eye|?weak:dmg+40
Огненный лис|fox|kill~22:missile2,1.1 burn+15
Аптечка нетрезвого фельдшера|medicines|fix:rage8,50 hearts+50
Ветеранский жетон|medal|lives+1
Шахматный конь|chess-knight|dash:blink6 dash+20
Кость мамонта|mammoth|size+60 dmg+20 rate-8
Лупа|magnifying-glass|critx+90
Титановые вставки|ribcage|hpm+40
Плеер с одной песней|music-spell|?kill:rate+35
Подушка безопасности|pillow|hurt@9:shield2
Батут|jump-across|dashes+2 dash-15
Крысиный король|rat|pick15:missile3,1
Мёд|honey-jar|every5:ice4,4
Песня про зайцев|rabbit|spd+10 dodge+8 luck+1
Котёл правосудия|cauldron|kill15:bomb6,4
Зелье «Не тряси»|bubbling-bowl|hurt@6:nova6,2.4
Кнопка от лифта|elevator|abil:inv1.8
Кольцо всевластия экипажа|ring|every20:ghost4 crit+10
*Рация на двоих|walkie-talkie|every12:theal10
*Парные кулоны|linked-rings|?ally:dmg+25,rate+15
*Дублёр|backup|down:revive every25:tshield1
*Верёвка скалолаза|rope-coil|every16:revive
*Общий чек|receive-money|kill10:tshield1`;
export const CURSES2 = `
Плоскостопие гусениц|flat-tire|spd-20
Песок в механизмах|sand-castle|rate-12 acc-20
Дальтоник на прицеле|semi-closed-eye|crit-10 dmg-6
Икота наводчика|spiral-thrust|acc-60
Протекающая крыша|raining|hp-30
Радикулит|spine-arrow|dash-50
Мыло вместо смазки|soap|cool-25
Склероз|brain|gcool-40
Скупой платит дважды|price-tag|price+30
Дальше не видно|sight-disabled|life-25
Сырой порох|drop|boomr-25 pow-20
Вязкая грязь|earth-spit|spd-10 dash-25
Заводской брак|gear-hammer|hpm-15 regen-0.3
Хромой наводчик|broken-bone|bspd-30
Одинокая звезда|star-swirl|?solo:taken+30
Боязнь толпы|three-friends|?crowd:taken+25
Соня|sleepy|?first:rate-40,dmg-20
Кривой ствол|broken-arrow|dmg-14
Аллергия на ремонт|bandage-roll|heal-50
Лишний вес|weight|spd-12 taken+5
Чёрная метка|death-note|?boss:dmg-15 ?elite:dmg-15
Гайка потерялась|hexagonal-nut|every20:stun0,0 taken+12
Барабашка|haunting|hurt~20@6:rush1,-40
Дырявые карманы|hole|hurt~25@3:scrap-3
Холодный мотор|frozen-arrow|?first:spd-30
Понедельник|calendar|dmg-8 rate-8 spd-5
Ипотека|house-keys|scrap-35
Сглаз|evil-eyes|luck-3 crit-5`;
// снаряжение: «имя|иконка|перезарядка|действия»
export const GADS2 = `
Мини-ракеты|rocket|10|missile6,1.1
Кислотная граната|chemical-drop|10|bomb3,0.8 acid4,5
Коктейль Молотова|molotov|10|bomb3.4,1 fire3.6,5
Ледяная бомба|ice-bomb|13|stun9,1.8 chill12 ring10,0.5
Кнопка паники|perspective-dice-six-faces-random|15|push8 inv1.4
Адреналин|syringe|16|rage6,60 rush6,25
Ускоритель затвора|machine-gun|16|fast6,80
Щит из люка|round-shield|15|shield3
Пара дронов|delivery-drone|18|drone3,12
Ящик турели|turret|18|turret12
Чёрная дыра|black-hole-bolas|17|vortex9,3
Плащ|cloak|15|ghost4.5
Гвоздь программы|nails|9|ring24,0.9
Минный чемодан|land-mine|11|mine6
Град|meteor-impact|15|barrage12,1.1
Дуга|chain-lightning|8|arc9,2
Гром и молния|lightning-storm|12|bolt8,1.8
Рельса|laser-gun|11|snipe9
Кувалда|flat-hammer|7|nova5.5,2.4 push6
Пилы на выезд|circular-saw|15|saws8
Шаровые|orb-direction|13|orb4
Банка сгущёнки|canned-fish|18|healp25 rush4,20
Магнитофон|audio-cassette|20|rally7
Переносной купол|base-dome|19|dome5,4
Дорожка пороха|powder|9|line8,1.4
Пугало|scarecrow|17|decoy9 ghost1.5
Прыжковый ранец|jet-pack|9|blink18 nova4,1.4
Вторая кружка кофе|coffee-cup|20|cd8 dashr
Веер|paper-windmill|7|fan12,0.9
Поливалка|watering-can|11|melt12 acid4.5,5
Пылесос|vacuum-cleaner|14|loot vortex6,1.4 nova4,1.2
Жертвенный ремень|belt|14|pay15 nova8,4
Кирпичный завод|brick-pile|13|wall shield1
Дымовая ракета|smoke-bomb|16|smoke7,6 missile3,1
Бур|drill|10|big4,4
Полный залп|missile-pod|20|missile4,1 ring12,0.7 barrage4,1`;
// ангар: «имя|иконка|уровней|цена первого|эффект за уровень»
export const PERKS2 = `
Прокачанный мотор|car-wheel|4|8|spd+2
Скорострельные курсы|reload-gun-barrel|4|10|rate+3
Заточка снарядов|sword-smithing|4|9|crit+2
Тяжёлая рука|fist|4|10|critx+8
Подготовка экипажа|graduate-cap|4|9|cool+4
Удобные карманы|cargo-crate|4|8|gcool+5
Полевая кухня|cooking-pot|3|12|regen+0.25
Магнитная подкова|magnet|3|6|mag+25
Скупердяй|wallet|4|10|scrap+5
Свои люди на рынке|price-tag|3|12|price-4
Полный бак|jerrycan|3|10|dash+6
Толстая шкура|layered-armor|4|14|taken-2
Запасные аптечки|first-aid-kit|3|8|hearts+20
Физика за седьмой класс|black-book|4|12|pow+6
Дальний прицел|binoculars|3|8|life+6
Свой дрон|cctv-camera|1|45|drone+1
Второй рывок|run|1|60|dashes+1
Щит на дорожку|checked-shield|2|24|start:shield1
Охотничий билет|wolf-head|4|14|?boss:dmg+5
Реванш|angry-eyes|3|16|?low:dmg+10
Разогретый ствол|heat-haze|3|14|?first:rate+12
Саперные курсы|land-mine|3|12|boomr+5
Крепкий сон|night-sleep|3|12|heal+12
Заначка на жизнь|heart-plus|1|80|lives+1`;
