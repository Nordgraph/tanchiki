// Детали. семейство: строки «редкость|максимум|имя|иконка|эффект». Редкость 0..3, звёздочка в начале: только вдвоём.
export const FAM = {
  fire: { n: 'Огонь', c: '#e2551f', i: 'flame', b3: 'burnm+40', b6: 'killburn:nova3,1 burn+25' },
  ice: { n: 'Холод', c: '#3f9fd0', i: 'snowflake-1', b3: '?cold:dmg+25', b6: 'killcold:ring8,0.8 hit~6:frz1' },
  volt: { n: 'Ток', c: '#c79a12', i: 'lightning-arc', b3: 'hit~8:bolt1', b6: 'every3:arc5,1.2 pow+20' },
  acid: { n: 'Химия', c: '#5f9a28', i: 'acid-blob', b3: '?acid:dmg+20', b6: 'killacid:acid2.6,3 hit~15:acidt' },
  boom: { n: 'Взрывчатка', c: '#b3392c', i: 'dynamite', b3: 'boomr+20', b6: 'kill~30:nova3,1 pow+20' },
  gun: { n: 'Стволы', c: '#7a6a52', i: 'heavy-bullets', b3: 'rate+12', b6: 'barrel+1 dmg-10' },
  aim: { n: 'Прицел', c: '#a8336e', i: 'crosshair', b3: 'crit+10', b6: 'critx+60 crit+8' },
  dash: { n: 'Моторы', c: '#2a8f86', i: 'rocket-thruster', b3: 'spd+10 dash+15', b6: 'dashes+1 dash:nova3,1' },
  armor: { n: 'Броня', c: '#5b6b80', i: 'armor-upgrade', b3: 'hp+40', b6: 'taken-15 every12:shield1' },
  bot: { n: 'Роботы', c: '#6a55b8', i: 'delivery-drone', b3: 'drone+1', b6: 'drone+2 every20:turret8' },
  loot: { n: 'Барыга', c: '#b8860b', i: 'swap-bag', b3: 'scrap+25 luck+1', b6: '?rich:dmg+35 price-15' },
  team: { n: 'Экипаж', c: '#b0573f', i: 'shaking-hands', b3: 'cool+12 gcool+12', b6: 'abil:theal12 abil:rage5,30' },
};
// старые детали по семействам
export const OLD = { dmg: 'gun', rate: 'gun', hp: 'armor', speed: 'dash', barrel: 'aim', crit: 'aim', cool: 'team', turbine: 'dash', magnet: 'loot', regen: 'armor', ric: 'gun', pierce: 'aim', twin: 'gun', side: 'gun', back: 'gun', burn: 'fire', frost: 'ice', boom: 'boom', mine: 'boom', drone: 'bot', vamp: 'loot', thorns: 'armor', bond: 'team', medic: 'team', homing: 'bot', tesla: 'volt', rockets: 'boom', salute: 'boom', giant: 'gun', berserk: 'armor', wave: 'dash', hunter: 'aim', trophy: 'loot', dashfix: 'dash', pouch: 'team', slope: 'armor', shield: 'armor', hype: 'gun', spin: 'gun', boomer: 'gun', napalm: 'fire', exec: 'aim', far: 'aim', close: 'gun', splitter: 'boom', echo: 'gun', orb: 'volt', saw: 'bot' };
export const PARTS = {
  fire: `
0|5|Сухие дрова|wood-pile|burn+15
0|4|Керосинка|oil-drum|?burn:dmg+15
0|3|Тёплый свитер|wool|regen+0.6 burnm+10
0|3|Жаропрочная краска|paint-roller|?crowd:taken-10
0|3|Угольная топка|coal-pile|?burn:rate+10
1|3|Паяльная лампа|lit-candelabra|burnm+40
1|2|Горелый след|burning-passion|dash:fire2.2,3
1|2|Горячий приём|heat-haze|hurt@3:fire3,3
1|2|Жар-птица|fire-bottle|kill~25:fire2.6,4
1|2|Дыхание дракона|dragon-breath|every4:fan7,0.6
1|2|Коктейль дяди Миши|molotov|shot12:bomb2.8,1
1|1|Фитиль|unlit-bomb|?burn:crit+15
2|2|Поджигатель|fire-ring|killburn:nova3,1.1
2|1|Метеорит|meteor-impact|every6:barrage3,1.2
2|1|Горн кузнеца|anvil-impact|burn+30 burnm+50
2|1|Карманный вулкан|volcano|abil:barrage6,1.1
3|1|Сердце дракона|dragon-head|burn+60 burnm+100 killburn:nova3.6,1.4`,
  ice: `
0|3|Мороженое в бардачке|ice-cream-cone|frost+1 dmg+6
0|4|Ледоруб|fire-axe|?cold:dmg+18
0|3|Шипованная резина|snow-bottle|spd+6 dash:chill5
0|3|Холодная голова|ice-cube|?cold:crit+10
0|3|Термос с окрошкой|thermometer-cold|hp+15 cool+6
1|2|Сосулька в стволе|icicles-fence|hit~8:frz1
1|2|Каток во дворе|frozen-ring|dash:ice2.8,4
1|2|Снежная баба|snowman|hurt@4:chill8 hurt@4:ice3,3
1|2|Град|snowing|every5:barrage4,0.7
1|2|Морозильная камера|frozen-body|kill~20:ice3,4
1|1|Полярник|polar-star|?cold:rate+20
1|2|Снежки|snowing|shot8:fan5,0.6
2|2|Ледяная глыба|ice-golem|killcold:ring10,0.9
2|1|Криопушка|ice-bolt|frost+1 hit~14:frz1.4
2|1|Арктический ветер|wind-hole|every7:push6 every7:chill9
2|1|Вечная мерзлота|frozen-orb|abil:stun11,1.6 abil:chill12
3|1|Дед Мороз|ice-spell-cast|frost+1 hit~18:frz1.6 killcold:nova3.6,1.4`,
  volt: `
0|5|Свежие батарейки|battery-pack|pow+12
0|3|Мокрые провода|plug|hit~5:bolt1
0|3|Зарядка от прикуривателя|battery-75|cool+8 gcool+8
0|3|Статика|power-lightning|kill~20:bolt2
0|3|Заземление|energy-shield|taken-6 hurt@5:bolt2
1|2|Электрошокер|electric-whip|hit~7:frz0.6
1|2|Гирлянда|sparkles|shot9:arc4,1
1|2|Генератор на педалях|wind-turbine|?move:rate+18
1|2|Молния в бутылке|lightning-trio|abil:bolt6,1.4
1|2|Розетка смерти|electrical-socket|hurt@4:stun7,0.8
1|2|Воздушный змей Франклина|kite|every5:bolt3,1.3
1|1|Проводник|electric-whip|crit:arc3,0.7
2|1|Грозовая туча|lightning-storm|every3:bolt2,1.4
2|1|Электродвигатель|lightning-spanner|spd+12 dash:arc5,1.2
2|2|Шаровая батарея|orb-direction|shot20:orb1
2|1|Короткое замыкание|electrical-resistance|crit~35:stun4,0.5
3|1|Подстанция в багажнике|power-generator|every2:arc6,1.5 pow+30`,
  acid: `
0|4|Едкий запах|poison-cloud|?acid:dmg+16
0|3|Лимонад «Дюшес»|soda-can|hit~8:acidt
0|3|Перчатки химика|rubber-boot|pow+8 hp+12
0|3|Ржавые гвозди|nails|?weak:dmg+15
0|3|Уксус|vial|kill~15:acid2.2,3
1|2|Протечка|chemical-drop|dash:acid2.4,3
1|2|Слизень в стволе|snail|hit~20:acidt dmg+6
1|2|Аккумуляторная кислота|bubbling-flask|shot10:bomb2.6,0.8 shot10:melt8
1|2|Грибной суп|mushrooms-cluster|kill:heal1 ?acid:dmg+8
1|2|Дихлофос|spray|every6:melt9
1|2|Болотная жижа|swamp|hurt@4:acid3.2,4
1|1|Растворитель|poison|?acid:crit+16
2|2|Цепная реакция|molecule|killacid:nova3,1 killacid:melt6
2|1|Царская водка|potion-ball|hit~30:acidt ?acid:dmg+20
2|1|Чумной доктор|plague-doctor-profile|abil:melt14 abil:acid4,5
2|1|Мутаген|mad-scientist|hp+30 regen+1.5 dmg+15
3|1|Реактор-самогонщик|chemical-tank|hit~40:acidt killacid:acid3,4 ?acid:dmg+45`,
  boom: `
0|4|Петарды|firework-rocket|boomr+12 dmg+5
0|3|Чёрный порох|powder|pow+10
0|3|Мешок гвоздей|powder-bag|kill~15:ring6,0.7
0|3|Осколочная рубашка|cluster-bomb|shot10:ring8,0.5
0|2|Сапёрная лопатка|spade|dash~50:mine1 hp+10
1|2|Гранатомёт на синей изоленте|grenade|shot9:bomb3,1.2
1|2|Чемодан без ручки|briefcase|kill8:barrage4,1.2
1|2|Динамит в термосе|dynamite|hurt@5:nova4,1.3
1|2|Кассетный боеприпас|carpet-bombing|shot14:line5,0.9
1|3|Тротил россыпью|bolt-bomb|boom+0.7 dmg-5
1|2|Звоночек артиллерии|field-gun|every8:barrage5,1
1|1|Подрывник|time-bomb|abil:nova6,2
2|2|Град «Привет соседям»|rocket|shot16:missile5,0.9
2|1|Ядрёный батон|nuclear-bomb|every12:bomb7,4
2|1|Детонатор|plasma-bolt|crit~40:nova2.4,0.8
2|1|Самоделкин|mine-explosion|kill~35:nova3.2,1.1
3|1|Царь-бомба|nuclear|boomr+40 kill10:nova9,4 boom+0.8`,
  gun: `
0|6|Тяжёлый лом|crowbar|dmg+14 bspd-5
0|6|Смазка «Солидол»|oil-can|rate+10
0|3|Широкое дуло|earth-worm|size+25 dmg+6
0|3|Второе дыхание|lungs|?low:rate+25
0|3|Лента подлиннее|ammo-box|rate+7 life+12
1|3|Тройник|triple-corn|barrel+1 dmg-28
1|2|Пружина от дивана|coiled-nail|ric+1 dmg+6
1|2|Свинцовый дождь|bullet-impacts|shot7:fan5,0.6
1|1|Стрельба стоя|sentry-gun|?still:rate+35
1|1|Стрельба с ходу|tank-tread|?move:dmg+22
1|2|Перезарядка плечом|shoulder-armor|kill:fast2,25
1|2|Гвоздомёт|nailed-foot|dmg-12 rate+32
2|1|Шестиствольная шарманка|minigun|rate+45 dmg-15 acc-20
2|1|Вертушка «Мельница»|windmill|every4:ring14,0.8
2|1|Последний патрон|bullet-bill|shot10:snipe3
2|1|Батарея|cannon-shot|barrel+1 rate-10
3|1|Оркестр|trombone|barrel+2 dmg-35 shot8:fan9,0.6`,
  aim: `
0|5|Соколиный глаз|hawk-emblem|crit+7
0|4|Заточка|sword-smithing|critx+20
0|3|Уровень и отвес|scales|acc+25 dmg+6
0|3|Наводчик-отличник|graduate-cap|?far:dmg+16
0|3|Первый выстрел|bullseye|?fresh:dmg+25
1|2|Лазерная указка|laser-sparks|hom+1 crit+4
1|2|Удар под башню|broken-shield|crit~30:acidt
1|2|Добивание|headshot|?weak:dmg+25
1|2|Снайперская дремота|sleepy|?still:crit+20
1|2|Глазомер|eyeball|?elite:crit+20 ?boss:crit+10
1|2|Метроном|metronome|shot5:snipe1.5
1|1|Хирург|scalpel|critx+40 crit+5
2|1|Крит-машина|laser-precision|crit+18
2|1|Кровавая луна|moon|crit:heal1 crit+6
2|1|Рентген|ribcage|pierce+1 crit+10
2|1|Туз в рукаве|ace|kill:rage3,30
3|1|Око бури|third-eye|crit+20 critx+80 crit~25:snipe1`,
  dash: `
0|4|Прямоточный выхлоп|car-seat|spd+7
0|4|Лёгкие диски|car-wheel|dash+12
0|3|Гонщик|full-motorcycle-helmet|?move:dmg+8 spd+3
0|3|Таран «Баран»|ram|ram+60
0|3|Резвый старт|speedometer|?first:spd+20,rate+15
1|2|Нитро|jet-pack|dash:rush2,30
1|2|Дрифт|tire-tracks|dash:fast2,30
1|2|Искры из-под гусениц|afterburn|dash:ring8,0.7
1|2|Ложный след|footsteps|dash@8:decoy4
1|2|Подскок|kangaroo|kill~18:dashr
1|2|Обманка|run|dodge+6 spd+5
1|1|Каток|steamroller|ram:heal3 ram+80
2|1|Гиперзвук|supersonic-arrow|dash:line6,1.1
2|1|Фантомный бак|ghost|dash@5:ghost1.6
2|1|Торнадо|tornado|dash:vortex6,1.6
2|1|Вечный занос|spinning-wheel|dashes+1
3|1|Болид|race-car|spd+25 dashes+1 dash:nova3.6,1.6`,
  armor: `
0|6|Кастрюля на лобовой|cooking-pot|hp+20
0|4|Двойное днище|layered-armor|taken-5
0|3|Аптечка в бардачке|first-aid-kit|fix:heal10 hearts+30
0|3|Гаечный ключ|spanner|regen+0.8
0|3|Мешки с песком|stone-wall|?still:taken-20
1|2|Ковёр на броню|red-carpet|hp+35 regen+0.5
1|2|Ёжик|hedgehog|hurt@2:ring10,0.7
1|2|Запасной щит|shield-reflect|every14:shield1
1|2|Второй шанс|heart-shield|low@30:healp25 low@30:shield2
1|2|Злопамятный|angry-eyes|hurt:rage4,25
1|2|Титановый зуб|tooth|hp+25 dmg+8
1|2|Амортизатор|spring|hurt@6:push5
2|1|Толстокожий|rhinoceros-horn|taken-14 hp+20
2|1|Крепостная стена|castle|start:shield3 every18:shield1
2|1|Вампирский кузов|vampire-dracula|kill:heal2.5
2|1|Панцирь|turtle-shell|hurt@10:inv1.6
3|1|Несокрушимый|abdominal-armor|hpm+50 taken-15 every10:shield1`,
  bot: `
0|3|Паяльник|soldering-iron|pow+8 rate+4
0|3|Запчасти от пылесоса|vacuum-cleaner|kill~10:drone1,10
0|3|Робот-мойщик|robot-golem|regen+0.7 taken-3
0|2|Комариный рой|amber-mosquito|start:drone2,15
0|3|Микросхема|processor|hom+1 cool+5
1|3|Ещё один дрон|cctv-camera|drone+1
1|2|Турельщик|turret|every22:turret9
1|2|Рой ос|wasp-sting|shot12:missile2,0.8
1|2|Умный дом|house|start:turret14
1|2|Робопёс|jumping-dog|kill15:turret10
1|2|Автопилот|autogun|?still:dmg+20 hom+1
1|1|Газонокосилка|circular-saw|saw+1
2|2|Эскадрилья|biplane|drone+2
2|1|Ракетный дрон|delivery-drone|every3:missile1,1.2
2|1|Аниматроник|robot-antennas|every16:decoy7
2|1|Восстание тостеров|toaster|kill~20:drone2,8 pow+15
3|1|Материнская плата|artificial-hive|drone+3 every2.5:missile1,1`,
  loot: `
0|4|Кошелёк на резинке|wallet|scrap+15
0|2|Авоська|shopping-bag|mag+60 scrap+8
0|3|Металлолом|metal-bar|pick12:heal2
0|3|Чаевые|two-coins|kill~10:scrap2
0|3|Скидочная карта|price-tag|price-10
1|2|Барахольщик|cardboard-box|?rich:dmg+20
1|2|Счастливый носок|socks|luck+1 crit+4
1|2|Золотые руки|hand|pick20:shield1
1|2|Налоговая|receive-money|kill12:scrap15
1|1|Нищий, но гордый|robber|?poor:dmg+35
1|2|Контрабанда|swap-bag|fix:rage6,30 hearts+40
1|1|Ломбард|cash|price-20 reroll+1
2|1|Дорогой патрон|diamond-hard|shot15:snipe4 scrap+15
2|1|Золотая лихорадка|gold-mine|pick10:bolt2,1.2
2|1|Олигарх|crown-coin|?rich:rate+25,crit+10
2|1|Пылесос судьбы|vortex|every9:loot mag+100 scrap+20
3|1|Печатный станок|pay-money|scrap+60 ?rich:dmg+50 kill~15:scrap3`,
  team: `
0|4|Кофе из термоса|coffee-mug|cool+9
0|3|Набитые карманы|cargo-crate|gcool+12
0|4|Учебная тревога|ringing-bell|pow+10 hp+8
0|3|Песня экипажа|musical-notes|abil:rage4,25
0|3|Бутерброд на двоих|sandwich|abil:heal12
1|2|Ещё одна кнопка|button-finger|gads+1
1|2|Командирский голос|megaphone|abil:rally4
1|2|Отвёртка на 12|screwdriver|abil:gcd4 gad:cd2
1|2|Разогрев|hot-surface|?abil:dmg+18
1|2|Фокусник|magic-hat|gad:ghost2 gad:heal6
1|2|Полный магазин|ammo-box|gad:fast4,40
*1|2|Братан, держись|high-five|abil:theal15
*1|2|Стальное плечо|shoulder-scales|?ally:taken-18
2|1|Рацпредложение|idea|hit~6:cd0.6
2|1|Два в одном|double-shot|gad:missile4,1 gads+1
2|1|Кнопка «Всё сразу»|big-gear|cool+25 pow+20
*2|1|Танкопати|party-popper|abil:tshield1 abil:rally5
3|1|Генштаб|rank-3|cool+30 gcool+30 abil:barrage6,1.2 pow+25`,
};
