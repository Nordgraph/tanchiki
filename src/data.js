// Все цифры и тексты игры: танки, враги, детали, реликвии, проклятия, события, карта забега.
export const T = 2, W = 32, H = 22, WW = W * T, HH = H * T;
export const PROTO = 2;
export const PCOL = ['#ff7a2f', '#19c3b2'];

export function rng(seed) {
  let a = seed >>> 0;
  const f = () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  f.int = (n) => Math.floor(f() * n);
  f.pick = (arr) => arr[Math.floor(f() * arr.length)];
  f.shuffle = (arr) => { const b = arr.slice(); for (let i = b.length - 1; i > 0; i--) { const j = f.int(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  return f;
}

// ---------- танки игроков ----------
export const TANKS = {
  scout: { name: 'Шустрик', hp: 90, speed: 11.5, dmg: 8, rate: 6, bspd: 34, spread: 0.06, life: 0.85, pellets: 1, boom: 0,
    abName: 'Форсаж', abCd: 14, abDur: 4, ab: 'Четыре секунды стреляешь вдвое чаще и едешь быстрее.', txt: 'Лёгкий пулемётный танк. Быстрый, но хрупкий.', cost: 0 },
  hammer: { name: 'Кувалда', hp: 150, speed: 7.8, dmg: 34, rate: 1.55, bspd: 28, spread: 0.02, life: 1.2, pellets: 1, boom: 2.2,
    abName: 'Купол', abCd: 16, abDur: 5.5, ab: 'Ставит купол: вражеские снаряды гаснут, ваши изнутри бьют на 40% сильнее.', txt: 'Тяжёлый танк с фугасами. Медленный, зато держит удар.', cost: 0 },
  engineer: { name: 'Кулибин', hp: 110, speed: 9.2, dmg: 15, rate: 3.2, bspd: 32, spread: 0.035, life: 1.05, pellets: 1, boom: 0,
    abName: 'Турель', abCd: 15, abDur: 12, ab: 'Турель стреляет сама и чинит обоих, пока вы рядом с ней.', txt: 'Ровный по всем цифрам. Силён рядом с напарником.', cost: 20 },
  porcupine: { name: 'Дикобраз', hp: 105, speed: 9.8, dmg: 8, rate: 1.7, bspd: 30, spread: 0.3, life: 0.5, pellets: 6, boom: 0,
    abName: 'Залп', abCd: 13, abDur: 0, ab: 'Восемь ракет сами находят цели.', txt: 'Дробовик на гусеницах. Работает в упор.', cost: 30 },
  // настоящие машины, только игрушечные
  t34: { name: 'Т-34', real: 'СССР, 1940', hp: 112, speed: 10.4, dmg: 17, rate: 2.9, bspd: 33, spread: 0.03, life: 1.05, pellets: 1, boom: 0,
    abName: 'Ура!', abCd: 16, abDur: 6, ab: 'Шесть секунд вы оба бьёте на 30% сильнее и едете быстрее.', txt: 'Легенда: ровный, шустрый, прощает ошибки.', cost: 0 },
  sherman: { name: 'Шерман', real: 'США, 1942', hp: 118, speed: 9.3, dmg: 11, rate: 4.4, bspd: 33, spread: 0.045, life: 0.95, pellets: 1, boom: 0,
    abName: 'Дымзавеса', abCd: 15, abDur: 7, ab: 'Облако дыма: внутри враги вас не видят, а урон по вам втрое меньше.', txt: 'Высокий, надёжный и часто стреляет.', cost: 0 },
  renault: { name: 'Рено ФТ', real: 'Франция, 1917', hp: 72, speed: 10.6, dmg: 10, rate: 4.2, bspd: 32, spread: 0.04, life: 1, pellets: 1, boom: 0, hb: 0.55, size: 0.8,
    abName: 'Невидимка', abCd: 13, abDur: 4, ab: 'Четыре секунды враги тебя не видят, а каждый выстрел критует.', txt: 'Крошечный прадедушка всех танков. В него трудно попасть.', cost: 10 },
  kv2: { name: 'КВ-2', real: 'СССР, 1940', hp: 165, speed: 6.8, dmg: 74, rate: 0.82, bspd: 25, spread: 0.02, life: 1.4, pellets: 1, boom: 3.1,
    abName: 'Бетонобой', abCd: 14, abDur: 0, ab: 'Снаряд размером с холодильник. Сносит даже бетон.', txt: 'Башня с дом, гаубица 152 мм. Стреляет редко, но больно.', cost: 20 },
  tiger: { name: 'Тигр', real: 'Германия, 1942', hp: 142, speed: 7.8, dmg: 40, rate: 1.4, bspd: 46, spread: 0.008, life: 1.05, pellets: 1, boom: 0, pierce: 1,
    abName: 'Ахт-ахт', abCd: 12, abDur: 0, ab: 'Один выстрел навылет через всех на линии, шесть обычных уронов.', txt: 'Точный и дальнобойный, пробивает двоих сразу.', cost: 28 },
  merkava: { name: 'Меркава', real: 'Израиль, 1979', hp: 145, speed: 8.6, dmg: 25, rate: 2, bspd: 36, spread: 0.02, life: 1.1, pellets: 1, boom: 0,
    abName: 'Десант', abCd: 17, abDur: 9, ab: 'Из кормы вылезают три турели. Стреляют и чинят, пока вы рядом.', txt: 'Бережёт экипаж: крепкая и с сюрпризом в багажнике.', cost: 35 },
  abrams: { name: 'Абрамс', real: 'США, 1980', hp: 132, speed: 10.2, dmg: 29, rate: 1.75, bspd: 42, spread: 0.012, life: 1.05, pellets: 1, boom: 1.3,
    abName: 'Авиаудар', abCd: 15, abDur: 0, ab: 'Полоса взрывов от тебя через прицел.', txt: 'Современный: быстрый, точный, с турбиной вместо дизеля.', cost: 40 },
  maus: { name: 'Маус', real: 'Германия, 1944', hp: 240, speed: 5.8, dmg: 27, rate: 1.5, bspd: 32, spread: 0.02, life: 1.15, pellets: 1, boom: 0, barrels: 2, size: 1.22, hb: 1.05,
    abName: 'Крепость', abCd: 16, abDur: 5, ab: 'Пять секунд все враги лупят в тебя, а проходит только четверть урона.', txt: 'Самый тяжёлый танк в истории. Едет, как шкаф, и держит, как шкаф.', cost: 50 },
};

// ---------- детали (обычная прокачка). r: 0 обычная, 1 редкая, 2 эпическая ----------
export const UPS = {
  dmg: { r: 0, n: 'Толстый снаряд', d: 'Урон +20%', i: 'heavy-bullets', max: 9 },
  rate: { r: 0, n: 'Автомат заряжания', d: 'Скорострельность +15%', i: 'reload-gun-barrel', max: 7 },
  hp: { r: 0, n: 'Ещё слой брони', d: 'Прочность +25 и ремонт на 25', i: 'armor-upgrade', max: 9 },
  speed: { r: 0, n: 'Мотор от «Камаза»', d: 'Скорость +10%', i: 'big-gear', max: 4 },
  barrel: { r: 0, n: 'Длинный ствол', d: 'Снаряды летят на 25% быстрее и дальше, разброс меньше', i: 'cannon', max: 3 },
  crit: { r: 0, n: 'Новый прицел', d: 'Шанс крита +10%', i: 'crosshair', max: 6 },
  cool: { r: 0, n: 'Радиатор', d: 'Умение готово на 15% быстрее', i: 'computer-fan', max: 4 },
  turbine: { r: 0, n: 'Турбина', d: 'Рывок готов на 20% быстрее', i: 'rocket-thruster', max: 3 },
  magnet: { r: 0, n: 'Магнит', d: 'Лут летит издалека, шестерёнок +25%', i: 'magnet', max: 2 },
  regen: { r: 0, n: 'Сварщик на броне', d: 'Чинит 1 прочность в секунду', i: 'wrench', max: 4 },
  ric: { r: 1, n: 'Рикошет', d: 'Снаряд отскакивает от стен ещё 1 раз', i: 'ricochet', max: 3 },
  pierce: { r: 1, n: 'Бронебойный', d: 'Снаряд пробивает ещё 1 врага', i: 'supersonic-bullet', max: 3 },
  twin: { r: 1, n: 'Спарка', d: 'Ещё один ствол, но каждый снаряд слабее на 25%', i: 'bullets', max: 2 },
  side: { r: 1, n: 'Бортовые пушки', d: 'Выстрелы вбок, 45% урона', i: 'split-arrows', max: 1 },
  back: { r: 1, n: 'Кормовая пушка', d: 'Выстрел назад, 70% урона', i: 'return-arrow', max: 1 },
  burn: { r: 1, n: 'Зажигалка', d: 'Попадание поджигает: ещё 40% урона за 2 с', i: 'flame', max: 3 },
  frost: { r: 1, n: 'Незамерзайка', d: 'Попадание замедляет врага на 35%', i: 'snowflake-1', max: 1 },
  boom: { r: 1, n: 'Фугас', d: 'Снаряды взрываются по площади', i: 'mine-explosion', max: 3 },
  mine: { r: 1, n: 'Минёр', d: 'Рывок оставляет мину', i: 'land-mine', max: 3 },
  drone: { r: 1, n: 'Дрон', d: 'Кружит рядом и стреляет сам', i: 'delivery-drone', max: 4 },
  vamp: { r: 1, n: 'Разбор на запчасти', d: 'Убийство чинит 2 прочности', i: 'gears', max: 3 },
  thorns: { r: 1, n: 'Активная броня', d: 'Попали в тебя: 12 осколков во все стороны', i: 'spiked-armor', max: 2 },
  bond: { r: 1, n: 'Плечом к плечу', d: 'Рядом с напарником урон +30%', i: 'shaking-hands', max: 2, coop: 1 },
  medic: { r: 1, n: 'Полевой ремонт', d: 'Поднимаешь напарника вдвое быстрее и почти целым', i: 'medical-pack', max: 1, coop: 1 },
  homing: { r: 2, n: 'Самонаведение', d: 'Снаряды доворачивают на цель', i: 'convergence-target', max: 1 },
  tesla: { r: 2, n: 'Катушка Теслы', d: 'Каждое 4-е попадание бьёт цепной молнией', i: 'chain-lightning', max: 2 },
  rockets: { r: 2, n: 'Ракетная кассета', d: 'Каждый 6-й выстрел пускает 2 ракеты', i: 'missile-swarm', max: 2 },
  salute: { r: 2, n: 'Салют', d: 'Убитые тобой враги взрываются', i: 'firework-rocket', max: 2 },
  giant: { r: 2, n: 'Калибр 152', d: 'Урон +70%, огромный снаряд, но стреляешь на 20% реже', i: 'cannon-ball', max: 2 },
  berserk: { r: 2, n: 'Бешенство', d: 'Чем меньше прочности, тем больше урон, до +80%', i: 'enrage', max: 1 },
  wave: { r: 2, n: 'Ударная волна', d: 'Рывок отбрасывает врагов и гасит снаряды рядом', i: 'sonic-boom', max: 2 },
  hunter: { r: 0, n: 'Охотник за головами', d: 'Урон по элите и боссам +20%', i: 'target-shot', max: 4 },
  trophy: { r: 0, n: 'Трофейщик', d: 'Враги чаще роняют ремкомплекты', i: 'first-aid-kit', max: 2 },
  dashfix: { r: 0, n: 'Подорожник', d: 'Рывок чинит 4 прочности', i: 'healing', max: 3 },
  pouch: { r: 0, n: 'Подсумок', d: 'Снаряжение готово на 20% быстрее', i: 'knapsack', max: 3 },
  slope: { r: 1, n: 'Наклонная броня', d: '12% снарядов просто отскакивают от тебя', i: 'armor-punch', max: 3 },
  shield: { r: 1, n: 'Силовой щит', d: 'Раз в 12 секунд полностью гасит одно попадание', i: 'shield-echoes', max: 2 },
  hype: { r: 1, n: 'Кураж', d: 'Каждое убийство: стреляешь на 5% чаще, до 10 раз. Сгорает без убийств', i: 'megaphone', max: 2 },
  spin: { r: 1, n: 'Раскрутка', d: 'Держишь огонь: скорострельность растёт до +50%', i: 'clockwise-rotation', max: 1 },
  boomer: { r: 1, n: 'Бумеранг', d: 'Снаряд долетает до конца и возвращается', i: 'boomerang', max: 1 },
  napalm: { r: 1, n: 'Напалм', d: 'Убитые оставляют горящую лужу', i: 'fire-zone', max: 2 },
  exec: { r: 1, n: 'Контрольный', d: 'Обычные враги умирают, если осталось меньше 15% прочности', i: 'decapitation', max: 1 },
  far: { r: 1, n: 'Дальнобой', d: 'Чем дальше цель, тем больнее, до +50%', i: 'spyglass', max: 2 },
  close: { r: 1, n: 'В упор', d: 'По врагам рядом урон +40%', i: 'punch', max: 2 },
  splitter: { r: 2, n: 'Осколочный', d: 'Попав, снаряд разлетается на 3 осколка', i: 'cluster-bomb', max: 2 },
  echo: { r: 2, n: 'Эхо', d: 'Каждый 4-й выстрел повторяется сам', i: 'echo-ripples', max: 2 },
  orb: { r: 2, n: 'Шаровая молния', d: 'Каждые 5 секунд медленный шар жжёт всё на пути', i: 'thunderball', max: 2 },
  saw: { r: 2, n: 'Циркулярка', d: 'Вокруг танка крутятся две пилы', i: 'circular-sawblade', max: 2 },
};

// ---------- снаряжение: второй активный скилл на F, носишь одно ----------
export const GADS = {
  g_nade: { n: 'Граната', d: 'Летит в прицел и рвётся на всю округу', i: 'grenade', cd: 7 },
  g_kit: { n: 'Ремкомплект', d: 'Чинит 35% тебе и напарнику рядом', i: 'monkey-wrench', cd: 22 },
  g_emp: { n: 'ЭМИ', d: 'Глушит всех вокруг на 2,5 с и гасит снаряды', i: 'electric', cd: 18 },
  g_air: { n: 'Авианалёт', d: 'Полоса взрывов через прицел', i: 'bombing-run', cd: 16 },
  g_blink: { n: 'Телепорт', d: 'Прыжок в прицел, на старом месте взрыв', i: 'teleport', cd: 8 },
  g_wall: { n: 'Стенка', d: 'Строит кирпичную стену перед тобой', i: 'brick-wall', cd: 11 },
  g_decoy: { n: 'Надувной танк', d: 'Враги бьют по нему 6 секунд, потом он лопается взрывом', i: 'balloon-dog', cd: 16 },
  g_laser: { n: 'Лазер', d: 'Полторы секунды режет всё на линии прицела', i: 'laser-blast', cd: 14 },
  g_smoke: { n: 'Дымовуха', d: 'Облако, в котором враги вас не видят', i: 'smoke-bomb', cd: 16 },
};

// ---------- реликвии: каждая в одном экземпляре ----------
export const RELICS = {
  r_wire: { n: 'Сцепка', d: 'Между тобой и напарником натянут провод под током. Жжёт всех, кто на пути', i: 'lightning-arc', coop: 1 },
  r_glass: { n: 'Стеклянная башня', d: 'Урон +80%, но прочность вдвое меньше', i: 'cracked-glass' },
  r_boots: { n: 'Второй бак', d: 'Два рывка подряд', i: 'fuel-tank' },
  r_tape: { n: 'Синяя изолента', d: 'Раз за бой смертельный удар оставляет 1 прочность и даёт 2 с неуязвимости', i: 'measure-tape' },
  r_sandwich: { n: 'Бутер бати', d: 'После боя чинит 30% прочности', i: 'sandwich' },
  r_horseshoe: { n: 'Подкова на броне', d: 'Криты бьют втрое, шанс крита +8%', i: 'horseshoe' },
  r_purse: { n: 'Заначка прапора', d: 'Шестерёнок на 60% больше', i: 'swap-bag' },
  r_perpetual: { n: 'Вечный двигатель', d: 'Каждое убийство ускоряет умение на 0,7 с', i: 'perpendicular-rings' },
  r_rod: { n: 'Громоотвод', d: 'Умение бьёт молнией по шести врагам', i: 'lightning-branches' },
  r_uran: { n: 'Урановый лом', d: 'Всё живое рядом с тобой светится и теряет прочность', i: 'radioactive' },
  r_gold: { n: 'Золотой снаряд', d: 'Каждый 8-й выстрел бьёт в 5 раз сильнее', i: 'gold-shell' },
  r_blood: { n: 'Общий котёл', d: 'Твои убийства чинят напарника на 3', i: 'heart-plus', coop: 1 },
  r_four: { n: 'Наградной планшет', d: 'На выбор даётся на одну деталь больше', i: 'card-pick' },
  r_mirror: { n: 'Зеркало от «Жигулей»', d: 'Рывок отражает вражеские снаряды обратно', i: 'mirror-mirror' },
  r_collect: { n: 'Полка с трофеями', d: 'Урон +7% за каждую твою реликвию', i: 'trophies-shelf' },
  r_cuckoo: { n: 'Часы с кукушкой', d: 'Попали в тебя: все рядом замирают на секунду. Не чаще раза в 8 с', i: 'cuckoo-clock' },
  r_pig: { n: 'Копилка', d: 'Урон +1% за каждые 8 шестерёнок в кармане, до +40%', i: 'piggy-bank' },
  r_powder: { n: 'Лишний порох', d: 'Все твои взрывы на 35% шире', i: 'dynamite' },
  r_last: { n: 'Последнее слово', d: 'Когда тебя подбивают, всё вокруг взлетает на воздух', i: 'skull-crossed-bones' },
  r_first: { n: 'Кто первый встал', d: 'Первые 10 секунд боя урон вдвое больше', i: 'stopwatch' },
  r_paint: { n: 'Свежая краска', d: 'Пока ты целый, урон +40%', i: 'paint-bucket' },
  r_cat: { n: 'Кот-механик', d: 'Пять секунд без попаданий, и кот начинает чинить', i: 'cat' },
  r_mag: { n: 'Глубокие карманы', d: 'Два заряда снаряжения', i: 'ammo-box' },
  r_second: { n: 'Запасная башня', d: 'Один раз за забег сам встаёшь на полную', i: 'tank' },
};
export const CURSES = {
  c_rust: { n: 'Ржавчина', d: 'Прочность −25%', i: 'broken-shield' },
  c_drunk: { n: 'Косой наводчик', d: 'Разброс сильно больше', i: 'beer-stein' },
  c_leak: { n: 'Дырявый бак', d: 'Рывок вдвое дольше готовится', i: 'barrel-leak' },
  c_hole: { n: 'Дырка в кармане', d: 'Шестерёнок вдвое меньше', i: 'paper-bag-open' },
  c_sugar: { n: 'Сахар в баке', d: 'Скорость −15%', i: 'snail' },
  c_tight: { n: 'Тугой затвор', d: 'Стреляешь на 15% реже', i: 'padlock' },
  c_target: { n: 'Мишень на борту', d: 'Получаешь на 20% больше урона', i: 'archery-target' },
};
export const RARITY = ['Обычная', 'Редкая', 'Эпическая'];

// ---------- ангар: постоянная прокачка за жетоны ----------
export const PERKS = {
  hp: { n: 'Заводская броня', d: 'Прочность +8 за уровень', i: 'armor-upgrade', max: 5, cost: [6, 10, 15, 22, 30] },
  dmg: { n: 'Пристрелка', d: 'Урон +4% за уровень', i: 'heavy-bullets', max: 5, cost: [6, 10, 15, 22, 30] },
  scrap: { n: 'Аванс', d: 'Старт с 25 шестерёнками за уровень', i: 'swap-bag', max: 3, cost: [5, 10, 18] },
  reroll: { n: 'Связи на складе', d: 'Бесплатный переброс деталей за уровень', i: 'rolling-dices', max: 3, cost: [8, 14, 24] },
  start: { n: 'Не с пустыми руками', d: 'Начинаешь забег со случайной редкой деталью', i: 'card-pick', max: 1, cost: [28] },
  luck: { n: 'Фарт', d: 'Чаще попадаются редкие и эпические детали', i: 'clover', max: 3, cost: [10, 18, 28] },
};

// ---------- враги ----------
export const EN = {
  scout: { n: 'Блоха', hp: 22, spd: 8.5, r: 0.75, pref: 8, range: 15, cd: 1.7, bspd: 14, dmg: 7, cost: 1, scrap: 1, from: 0 },
  grunt: { n: 'Жестянка', hp: 42, spd: 5, r: 0.95, pref: 10, range: 18, cd: 2, bspd: 13, dmg: 10, cost: 1.5, scrap: 2, from: 0 },
  bomber: { n: 'Бешеный', hp: 28, spd: 9.6, r: 0.75, pref: 0, range: 0, cd: 1, bspd: 0, dmg: 24, cost: 1.2, scrap: 1, from: 1 },
  shield: { n: 'Заслонка', hp: 90, spd: 4.6, r: 1.05, pref: 5, range: 13, cd: 2.2, bspd: 13, dmg: 11, cost: 3, scrap: 3, from: 2 },
  mortar: { n: 'Самовар', hp: 60, spd: 3.4, r: 1, pref: 17, range: 26, cd: 3.4, bspd: 0, dmg: 20, cost: 2.6, scrap: 3, from: 2 },
  heavy: { n: 'Утюг', hp: 140, spd: 3.2, r: 1.2, pref: 9, range: 17, cd: 2.7, bspd: 11, dmg: 13, cost: 3.6, scrap: 4, from: 3 },
  sniper: { n: 'Глазастый', hp: 46, spd: 4.4, r: 0.9, pref: 20, range: 30, cd: 3, bspd: 40, dmg: 24, cost: 2.6, scrap: 3, from: 4 },
  miner: { n: 'Крот', hp: 58, spd: 7, r: 0.95, pref: 6, range: 0, cd: 2.4, bspd: 0, dmg: 22, cost: 2.2, scrap: 2, from: 5 },
  medic: { n: 'Электрик', hp: 60, spd: 5.4, r: 0.95, pref: 16, range: 0, cd: 1, bspd: 0, dmg: 0, cost: 2.6, scrap: 3, from: 6 },
  tower: { n: 'Дот', hp: 130, spd: 0, r: 1.15, pref: 0, range: 24, cd: 2.6, bspd: 9, dmg: 11, cost: 3, scrap: 3, from: 4 },
  flamer: { n: 'Горыныч', hp: 95, spd: 6.4, r: 1, pref: 3.5, range: 7.5, cd: 0.1, bspd: 11, dmg: 5, cost: 2.8, scrap: 3, from: 6 },
  copter: { n: 'Вертушка', hp: 62, spd: 7.5, r: 1, pref: 9, range: 16, cd: 2.6, bspd: 14, dmg: 8, cost: 2.8, scrap: 3, from: 7, fly: 1 },
  rocketeer: { n: 'Ракетчик', hp: 75, spd: 4, r: 1, pref: 15, range: 26, cd: 3.6, bspd: 8.5, dmg: 17, cost: 3, scrap: 3, from: 9 },
  nest: { n: 'Сборочный цех', hp: 420, spd: 0, r: 1.7, pref: 0, range: 0, cd: 4.2, bspd: 0, dmg: 0, cost: 0, scrap: 10, from: 99 },
  gen: { n: 'Генератор', hp: 380, spd: 0, r: 1.3, pref: 0, range: 0, cd: 9, bspd: 0, dmg: 0, cost: 0, scrap: 5, from: 99 },
  boss0: { n: 'Комбайн', boss: 1, hp: 6500, spd: 5, r: 2.5, pref: 9, range: 60, cd: 1, bspd: 12, dmg: 9, cost: 0, scrap: 45, from: 99 },
  boss1: { n: 'Ледокол', boss: 1, hp: 19000, spd: 4, r: 2.8, pref: 12, range: 60, cd: 1, bspd: 12, dmg: 10, cost: 0, scrap: 60, from: 99 },
  boss2: { n: 'Царь-танк', boss: 1, hp: 36000, spd: 3.6, r: 3.2, pref: 12, range: 60, cd: 1, bspd: 12, dmg: 11, cost: 0, scrap: 60, from: 99 },
  boss3: { n: 'Сороконожка', boss: 1, hp: 1, spd: 6, r: 2.6, pref: 8, range: 60, cd: 1, bspd: 12, dmg: 9, cost: 0, scrap: 45, from: 99 },
  boss4: { n: 'Трамвай № 13', boss: 1, hp: 1, spd: 5, r: 2.7, pref: 13, range: 60, cd: 1, bspd: 13, dmg: 10, cost: 0, scrap: 60, from: 99 },
  boss5: { n: 'Сухопутный крейсер', boss: 1, hp: 1, spd: 3.2, r: 3, pref: 14, range: 60, cd: 1, bspd: 12, dmg: 11, cost: 0, scrap: 60, from: 99 },
  boss6: { n: 'Луноход', boss: 1, hp: 1, spd: 4.4, r: 3.3, pref: 11, range: 60, cd: 1, bspd: 12, dmg: 11, cost: 0, scrap: 110, from: 99 },
};
// прочность босса зависит от акта, а не от того, кто выпал
export const BOSS_HP = [8000, 30000, 78000, 160000];
export const AFFIX = { fast: 'Шальной', ring: 'Кольцевой', regen: 'Живучий', split: 'Матрёшка' };

export const ZONES = [
  { n: 'Пески', sub: 'Ржавая пустыня' },
  { n: 'Мерзлота', sub: 'Ледяной перевал' },
  { n: 'Завод', sub: 'Литейный цех', d: 'Лава и железо' },
  { n: 'Джунгли', sub: 'Мокрые тропики', d: 'Река, лианы и ящики' },
  { n: 'Город', sub: 'Час пик', d: 'Машины вместо кирпичей' },
  { n: 'Порт', sub: 'Контейнерный терминал', d: 'Лабиринт контейнеров' },
  { n: 'Луна', sub: 'Конечная станция', d: 'Танк скользит, осколки летят высоко' },
];
Object.assign(ZONES[0], { d: 'Глина и бочки' }); Object.assign(ZONES[1], { d: 'Ледяные блоки и прорубь' });
// забег: четыре акта, в каждом одна зона из набора, дальше бесконечность
export const ACTS = [[0, 3], [1, 4], [2, 5], [6]];
export const actPool = (a) => ACTS[a] || [0, 1, 2, 3, 4, 5];
export const OBJ = {
  clear: { n: 'Зачистка', d: 'Выбейте все волны' },
  capture: { n: 'Захват', d: 'Держите точку. Вдвоём захват идёт быстрее' },
  nests: { n: 'Диверсия', d: 'Взорвите три сборочных цеха' },
  convoy: { n: 'Конвой', d: 'Грузовик едет, пока вы рядом. Доведите его до ворот' },
  survive: { n: 'Осада', d: 'Продержитесь минуту' },
  boss: { n: 'Босс', d: '' },
};
export const MUTS = {
  night: { n: 'Ночь', d: 'Видно только то, что в свете фар' },
  ice: { n: 'Гололёд', d: 'Танки заносит' },
  gold: { n: 'Золотая жила', d: 'Врагов больше, шестерёнок вдвое больше' },
  swarm: { n: 'Рой', d: 'Толпы мелочи' },
  fuel: { n: 'Склад ГСМ', d: 'Бочки повсюду' },
  fog: { n: 'Туман', d: 'Дальше пары корпусов ничего не видно' },
  mines: { n: 'Минное поле', d: 'Смотри под гусеницы. Враги тоже подрываются' },
  wind: { n: 'Ураган', d: 'Танки и снаряды сносит ветром' },
};
export const NODES = {
  fight: { n: 'Бой', i: 'battle-tank' },
  elite: { n: 'Элита', i: 'crowned-skull', d: 'Враги злее, награда: реликвия' },
  shop: { n: 'Барахолка', i: 'shop', d: 'Детали, реликвия, ремонт' },
  event: { n: 'Неизвестно', i: 'uncertainty', d: 'Может повезти, а может и нет' },
  rest: { n: 'Мастерская', i: 'mechanic-garage', d: 'Ремонт или доводка танка' },
  boss: { n: 'Босс', i: 'daemon-skull' },
};

// ---------- события. Каждый игрок решает сам за себя ----------
// эффекты: hp (доля), scrap, relic, curse, up (редкость), gift (шестерёнки напарнику), roll [[вес, эффект, текст]]
export const EVENTS = [
  { id: 'altar', n: 'Памятник Калибру', d: 'Посреди поля стоит ствол в два обхвата. На постаменте чужая реликвия и табличка: «Бери, но без обид».',
    c: [{ t: 'Взять реликвию вместе с проклятием', e: { relic: 1, curse: 1 } }, { t: 'Отковырять бронзу: 35 шестерёнок', e: { scrap: 35 } }, { t: 'Проехать мимо', e: {} }] },
  { id: 'soda', n: 'Автомат с газировкой', d: 'Работает, хотя розетки рядом нет. Надпись: «Соляра, груша, сюрприз».',
    c: [{ t: 'Бросить 15 шестерёнок', need: 15, e: { scrap: -15, roll: [[4, { hp: 0.5 }, 'Соляра. Половина прочности вернулась.'], [3, { up: 1 }, 'Вместо банки выпала редкая деталь.'], [2, { hp: -0.15 }, 'Груша. Просроченная. Минус 15% прочности.'], [1, { relic: 1 }, 'Сюрприз! Реликвия.']] } },
      { t: 'Пнуть автомат', e: { roll: [[5, { scrap: 25 }, 'Высыпалась мелочь: 25 шестерёнок.'], [5, { hp: -0.2 }, 'Автомат пнул в ответ. Минус 20% прочности.']] } }, { t: 'Уехать', e: {} }] },
  { id: 'wreck', n: 'Заглохший танк', d: 'Экипажа нет, мотор ещё тёплый. На броне написано: «Щас вернусь».',
    c: [{ t: 'Снять с него деталь', e: { roll: [[7, { up: 1 }, 'Деталь встала как родная.'], [3, { up: 1, hp: -0.2 }, 'Деталь снялась, но была заминирована. Минус 20% прочности.']] } }, { t: 'Слить соляру и подлататься', e: { hp: 0.35 } }] },
  { id: 'casino', n: 'Казино «Три гусеницы»', d: 'В гараже крутят рулетку из опорного катка. Крупье в шлемофоне.',
    c: [{ t: 'Поставить 30 шестерёнок', need: 30, e: { scrap: -30, roll: [[9, { scrap: 75 }, 'Выпало красное! Забираешь 75.'], [11, {}, 'Выпало зелёное. Тут всё зелёное, это же танки.']] } }, { t: 'Поставить броню: 20% прочности', e: { hp: -0.2, roll: [[1, { up: 2 }, 'Крупье молча отдаёт эпическую деталь.'], [1, { scrap: 15 }, 'Утешительный приз: 15 шестерёнок.']] } }, { t: 'Не играть', e: {} }] },
  { id: 'smith', n: 'Дед с кувалдой', d: '«Кривой у тебя танк, внучек. Давай поправлю». Дед уже замахнулся.',
    c: [{ t: 'Пусть бьёт', e: { roll: [[6, { up: 1, up2: 0 }, 'Две детали встали на место. Дед доволен.'], [4, { up: 0, curse: 1 }, 'Деталь встала, но что-то отвалилось: проклятие.']] } }, { t: 'Попросить снять проклятие', needCurse: 1, e: { cleanse: 1 } }, { t: 'Вежливо отказаться', e: { hp: 0.15 } }] },
  { id: 'radio', n: 'Голос в рации', d: '«Боец, скинь напарнику шестерёнок. Вселенная вернёт». Голос подозрительно похож на голос напарника.', coop: 1,
    c: [{ t: 'Скинуть напарнику 25', need: 25, e: { scrap: -25, gift: 25, up: 1 } }, { t: 'Послать голос подальше', e: { scrap: 10 } }] },
  { id: 'wizard', n: 'Прапорщик-экстрасенс', d: '«Вижу... вижу у тебя в машине лишнее». Он уже открывает твой ящик с инструментами.',
    c: [{ t: 'Дать порыться: новое снаряжение', e: { gad: 1 } }, { t: 'Попросить погадать за 20', need: 20, e: { scrap: -20, roll: [[5, { up: 2 }, 'Нагадал эпическую деталь. Не соврал!'], [5, { up: 0 }, 'Нагадал дорогу дальнюю и обычную деталь.']] } }, { t: 'Закрыть ящик', e: {} }] },
  { id: 'fridge', n: 'Холодильник в чистом поле', d: 'Гудит. Внутри борщ, записка «не трогать» и что-то блестящее на верхней полке.',
    c: [{ t: 'Съесть борщ', e: { hp: 0.6 } }, { t: 'Дотянуться до блестящего', e: { roll: [[4, { relic: 1 }, 'Реликвия! И немного сметаны.'], [6, { curse: 1, scrap: 40 }, 'Это была ловушка для воришек борща. Зато 40 шестерёнок.']] } }] },
  { id: 'race', n: 'Гонка с бабушкой на луноходе', d: '«Слабо до того столба, милок?» Бабушка уже газует.',
    c: [{ t: 'Поставить 25 на себя', need: 25, e: { scrap: -25, roll: [[1, { scrap: 70, up: 0 }, 'Ты победил! 70 шестерёнок и деталь с бабушкиной машины.'], [1, {}, 'Бабушка тебя сделала. Как стоячего.']] } }, { t: 'Поддаться из вежливости', e: { hp: 0.25, scrap: 10 } }] },
  { id: 'museum', n: 'Танковый музей', d: 'Сторож спит. Экспонаты подозрительно хорошо смазаны.',
    c: [{ t: 'Взять снаряжение с витрины', e: { gad: 1, hp: -0.1 } }, { t: 'Скрутить деталь с экспоната', e: { up: 1, roll: [[6, {}, 'Тихо вышло. Сторож даже не всхрапнул.'], [4, { curse: 1 }, 'Сработала сигнализация. И проклятие.']] } }, { t: 'Купить билет и уйти довольным', need: 5, e: { scrap: -5, hp: 0.2 } }] },
  { id: 'scale', n: 'Весы без весовщика', d: 'На одной чаше лежит эпическая деталь. Вторая пустая и явно ждёт кусок твоей брони.',
    c: [{ t: 'Отдать 35% прочности', e: { hp: -0.35, up: 2 } }, { t: 'Положить 45 шестерёнок', need: 45, e: { scrap: -45, up: 2 } }, { t: 'Отойти от весов', e: {} }] },
];

// ---------- карта зоны ----------
export function genMap(seed, zone) {
  const r = rng(seed * 31 + zone * 977 + 5);
  const objs = r.shuffle(['capture', 'nests', 'clear', 'convoy', 'survive', 'clear', 'convoy', 'capture', 'survive', 'nests']);
  const mk = (t) => {
    const n = { t, seed: r.int(1e9), to: [] };
    if (t === 'fight') { n.obj = objs.pop() || 'clear'; if (r() < 0.5) n.mut = r.pick(Object.keys(MUTS)); }
    if (t === 'elite') n.obj = 'clear';
    if (t === 'boss') n.obj = 'boss';
    if (t === 'event') n.ev = r.int(1e6);
    return n;
  };
  const first = mk('fight'); first.obj = 'clear'; delete first.mut;
  const pool = [r.shuffle(['fight', 'fight', 'event']), r.shuffle(['elite', 'fight', 'shop']), r.shuffle(['fight', 'rest', 'elite'])];
  const L = [[first], ...pool.map((p) => p.map(mk)), [mk('boss')]];
  L[0][0].to = [0, 1, 2];
  for (let l = 1; l < 3; l++) for (let i = 0; i < 3; i++) {
    const s = new Set([i]);
    if (i === 0) s.add(1); else if (i === 2) s.add(1); else s.add(r() < 0.5 ? 0 : 2);
    L[l][i].to = [...s].sort();
  }
  for (let i = 0; i < 3; i++) L[3][i].to = [0];
  return L;
}

// ---------- характеристики игрока из сборки ----------
export function calcStats(tank, b, perks = {}) {
  const t = TANKS[tank], n = (k) => b[k] || 0, pk = (k) => perks[k] || 0;
  let maxHp = t.hp + n('hp') * 25 + pk('hp') * 8;
  if (n('r_glass')) maxHp *= 0.5;
  if (n('c_rust')) maxHp *= 0.75;
  const twin = n('twin');
  return {
    maxHp: Math.round(maxHp),
    speed: t.speed * (1 + 0.1 * n('speed')) * (n('c_sugar') ? 0.85 : 1),
    dmg: t.dmg * (1 + 0.2 * n('dmg') + 0.04 * pk('dmg')) * (1 + 0.7 * n('giant')) * Math.pow(0.75, twin) * (n('r_glass') ? 1.8 : 1),
    rate: t.rate * (1 + 0.15 * n('rate')) * Math.pow(0.8, n('giant')) * (n('c_tight') ? 0.85 : 1),
    bspd: t.bspd * (1 + 0.25 * n('barrel')),
    life: t.life * (1 + 0.05 * n('barrel')),
    spread: t.spread * Math.pow(0.75, n('barrel')) + (n('c_drunk') ? 0.16 : 0),
    pellets: t.pellets, barrels: (t.barrels || 1) + twin, pierce: (t.pierce || 0) + n('pierce'), hb: t.hb || 0.85,
    br: 0.2 + 0.16 * n('giant') + (t.boom ? 0.1 : 0),
    boom: t.boom || n('boom') ? ((t.boom || 1) + 0.7 * n('boom')) * (n('r_powder') ? 1.35 : 1) : 0,
    crit: 0.05 + 0.1 * n('crit') + (n('r_horseshoe') ? 0.08 : 0),
    critMul: n('r_horseshoe') ? 3 : 2,
    abCd: t.abCd * Math.pow(0.85, n('cool')),
    dashCd: 2.4 * Math.pow(0.8, n('turbine')) * (n('c_leak') ? 2 : 1),
    dashes: n('r_boots') ? 2 : 1,
    magnet: 4 + 5 * n('magnet'),
    scrapMul: (1 + 0.25 * n('magnet')) * (n('r_purse') ? 1.6 : 1) * (n('c_hole') ? 0.5 : 1),
    regen: n('regen'),
    taken: n('c_target') ? 1.2 : 1,
  };
}

// Выбор деталей: k штук, luck поднимает редкость, min минимальная редкость
export function rollCards(b, k, { coop, luck = 0, min = 0 } = {}, rand = Math.random) {
  const out = [];
  const ok = (id) => (b[id] || 0) < UPS[id].max && (coop || !UPS[id].coop) && !out.includes(id);
  for (let i = 0; i < k; i++) {
    const x = rand();
    let r = x < 0.08 + 0.05 * luck ? 2 : x < 0.42 + 0.09 * luck ? 1 : 0;
    r = Math.max(r, min);
    let pool = Object.keys(UPS).filter((id) => UPS[id].r === r && ok(id));
    if (!pool.length) pool = Object.keys(UPS).filter(ok);
    if (!pool.length) break;
    out.push(pool[Math.floor(rand() * pool.length)]);
  }
  return out;
}
export function rollRelic(b, coop, not = [], rand = Math.random) {
  const pool = Object.keys(RELICS).filter((id) => !b[id] && (coop || !RELICS[id].coop) && !not.includes(id));
  return pool.length ? pool[Math.floor(rand() * pool.length)] : null;
}
export const rollGads = (b, k, rand = Math.random) => Object.keys(GADS).filter((g) => !b[g]).map((g) => [rand(), g]).sort((x, y) => x[0] - y[0]).slice(0, k).map((x) => x[1]);
export const gadOf = (b) => Object.keys(b).find((k) => GADS[k]);
export const info = (id) => UPS[id] || RELICS[id] || CURSES[id] || GADS[id];
