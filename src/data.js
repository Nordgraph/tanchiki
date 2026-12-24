// Все цифры и тексты игры: танки, враги, детали, реликвии, проклятия, события, карта забега.
import { parse, describe } from './fx.js';
import { FAM, OLD, PARTS } from './content/parts.js';
import { RELICS2, CURSES2, GADS2, PERKS2 } from './content/loot.js';
import { TANKS2, CLASS, OLDC } from './content/tanks.js';
import { EVENTS2 } from './content/events.js';
import { PLACES, MUTS2, OBJ2 } from './content/places.js';
export { FAM, CLASS };
export const T = 2, W = 32, H = 22, WW = W * T, HH = H * T;
export const PROTO = 6;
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
export const RARITY = ['Обычная', 'Редкая', 'Эпическая', 'Легендарная'];

// ---------- ангар: постоянная прокачка за жетоны ----------
export const PERKS = { // top: элитные, качаются до 4 уровня, остальные до 3
  dmg: { n: 'Пристрелка', d: 'Урон +10%', i: 'heavy-bullets', max: 4, cost: [10, 18, 30, 45], top: 1 },
  hp: { n: 'Заводская броня', d: 'Прочность +20', i: 'armor-upgrade', max: 4, cost: [10, 18, 30, 45], top: 1 },
  scrap: { n: 'Аванс', d: 'Шестерёнок на старте +35', i: 'swap-bag', max: 3, cost: [5, 10, 18] },
  reroll: { n: 'Связи на складе', d: 'Бесплатных перебросов +1', i: 'rolling-dices', max: 3, cost: [8, 14, 24] },
  start: { n: 'Не с пустыми руками', d: 'Редких деталей на старте +1', i: 'card-pick', max: 3, cost: [28, 43, 67] },
  luck: { n: 'Фарт', d: 'Чаще редкие детали', i: 'clover', max: 3, cost: [10, 18, 28] },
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
  dummy: { n: 'Мишень', hp: 260, spd: 0, r: 1, pref: 0, range: 0, cd: 9, bspd: 0, dmg: 0, cost: 0, scrap: 0, from: 99, look: 'n1.7x1.7 barrel1.5 #f3e6c8,#e33b3b t:none g:none' },
  dummy2: { n: 'Мишень на колёсах', hp: 200, spd: 5, r: 0.95, pref: 15, range: 60, cd: 9, bspd: 0, dmg: 0, cost: 0, scrap: 0, from: 99, mv: 'crab', wp: 'none', look: 'w1.9x1.4 box0.6 #f3e6c8,#e33b3b t:dome g:none' },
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
export const BOSS_HP = [8000, 28000, 95000, 230000];
export const AFFIX = { fast: 'Шальной', ring: 'Кольцевой', regen: 'Живучий', split: 'Матрёшка', big: 'Громила', guard: 'Опекун', thorn: 'Колючий', blast: 'Взрывной', cloak: 'Призрачный', fire: 'Огненный', acid: 'Ядовитый', frost: 'Морозный', hom: 'Липучий', twin: 'Двойной', aim: 'Меткий', mines: 'Сапёр', rage: 'Бешеный', jump: 'Прыгучий', storm: 'Грозовой', revive: 'Бессмертный' };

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
['cactus', 'mountains', 'factory', 'palm-tree', 'modern-city', 'cargo-ship', 'moon-orbit'].forEach((i, k) => Object.assign(ZONES[k], { i, act: [0, 1, 2, 0, 1, 2, 3][k], hz: k === 6 ? 'slick' : '' }));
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
  fight: { n: 'Бой', i: 'battle-tank', r: 'деталь' },
  elite: { n: 'Элита', i: 'crowned-skull', d: 'Обычный бой, но враги злее', r: 'реликвию и деталь' },
  shop: { n: 'Барахолка', i: 'shop', d: 'Детали, реликвия, ремонт' },
  event: { n: 'Неизвестно', i: 'uncertainty', d: 'Может повезти, а может и нет' },
  rest: { n: 'Мастерская', i: 'mechanic-garage', d: 'Ремонт или доводка танка' },
  boss: { n: 'Босс', i: 'daemon-skull', r: 'реликвию и дорогу в новую зону' },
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

// ---------- большой набор из content/: строки превращаются в те же записи, что и выше ----------
const rows = (s) => s.trim().split('\n').map((x) => x.split('|')), star = (n) => (n[0] === '*' ? { n: n.slice(1), coop: 1 } : { n });
for (const k in OLD) UPS[k].f = OLD[k];
for (const f in PARTS) rows(PARTS[f]).forEach(([r, max, n, i, fx], k) => { const co = r[0] === '*'; UPS[f + k] = { r: +(co ? r.slice(1) : r), n, d: describe(fx), i, max: +max, f, fx, ...(co && { coop: 1 }) }; });
rows(RELICS2).forEach(([n, i, fx], k) => (RELICS['r_' + k] = { ...star(n), d: describe(fx), i, fx }));
rows(CURSES2).forEach(([n, i, fx], k) => (CURSES['c_' + k] = { n, d: describe(fx), i, fx }));
rows(GADS2).forEach(([n, i, cd, fx], k) => (GADS['g_' + k] = { n, d: describe(fx), i, cd: +cd, fx }));
rows(PERKS2).forEach(([k, n, i, max, c, fx]) => (PERKS[k] = { n, d: describe(fx), i, max: +max, cost: [...Array(+max)].map((_, j) => Math.round(c * Math.pow(1.55, j))), fx, ...(max > 3 && { top: 1 }) }));
PERKS.k17.d = 'Щитов на старте боя +1'; PERKS.k19.d = 'Мало прочности: урон +15%';
// прокачку урезали: за убранные навыки и лишние уровни возвращаем жетоны по старой цене
const WAS = { k0: 8, k1: 10, k2: 9, k3: 10, k4: 9, k5: 8, k6: 12, k7: 6, k8: 10, k9: 12, k10: 10, k11: 14, k12: 8, k13: 12, k14: 8, k15: 45, k16: 60, k17: 24, k18: 14, k19: 16, k20: 14, k21: 12, k22: 12, k23: 80 }, WAS2 = [6, 10, 15, 22, 30];
export function refund(p) { // p: { perks, tokens }, правит на месте
  for (const k in p.perks) { const max = Object.hasOwn(PERKS, k) ? PERKS[k].max : 0; for (let l = Math.min(5, Math.floor(+p.perks[k]) || 0); l > max; l--) p.tokens += WAS[k] ? Math.round(WAS[k] * Math.pow(1.55, l - 1)) : k === 'hp' || k === 'dmg' ? WAS2[l - 1] : 0; if (!max) delete p.perks[k]; else p.perks[k] = Math.max(0, Math.min(max, Math.floor(+p.perks[k]) || 0)); }
  return p;
}
for (const k in OLDC) TANKS[k].c = OLDC[k];
for (const [k, name, real, c, cost, hp, speed, dmg, rate, bspd, spread, life, pellets, boom, ex, abCd, abName, act, fx, txt] of rows(TANKS2)) {
  const t = (TANKS[k] = { name, real, c, cost: +cost, hp: +hp, speed: +speed, dmg: +dmg, rate: +rate, bspd: +bspd, spread: +spread, life: +life, pellets: +pellets, boom: +boom, abCd: +abCd, abDur: 0, abName, do: act, ab: describe(act) + '.', fx, txt }); for (const e of ex ? ex.split(',') : []) { const [a, b] = e.split('='); t[a] = +b; }
}
// Звания: [имя, «до кого», сколько опыта]. Опыт = все жетоны, заработанные в боях, траты его не уменьшают. До Маршала примерно 20 забегов
export const RANKS = [['Рядовой', 'Рядового', 0], ['Ефрейтор', 'Ефрейтора', 15], ['Сержант', 'Сержанта', 40], ['Старшина', 'Старшины', 80], ['Лейтенант', 'Лейтенанта', 130], ['Капитан', 'Капитана', 200], ['Майор', 'Майора', 290], ['Полковник', 'Полковника', 400], ['Генерал', 'Генерала', 540], ['Маршал', 'Маршала', 700]];
export const rankOf = (xp) => RANKS.findLastIndex((r) => xp >= r[2]);
// was: цена до званий, по ней танк получает своё звание. Новая цена втрое выше, у первых двух званий вдвое
for (const k in TANKS) { const t = TANKS[k]; t.was = t.cost; t.rank = t.was ? [8, 14, 18, 20, 24, 28, 32, 38, 46, 999].findIndex((m) => t.was <= m) : 0; t.cost = t.was * (t.rank < 2 ? 2 : 3); }
// калибр решает: большие пушки бьют реже, но намного больнее, малые легче, зато чаще. Залповым не трогаем
for (const k in TANKS) { const t = TANKS[k]; if (t.pellets > 1) continue; const q = Math.min(3.6, Math.max(0.45, t.dmg / 22)); t.dmg = Math.round(t.dmg * q ** 0.45); t.rate = Math.round(t.rate * q ** -0.33 * 100) / 100; }
for (const [n, d, a, b, c, coop] of EVENTS2) EVENTS.push({ id: 'e' + EVENTS.length, n, d, ...(coop && { coop: 1 }), c: [a, b, c].map(([t, e, need, needCurse]) => ({ t, e, ...(need && { need }), ...(needCurse && { needCurse }) })) });
for (const k in MUTS2) MUTS[k] = { n: MUTS2[k][0], d: MUTS2[k][1], ...MUTS2[k][2] };
Object.assign(OBJ, OBJ2);
// враг: «Имя|прочность|скорость|размер|дистанция|дальность|темп|скорость снаряда|урон|цена|движение|оружие|черты|модель»
const traits = (s) => Object.fromEntries((s || '').split(/,(?=[a-z])(?!\d)/).filter(Boolean).map((x) => { const [k, v] = x.split(':'); return [k, v || 1]; }));
const foe = (k, s, from, zi) => { const [n, hp, spd, r, pref, range, cd, bspd, dmg, cost, mv, wp, tr, look] = s.split('|'), [w, a] = wp.split(':'); EN[k] = { n, hp: +hp, spd: +spd, r: +r, pref: +pref, range: +range, cd: +cd, bspd: +bspd, dmg: +dmg, cost: +cost, scrap: Math.max(1, Math.round(+cost)), from, mv, wp: w, wa: (a || '').split(',').map((x) => (isNaN(x) ? x : +x)), tr: traits(tr), look, zi, ...(mv === 'fly' && { fly: 1 }), ...(tr.includes('shield') && { sh: 1 }) }; };
PLACES.forEach(([n, sub, d, act, hz, i, pal, floor, steel, brick, decor, en, boss]) => {
  const z = ZONES.length; ZONES.push({ n, sub, d, act, hz, i, pal, floor, steel, brick, decor }); en.forEach((e, j) => foe('z' + z + 'ab'[j], e, 98, z));
  const [bn, spd, r, pref, a, b, look] = boss.split('|'); EN['boss' + z] = { n: bn, boss: 1, hp: 1, spd: +spd, r: +r, pref: +pref, range: 60, cd: 1, bspd: 12, dmg: [9, 10, 11, 11][act], cost: 0, scrap: [45, 55, 65, 110][act], from: 99, moves: [a.split(','), b.split(',')], look };
});
foe('ace', 'Туз|1050|6.4|1.25|10|22|1.6|16|11|0|strafe|fan:5,.16|dodge|w2.2x1.9 wedge.6 #2b2a30,#e0b23a T:hat G:1.4,.14,2 star lamps', 99); foe('runner', 'Перевозчик|150|7.6|1.2|0|0|9|0|0|0|flee|none|drop|w2.8x1.7 high.9 #d8a03a,#2b2a30 T:none G:none windows lamps', 99); foe('carrier', 'Авианосец|620|2.6|2|14|0|5|0|0|0|fly|spawn|armor|t3.8x2.2 flat.5 #6a7a8a,#d8342b T:tall G:.8,.1,2 propeller lamps flag float', 99);
// Скорость врагов: быстрые только мелкие и гоночные, тяжёлые, крабы и строительная техника ползут, остальные средние. Боссы как были
const FAST = new Set('scout bomber runner z12a z13a z17a z18b z22a z24a z30a z33b z34a'.split(' ')), SLOW = new Set('shield mortar heavy rocketeer z8a z11a z11b z14b z16b z17b z19a z21b z22b z23a z23b z25b z26b z27b z28b z29a z29b z30b z32b'.split(' '));
for (const k in EN) { const e = EN[k]; if (e.boss || !e.spd || k === 'carrier' || k === 'dummy2') continue; e.spd = FAST.has(k) ? Math.min(9.5, e.spd) : SLOW.has(k) ? Math.max(2.2, Math.min(3.2, e.spd * 0.6)) : Math.max(3.6, Math.min(5.2, e.spd * 0.72)); }
export const ACTS = [0, 1, 2, 3].map((a) => ZONES.map((_, i) => i).filter((i) => ZONES[i].act === a));
export const actPool = (a) => ACTS[a] || [...ACTS[1], ...ACTS[2]];
export const bossHp = (zi) => BOSS_HP[ZONES[zi].act];

// ---------- карта зоны ----------
export function genMap(seed, zone) {
  const r = rng(seed * 31 + zone * 977 + 5);
  const objs = r.shuffle(['clear', 'clear', ...Object.keys(OBJ).filter((k) => k !== 'boss')]);
  const mk = (t) => {
    const n = { t, seed: r.int(1e9), to: [] };
    if (t === 'fight') { n.obj = objs.pop() || 'clear'; if (r() < 0.55) n.mut = r.pick(Object.keys(MUTS)); }
    if (t === 'elite') { n.obj = 'clear'; if (r() < 0.35) n.mut = r.pick(Object.keys(MUTS).filter((k) => k !== 'elites')); }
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
const NOPE = parse('');
export const famCount = (b) => { const c = {}; for (const k in b) if (UPS[k]) c[UPS[k].f] = (c[UPS[k].f] || 0) + b[k]; return c; };
// все эффекты сборки разом: s цифры, c условные цифры, t действия
export function collect(tank, b, perks = {}, extra = '') {
  const o = { s: {}, c: [], t: [] }, put = (src, n, key) => { const f = src ? parse(src) : NOPE; for (const k in f.s) o.s[k] = (o.s[k] || 0) + f.s[k] * n; for (const c of f.c) o.c.push({ w: c.w, s: Object.fromEntries(Object.entries(c.s).map(([k, v]) => [k, v * n])) }); for (const t of f.t) o.t.push({ ...t, m: n, id: key + t.id }); };
  put(TANKS[tank].fx, 1, 't'); for (const k in b) { const u = info(k); if (u?.fx && !GADS[k]) put(u.fx, b[k], k); } for (const k in perks) if (PERKS[k]?.fx) put(PERKS[k].fx, perks[k], k); put(extra, 1, 'x');
  const fc = famCount(b); for (const f in fc) { if (fc[f] >= 3) put(FAM[f].b3, 1, f); if (fc[f] >= 6) put(FAM[f].b6, 1, f); } return o;
}
const cut = (v) => 100 / (100 + Math.max(-70, v));
export function calcStats(tank, b, perks = {}, F = collect(tank, b, perks)) {
  const t = TANKS[tank], n = (k) => b[k] || 0, pk = (k) => perks[k] || 0, s = (k) => F.s[k] || 0, up = (k, lo = 0.25) => Math.max(lo, 1 + s(k) / 100);
  let maxHp = t.hp + n('hp') * 25 + pk('hp') * 20 + s('hp');
  if (n('r_glass')) maxHp *= 0.5;
  if (n('c_rust')) maxHp *= 0.75;
  const twin = n('twin'), pow = up('pow'), boom = t.boom || n('boom') || s('boom') > 0 ? ((t.boom || 1) + 0.7 * n('boom') + s('boom')) * (n('r_powder') ? 1.35 : 1) * up('boomr') : 0;
  return {
    maxHp: Math.max(20, Math.round(maxHp * up('hpm', 0.3))),
    speed: t.speed * Math.min(1.9, Math.max(0.5, 1 + 0.1 * n('speed') + s('spd') / 100)) * (n('c_sugar') ? 0.85 : 1),
    dmg: t.dmg * 1.1 * Math.max(0.3, 1 + 0.2 * n('dmg') + 0.1 * pk('dmg') + s('dmg') / 100) * (1 + 0.7 * n('giant')) * Math.pow(0.75, twin) * (n('r_glass') ? 1.8 : 1),
    rate: t.rate * Math.max(0.4, 1 + 0.15 * n('rate') + s('rate') / 100) * Math.pow(0.8, n('giant')) * (n('c_tight') ? 0.85 : 1),
    bspd: Math.min(90, t.bspd * (1 + 0.25 * n('barrel')) * up('bspd', 0.5)),
    life: t.life * (1 + 0.05 * n('barrel')) * up('life', 0.6),
    spread: t.spread * Math.pow(0.75, n('barrel')) * (s('acc') > 0 ? cut(s('acc')) : 1) + (n('c_drunk') ? 0.16 : 0) + Math.max(0, -s('acc')) * 0.0016,
    pellets: t.pellets, barrels: (t.barrels || 1) + twin + s('barrel'), pierce: (t.pierce || 0) + n('pierce') + s('pierce'), hb: t.hb || 0.85,
    br: (0.2 + 0.16 * n('giant') + (t.boom ? 0.1 : 0)) * up('size'), boom,
    crit: 0.05 + 0.1 * n('crit') + (n('r_horseshoe') ? 0.08 : 0) + s('crit') / 100,
    critMul: (n('r_horseshoe') ? 3 : 2) + s('critx') / 100,
    abCd: t.abCd * Math.pow(0.85, n('cool')) * cut(s('cool')),
    dashCd: 2.4 * Math.pow(0.8, n('turbine')) * (n('c_leak') ? 2 : 1) * cut(s('dash')),
    dashes: (n('r_boots') ? 2 : 1) + s('dashes'),
    magnet: (4 + 5 * n('magnet')) * up('mag'),
    scrapMul: (1 + 0.25 * n('magnet') + s('scrap') / 100) * (n('r_purse') ? 1.6 : 1) * (n('c_hole') ? 0.5 : 1),
    regen: n('regen') + s('regen'),
    taken: (n('c_target') ? 1.2 : 1) * Math.max(0.35, 1 + s('taken') / 100),
    ric: n('ric') + s('ric'), hom: (n('homing') ? 4 : 0) + 3 * s('hom'), drone: n('drone') + s('drone'), saw: n('saw') + s('saw'), aura: (n('r_uran') ? 1 : 0) + s('aura'), pow, boomr: (n('r_powder') ? 1.35 : 1) * up('boomr'),
    burn: 0.4 * n('burn') + s('burn') / 100, burnm: up('burnm'), frost: n('frost') + s('frost'), gads: (n('r_mag') ? 2 : 1) + s('gads'), gcool: Math.pow(0.8, n('pouch')) * cut(s('gcool')), heal: up('heal'), hearts: up('hearts', 0), dodge: Math.min(0.45, 0.12 * n('slope') + s('dodge') / 100), ram: up('ram'), luck: s('luck'), price: Math.max(0.45, 1 + s('price') / 100), lives: s('lives'), reroll: s('reroll'),
  };
}

// Выбор деталей: k штук, luck поднимает редкость, min минимальная редкость
export function rollCards(b, k, { coop, luck = 0, min = 0 } = {}, rand = Math.random) {
  const out = [], fc = famCount(b); // к собранной школе тянет сильнее: сборки складываются
  const ok = (id) => (b[id] || 0) < UPS[id].max && (coop || !UPS[id].coop) && !out.includes(id);
  for (let i = 0; i < k; i++) {
    const x = rand();
    let r = x < 0.012 + 0.012 * luck ? 3 : x < 0.09 + 0.05 * luck ? 2 : x < 0.43 + 0.09 * luck ? 1 : 0;
    r = Math.max(r, min);
    let pool = Object.keys(UPS).filter((id) => UPS[id].r === r && ok(id));
    if (!pool.length) pool = Object.keys(UPS).filter(ok);
    if (!pool.length) break;
    const w = pool.map((id) => (b[id] ? 1.6 : 1) * (1 + 1.1 * Math.min(4, fc[UPS[id].f] || 0))); let y = rand() * w.reduce((q, v) => q + v, 0), j = 0; while (j < w.length - 1 && (y -= w[j]) > 0) j++; out.push(pool[j]);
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
