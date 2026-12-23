var Se=["#ff7a2f","#19c3b2"];function Qs(s){let t=s>>>0,e=()=>{t=t+1831565813|0;let i=Math.imul(t^t>>>15,1|t);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296};return e.int=i=>Math.floor(e()*i),e.pick=i=>i[Math.floor(e()*i.length)],e.shuffle=i=>{let n=i.slice();for(let r=n.length-1;r>0;r--){let a=e.int(r+1);[n[r],n[a]]=[n[a],n[r]]}return n},e}var Ii={scout:{name:"\u0428\u0443\u0441\u0442\u0440\u0438\u043A",hp:90,speed:11.5,dmg:8,rate:6,bspd:34,spread:.06,life:.85,pellets:1,boom:0,abName:"\u0424\u043E\u0440\u0441\u0430\u0436",abCd:14,abDur:4,ab:"\u0427\u0435\u0442\u044B\u0440\u0435 \u0441\u0435\u043A\u0443\u043D\u0434\u044B \u0441\u0442\u0440\u0435\u043B\u044F\u0435\u0448\u044C \u0432\u0434\u0432\u043E\u0435 \u0447\u0430\u0449\u0435 \u0438 \u0435\u0434\u0435\u0448\u044C \u0431\u044B\u0441\u0442\u0440\u0435\u0435.",txt:"\u041B\u0451\u0433\u043A\u0438\u0439 \u043F\u0443\u043B\u0435\u043C\u0451\u0442\u043D\u044B\u0439 \u0442\u0430\u043D\u043A. \u0411\u044B\u0441\u0442\u0440\u044B\u0439, \u043D\u043E \u0445\u0440\u0443\u043F\u043A\u0438\u0439.",cost:0},hammer:{name:"\u041A\u0443\u0432\u0430\u043B\u0434\u0430",hp:150,speed:7.8,dmg:34,rate:1.55,bspd:28,spread:.02,life:1.2,pellets:1,boom:2.2,abName:"\u041A\u0443\u043F\u043E\u043B",abCd:16,abDur:5.5,ab:"\u0421\u0442\u0430\u0432\u0438\u0442 \u043A\u0443\u043F\u043E\u043B: \u0432\u0440\u0430\u0436\u0435\u0441\u043A\u0438\u0435 \u0441\u043D\u0430\u0440\u044F\u0434\u044B \u0433\u0430\u0441\u043D\u0443\u0442, \u0432\u0430\u0448\u0438 \u0438\u0437\u043D\u0443\u0442\u0440\u0438 \u0431\u044C\u044E\u0442 \u043D\u0430 40% \u0441\u0438\u043B\u044C\u043D\u0435\u0435.",txt:"\u0422\u044F\u0436\u0451\u043B\u044B\u0439 \u0442\u0430\u043D\u043A \u0441 \u0444\u0443\u0433\u0430\u0441\u0430\u043C\u0438. \u041C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0439, \u0437\u0430\u0442\u043E \u0434\u0435\u0440\u0436\u0438\u0442 \u0443\u0434\u0430\u0440.",cost:0},engineer:{name:"\u041A\u0443\u043B\u0438\u0431\u0438\u043D",hp:110,speed:9.2,dmg:15,rate:3.2,bspd:32,spread:.035,life:1.05,pellets:1,boom:0,abName:"\u0422\u0443\u0440\u0435\u043B\u044C",abCd:15,abDur:12,ab:"\u0422\u0443\u0440\u0435\u043B\u044C \u0441\u0442\u0440\u0435\u043B\u044F\u0435\u0442 \u0441\u0430\u043C\u0430 \u0438 \u0447\u0438\u043D\u0438\u0442 \u043E\u0431\u043E\u0438\u0445, \u043F\u043E\u043A\u0430 \u0432\u044B \u0440\u044F\u0434\u043E\u043C \u0441 \u043D\u0435\u0439.",txt:"\u0420\u043E\u0432\u043D\u044B\u0439 \u043F\u043E \u0432\u0441\u0435\u043C \u0446\u0438\u0444\u0440\u0430\u043C. \u0421\u0438\u043B\u0451\u043D \u0440\u044F\u0434\u043E\u043C \u0441 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u043E\u043C.",cost:25},porcupine:{name:"\u0414\u0438\u043A\u043E\u0431\u0440\u0430\u0437",hp:105,speed:9.8,dmg:8,rate:1.7,bspd:30,spread:.3,life:.5,pellets:6,boom:0,abName:"\u0417\u0430\u043B\u043F",abCd:13,abDur:0,ab:"\u0412\u043E\u0441\u0435\u043C\u044C \u0440\u0430\u043A\u0435\u0442 \u0441\u0430\u043C\u0438 \u043D\u0430\u0445\u043E\u0434\u044F\u0442 \u0446\u0435\u043B\u0438.",txt:"\u0414\u0440\u043E\u0431\u043E\u0432\u0438\u043A \u043D\u0430 \u0433\u0443\u0441\u0435\u043D\u0438\u0446\u0430\u0445. \u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442 \u0432 \u0443\u043F\u043E\u0440.",cost:45}},bi={dmg:{r:0,n:"\u0422\u043E\u043B\u0441\u0442\u044B\u0439 \u0441\u043D\u0430\u0440\u044F\u0434",d:"\u0423\u0440\u043E\u043D +20%",i:"heavy-bullets",max:9},rate:{r:0,n:"\u0410\u0432\u0442\u043E\u043C\u0430\u0442 \u0437\u0430\u0440\u044F\u0436\u0430\u043D\u0438\u044F",d:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u0440\u0435\u043B\u044C\u043D\u043E\u0441\u0442\u044C +15%",i:"reload-gun-barrel",max:7},hp:{r:0,n:"\u0415\u0449\u0451 \u0441\u043B\u043E\u0439 \u0431\u0440\u043E\u043D\u0438",d:"\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C +25 \u0438 \u0440\u0435\u043C\u043E\u043D\u0442 \u043D\u0430 25",i:"armor-upgrade",max:9},speed:{r:0,n:"\u041C\u043E\u0442\u043E\u0440 \u043E\u0442 \xAB\u041A\u0430\u043C\u0430\u0437\u0430\xBB",d:"\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C +10%",i:"big-gear",max:4},barrel:{r:0,n:"\u0414\u043B\u0438\u043D\u043D\u044B\u0439 \u0441\u0442\u0432\u043E\u043B",d:"\u0421\u043D\u0430\u0440\u044F\u0434\u044B \u043B\u0435\u0442\u044F\u0442 \u043D\u0430 25% \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0438 \u0434\u0430\u043B\u044C\u0448\u0435, \u0440\u0430\u0437\u0431\u0440\u043E\u0441 \u043C\u0435\u043D\u044C\u0448\u0435",i:"cannon",max:3},crit:{r:0,n:"\u041D\u043E\u0432\u044B\u0439 \u043F\u0440\u0438\u0446\u0435\u043B",d:"\u0428\u0430\u043D\u0441 \u043A\u0440\u0438\u0442\u0430 +10%",i:"crosshair",max:6},cool:{r:0,n:"\u0420\u0430\u0434\u0438\u0430\u0442\u043E\u0440",d:"\u0423\u043C\u0435\u043D\u0438\u0435 \u0433\u043E\u0442\u043E\u0432\u043E \u043D\u0430 15% \u0431\u044B\u0441\u0442\u0440\u0435\u0435",i:"computer-fan",max:4},turbine:{r:0,n:"\u0422\u0443\u0440\u0431\u0438\u043D\u0430",d:"\u0420\u044B\u0432\u043E\u043A \u0433\u043E\u0442\u043E\u0432 \u043D\u0430 20% \u0431\u044B\u0441\u0442\u0440\u0435\u0435",i:"rocket-thruster",max:3},magnet:{r:0,n:"\u041C\u0430\u0433\u043D\u0438\u0442",d:"\u041B\u0443\u0442 \u043B\u0435\u0442\u0438\u0442 \u0438\u0437\u0434\u0430\u043B\u0435\u043A\u0430, \u0448\u0435\u0441\u0442\u0435\u0440\u0451\u043D\u043E\u043A +25%",i:"magnet",max:2},regen:{r:0,n:"\u0421\u0432\u0430\u0440\u0449\u0438\u043A \u043D\u0430 \u0431\u0440\u043E\u043D\u0435",d:"\u0427\u0438\u043D\u0438\u0442 1 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C \u0432 \u0441\u0435\u043A\u0443\u043D\u0434\u0443",i:"wrench",max:4},ric:{r:1,n:"\u0420\u0438\u043A\u043E\u0448\u0435\u0442",d:"\u0421\u043D\u0430\u0440\u044F\u0434 \u043E\u0442\u0441\u043A\u0430\u043A\u0438\u0432\u0430\u0435\u0442 \u043E\u0442 \u0441\u0442\u0435\u043D \u0435\u0449\u0451 1 \u0440\u0430\u0437",i:"ricochet",max:3},pierce:{r:1,n:"\u0411\u0440\u043E\u043D\u0435\u0431\u043E\u0439\u043D\u044B\u0439",d:"\u0421\u043D\u0430\u0440\u044F\u0434 \u043F\u0440\u043E\u0431\u0438\u0432\u0430\u0435\u0442 \u0435\u0449\u0451 1 \u0432\u0440\u0430\u0433\u0430",i:"supersonic-bullet",max:3},twin:{r:1,n:"\u0421\u043F\u0430\u0440\u043A\u0430",d:"\u0415\u0449\u0451 \u043E\u0434\u0438\u043D \u0441\u0442\u0432\u043E\u043B, \u043D\u043E \u043A\u0430\u0436\u0434\u044B\u0439 \u0441\u043D\u0430\u0440\u044F\u0434 \u0441\u043B\u0430\u0431\u0435\u0435 \u043D\u0430 25%",i:"bullets",max:2},side:{r:1,n:"\u0411\u043E\u0440\u0442\u043E\u0432\u044B\u0435 \u043F\u0443\u0448\u043A\u0438",d:"\u0412\u044B\u0441\u0442\u0440\u0435\u043B\u044B \u0432\u0431\u043E\u043A, 45% \u0443\u0440\u043E\u043D\u0430",i:"split-arrows",max:1},back:{r:1,n:"\u041A\u043E\u0440\u043C\u043E\u0432\u0430\u044F \u043F\u0443\u0448\u043A\u0430",d:"\u0412\u044B\u0441\u0442\u0440\u0435\u043B \u043D\u0430\u0437\u0430\u0434, 70% \u0443\u0440\u043E\u043D\u0430",i:"return-arrow",max:1},burn:{r:1,n:"\u0417\u0430\u0436\u0438\u0433\u0430\u043B\u043A\u0430",d:"\u041F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0435 \u043F\u043E\u0434\u0436\u0438\u0433\u0430\u0435\u0442: \u0435\u0449\u0451 40% \u0443\u0440\u043E\u043D\u0430 \u0437\u0430 2 \u0441",i:"flame",max:3},frost:{r:1,n:"\u041D\u0435\u0437\u0430\u043C\u0435\u0440\u0437\u0430\u0439\u043A\u0430",d:"\u041F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0435 \u0437\u0430\u043C\u0435\u0434\u043B\u044F\u0435\u0442 \u0432\u0440\u0430\u0433\u0430 \u043D\u0430 35%",i:"snowflake-1",max:1},boom:{r:1,n:"\u0424\u0443\u0433\u0430\u0441",d:"\u0421\u043D\u0430\u0440\u044F\u0434\u044B \u0432\u0437\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F \u043F\u043E \u043F\u043B\u043E\u0449\u0430\u0434\u0438",i:"mine-explosion",max:3},mine:{r:1,n:"\u041C\u0438\u043D\u0451\u0440",d:"\u0420\u044B\u0432\u043E\u043A \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 \u043C\u0438\u043D\u0443",i:"land-mine",max:3},drone:{r:1,n:"\u0414\u0440\u043E\u043D",d:"\u041A\u0440\u0443\u0436\u0438\u0442 \u0440\u044F\u0434\u043E\u043C \u0438 \u0441\u0442\u0440\u0435\u043B\u044F\u0435\u0442 \u0441\u0430\u043C",i:"delivery-drone",max:4},vamp:{r:1,n:"\u0420\u0430\u0437\u0431\u043E\u0440 \u043D\u0430 \u0437\u0430\u043F\u0447\u0430\u0441\u0442\u0438",d:"\u0423\u0431\u0438\u0439\u0441\u0442\u0432\u043E \u0447\u0438\u043D\u0438\u0442 2 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438",i:"gears",max:3},thorns:{r:1,n:"\u0410\u043A\u0442\u0438\u0432\u043D\u0430\u044F \u0431\u0440\u043E\u043D\u044F",d:"\u041F\u043E\u043F\u0430\u043B\u0438 \u0432 \u0442\u0435\u0431\u044F: 12 \u043E\u0441\u043A\u043E\u043B\u043A\u043E\u0432 \u0432\u043E \u0432\u0441\u0435 \u0441\u0442\u043E\u0440\u043E\u043D\u044B",i:"spiked-armor",max:2},bond:{r:1,n:"\u041F\u043B\u0435\u0447\u043E\u043C \u043A \u043F\u043B\u0435\u0447\u0443",d:"\u0420\u044F\u0434\u043E\u043C \u0441 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u043E\u043C \u0443\u0440\u043E\u043D +30%",i:"shaking-hands",max:2,coop:1},medic:{r:1,n:"\u041F\u043E\u043B\u0435\u0432\u043E\u0439 \u0440\u0435\u043C\u043E\u043D\u0442",d:"\u041F\u043E\u0434\u043D\u0438\u043C\u0430\u0435\u0448\u044C \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0430 \u0432\u0434\u0432\u043E\u0435 \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0438 \u043F\u043E\u0447\u0442\u0438 \u0446\u0435\u043B\u044B\u043C",i:"medical-pack",max:1,coop:1},homing:{r:2,n:"\u0421\u0430\u043C\u043E\u043D\u0430\u0432\u0435\u0434\u0435\u043D\u0438\u0435",d:"\u0421\u043D\u0430\u0440\u044F\u0434\u044B \u0434\u043E\u0432\u043E\u0440\u0430\u0447\u0438\u0432\u0430\u044E\u0442 \u043D\u0430 \u0446\u0435\u043B\u044C",i:"convergence-target",max:1},tesla:{r:2,n:"\u041A\u0430\u0442\u0443\u0448\u043A\u0430 \u0422\u0435\u0441\u043B\u044B",d:"\u041A\u0430\u0436\u0434\u043E\u0435 4-\u0435 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0435 \u0431\u044C\u0451\u0442 \u0446\u0435\u043F\u043D\u043E\u0439 \u043C\u043E\u043B\u043D\u0438\u0435\u0439",i:"chain-lightning",max:2},rockets:{r:2,n:"\u0420\u0430\u043A\u0435\u0442\u043D\u0430\u044F \u043A\u0430\u0441\u0441\u0435\u0442\u0430",d:"\u041A\u0430\u0436\u0434\u044B\u0439 6-\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B \u043F\u0443\u0441\u043A\u0430\u0435\u0442 2 \u0440\u0430\u043A\u0435\u0442\u044B",i:"missile-swarm",max:2},salute:{r:2,n:"\u0421\u0430\u043B\u044E\u0442",d:"\u0423\u0431\u0438\u0442\u044B\u0435 \u0442\u043E\u0431\u043E\u0439 \u0432\u0440\u0430\u0433\u0438 \u0432\u0437\u0440\u044B\u0432\u0430\u044E\u0442\u0441\u044F",i:"firework-rocket",max:2},giant:{r:2,n:"\u041A\u0430\u043B\u0438\u0431\u0440 152",d:"\u0423\u0440\u043E\u043D +70%, \u043E\u0433\u0440\u043E\u043C\u043D\u044B\u0439 \u0441\u043D\u0430\u0440\u044F\u0434, \u043D\u043E \u0441\u0442\u0440\u0435\u043B\u044F\u0435\u0448\u044C \u043D\u0430 20% \u0440\u0435\u0436\u0435",i:"cannon-ball",max:2},berserk:{r:2,n:"\u0411\u0435\u0448\u0435\u043D\u0441\u0442\u0432\u043E",d:"\u0427\u0435\u043C \u043C\u0435\u043D\u044C\u0448\u0435 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438, \u0442\u0435\u043C \u0431\u043E\u043B\u044C\u0448\u0435 \u0443\u0440\u043E\u043D, \u0434\u043E +80%",i:"enrage",max:1},wave:{r:2,n:"\u0423\u0434\u0430\u0440\u043D\u0430\u044F \u0432\u043E\u043B\u043D\u0430",d:"\u0420\u044B\u0432\u043E\u043A \u043E\u0442\u0431\u0440\u0430\u0441\u044B\u0432\u0430\u0435\u0442 \u0432\u0440\u0430\u0433\u043E\u0432 \u0438 \u0433\u0430\u0441\u0438\u0442 \u0441\u043D\u0430\u0440\u044F\u0434\u044B \u0440\u044F\u0434\u043E\u043C",i:"sonic-boom",max:2}},Hn={r_wire:{n:"\u0421\u0446\u0435\u043F\u043A\u0430",d:"\u041C\u0435\u0436\u0434\u0443 \u0442\u043E\u0431\u043E\u0439 \u0438 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u043E\u043C \u043D\u0430\u0442\u044F\u043D\u0443\u0442 \u043F\u0440\u043E\u0432\u043E\u0434 \u043F\u043E\u0434 \u0442\u043E\u043A\u043E\u043C. \u0416\u0436\u0451\u0442 \u0432\u0441\u0435\u0445, \u043A\u0442\u043E \u043D\u0430 \u043F\u0443\u0442\u0438",i:"lightning-arc",coop:1},r_glass:{n:"\u0421\u0442\u0435\u043A\u043B\u044F\u043D\u043D\u0430\u044F \u0431\u0430\u0448\u043D\u044F",d:"\u0423\u0440\u043E\u043D +80%, \u043D\u043E \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u043D\u044C\u0448\u0435",i:"cracked-glass"},r_boots:{n:"\u0412\u0442\u043E\u0440\u043E\u0439 \u0431\u0430\u043A",d:"\u0414\u0432\u0430 \u0440\u044B\u0432\u043A\u0430 \u043F\u043E\u0434\u0440\u044F\u0434",i:"fuel-tank"},r_tape:{n:"\u0421\u0438\u043D\u044F\u044F \u0438\u0437\u043E\u043B\u0435\u043D\u0442\u0430",d:"\u0420\u0430\u0437 \u0437\u0430 \u0431\u043E\u0439 \u0441\u043C\u0435\u0440\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u0443\u0434\u0430\u0440 \u043E\u0441\u0442\u0430\u0432\u043B\u044F\u0435\u0442 1 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C \u0438 \u0434\u0430\u0451\u0442 2 \u0441 \u043D\u0435\u0443\u044F\u0437\u0432\u0438\u043C\u043E\u0441\u0442\u0438",i:"measure-tape"},r_sandwich:{n:"\u0411\u0443\u0442\u0435\u0440 \u0431\u0430\u0442\u0438",d:"\u041F\u043E\u0441\u043B\u0435 \u0431\u043E\u044F \u0447\u0438\u043D\u0438\u0442 30% \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438",i:"sandwich"},r_horseshoe:{n:"\u041F\u043E\u0434\u043A\u043E\u0432\u0430 \u043D\u0430 \u0431\u0440\u043E\u043D\u0435",d:"\u041A\u0440\u0438\u0442\u044B \u0431\u044C\u044E\u0442 \u0432\u0442\u0440\u043E\u0435, \u0448\u0430\u043D\u0441 \u043A\u0440\u0438\u0442\u0430 +8%",i:"horseshoe"},r_purse:{n:"\u0417\u0430\u043D\u0430\u0447\u043A\u0430 \u043F\u0440\u0430\u043F\u043E\u0440\u0430",d:"\u0428\u0435\u0441\u0442\u0435\u0440\u0451\u043D\u043E\u043A \u043D\u0430 60% \u0431\u043E\u043B\u044C\u0448\u0435",i:"swap-bag"},r_perpetual:{n:"\u0412\u0435\u0447\u043D\u044B\u0439 \u0434\u0432\u0438\u0433\u0430\u0442\u0435\u043B\u044C",d:"\u041A\u0430\u0436\u0434\u043E\u0435 \u0443\u0431\u0438\u0439\u0441\u0442\u0432\u043E \u0443\u0441\u043A\u043E\u0440\u044F\u0435\u0442 \u0443\u043C\u0435\u043D\u0438\u0435 \u043D\u0430 0,7 \u0441",i:"perpendicular-rings"},r_rod:{n:"\u0413\u0440\u043E\u043C\u043E\u043E\u0442\u0432\u043E\u0434",d:"\u0423\u043C\u0435\u043D\u0438\u0435 \u0431\u044C\u0451\u0442 \u043C\u043E\u043B\u043D\u0438\u0435\u0439 \u043F\u043E \u0448\u0435\u0441\u0442\u0438 \u0432\u0440\u0430\u0433\u0430\u043C",i:"lightning-branches"},r_uran:{n:"\u0423\u0440\u0430\u043D\u043E\u0432\u044B\u0439 \u043B\u043E\u043C",d:"\u0412\u0441\u0451 \u0436\u0438\u0432\u043E\u0435 \u0440\u044F\u0434\u043E\u043C \u0441 \u0442\u043E\u0431\u043E\u0439 \u0441\u0432\u0435\u0442\u0438\u0442\u0441\u044F \u0438 \u0442\u0435\u0440\u044F\u0435\u0442 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C",i:"radioactive"},r_gold:{n:"\u0417\u043E\u043B\u043E\u0442\u043E\u0439 \u0441\u043D\u0430\u0440\u044F\u0434",d:"\u041A\u0430\u0436\u0434\u044B\u0439 8-\u0439 \u0432\u044B\u0441\u0442\u0440\u0435\u043B \u0431\u044C\u0451\u0442 \u0432 5 \u0440\u0430\u0437 \u0441\u0438\u043B\u044C\u043D\u0435\u0435",i:"gold-shell"},r_blood:{n:"\u041E\u0431\u0449\u0438\u0439 \u043A\u043E\u0442\u0451\u043B",d:"\u0422\u0432\u043E\u0438 \u0443\u0431\u0438\u0439\u0441\u0442\u0432\u0430 \u0447\u0438\u043D\u044F\u0442 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0430 \u043D\u0430 3",i:"heart-plus",coop:1},r_four:{n:"\u041D\u0430\u0433\u0440\u0430\u0434\u043D\u043E\u0439 \u043F\u043B\u0430\u043D\u0448\u0435\u0442",d:"\u041D\u0430 \u0432\u044B\u0431\u043E\u0440 \u0434\u0430\u0451\u0442\u0441\u044F \u043D\u0430 \u043E\u0434\u043D\u0443 \u0434\u0435\u0442\u0430\u043B\u044C \u0431\u043E\u043B\u044C\u0448\u0435",i:"card-pick"},r_mirror:{n:"\u0417\u0435\u0440\u043A\u0430\u043B\u043E \u043E\u0442 \xAB\u0416\u0438\u0433\u0443\u043B\u0435\u0439\xBB",d:"\u0420\u044B\u0432\u043E\u043A \u043E\u0442\u0440\u0430\u0436\u0430\u0435\u0442 \u0432\u0440\u0430\u0436\u0435\u0441\u043A\u0438\u0435 \u0441\u043D\u0430\u0440\u044F\u0434\u044B \u043E\u0431\u0440\u0430\u0442\u043D\u043E",i:"mirror-mirror"},r_second:{n:"\u0417\u0430\u043F\u0430\u0441\u043D\u0430\u044F \u0431\u0430\u0448\u043D\u044F",d:"\u041E\u0434\u0438\u043D \u0440\u0430\u0437 \u0437\u0430 \u0437\u0430\u0431\u0435\u0433 \u0441\u0430\u043C \u0432\u0441\u0442\u0430\u0451\u0448\u044C \u043D\u0430 \u043F\u043E\u043B\u043D\u0443\u044E",i:"tank"}},Vn={c_rust:{n:"\u0420\u0436\u0430\u0432\u0447\u0438\u043D\u0430",d:"\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C \u221225%",i:"broken-shield"},c_drunk:{n:"\u041A\u043E\u0441\u043E\u0439 \u043D\u0430\u0432\u043E\u0434\u0447\u0438\u043A",d:"\u0420\u0430\u0437\u0431\u0440\u043E\u0441 \u0441\u0438\u043B\u044C\u043D\u043E \u0431\u043E\u043B\u044C\u0448\u0435",i:"beer-stein"},c_leak:{n:"\u0414\u044B\u0440\u044F\u0432\u044B\u0439 \u0431\u0430\u043A",d:"\u0420\u044B\u0432\u043E\u043A \u0432\u0434\u0432\u043E\u0435 \u0434\u043E\u043B\u044C\u0448\u0435 \u0433\u043E\u0442\u043E\u0432\u0438\u0442\u0441\u044F",i:"barrel-leak"},c_hole:{n:"\u0414\u044B\u0440\u043A\u0430 \u0432 \u043A\u0430\u0440\u043C\u0430\u043D\u0435",d:"\u0428\u0435\u0441\u0442\u0435\u0440\u0451\u043D\u043E\u043A \u0432\u0434\u0432\u043E\u0435 \u043C\u0435\u043D\u044C\u0448\u0435",i:"paper-bag-open"},c_target:{n:"\u041C\u0438\u0448\u0435\u043D\u044C \u043D\u0430 \u0431\u043E\u0440\u0442\u0443",d:"\u041F\u043E\u043B\u0443\u0447\u0430\u0435\u0448\u044C \u043D\u0430 20% \u0431\u043E\u043B\u044C\u0448\u0435 \u0443\u0440\u043E\u043D\u0430",i:"archery-target"}},mu=["\u041E\u0431\u044B\u0447\u043D\u0430\u044F","\u0420\u0435\u0434\u043A\u0430\u044F","\u042D\u043F\u0438\u0447\u0435\u0441\u043A\u0430\u044F"],to={hp:{n:"\u0417\u0430\u0432\u043E\u0434\u0441\u043A\u0430\u044F \u0431\u0440\u043E\u043D\u044F",d:"\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C +8 \u0437\u0430 \u0443\u0440\u043E\u0432\u0435\u043D\u044C",i:"armor-upgrade",max:5,cost:[6,10,15,22,30]},dmg:{n:"\u041F\u0440\u0438\u0441\u0442\u0440\u0435\u043B\u043A\u0430",d:"\u0423\u0440\u043E\u043D +4% \u0437\u0430 \u0443\u0440\u043E\u0432\u0435\u043D\u044C",i:"heavy-bullets",max:5,cost:[6,10,15,22,30]},scrap:{n:"\u0410\u0432\u0430\u043D\u0441",d:"\u0421\u0442\u0430\u0440\u0442 \u0441 25 \u0448\u0435\u0441\u0442\u0435\u0440\u0451\u043D\u043A\u0430\u043C\u0438 \u0437\u0430 \u0443\u0440\u043E\u0432\u0435\u043D\u044C",i:"swap-bag",max:3,cost:[5,10,18]},reroll:{n:"\u0421\u0432\u044F\u0437\u0438 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435",d:"\u0411\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u044B\u0439 \u043F\u0435\u0440\u0435\u0431\u0440\u043E\u0441 \u0434\u0435\u0442\u0430\u043B\u0435\u0439 \u0437\u0430 \u0443\u0440\u043E\u0432\u0435\u043D\u044C",i:"rolling-dices",max:3,cost:[8,14,24]},start:{n:"\u041D\u0435 \u0441 \u043F\u0443\u0441\u0442\u044B\u043C\u0438 \u0440\u0443\u043A\u0430\u043C\u0438",d:"\u041D\u0430\u0447\u0438\u043D\u0430\u0435\u0448\u044C \u0437\u0430\u0431\u0435\u0433 \u0441\u043E \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u043E\u0439 \u0440\u0435\u0434\u043A\u043E\u0439 \u0434\u0435\u0442\u0430\u043B\u044C\u044E",i:"card-pick",max:1,cost:[28]},luck:{n:"\u0424\u0430\u0440\u0442",d:"\u0427\u0430\u0449\u0435 \u043F\u043E\u043F\u0430\u0434\u0430\u044E\u0442\u0441\u044F \u0440\u0435\u0434\u043A\u0438\u0435 \u0438 \u044D\u043F\u0438\u0447\u0435\u0441\u043A\u0438\u0435 \u0434\u0435\u0442\u0430\u043B\u0438",i:"clover",max:3,cost:[10,18,28]}},oe={scout:{n:"\u0411\u043B\u043E\u0445\u0430",hp:22,spd:8.5,r:.75,pref:8,range:15,cd:1.7,bspd:14,dmg:7,cost:1,scrap:1,from:0},grunt:{n:"\u0416\u0435\u0441\u0442\u044F\u043D\u043A\u0430",hp:42,spd:5,r:.95,pref:10,range:18,cd:2,bspd:13,dmg:10,cost:1.5,scrap:2,from:0},bomber:{n:"\u0411\u0435\u0448\u0435\u043D\u044B\u0439",hp:28,spd:9.6,r:.75,pref:0,range:0,cd:1,bspd:0,dmg:24,cost:1.2,scrap:1,from:1},shield:{n:"\u0417\u0430\u0441\u043B\u043E\u043D\u043A\u0430",hp:90,spd:4.6,r:1.05,pref:5,range:13,cd:2.2,bspd:13,dmg:11,cost:3,scrap:3,from:2},mortar:{n:"\u0421\u0430\u043C\u043E\u0432\u0430\u0440",hp:60,spd:3.4,r:1,pref:17,range:26,cd:3.4,bspd:0,dmg:20,cost:2.6,scrap:3,from:2},heavy:{n:"\u0423\u0442\u044E\u0433",hp:140,spd:3.2,r:1.2,pref:9,range:17,cd:2.7,bspd:11,dmg:13,cost:3.6,scrap:4,from:3},sniper:{n:"\u0413\u043B\u0430\u0437\u0430\u0441\u0442\u044B\u0439",hp:46,spd:4.4,r:.9,pref:20,range:30,cd:3,bspd:40,dmg:24,cost:2.6,scrap:3,from:4},miner:{n:"\u041A\u0440\u043E\u0442",hp:58,spd:7,r:.95,pref:6,range:0,cd:2.4,bspd:0,dmg:22,cost:2.2,scrap:2,from:5},medic:{n:"\u042D\u043B\u0435\u043A\u0442\u0440\u0438\u043A",hp:60,spd:5.4,r:.95,pref:16,range:0,cd:1,bspd:0,dmg:0,cost:2.6,scrap:3,from:6},tower:{n:"\u0414\u043E\u0442",hp:130,spd:0,r:1.15,pref:0,range:24,cd:2.6,bspd:9,dmg:11,cost:3,scrap:3,from:4},nest:{n:"\u0421\u0431\u043E\u0440\u043E\u0447\u043D\u044B\u0439 \u0446\u0435\u0445",hp:420,spd:0,r:1.7,pref:0,range:0,cd:4.2,bspd:0,dmg:0,cost:0,scrap:10,from:99},gen:{n:"\u0413\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440",hp:380,spd:0,r:1.3,pref:0,range:0,cd:9,bspd:0,dmg:0,cost:0,scrap:5,from:99},boss0:{n:"\u041A\u043E\u043C\u0431\u0430\u0439\u043D",boss:1,hp:6500,spd:5,r:2.5,pref:9,range:60,cd:1,bspd:12,dmg:9,cost:0,scrap:45,from:99},boss1:{n:"\u041B\u0435\u0434\u043E\u043A\u043E\u043B",boss:1,hp:19e3,spd:4,r:2.8,pref:12,range:60,cd:1,bspd:12,dmg:10,cost:0,scrap:60,from:99},boss2:{n:"\u0426\u0430\u0440\u044C-\u0442\u0430\u043D\u043A",boss:1,hp:36e3,spd:3.6,r:3.2,pref:12,range:60,cd:1,bspd:12,dmg:11,cost:0,scrap:90,from:99}},gu={fast:"\u0428\u0430\u043B\u044C\u043D\u043E\u0439",ring:"\u041A\u043E\u043B\u044C\u0446\u0435\u0432\u043E\u0439",regen:"\u0416\u0438\u0432\u0443\u0447\u0438\u0439",split:"\u041C\u0430\u0442\u0440\u0451\u0448\u043A\u0430"},eo=[{n:"\u041F\u0435\u0441\u043A\u0438",sub:"\u0420\u0436\u0430\u0432\u0430\u044F \u043F\u0443\u0441\u0442\u044B\u043D\u044F"},{n:"\u041C\u0435\u0440\u0437\u043B\u043E\u0442\u0430",sub:"\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u043F\u0435\u0440\u0435\u0432\u0430\u043B"},{n:"\u0417\u0430\u0432\u043E\u0434",sub:"\u041B\u0438\u0442\u0435\u0439\u043D\u044B\u0439 \u0446\u0435\u0445"}],tr={clear:{n:"\u0417\u0430\u0447\u0438\u0441\u0442\u043A\u0430",d:"\u0412\u044B\u0431\u0435\u0439\u0442\u0435 \u0432\u0441\u0435 \u0432\u043E\u043B\u043D\u044B"},capture:{n:"\u0417\u0430\u0445\u0432\u0430\u0442",d:"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u0442\u043E\u0447\u043A\u0443. \u0412\u0434\u0432\u043E\u0451\u043C \u0437\u0430\u0445\u0432\u0430\u0442 \u0438\u0434\u0451\u0442 \u0431\u044B\u0441\u0442\u0440\u0435\u0435"},nests:{n:"\u0414\u0438\u0432\u0435\u0440\u0441\u0438\u044F",d:"\u0412\u0437\u043E\u0440\u0432\u0438\u0442\u0435 \u0442\u0440\u0438 \u0441\u0431\u043E\u0440\u043E\u0447\u043D\u044B\u0445 \u0446\u0435\u0445\u0430"},boss:{n:"\u0411\u043E\u0441\u0441",d:""}},Gn={night:{n:"\u041D\u043E\u0447\u044C",d:"\u0412\u0438\u0434\u043D\u043E \u0442\u043E\u043B\u044C\u043A\u043E \u0442\u043E, \u0447\u0442\u043E \u0432 \u0441\u0432\u0435\u0442\u0435 \u0444\u0430\u0440"},ice:{n:"\u0413\u043E\u043B\u043E\u043B\u0451\u0434",d:"\u0422\u0430\u043D\u043A\u0438 \u0437\u0430\u043D\u043E\u0441\u0438\u0442"},gold:{n:"\u0417\u043E\u043B\u043E\u0442\u0430\u044F \u0436\u0438\u043B\u0430",d:"\u0412\u0440\u0430\u0433\u043E\u0432 \u0431\u043E\u043B\u044C\u0448\u0435, \u0448\u0435\u0441\u0442\u0435\u0440\u0451\u043D\u043E\u043A \u0432\u0434\u0432\u043E\u0435 \u0431\u043E\u043B\u044C\u0448\u0435"},swarm:{n:"\u0420\u043E\u0439",d:"\u0422\u043E\u043B\u043F\u044B \u043C\u0435\u043B\u043E\u0447\u0438"},fuel:{n:"\u0421\u043A\u043B\u0430\u0434 \u0413\u0421\u041C",d:"\u0411\u043E\u0447\u043A\u0438 \u043F\u043E\u0432\u0441\u044E\u0434\u0443"}},xu={fight:{n:"\u0411\u043E\u0439",i:"battle-tank"},elite:{n:"\u042D\u043B\u0438\u0442\u0430",i:"crowned-skull",d:"\u0412\u0440\u0430\u0433\u0438 \u0437\u043B\u0435\u0435, \u043D\u0430\u0433\u0440\u0430\u0434\u0430: \u0440\u0435\u043B\u0438\u043A\u0432\u0438\u044F"},shop:{n:"\u0411\u0430\u0440\u0430\u0445\u043E\u043B\u043A\u0430",i:"shop",d:"\u0414\u0435\u0442\u0430\u043B\u0438, \u0440\u0435\u043B\u0438\u043A\u0432\u0438\u044F, \u0440\u0435\u043C\u043E\u043D\u0442"},event:{n:"\u041D\u0435\u0438\u0437\u0432\u0435\u0441\u0442\u043D\u043E",i:"uncertainty",d:"\u041C\u043E\u0436\u0435\u0442 \u043F\u043E\u0432\u0435\u0437\u0442\u0438, \u0430 \u043C\u043E\u0436\u0435\u0442 \u0438 \u043D\u0435\u0442"},rest:{n:"\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F",i:"mechanic-garage",d:"\u0420\u0435\u043C\u043E\u043D\u0442 \u0438\u043B\u0438 \u0434\u043E\u0432\u043E\u0434\u043A\u0430 \u0442\u0430\u043D\u043A\u0430"},boss:{n:"\u0411\u043E\u0441\u0441",i:"daemon-skull"}},_u=[{id:"altar",n:"\u041F\u0430\u043C\u044F\u0442\u043D\u0438\u043A \u041A\u0430\u043B\u0438\u0431\u0440\u0443",d:"\u041F\u043E\u0441\u0440\u0435\u0434\u0438 \u043F\u043E\u043B\u044F \u0441\u0442\u043E\u0438\u0442 \u0441\u0442\u0432\u043E\u043B \u0432 \u0434\u0432\u0430 \u043E\u0431\u0445\u0432\u0430\u0442\u0430. \u041D\u0430 \u043F\u043E\u0441\u0442\u0430\u043C\u0435\u043D\u0442\u0435 \u0447\u0443\u0436\u0430\u044F \u0440\u0435\u043B\u0438\u043A\u0432\u0438\u044F \u0438 \u0442\u0430\u0431\u043B\u0438\u0447\u043A\u0430: \xAB\u0411\u0435\u0440\u0438, \u043D\u043E \u0431\u0435\u0437 \u043E\u0431\u0438\u0434\xBB.",c:[{t:"\u0412\u0437\u044F\u0442\u044C \u0440\u0435\u043B\u0438\u043A\u0432\u0438\u044E \u0432\u043C\u0435\u0441\u0442\u0435 \u0441 \u043F\u0440\u043E\u043A\u043B\u044F\u0442\u0438\u0435\u043C",e:{relic:1,curse:1}},{t:"\u041E\u0442\u043A\u043E\u0432\u044B\u0440\u044F\u0442\u044C \u0431\u0440\u043E\u043D\u0437\u0443: 35 \u0448\u0435\u0441\u0442\u0435\u0440\u0451\u043D\u043E\u043A",e:{scrap:35}},{t:"\u041F\u0440\u043E\u0435\u0445\u0430\u0442\u044C \u043C\u0438\u043C\u043E",e:{}}]},{id:"soda",n:"\u0410\u0432\u0442\u043E\u043C\u0430\u0442 \u0441 \u0433\u0430\u0437\u0438\u0440\u043E\u0432\u043A\u043E\u0439",d:"\u0420\u0430\u0431\u043E\u0442\u0430\u0435\u0442, \u0445\u043E\u0442\u044F \u0440\u043E\u0437\u0435\u0442\u043A\u0438 \u0440\u044F\u0434\u043E\u043C \u043D\u0435\u0442. \u041D\u0430\u0434\u043F\u0438\u0441\u044C: \xAB\u0421\u043E\u043B\u044F\u0440\u0430, \u0433\u0440\u0443\u0448\u0430, \u0441\u044E\u0440\u043F\u0440\u0438\u0437\xBB.",c:[{t:"\u0411\u0440\u043E\u0441\u0438\u0442\u044C 15 \u0448\u0435\u0441\u0442\u0435\u0440\u0451\u043D\u043E\u043A",need:15,e:{scrap:-15,roll:[[4,{hp:.5},"\u0421\u043E\u043B\u044F\u0440\u0430. \u041F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438 \u0432\u0435\u0440\u043D\u0443\u043B\u0430\u0441\u044C."],[3,{up:1},"\u0412\u043C\u0435\u0441\u0442\u043E \u0431\u0430\u043D\u043A\u0438 \u0432\u044B\u043F\u0430\u043B\u0430 \u0440\u0435\u0434\u043A\u0430\u044F \u0434\u0435\u0442\u0430\u043B\u044C."],[2,{hp:-.15},"\u0413\u0440\u0443\u0448\u0430. \u041F\u0440\u043E\u0441\u0440\u043E\u0447\u0435\u043D\u043D\u0430\u044F. \u041C\u0438\u043D\u0443\u0441 15% \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438."],[1,{relic:1},"\u0421\u044E\u0440\u043F\u0440\u0438\u0437! \u0420\u0435\u043B\u0438\u043A\u0432\u0438\u044F."]]}},{t:"\u041F\u043D\u0443\u0442\u044C \u0430\u0432\u0442\u043E\u043C\u0430\u0442",e:{roll:[[5,{scrap:25},"\u0412\u044B\u0441\u044B\u043F\u0430\u043B\u0430\u0441\u044C \u043C\u0435\u043B\u043E\u0447\u044C: 25 \u0448\u0435\u0441\u0442\u0435\u0440\u0451\u043D\u043E\u043A."],[5,{hp:-.2},"\u0410\u0432\u0442\u043E\u043C\u0430\u0442 \u043F\u043D\u0443\u043B \u0432 \u043E\u0442\u0432\u0435\u0442. \u041C\u0438\u043D\u0443\u0441 20% \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438."]]}},{t:"\u0423\u0435\u0445\u0430\u0442\u044C",e:{}}]},{id:"wreck",n:"\u0417\u0430\u0433\u043B\u043E\u0445\u0448\u0438\u0439 \u0442\u0430\u043D\u043A",d:"\u042D\u043A\u0438\u043F\u0430\u0436\u0430 \u043D\u0435\u0442, \u043C\u043E\u0442\u043E\u0440 \u0435\u0449\u0451 \u0442\u0451\u043F\u043B\u044B\u0439. \u041D\u0430 \u0431\u0440\u043E\u043D\u0435 \u043D\u0430\u043F\u0438\u0441\u0430\u043D\u043E: \xAB\u0429\u0430\u0441 \u0432\u0435\u0440\u043D\u0443\u0441\u044C\xBB.",c:[{t:"\u0421\u043D\u044F\u0442\u044C \u0441 \u043D\u0435\u0433\u043E \u0434\u0435\u0442\u0430\u043B\u044C",e:{roll:[[7,{up:1},"\u0414\u0435\u0442\u0430\u043B\u044C \u0432\u0441\u0442\u0430\u043B\u0430 \u043A\u0430\u043A \u0440\u043E\u0434\u043D\u0430\u044F."],[3,{up:1,hp:-.2},"\u0414\u0435\u0442\u0430\u043B\u044C \u0441\u043D\u044F\u043B\u0430\u0441\u044C, \u043D\u043E \u0431\u044B\u043B\u0430 \u0437\u0430\u043C\u0438\u043D\u0438\u0440\u043E\u0432\u0430\u043D\u0430. \u041C\u0438\u043D\u0443\u0441 20% \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438."]]}},{t:"\u0421\u043B\u0438\u0442\u044C \u0441\u043E\u043B\u044F\u0440\u0443 \u0438 \u043F\u043E\u0434\u043B\u0430\u0442\u0430\u0442\u044C\u0441\u044F",e:{hp:.35}}]},{id:"casino",n:"\u041A\u0430\u0437\u0438\u043D\u043E \xAB\u0422\u0440\u0438 \u0433\u0443\u0441\u0435\u043D\u0438\u0446\u044B\xBB",d:"\u0412 \u0433\u0430\u0440\u0430\u0436\u0435 \u043A\u0440\u0443\u0442\u044F\u0442 \u0440\u0443\u043B\u0435\u0442\u043A\u0443 \u0438\u0437 \u043E\u043F\u043E\u0440\u043D\u043E\u0433\u043E \u043A\u0430\u0442\u043A\u0430. \u041A\u0440\u0443\u043F\u044C\u0435 \u0432 \u0448\u043B\u0435\u043C\u043E\u0444\u043E\u043D\u0435.",c:[{t:"\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C 30 \u0448\u0435\u0441\u0442\u0435\u0440\u0451\u043D\u043E\u043A",need:30,e:{scrap:-30,roll:[[9,{scrap:75},"\u0412\u044B\u043F\u0430\u043B\u043E \u043A\u0440\u0430\u0441\u043D\u043E\u0435! \u0417\u0430\u0431\u0438\u0440\u0430\u0435\u0448\u044C 75."],[11,{},"\u0412\u044B\u043F\u0430\u043B\u043E \u0437\u0435\u043B\u0451\u043D\u043E\u0435. \u0422\u0443\u0442 \u0432\u0441\u0451 \u0437\u0435\u043B\u0451\u043D\u043E\u0435, \u044D\u0442\u043E \u0436\u0435 \u0442\u0430\u043D\u043A\u0438."]]}},{t:"\u041F\u043E\u0441\u0442\u0430\u0432\u0438\u0442\u044C \u0431\u0440\u043E\u043D\u044E: 20% \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438",e:{hp:-.2,roll:[[1,{up:2},"\u041A\u0440\u0443\u043F\u044C\u0435 \u043C\u043E\u043B\u0447\u0430 \u043E\u0442\u0434\u0430\u0451\u0442 \u044D\u043F\u0438\u0447\u0435\u0441\u043A\u0443\u044E \u0434\u0435\u0442\u0430\u043B\u044C."],[1,{scrap:15},"\u0423\u0442\u0435\u0448\u0438\u0442\u0435\u043B\u044C\u043D\u044B\u0439 \u043F\u0440\u0438\u0437: 15 \u0448\u0435\u0441\u0442\u0435\u0440\u0451\u043D\u043E\u043A."]]}},{t:"\u041D\u0435 \u0438\u0433\u0440\u0430\u0442\u044C",e:{}}]},{id:"smith",n:"\u0414\u0435\u0434 \u0441 \u043A\u0443\u0432\u0430\u043B\u0434\u043E\u0439",d:"\xAB\u041A\u0440\u0438\u0432\u043E\u0439 \u0443 \u0442\u0435\u0431\u044F \u0442\u0430\u043D\u043A, \u0432\u043D\u0443\u0447\u0435\u043A. \u0414\u0430\u0432\u0430\u0439 \u043F\u043E\u043F\u0440\u0430\u0432\u043B\u044E\xBB. \u0414\u0435\u0434 \u0443\u0436\u0435 \u0437\u0430\u043C\u0430\u0445\u043D\u0443\u043B\u0441\u044F.",c:[{t:"\u041F\u0443\u0441\u0442\u044C \u0431\u044C\u0451\u0442",e:{roll:[[6,{up:1,up2:0},"\u0414\u0432\u0435 \u0434\u0435\u0442\u0430\u043B\u0438 \u0432\u0441\u0442\u0430\u043B\u0438 \u043D\u0430 \u043C\u0435\u0441\u0442\u043E. \u0414\u0435\u0434 \u0434\u043E\u0432\u043E\u043B\u0435\u043D."],[4,{up:0,curse:1},"\u0414\u0435\u0442\u0430\u043B\u044C \u0432\u0441\u0442\u0430\u043B\u0430, \u043D\u043E \u0447\u0442\u043E-\u0442\u043E \u043E\u0442\u0432\u0430\u043B\u0438\u043B\u043E\u0441\u044C: \u043F\u0440\u043E\u043A\u043B\u044F\u0442\u0438\u0435."]]}},{t:"\u041F\u043E\u043F\u0440\u043E\u0441\u0438\u0442\u044C \u0441\u043D\u044F\u0442\u044C \u043F\u0440\u043E\u043A\u043B\u044F\u0442\u0438\u0435",needCurse:1,e:{cleanse:1}},{t:"\u0412\u0435\u0436\u043B\u0438\u0432\u043E \u043E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F",e:{hp:.15}}]},{id:"radio",n:"\u0413\u043E\u043B\u043E\u0441 \u0432 \u0440\u0430\u0446\u0438\u0438",d:"\xAB\u0411\u043E\u0435\u0446, \u0441\u043A\u0438\u043D\u044C \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0443 \u0448\u0435\u0441\u0442\u0435\u0440\u0451\u043D\u043E\u043A. \u0412\u0441\u0435\u043B\u0435\u043D\u043D\u0430\u044F \u0432\u0435\u0440\u043D\u0451\u0442\xBB. \u0413\u043E\u043B\u043E\u0441 \u043F\u043E\u0434\u043E\u0437\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E \u043F\u043E\u0445\u043E\u0436 \u043D\u0430 \u0433\u043E\u043B\u043E\u0441 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0430.",coop:1,c:[{t:"\u0421\u043A\u0438\u043D\u0443\u0442\u044C \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0443 25",need:25,e:{scrap:-25,gift:25,up:1}},{t:"\u041F\u043E\u0441\u043B\u0430\u0442\u044C \u0433\u043E\u043B\u043E\u0441 \u043F\u043E\u0434\u0430\u043B\u044C\u0448\u0435",e:{scrap:10}}]},{id:"scale",n:"\u0412\u0435\u0441\u044B \u0431\u0435\u0437 \u0432\u0435\u0441\u043E\u0432\u0449\u0438\u043A\u0430",d:"\u041D\u0430 \u043E\u0434\u043D\u043E\u0439 \u0447\u0430\u0448\u0435 \u043B\u0435\u0436\u0438\u0442 \u044D\u043F\u0438\u0447\u0435\u0441\u043A\u0430\u044F \u0434\u0435\u0442\u0430\u043B\u044C. \u0412\u0442\u043E\u0440\u0430\u044F \u043F\u0443\u0441\u0442\u0430\u044F \u0438 \u044F\u0432\u043D\u043E \u0436\u0434\u0451\u0442 \u043A\u0443\u0441\u043E\u043A \u0442\u0432\u043E\u0435\u0439 \u0431\u0440\u043E\u043D\u0438.",c:[{t:"\u041E\u0442\u0434\u0430\u0442\u044C 35% \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438",e:{hp:-.35,up:2}},{t:"\u041F\u043E\u043B\u043E\u0436\u0438\u0442\u044C 45 \u0448\u0435\u0441\u0442\u0435\u0440\u0451\u043D\u043E\u043A",need:45,e:{scrap:-45,up:2}},{t:"\u041E\u0442\u043E\u0439\u0442\u0438 \u043E\u0442 \u0432\u0435\u0441\u043E\u0432",e:{}}]}];function Cc(s,t){let e=Qs(s*31+t*977+5),i=e.shuffle(["capture","nests","clear","capture","nests","clear","clear","capture","nests"]),n=l=>{let c={t:l,seed:e.int(1e9),to:[]};return l==="fight"&&(c.obj=i.pop()||"clear",e()<.5&&(c.mut=e.pick(Object.keys(Gn)))),l==="elite"&&(c.obj="clear"),l==="boss"&&(c.obj="boss"),l==="event"&&(c.ev=e.int(1e6)),c},r=n("fight");r.obj="clear",delete r.mut;let a=[e.shuffle(["fight","fight","event"]),e.shuffle(["elite","fight","shop"]),e.shuffle(["fight","rest","elite"])],o=[[r],...a.map(l=>l.map(n)),[n("boss")]];o[0][0].to=[0,1,2];for(let l=1;l<3;l++)for(let c=0;c<3;c++){let h=new Set([c]);c===0||c===2?h.add(1):h.add(e()<.5?0:2),o[l][c].to=[...h].sort()}for(let l=0;l<3;l++)o[3][l].to=[0];return o}function Rc(s,t,e={}){let i=Ii[s],n=l=>t[l]||0,r=l=>e[l]||0,a=i.hp+n("hp")*25+r("hp")*8;n("r_glass")&&(a*=.5),n("c_rust")&&(a*=.75);let o=n("twin");return{maxHp:Math.round(a),speed:i.speed*(1+.1*n("speed")),dmg:i.dmg*(1+.2*n("dmg")+.04*r("dmg"))*(1+.7*n("giant"))*Math.pow(.75,o)*(n("r_glass")?1.8:1),rate:i.rate*(1+.15*n("rate"))*Math.pow(.8,n("giant")),bspd:i.bspd*(1+.25*n("barrel")),life:i.life*(1+.05*n("barrel")),spread:i.spread*Math.pow(.75,n("barrel"))+(n("c_drunk")?.16:0),pellets:i.pellets,barrels:1+o,br:.2+.16*n("giant")+(i.boom?.1:0),boom:i.boom||n("boom")?(i.boom||1)+.7*n("boom"):0,crit:.05+.1*n("crit")+(n("r_horseshoe")?.08:0),critMul:n("r_horseshoe")?3:2,abCd:i.abCd*Math.pow(.85,n("cool")),dashCd:2.4*Math.pow(.8,n("turbine"))*(n("c_leak")?2:1),dashes:n("r_boots")?2:1,magnet:4+5*n("magnet"),scrapMul:(1+.25*n("magnet"))*(n("r_purse")?1.6:1)*(n("c_hole")?.5:1),regen:n("regen"),taken:n("c_target")?1.2:1}}function os(s,t,{coop:e,luck:i=0,min:n=0}={},r=Math.random){let a=[],o=l=>(s[l]||0)<bi[l].max&&(e||!bi[l].coop)&&!a.includes(l);for(let l=0;l<t;l++){let c=r(),h=c<.08+.05*i?2:c<.42+.09*i?1:0;h=Math.max(h,n);let u=Object.keys(bi).filter(f=>bi[f].r===h&&o(f));if(u.length||(u=Object.keys(bi).filter(o)),!u.length)break;a.push(u[Math.floor(r()*u.length)])}return a}function io(s,t,e=[],i=Math.random){let n=Object.keys(Hn).filter(r=>!s[r]&&(t||!Hn[r].coop)&&!e.includes(r));return n.length?n[Math.floor(i()*n.length)]:null}var Tn=s=>bi[s]||Hn[s]||Vn[s];var Wi=Math.PI*2,{sin:pe,cos:me,atan2:Mi,hypot:zt,min:He,max:Pe,abs:no,floor:_e,random:Zt,PI:Ji}=Math,Gi=(s,t)=>{let e=(s-t)%Wi;return e>Ji&&(e-=Wi),e<-Ji&&(e+=Wi),e},fi=(s,t,e)=>s<t?t:s>e?e:s,Q=s=>Math.round(s*100)/100,Ve=1,Ae=2,di=3,ls=4,Yd=[0,0,55,12,0],so=class{constructor({me:t=0,coop:e=!1,send:i=()=>{},fx:n=()=>{},ui:r=()=>{}}){Object.assign(this,{me:t,host:t===0,coop:e,send:i,fx:n,ui:r}),this.time=0,this.uid=1+t,this.phase="lobby",this.heat=0,this.run=null,this.players=[this.mkPlayer(0),this.mkPlayer(1)],this.players[t].active=!0,this.reset()}id(){return this.uid+=2,this.uid}get my(){return this.players[this.me]}get ally(){return this.players[1-this.me]}mkPlayer(t){return{i:t,active:!1,name:t?"\u041A\u0435\u043D\u0442":"\u041A\u043E\u043C\u0430\u043D\u0434\u0438\u0440",tank:"scout",b:{},perks:{},st:Rc("scout",{}),x:6,y:44/2+(t?3:-3),vx:0,vy:0,a:0,t:0,hp:90,state:"ok",rev:0,bleed:0,inv:0,dashT:0,dashCd:0,dashN:1,dashA:0,abCd:0,abT:0,fireCd:0,shots:0,hits:0,scrap:0,kills:0,dmg:0,downs:0,saves:0,lives:2,tape:1,thorn:0,rdy:!1,vote:-1,auraT:0,shotFx:0}}reset(){this.grid=new Uint8Array(704),this.hp=new Float32Array(704),this.gridV=(this.gridV||0)+1,this.enemies=[],this.bullets=[],this.zones=[],this.beams=[],this.pickups=[],this.mines=[],this.turrets=[],this.domes=[],this.waves=[],this.waveN=0,this.waveT=0,this.point=null,this.prog=0,this.flowT=0,this.flow=null,this.node=null,this.over=!1,this.trick=0}startRun(t,e=_e(Zt()*1e9)){this.emit("run",{heat:t,seed:e})}emit(t,e){this.send(t,e),this.on(t,e,this.me)}on(t,e,i){let n=this.players[i];switch(t){case"run":{this.reset(),this.heat=e.heat,this.run={seed:e.seed,zone:0,layer:-1,idx:0,map:Cc(e.seed,0),path:[],fights:0,t0:this.time};for(let r of this.players)Object.assign(r,{b:{},scrap:0,kills:0,dmg:0,downs:0,saves:0,lives:2,state:"ok"}),r.scrap=25*(r.perks.scrap||0),r.rerolls=r.perks.reroll||0,this.recalc(r),r.hp=r.st.maxHp;this.my.perks.start&&this.give(os({},1,{coop:this.coop,min:1})[0]),this.setPhase("map");break}case"phase":this.setPhase(e.ph,e);break;case"vote":n.vote=e,this.ui("vote",{i,v:e}),this.host&&this.checkVotes();break;case"rdy":n.rdy=!0,this.ui("rdy",{i}),this.host&&this.checkReady();break;case"build":n.b=e.b,n.tank=e.tank,n.perks=e.perks||n.perks,e.name!==void 0&&(n.name=e.name),this.recalc(n),e.got&&this.ui("allygot",e.got),this.ui("build",{i});break;case"b":for(let r of e)this.addBullet(r,i);break;case"eb":for(let r of e)this.addEB(r);break;case"bx":{let r=this.bullets.find(a=>a.id===e&&a.own===2);r&&(r.life=0);break}case"he":{let r=this.enemy(e[0]);r&&this.applyHit(r,e[1],i,e);break}case"td":this.dmgTile(e[0],e[1]);break;case"tl":this.setTile(e[0],e[1]);break;case"es":this.addEnemy(e);break;case"ed":this.enemyDead(e);break;case"zn":this.zones.push({...e,max:e.t});break;case"bm":this.beams.push({...e,t:0,tick:0}),this.fx("beam",e);break;case"mn":this.mines.push({...e,age:0});break;case"mx":this.mines=this.mines.filter(r=>r.id!==e);break;case"dome":this.domes.push({...e,max:e.t}),this.fx("dome",e);break;case"tur":this.turrets=this.turrets.filter(r=>r.own!==e.own),this.turrets.push({...e,a:0,cd:0,max:e.t}),this.fx("turret",e);break;case"fx":this.fx(e[0],e[1]);break;case"gift":this.my.scrap+=e,this.ui("gift",e);break;case"heal":this.heal(this.my,e);break;case"ping":this.fx("ping",e);break;case"saved2":this.my.saves++;break;case"mark":{let r=this.enemy(e);r&&(r.last[i]=this.time);break}case"drop":this.drop("heart",e.x,e.y,25),this.drop("heart",e.x,e.y,25);break;case"prog":this.prog=e;break;case"over":this.finish(e);break}}fxr(t,e){this.send("fx",[t,e]),this.fx(t,e)}recalc(t){let e=t.st.maxHp;return t.st=Rc(t.tank,t.b,t.perks),t.hp=He(t.hp,t.st.maxHp),t.st.maxHp-e}give(t){let e=this.my;if(!t)return;e.b[t]=(e.b[t]||0)+1;let i=this.recalc(e);i>0&&(e.hp+=i),t==="r_second"&&e.lives++,this.sendBuild(t),this.ui("got",t)}cleanse(){let t=this.my,e=Object.keys(t.b).filter(n=>n[0]==="c"&&n[1]==="_");if(!e.length)return null;let i=e[_e(Zt()*e.length)];return delete t.b[i],this.recalc(t),this.sendBuild(),i}sendBuild(t){let e=this.my;this.send("build",{b:e.b,tank:e.tank,name:e.name,perks:e.perks,got:t})}heal(t,e){if(t.state!=="ok")return;let i=He(e,t.st.maxHp-t.hp);i>0&&(t.hp+=i,i>=1&&this.fx("heal",{x:t.x,y:t.y,v:i}))}get depth(){return this.run?this.run.zone*5+Pe(0,this.run.layer):0}options(){let t=this.run;return t.layer<0?[0]:t.map[t.layer][t.idx].to}vote(t){this.emit("vote",t)}ready(){this.my.rdy||this.emit("rdy",1)}actives(){return this.players.filter(t=>t.active)}checkVotes(){if(this.phase!=="map")return;let t=this.actives().map(i=>i.vote);if(t.some(i=>i<0))return;let e=t.length>1&&t[0]!==t[1];this.emit("phase",{ph:"go",idx:t[_e(Zt()*t.length)],coin:e}),this.goT=e?2.4:1.1}checkReady(){["loot","shop","event","rest"].includes(this.phase)&&(this.actives().some(t=>!t.rdy)||this.toMap())}toMap(){let t=this.run;t.layer>=4?this.emit("phase",{ph:"map",zone:t.zone+1}):this.emit("phase",{ph:"map",zone:t.zone})}setPhase(t,e={}){let i=this.run;this.phase=t,this.phT=0;for(let r of this.players)r.rdy=!1,t!=="go"&&(r.vote=-1);if(t==="map")e.zone!==void 0&&e.zone!==i.zone&&(i.zone=e.zone,i.layer=-1,i.idx=0,i.path=[],i.map=Cc(i.seed,e.zone)),this.reset();else if(t==="go")i.next=e.idx,i.coin=e.coin;else if(t==="node"){i.layer++,i.idx=e.idx,i.path.push(e.idx);let r=i.map[i.layer][i.idx];this.node=r,r.t==="fight"||r.t==="elite"||r.t==="boss"?this.startFight(r):this.phase=r.t,this.ui("phase",this.phase);return}let n=this.my;t==="clear"&&n.state!=="ok"&&(n.state="ok",n.hp=n.st.maxHp*.35,n.inv=3),t==="loot"&&(n.hp=He(n.st.maxHp,n.hp+n.st.maxHp*(.15+(n.b.r_sandwich?.3:0)))),this.ui("phase",t)}startFight(t){this.reset(),this.node=t,this.phase="fight",this.fightT=0,this.run.fights++;let e=this.run.zone%3;Object.assign(this,Zd(t,e,this.depth)),this.gridV++;for(let n of this.players)n.x=5,n.y=44/2+(this.coop?n.i?2.6:-2.6:0),n.vx=n.vy=0,n.a=n.t=0,n.tx=n.x,n.ty=n.y,n.state="ok",n.dashT=0,n.dashN=n.st.dashes,n.abT=0,n.abCd=He(n.abCd,3),n.inv=2,n.tape=1,n.rev=0;let i=this.my;i.hp<=0&&(i.hp=i.st.maxHp*.5),this.host&&this.plan(t)}mul(){let t=this.depth,e=this.heat;return{hp:(1+.24*t+.03*t*t)*(1+.14*e)*(this.coop?1:.72),dmg:(1+.055*t)*(1+.09*e),cnt:(this.coop?1.25:.72)*(1+.06*e)}}mob(t){let e=this.depth,i=[],n=Object.keys(oe).filter(a=>oe[a].from<=e);this.node.mut==="swarm"&&(n=n.filter(a=>oe[a].cost<1.6));let r={};for(;t>.5&&i.length<26;){let a=n[_e(Zt()*n.length)];if(r[a]=(r[a]||0)+1,oe[a].cost>t+.6&&a!=="scout"){t-=.2;continue}r[a]>({medic:1,sniper:2,mortar:2,tower:2,miner:2,shield:3}[a]||99)||(i.push(a),t-=oe[a].cost)}return i}plan(t){let e=this.mul(),i=(8.5+this.depth*1.5)*e.cnt*(t.mut==="gold"?1.3:t.mut==="swarm"?1.15:1);if(this.waves=[],t.obj==="clear"){let n=t.t==="elite"?3:this.depth?4:3;for(let r=0;r<n;r++)this.waves.push({mobs:this.mob(i*(.8+.2*r)),elites:t.t==="elite"?1+(r>1):this.depth>4&&r===n-1?1:0})}else if(t.obj==="boss")this.spawnEnemy("boss"+this.run.zone%3,52,44/2);else if(t.obj==="nests")for(let n of this.nests)this.spawnEnemy("nest",n.x,n.y);this.waveT=1.2,this.trick=0}spawnPoint(t){for(let e=0;e<60;e++){let i,n;if(t){let a=Zt()*Wi,o=3+Zt()*4;i=t.x+me(a)*o,n=t.y+pe(a)*o}else i=3+Zt()*58,n=3+Zt()*38;if(i<2||n<2||i>62||n>42||this.tileAt(i,n))continue;let r=He(...this.actives().map(a=>zt(a.x-i,a.y-n)));if(r>(t?5:13)&&(t||r<34||e>40))return{x:i,y:n}}return{x:59,y:44/2}}group(t,e=0){let i=this.spawnPoint();t.forEach((n,r)=>{r%4===0&&(i=this.spawnPoint());let a=this.spawnPoint(i);this.spawnEnemy(n,a.x,a.y,null,.25*r)});for(let n=0;n<e;n++){let r=["grunt","heavy","shield","scout","sniper"].filter(o=>oe[o].from<=Pe(3,this.depth)),a=this.spawnPoint();this.spawnEnemy(r[_e(Zt()*r.length)],a.x,a.y,Object.keys(gu)[_e(Zt()*4)])}}spawnEnemy(t,e,i,n=null,r=0){let a=oe[t],o=this.mul(),l=a.hp*o.hp;a.boss&&(l=a.hp*(1+.14*this.heat)*(this.coop?1:.55)*(this.run.zone>2?1+.9*(this.run.zone-2):1)),n&&(l=l*2.4+60),this.emit("es",{id:this.id(),k:t,x:Q(e),y:Q(i),hp:Math.round(l),aff:n,born:(a.boss?2:1)+r})}addEnemy(t){let e=oe[t.k];this.enemies.push({...t,max:t.hp,hp:t.hpNow??t.hp,r:e.r*(t.aff?1.3:1),a:Ji,t:Ji,vx:0,vy:0,cd:e.cd*(.6+Zt()*.7),aim:0,burn:0,burnD:0,frost:0,inv:!1,tx:t.x,ty:t.y,ta:Ji,tt:Ji,st:Zt()<.5?1:-1,stT:1+Zt()*2,last:[-9,-9],flash:0,n:0,age:0}),this.fx("spawn",t)}enemy(t){return this.enemies.find(e=>e.id===t)}direct(t){let e=this.node,i=this.enemies.length;if(!this.over)if(e.obj==="clear")if(this.waveT>0)this.waveT-=t;else if(this.waveN<this.waves.length&&(i===0||this.waveN&&i<=2)){let n=this.waves[this.waveN++];this.group(n.mobs,n.elites),this.waveT=2,this.send("fx",["wave",[this.waveN,this.waves.length]]),this.fx("wave",[this.waveN,this.waves.length])}else this.waveN>=this.waves.length&&!i&&this.win();else if(e.obj==="capture"){let n=this.actives().filter(r=>r.state==="ok"&&zt(r.x-this.point.x,r.y-this.point.y)<this.point.r).length;n?this.prog=He(100,this.prog+t*(n>1?3.3:2.3)):this.prog=Pe(0,this.prog-t*.6),this.trickle(t,9+this.depth*.5),this.prog>=100&&this.win()}else if(e.obj==="nests"){let n=this.enemies.filter(r=>r.k==="nest").length;this.prog=(3-n)/3*100,this.trickle(t,7+this.depth*.35),n||this.win()}else e.obj==="boss"&&this.fightT>1&&!this.enemies.some(n=>oe[n.k].boss)&&this.win()}trickle(t,e){if(this.trick-=t,this.trick>0)return;let i=this.mul();this.trick=5.5,this.enemies.length<e*i.cnt&&this.group(this.mob((4+this.depth*.6)*i.cnt*(this.node.mut==="gold"?1.3:1)),Zt()<.06*(this.depth-3)?1:0)}win(){this.over=!0;for(let t of[...this.enemies])this.kill(t,-1);this.emit("phase",{ph:"clear"})}finish(t){this.phase="over",this.result=t,this.ui("phase","over")}update(t,e){let i=Math.ceil(t/.016666666666666666-1e-6);i=fi(i,1,20);for(let n=0;n<i;n++)this.step(t/i,e)}step(t,e){if(this.time+=t,this.phT=(this.phT||0)+t,this.host&&this.phase==="go"&&this.phT>this.goT)return this.emit("phase",{ph:"node",idx:this.run.next});if(!(this.phase!=="fight"&&this.phase!=="clear")&&(this.fightT+=t,this.updateMe(this.my,e,t),this.ally.active&&this.updateRemote(this.ally,t),this.updateGear(t),this.host?(this.phase==="fight"&&this.direct(t),(this.phase==="fight"||this.phase==="clear")&&this.updateEnemies(t)):this.lerpEnemies(t),this.updateBullets(t),this.updateZones(t),this.updateBeams(t),this.updateMines(t),this.updatePickups(t),this.host)){if(this.phase==="fight"&&this.fightT>1&&this.actives().every(i=>i.state!=="ok")){this.deadT=(this.deadT||0)+t;let i=!this.ally.active,n=this.actives().some(r=>r.lives>0&&(i||r.b.r_second));this.deadT>1.2&&!n&&(this.emit("over",{win:!1}),this.deadT=0)}else this.deadT=0;this.phase==="clear"&&this.phT>3.2&&(this.node.t==="boss"&&this.run.zone===2?this.emit("over",{win:!0}):this.emit("phase",{ph:"loot"}))}}endless(){this.emit("phase",{ph:"loot"})}updateMe(t,e,i){let n=t.st,r=t.b;if(t.inv=Pe(0,t.inv-i),t.abCd=Pe(0,t.abCd-i),t.abT=Pe(0,t.abT-i),t.fireCd-=i,t.thorn-=i,t.dashN<n.dashes&&(t.dashCd-=i,t.dashCd<=0&&(t.dashN++,t.dashCd=n.dashCd)),t.state!=="ok"&&this.updateDown(t,i),t.state==="dead")return;let a=t.state==="down",o=e.mx,l=e.my,c=zt(o,l);if(c>1&&(o/=c,l/=c),!a&&e.dash&&t.dashN>0&&t.dashT<=0){if(t.dashA=c>.1?Mi(l,o):t.a,t.dashT=.19,t.dashN===n.dashes&&(t.dashCd=n.dashCd),t.dashN--,t.inv=Pe(t.inv,.28),t.rammed=new Set,this.fxr("dash",{i:t.i,x:Q(t.x),y:Q(t.y),a:Q(t.dashA)}),r.mine)for(let u=0;u<r.mine;u++)this.emit("mn",{id:this.id(),own:t.i,x:Q(t.x+(Zt()-.5)*u*2.4),y:Q(t.y+(Zt()-.5)*u*2.4),r:3.2,dmg:Q(this.dmgOf(t)*0+40+18*this.depth)});if(r.wave){let u=4+r.wave;this.fxr("wave2",{x:Q(t.x),y:Q(t.y),r:u});for(let f of[...this.enemies])!f.born&&zt(f.x-t.x,f.y-t.y)<u+f.r&&this.hit(f,14*r.wave*(1+this.depth*.25),{kb:14,x:t.x,y:t.y});for(let f of this.bullets)f.own===2&&zt(f.x-t.x,f.y-t.y)<u&&(f.life=0,this.send("bx",f.id))}}if(t.dashT>0){t.dashT-=i,t.vx=me(t.dashA)*32,t.vy=pe(t.dashA)*32;for(let u of this.enemies)!u.born&&!t.rammed.has(u.id)&&zt(u.x-t.x,u.y-t.y)<u.r+1.3&&(t.rammed.add(u.id),this.hit(u,18*(1+this.depth*.25),{kb:12,x:t.x,y:t.y}));if(r.r_mirror)for(let u of this.bullets)u.own===2&&u.life>0&&zt(u.x-t.x,u.y-t.y)<2.6&&(u.life=0,this.send("bx",u.id),this.shoot(t,[this.mkB(t,u.x,u.y,Mi(-u.vy,-u.vx),30,u.dmg*2.5+n.dmg,.35,1.2)]));t.dashT<=0&&(t.vx*=.35,t.vy*=.35)}else{let u=t.abT>0&&t.tank==="scout"?1.3:1,f=a?2:n.speed*u,d=this.node?.mut==="ice"?2:11;t.vx+=(o*f-t.vx)*He(1,d*i),t.vy+=(l*f-t.vy)*He(1,d*i)}t.x+=t.vx*i,t.y+=t.vy*i;let h=this.collide(t,.82,t.dashT>0?Ae:0);if(h)for(let u of h)this.localTile(u,99);if(t.dashT<=0){for(let u of this.enemies)if(!u.born){let f=t.x-u.x,d=t.y-u.y,g=zt(f,d),b=u.r*.9+.8;if(g<b&&g>.01){let m=He(1,i*14)*(b-g);t.x+=f/g*m,t.y+=d/g*m}}}this.bodyTurn(t,i),t.t=Mi(e.ay-t.y,e.ax-t.x),!a&&(n.regen&&this.phase==="fight"&&(t.hp=He(n.maxHp,t.hp+n.regen*i)),this.phase==="fight"&&(e.fire&&t.fireCd<=0&&this.fire(t),e.ability&&t.abCd<=0&&this.ability(t,e),this.auras(t,i)))}bodyTurn(t,e){if(zt(t.vx,t.vy)<.6)return;let i=Gi(Mi(t.vy,t.vx),t.a);no(i)>Ji/2+.25&&(i=Gi(i+Ji,0)),t.a+=fi(i,-9*e,9*e)}updateDown(t,e){if(t.state==="dead")return;let i=this.ally;if(t.bleed-=e,t.b.r_second&&t.lives>2)return t.rev+=e/1,t.rev>=1?(t.lives--,delete t.b.r_second,this.sendBuild(),this.revive(t,1)):void 0;if(!this.coop||!i.active){t.lives>0&&(t.rev+=e/3,t.rev>=1&&(t.lives--,this.revive(t,.6)));return}i.state==="ok"&&zt(i.x-t.x,i.y-t.y)<3.6?t.rev+=e/2.4*(i.b.medic?2:1):t.rev=Pe(0,t.rev-e*.3),t.rev>=1?(this.revive(t,i.b.medic?.85:.45),this.send("saved2",1),i.saves++):t.bleed<=0&&(t.state="dead",this.fxr("boom",{x:Q(t.x),y:Q(t.y),r:3,k:"big"}))}revive(t,e){t.state="ok",t.hp=t.st.maxHp*e,t.inv=2.2,t.rev=0,this.fxr("revive",{i:t.i,x:Q(t.x),y:Q(t.y)})}hurt(t,e,i){let n=this.my,r=n.b;if(n.inv>0||n.state!=="ok"||this.phase!=="fight")return!1;if(t*=n.st.taken,n.hp-=t,n.inv=.22,this.fxr("hurt",{i:n.i,x:Q(n.x),y:Q(n.y),d:Math.round(t)}),r.thorns&&n.thorn<=0){n.thorn=1.2;let a=[],o=6+6*r.thorns;for(let l=0;l<o;l++)a.push(this.mkB(n,n.x,n.y,l/o*Wi,24,n.st.dmg*.6+6,.18,.4));this.shoot(n,a)}if(n.hp<=0){if(r.r_tape&&n.tape)return n.tape=0,n.hp=1,n.inv=2,this.ui("tape"),!0;n.hp=0,n.state="down",n.bleed=24,n.rev=0,n.downs++,n.dashT=0,n.abT=0,this.fxr("down",{i:n.i,x:Q(n.x),y:Q(n.y)})}return!0}dmgOf(t){let e=t.b,i=t.st.dmg;e.berserk&&(i*=1+.8*(1-t.hp/t.st.maxHp));let n=this.ally;return e.bond&&n.active&&n.state==="ok"&&zt(n.x-t.x,n.y-t.y)<10&&(i*=1+.3*e.bond),i}mkB(t,e,i,n,r,a,o,l,c={}){return[this.id(),Q(e),Q(i),Math.round(n*1e3)/1e3,Q(r),Q(a),Q(o),Q(l),c.ric||0,c.pierce||0,Q(c.boom||0),c.hom||0,c.k||0]}shoot(t,e){if(e.length){this.send("b",e);for(let i of e)this.addBullet(i,t.i)}}fire(t){let e=t.st,i=t.b;t.shots++;let n=t.abT>0&&t.tank==="scout"?2:1;t.fireCd=1/(e.rate*n);let r=this.dmgOf(t),a=0,o=!1;i.r_gold&&t.shots%8===0&&(r*=5,o=!0,a=4);let l={ric:i.ric||0,pierce:i.pierce||0,boom:e.boom,hom:i.homing?4:0,k:a||(e.boom?1:0)},c=[],h=1.7,u=(f,d,g=0)=>{let b=e.bspd*(e.pellets>1?.85+Zt()*.3:1);c.push(this.mkB(t,t.x+me(f)*h-pe(f)*g,t.y+pe(f)*h+me(f)*g,f+(Zt()-.5)*2*e.spread,b,r*d,e.br*(o?1.8:1),e.life,l))};for(let f=0;f<e.barrels;f++){let d=(f-(e.barrels-1)/2)*.62;for(let g=0;g<e.pellets;g++)u(t.t,1,d)}if(i.side&&(u(t.t+Ji/2,.45),u(t.t-Ji/2,.45)),i.back&&u(t.t+Ji,.7),i.rockets&&t.shots%6===0)for(let f=0;f<2*i.rockets;f++)c.push(this.rocket(t,t.t+(f-i.rockets+.5)*.9,r*(e.pellets>1?3:1)+8));this.shoot(t,c),this.fxr("shot",{i:t.i,x:Q(t.x+me(t.t)*1.8),y:Q(t.y+pe(t.t)*1.8),a:Q(t.t),k:t.tank}),t.vx-=me(t.t)*(t.tank==="hammer"?3:t.tank==="porcupine"?2.5:.4),t.vy-=pe(t.t)*(t.tank==="hammer"?3:t.tank==="porcupine"?2.5:.4)}rocket(t,e,i){return this.mkB(t,t.x+me(e),t.y+pe(e),e,19,i,.3,1.8,{boom:2,hom:8,k:2})}ability(t,e){let i=Ii[t.tank];if(t.abCd=t.st.abCd,t.abT=i.abDur,t.tank==="hammer"&&this.emit("dome",{own:t.i,x:Q(t.x),y:Q(t.y),r:5,t:i.abDur}),t.tank==="engineer"&&this.emit("tur",{id:this.id(),own:t.i,x:Q(t.x),y:Q(t.y),t:i.abDur}),t.tank==="porcupine"){let n=[];for(let r=0;r<8;r++)n.push(this.rocket(t,t.t+(r-3.5)*.35,22+this.dmgOf(t)*1.6));this.shoot(t,n)}if(t.b.r_rod){let n=[...this.enemies].filter(r=>!r.born&&zt(r.x-t.x,r.y-t.y)<22).sort(()=>Zt()-.5).slice(0,6);for(let r of n)this.fxr("bolt",{x:Q(r.x),y:Q(r.y)}),this.hit(r,40+this.dmgOf(t)*1.5,{})}this.fxr("ability",{i:t.i,k:t.tank,x:Q(t.x),y:Q(t.y)})}auras(t,e){let i=t.b,n=this.ally;if(t.auraT-=e,t.auraT>0)return;t.auraT=.25;let r=1+this.depth*.3;if(i.r_uran)for(let a of[...this.enemies])!a.born&&zt(a.x-t.x,a.y-t.y)<6+a.r&&this.hit(a,4*r,{quiet:1});if(i.r_wire&&n.active&&n.state==="ok"&&zt(n.x-t.x,n.y-t.y)<20)for(let a of[...this.enemies])!a.born&&vu(a.x,a.y,t.x,t.y,n.x,n.y)<a.r+.4&&this.hit(a,9*r,{quiet:1})}updateRemote(t,e){t.shotFx=Pe(0,t.shotFx-e),t.tx+=t.vx*e,t.ty+=t.vy*e;let i=He(1,16*e);zt(t.tx-t.x,t.ty-t.y)>8&&(t.x=t.tx,t.y=t.ty),t.x+=(t.tx-t.x)*i,t.y+=(t.ty-t.y)*i,t.a+=Gi(t.ta||0,t.a)*i,t.t+=Gi(t.tt||0,t.t)*i,t.abT=Pe(0,t.abT-e)}pack(){let t=this.my;return[Q(t.x),Q(t.y),Q(t.vx),Q(t.vy),Q(t.a),Q(t.t),Q(t.hp),{ok:0,down:1,dead:2}[t.state],Q(t.rev),Q(t.dashT),t.kills,Math.round(t.dmg),t.downs,Q(Pe(0,t.bleed)),Math.round(t.scrap),Q(t.abT),Q(t.abCd),t.lives]}unpack(t,e){let i=this.players[e];[i.tx,i.ty,i.vx,i.vy,i.ta,i.tt,i.hp]=t,i.state=["ok","down","dead"][t[7]],i.rev=t[8],i.dashT=t[9],i.kills=t[10],i.dmg=t[11],i.downs=t[12],i.bleed=t[13],i.scrap=t[14],i.abT=t[15],i.abCd=t[16],i.lives=t[17]}packEnemies(){return[Q(this.prog),this.waveN,this.waves.length,this.enemies.map(t=>[t.id,Q(t.x),Q(t.y),Q(t.a),Q(t.t),Math.round(t.hp),(t.burn>0?1:0)|(t.frost>0?2:0)|(t.inv?4:0)|(t.healed>0?8:0),Q(t.aim),Q(t.vx),Q(t.vy)])]}unpackEnemies(t){this.prog=t[0],this.waveN=t[1],this.waveTotal=t[2];for(let e of t[3]){let i=this.enemy(e[0]);i&&([,i.tx,i.ty,i.ta,i.tt,i.hp]=e,i.burn=e[6]&1?.3:0,i.frost=e[6]&2?.3:0,i.inv=!!(e[6]&4),i.healed=e[6]&8?.3:0,i.aim=e[7],i.vx=e[8],i.vy=e[9])}}lerpEnemies(t){this.guestBossTouch(t);let e=He(1,13*t);for(let i of this.enemies)i.age+=t,i.born>0&&(i.born=Pe(0,i.born-t),i.born||this.fx("land",i)),i.tx+=i.vx*t,i.ty+=i.vy*t,i.x+=(i.tx-i.x)*e,i.y+=(i.ty-i.y)*e,i.a+=Gi(i.ta,i.a)*e,i.t+=Gi(i.tt,i.t)*e}updateGear(t){for(let n of this.domes)n.t-=t;this.domes=this.domes.filter(n=>n.t>0);for(let n of this.turrets){n.t-=t,n.cd-=t;let r=this.nearest(n.x,n.y,19,!0);if(r&&(n.a+=Gi(Mi(r.y-n.y,r.x-n.x),n.a)*He(1,10*t)),n.own===this.me&&r&&n.cd<=0){n.cd=.22;let o=this.my;this.shoot(o,[this.mkB(o,n.x+me(n.a)*1.2,n.y+pe(n.a)*1.2,n.a+(Zt()-.5)*.08,32,o.st.dmg*.55+2,.2,.7,{k:3})])}let a=this.my;a.state==="ok"&&zt(a.x-n.x,a.y-n.y)<5.5&&(a.hp=He(a.st.maxHp,a.hp+5*t))}this.turrets=this.turrets.filter(n=>n.t>0);let e=this.my,i=e.b.drone||0;if(i&&e.state==="ok"&&this.phase==="fight"&&(e.dcd=(e.dcd||0)-t,e.dcd<=0)){e.dcd=.75/i,e.dk=((e.dk||0)+1)%i;let n=this.dronePos(e,e.dk),r=this.nearest(n.x,n.y,16,!0);r&&this.shoot(e,[this.mkB(e,n.x,n.y,Mi(r.y-n.y,r.x-n.x),28,7+e.st.dmg*.35+this.depth*1.5,.18,.8,{k:3})])}}dronePos(t,e){let i=this.time*1.8+e/(t.b.drone||1)*Wi;return{x:t.x+me(i)*2.3,y:t.y+pe(i)*2.3}}nearest(t,e,i,n){let r=null,a=i;for(let o of this.enemies){if(o.born||o.inv)continue;let l=zt(o.x-t,o.y-e);l<a&&(!n||this.free(t,e,o.x,o.y))&&(a=l,r=o)}return r}addBullet(t,e){this.bullets.push({id:t[0],own:e,x:t[1],y:t[2],vx:me(t[3])*t[4],vy:pe(t[3])*t[4],spd:t[4],dmg:t[5],r:t[6],life:t[7],ric:t[8],pierce:t[9],boom:t[10],hom:t[11],k:t[12],hit:[],mine:e===this.me,age:0})}addEB(t){this.bullets.push({id:t[0],own:2,x:t[1],y:t[2],vx:me(t[3])*t[4],vy:pe(t[3])*t[4],spd:t[4],dmg:t[5],r:t[6],life:t[7],ric:0,pierce:0,boom:0,hom:0,k:t[8]||0,hit:[],mine:!1,age:0})}updateBullets(t){let e=this.my;for(let i of this.bullets){if(i.life<=0)continue;if(i.life-=t,i.age+=t,i.hom){let l=this.nearest(i.x,i.y,13);if(l){let c=Mi(i.vy,i.vx),h=Gi(Mi(l.y-i.y,l.x-i.x),c);if(no(h)<1.7||i.k===2){let u=c+fi(h,-i.hom*t,i.hom*t);i.vx=me(u)*i.spd,i.vy=pe(u)*i.spd}}}if(i.life<=0){i.boom&&this.bexplode(i);continue}let n=i.x+i.vx*t,r=i.y+i.vy*t,a=this.shotSolid(n,i.y),o=this.shotSolid(i.x,r);if(!a&&!o&&this.shotSolid(n,r)&&(a=!0),a||o){let l=a?n:i.x,c=o?r:i.y,h=this.idx(l,c),u=h<0?Ve:this.grid[h];if((i.mine||i.own===2&&this.host)&&h>=0&&u!==Ve&&this.localTile(h,i.own===2?18:i.dmg),i.ric>0&&u!==di){i.ric--,i.hit.length=0,a&&(i.vx*=-1),o&&(i.vy*=-1),this.fx("ric",{x:i.x,y:i.y});continue}i.life=0,i.boom?this.bexplode(i):this.fx("wall",{x:i.x,y:i.y,g:u,own:i.own});continue}i.x=n,i.y=r;for(let l of this.domes){let c=zt(i.x-l.x,i.y-l.y);i.own===2?c<l.r&&(i.life=0,this.fx("absorb",{x:i.x,y:i.y})):c<l.r&&!i.pow&&(i.pow=1,i.dmg*=1.4)}if(!(i.life<=0)){if(i.own===2){if(e.state==="ok"&&zt(i.x-e.x,i.y-e.y)<.85+i.r){if(e.dashT>0||e.inv>0&&e.inv>.23)continue;this.hurt(i.dmg,i.x,i.y),i.life=0,this.send("bx",i.id),this.fx("wall",{x:i.x,y:i.y,own:2})}continue}for(let l of this.enemies){if(l.born||i.hit.includes(l.id))continue;let c=i.x-l.x,h=i.y-l.y,u=l.r+i.r+.12;if(!(c*c+h*h>u*u)){if(l.k==="shield"&&!i.boom&&no(Gi(Mi(-i.vy,-i.vx),l.a))<.95){i.life=0,this.fx("ric",{x:i.x,y:i.y,s:1});break}if(i.hit.push(l.id),l.flash=1,i.boom){i.life=0,this.bexplode(i,l);break}if(i.mine?this.bhit(i,l):this.fx("spark",{x:i.x,y:i.y,a:Mi(i.vy,i.vx)}),i.pierce--<=0){i.life=0;break}}}}}this.bullets.length>0&&(this.bullets=this.bullets.filter(i=>i.life>0))}bhit(t,e,i=1){let n=this.my,r=n.b,a=t.k!==3&&Zt()<n.st.crit,o=t.dmg*i*(a?n.st.critMul:1);if(this.fx("spark",{x:t.x,y:t.y,a:Mi(t.vy,t.vx),crit:a}),r.tesla&&++n.hits%4===0){let l=[[Q(e.x),Q(e.y)]],c=new Set([e.id]),h=e;for(let u=0;u<2+r.tesla;u++){let f=null,d=8;for(let g of this.enemies)if(!g.born&&!c.has(g.id)){let b=zt(g.x-h.x,g.y-h.y);b<d&&(d=b,f=g)}if(!f)break;c.add(f.id),l.push([Q(f.x),Q(f.y)]),this.hit(f,n.st.dmg*n.st.pellets*.6+10,{}),h=f}l.length>1&&this.fxr("arc",l)}this.hit(e,o,{crit:a,burn:r.burn?o*.4*r.burn/2:0,frost:r.frost?1:0,kb:2.5,x:t.x-t.vx,y:t.y-t.vy})}bexplode(t,e){let i=t.boom,n=t.x,r=t.y;if(this.fx("boom",{x:n,y:r,r:i,k:t.k===2?"rocket":"shell",own:t.own}),!t.mine)return;let a=t.k===1||t.k===2||t.k===4;e&&this.bhit(t,e);for(let o of[...this.enemies])if(o!==e&&!o.born){let l=zt(o.x-n,o.y-r)-o.r;l<i&&this.bhit(t,o,(a?.75:.4)*(1-.4*Pe(0,l)/i))}this.blastTiles(n,r,i,t.dmg*.7)}blastTiles(t,e,i,n){for(let r=Pe(0,_e((e-i)/2));r<=He(21,_e((e+i)/2));r++)for(let a=Pe(0,_e((t-i)/2));a<=He(31,_e((t+i)/2));a++){let o=this.grid[r*32+a];(o===Ae||o===di)&&zt((a+.5)*2-t,(r+.5)*2-e)<i+.8&&this.localTile(r*32+a,n)}}hit(t,e,i={}){if(t.inv){this.fx("num",{x:t.x,y:t.y,v:0});return}let n=this.my;e=Pe(1,e),n.dmg+=He(e,Pe(0,t.hp));let r=this.coop&&this.time-(t.last[1-this.me]??-9)<1.2;r&&(e*=1.2),this.fx("num",{x:t.x,y:t.y-t.r,v:e,crit:i.crit,cross:r,q:i.quiet,w:t.r>2?t.r*1.6:0});let a=i.kb?Mi(t.y-i.y,t.x-i.x):0,o=[t.id,Q(e),Q(i.burn||0),i.frost||0,i.kb||0,Q(a)];this.host?this.applyHit(t,e,this.me,o):(t.last[1]=this.time,this.send("he",o))}applyHit(t,e,i,n){if(!(t.inv||t.hp<=0)&&(t.last[i]=this.time,t.hp-=e,t.by=i,!!this.host)){if(n[2]&&(t.burn=2,t.burnD=Pe(t.burnD,n[2]),t.burnBy=i),n[3]&&(t.frost=1.8),n[4]&&!oe[t.k].boss&&oe[t.k].spd){let r=n[4]/(.6+t.r);t.vx+=me(n[5])*r,t.vy+=pe(n[5])*r}if(t.hp<=0)return this.kill(t,i);if(oe[t.k].boss){let r=_e((1-t.hp/t.max)*6);r>(t.hd||0)&&(t.hd=r,this.emit("drop",{x:Q(t.x),y:Q(t.y)}))}i===this.me&&this.coop&&!t.mk&&(t.mk=.5,this.send("mark",t.id))}}kill(t,e){if(!t.dead){if(t.dead=!0,t.aff==="split"&&e>=0)for(let i=0;i<3;i++)this.spawnEnemy("scout",fi(t.x+me(i*2.1)*1.8,2,62),fi(t.y+pe(i*2.1)*1.8,2,42));this.emit("ed",{id:t.id,x:Q(t.x),y:Q(t.y),by:e,k:t.k,aff:t.aff?1:0})}}enemyDead(t){let e=this.enemy(t.id);this.enemies=this.enemies.filter(o=>o.id!==t.id);let i=oe[t.k],n=this.my;this.fx("die",{...t,r:e?e.r:i.r,a:e?e.a:0});let r=i.scrap*(t.aff?3:1)*(this.node?.mut==="gold"?2:1);for(t.by<0&&(r=0);r>0;){let o=r>=10?5:r>=4?2:1;r-=o,this.drop("scrap",t.x,t.y,o)}if(t.by>=0&&Zt()<(t.aff?.6:.045)&&!i.boss&&this.drop("heart",t.x,t.y,20),t.by!==this.me)return;let a=n.b;if(n.kills++,a.vamp&&this.heal(n,2*a.vamp),a.r_blood&&this.send("heal",3),a.r_perpetual&&(n.abCd=Pe(0,n.abCd-.7)),a.salute){let o=2.6+.6*a.salute;this.fxr("boom",{x:t.x,y:t.y,r:o,k:"salute"});for(let l of[...this.enemies])!l.born&&!l.dead&&zt(l.x-t.x,l.y-t.y)<o+l.r&&this.hit(l,(16+this.depth*6)*a.salute,{})}}drop(t,e,i,n){let r=Zt()*Wi,a=3+Zt()*7;this.pickups.push({k:t,x:e,y:i,v:n,vx:me(r)*a,vy:pe(r)*a,age:0})}updatePickups(t){let e=this.my,i=this.phase==="clear";for(let n of this.pickups){n.age+=t;let r=e.x-n.x,a=e.y-n.y,o=zt(r,a)||1;if(n.vx*=1-4*t,n.vy*=1-4*t,n.age>.45&&e.state!=="dead"&&(i||o<(n.k==="heart"&&e.hp>=e.st.maxHp?0:e.st.magnet))){let l=i?34:24;n.vx=r/o*l,n.vy=a/o*l}n.x=fi(n.x+n.vx*t,.5,64-.5),n.y=fi(n.y+n.vy*t,.5,44-.5),n.age>.45&&o<1.3&&e.state!=="dead"&&!(n.k==="heart"&&e.hp>=e.st.maxHp&&!i)&&(n.got=1,n.k==="scrap"?e.scrap+=n.v*e.st.scrapMul:this.heal(e,n.v),this.fx("pick",{k:n.k,x:n.x,y:n.y}))}this.pickups=this.pickups.filter(n=>!n.got)}updateMines(t){for(let e of[...this.mines])if(e.age+=t,!(e.age<.7)){if(e.own===2){let i=this.my;i.state==="ok"&&i.dashT<=0&&zt(i.x-e.x,i.y-e.y)<1.7&&(this.emit("mx",e.id),this.fxr("boom",{x:e.x,y:e.y,r:2.6,k:"mine"}),this.hurt(e.dmg,e.x,e.y))}else if(e.own===this.me&&this.enemies.some(i=>!i.born&&zt(i.x-e.x,i.y-e.y)<i.r+1)){this.emit("mx",e.id),this.fxr("boom",{x:e.x,y:e.y,r:e.r,k:"mine"});for(let i of[...this.enemies])!i.born&&zt(i.x-e.x,i.y-e.y)<i.r+e.r&&this.hit(i,e.dmg,{kb:8,x:e.x,y:e.y})}}this.mines.length>60&&this.mines.splice(0,this.mines.length-60)}updateZones(t){for(let e of this.zones)if(e.t-=t,e.t<=0){this.fx("boom",{x:e.x,y:e.y,r:e.r,k:e.k||"zone"});let i=this.my;zt(i.x-e.x,i.y-e.y)<e.r+.4&&!this.domes.some(n=>zt(n.x-i.x,n.y-i.y)<n.r)&&this.hurt(e.dmg,e.x,e.y),this.host&&this.blastTiles(e.x,e.y,e.r*.8,40)}this.zones=this.zones.filter(e=>e.t>0)}updateBeams(t){let e=this.my;for(let i of this.beams){i.t+=t;let n=this.enemy(i.e);if(!n){i.t=99;continue}if(i.x=n.x,i.y=n.y,i.t>i.warn&&(i.a+=i.av*t),i.len=i.vis?i.L:this.cast(i.x,i.y,i.a,i.L),i.vis||i.t<i.warn)continue;i.tick-=t;let r=i.x+me(i.a)*i.len,a=i.y+pe(i.a)*i.len;i.tick<=0&&e.state==="ok"&&e.dashT<=0&&vu(e.x,e.y,i.x,i.y,r,a)<.75+i.w&&!this.domes.some(o=>zt(o.x-e.x,o.y-e.y)<o.r)&&this.hurt(i.dmg,i.x,i.y)&&(i.tick=.35)}this.beams=this.beams.filter(i=>i.t<i.warn+i.dur)}idx(t,e){let i=_e(t/2),n=_e(e/2);return i<0||n<0||i>=32||n>=22?-1:n*32+i}tileAt(t,e){let i=this.idx(t,e);return i<0?Ve:this.grid[i]}shotSolid(t,e){let i=this.tileAt(t,e);return i===Ve||i===Ae||i===di}free(t,e,i,n,r=!1){let a=zt(i-t,n-e),o=Math.ceil(a/.6);for(let l=1;l<o;l++){let c=this.tileAt(t+(i-t)*l/o,e+(n-e)*l/o);if(c===Ve||!r&&(c===Ae||c===di))return!1}return!0}cast(t,e,i,n){let r=me(i)*.3,a=pe(i)*.3,o=n/.3,l=0;for(;l<o;l++){t+=r,e+=a;let c=this.tileAt(t,e);if(c===Ve||c===Ae)break}return l*.3}collide(t,e,i=0){let n=null;for(let r=0;r<2;r++)for(let a=_e((t.y-e)/2);a<=_e((t.y+e)/2);a++)for(let o=_e((t.x-e)/2);o<=_e((t.x+e)/2);o++){if(o<0||a<0||o>=32||a>=22)continue;let l=this.grid[a*32+o];if(!l)continue;let c=fi(t.x,o*2,o*2+2),h=fi(t.y,a*2,a*2+2),u=t.x-c,f=t.y-h,d=zt(u,f);if(!(d>=e)&&!((l===Ae||l===di)&&i&&((n||=new Set).add(a*32+o),i===Ae)))if(d>.001)t.x+=u/d*(e-d),t.y+=f/d*(e-d);else{let g=t.x-o*2,b=2-g,m=t.y-a*2,p=2-m,v=He(g,b,m,p);v===g?t.x=o*2-e:v===b?t.x=o*2+2+e:v===m?t.y=a*2-e:t.y=a*2+2+e}}return t.x=fi(t.x,e,64-e),t.y=fi(t.y,e,44-e),n}localTile(t,e){this.host?this.dmgTile(t,e):(this.send("td",[t,Q(e)]),this.grid[t]===Ae&&this.hp[t]<=e?this.setTile(t,0):this.fx("tile",{i:t}))}dmgTile(t,e){let i=this.grid[t];i!==Ae&&i!==di||this.emit("tl",[t,Q(Pe(0,this.hp[t]-e))])}setTile(t,e){let i=this.grid[t];if(!i)return;if(this.hp[t]=e,e>0){this.fx("tile",{i:t});return}this.grid[t]=0,this.flowT=0;let n=(t%32+.5)*2,r=(_e(t/32)+.5)*2;if(this.fx("tiledie",{i:t,g:i,x:n,y:r}),i===di){this.fx("boom",{x:n,y:r,r:4.6,k:"barrel"});let o=this.my;if(zt(o.x-n,o.y-r)<4.6&&this.hurt(20,n,r),this.host){for(let l of[...this.enemies])!l.born&&!l.dead&&zt(l.x-n,l.y-r)<4.6+l.r&&this.applyHit(l,70*(1+this.depth*.3),l.last[1]>l.last[0]?1:0,[0,0,0,0,8,Mi(l.y-r,l.x-n)]);this.blastTiles(n,r,4.6,60)}}}calcFlow(){let t=this.flow||=new Float32Array(704);t.fill(1e9);let e=[];for(let i of this.actives())if(i.state!=="dead"){let n=this.idx(i.x,i.y);n>=0&&(t[n]=0,e.push(n))}for(let i=0;i<e.length&&i<9e3;i++){let n=e[i],r=n%32,a=_e(n/32);for(let[o,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=r+o,h=a+l;if(c<0||h<0||c>=32||h>=22)continue;let u=h*32+c,f=this.grid[u];if(f===Ve||f===ls)continue;let d=t[n]+(f===Ae?5:f===di?7:1);d<t[u]&&(t[u]=d,e.push(u))}}}flowDir(t){let e=this.idx(t.x,t.y);if(e<0)return[0,0];let i=e%32,n=_e(e/32),r=this.flow[e],a=0,o=0,l=(f,d)=>f<0||d<0||f>=32||d>=22?1e9:this.flow[d*32+f];for(let f=-1;f<=1;f++)for(let d=-1;d<=1;d++){if(!d&&!f)continue;let g=l(i+d,n+f);d&&f&&(l(i+d,n)>1e8||l(i,n+f)>1e8||this.grid[n*32+i+d]||this.grid[(n+f)*32+i])||g<r&&(r=g,a=d,o=f)}let c=(i+a+.5)*2-t.x,h=(n+o+.5)*2-t.y,u=zt(c,h)||1;return[c/u,h/u]}eshoot(t,e,i={}){let n=oe[t.k],r=this.mul().dmg*(t.aff?1.25:1),a=i.off??t.r+.4,o=[this.id(),Q(t.x+me(e)*a),Q(t.y+pe(e)*a),Math.round(e*1e3)/1e3,i.spd||n.bspd,Q((i.dmg||n.dmg)*r),i.r||.32,i.life||4,i.k||0];(this.ebq||=[]).push(o)}zone(t,e,i,n,r,a){this.emit("zn",{x:Q(fi(t,0,64)),y:Q(fi(e,0,44)),r:i,t:n,dmg:Q(r*this.mul().dmg),k:a})}updateEnemies(t){this.flowT-=t,(this.flowT<=0||!this.flow)&&(this.calcFlow(),this.flowT=.3);let e=this.actives().filter(n=>n.state==="ok"),i=e.length?e:this.actives().filter(n=>n.state==="down");for(let n of[...this.enemies]){if(n.dead)continue;if(n.age+=t,n.mk&&(n.mk=Pe(0,n.mk-t)),n.healed=Pe(0,(n.healed||0)-t),n.born>0){n.born=Pe(0,n.born-t),n.born||this.fx("land",n);continue}if(n.burn>0){if(n.burn-=t,n.bt=(n.bt||0)+t,n.bt>.4&&(n.bt=0,n.hp-=n.burnD*.4,n.hp<=0)){this.kill(n,n.burnBy??0);continue}n.burn<=0&&(n.burnD=0)}n.aff==="regen"&&(n.hp=He(n.max,n.hp+n.max*.025*t)),n.frost=Pe(0,n.frost-t);let r=oe[n.k],a=n.frost>0?r.boss?.88:.65:1,o=r.spd*a*(n.aff==="fast"?1.5:1),l=null,c=1e9;for(let g of i){let b=zt(g.x-n.x,g.y-n.y)*(g.i===n.tg?.8:1);b<c&&(c=b,l=g)}if(!l)continue;n.tg=l.i,c=zt(l.x-n.x,l.y-n.y);let h=this.free(n.x,n.y,l.x,l.y),u=Mi(l.y-n.y,l.x-n.x);n.cd-=t*a*(n.aff==="fast"?1.3:1);let f=0,d=0;if(r.boss?[f,d]=this.boss(n,l,u,c,t):r.spd?[f,d]=this.think(n,r,l,u,c,h,t):this.still(n,r,l,u,c,h,t),!n.dead){if(!r.boss&&r.spd){for(let g of this.enemies)if(g!==n&&!g.born){let b=n.x-g.x,m=n.y-g.y,p=zt(b,m),v=n.r+g.r+.3;p<v&&p>.01&&(f+=b/p*1.1,d+=m/p*1.1)}}if(r.spd){let g=zt(f,d);if(g>1&&(f/=g,d/=g),n.charge>0)n.charge-=t,n.vx=me(n.ca)*25,n.vy=pe(n.ca)*25;else{let m=He(1,5*t);n.vx+=(f*o-n.vx)*m,n.vy+=(d*o-n.vy)*m}n.x+=n.vx*t,n.y+=n.vy*t;let b=this.collide(n,r.boss?1.7:He(n.r,.95),r.boss?9:8);if(r.boss)this.crush(n);else if(b&&(n.rb=(n.rb||0)+t)>.2){n.rb=0;for(let m of b)this.dmgTile(m,14)}if(zt(n.vx,n.vy)>.5){let m=Gi(n.k==="shield"?u:Mi(n.vy,n.vx),n.a);n.a+=fi(m,-(n.k==="shield"?1.7:5)*t,(n.k==="shield"?1.7:5)*t)}}}}if(this.ebq?.length){let n=this.ebq;this.ebq=[],this.emit("eb",n)}}crush(t){for(let e=_e((t.y-t.r)/2);e<=_e((t.y+t.r)/2);e++)for(let i=_e((t.x-t.r)/2);i<=_e((t.x+t.r)/2);i++){if(i<0||e<0||i>=32||e>=22)continue;let n=e*32+i,r=this.grid[n];r===Ae||r===di?this.emit("tl",[n,0]):r===Ve&&this.emit("tl",[n,0])}}think(t,e,i,n,r,a,o){t.stT-=o,t.stT<=0&&(t.stT=1.2+Zt()*2.2,t.st=-t.st);let l=()=>a&&r<30&&t.k!=="x"?[me(n),pe(n)]:this.flowDir(t),c=u=>t.t+=fi(Gi(n,t.t),-u*o,u*o),h=()=>{let u=r>e.pref*1.15?.7:r<e.pref*.65?-.8:0;return[me(n)*u-pe(n)*t.st*.8,pe(n)*u+me(n)*t.st*.8]};if(t.k==="bomber")return t.t=t.a,t.aim=r<6?1:0,r<2.1&&(this.zone(t.x,t.y,3,.4,e.dmg,"bomber"),this.kill(t,-1)),l();if(t.k==="medic"){let u=null,f=.95;for(let d of this.enemies)if(d!==t&&!d.born&&d.k!=="medic"&&!oe[d.k].boss){let g=d.hp/d.max;g<f&&zt(d.x-t.x,d.y-t.y)<22&&(f=g,u=d)}if(t.link=0,u){let d=Mi(u.y-t.y,u.x-t.x),g=zt(u.x-t.x,u.y-t.y);if(t.t+=fi(Gi(d,t.t),-4*o,4*o),g<9)u.hp=He(u.max,u.hp+u.max*.09*o),u.healed=.3;else return[me(d),pe(d)]}return r<e.pref?[-me(n)*.8-pe(n)*t.st*.5,-pe(n)*.8+me(n)*t.st*.5]:[0,0]}if(t.k==="miner")return t.cd<=0&&(t.cd=e.cd,this.emit("mn",{id:this.id(),own:2,x:Q(t.x),y:Q(t.y),r:2.6,dmg:Q(e.dmg*this.mul().dmg)})),t.t=t.a,a?h():this.flowDir(t);if(t.k==="sniper")return t.aim>0||t.cd<=0&&a&&r<e.range?(t.aim+=o/1.15,t.aim<.72&&c(3.2),t.aim>=1&&(t.aim=0,t.cd=e.cd,this.eshoot(t,t.t,{spd:42,r:.3,life:1.4,k:2}),this.fxr("eshot",{x:Q(t.x),y:Q(t.y),a:Q(t.t),k:"sniper"})),[0,0]):(c(3),a?h():this.flowDir(t));if(t.k==="mortar")return c(2),t.cd<=0&&r<e.range&&(t.cd=e.cd*(.85+Zt()*.3),this.zone(i.x+i.vx*.7*Zt(),i.y+i.vy*.7*Zt(),2.7,1.3,e.dmg,"mortar"),t.aff&&this.zone(i.x+(Zt()-.5)*8,i.y+(Zt()-.5)*8,2.7,1.6,e.dmg,"mortar"),this.fxr("mortar",{x:Q(t.x),y:Q(t.y),tx:Q(i.x),ty:Q(i.y)})),r>e.pref?this.flowDir(t):r<9?[-me(n),-pe(n)]:[-pe(n)*t.st*.5,me(n)*t.st*.5];if(c(t.k==="scout"?6:3.4),t.cd<=0&&a&&r<e.range&&no(Gi(n,t.t))<.25){let u=this.depth>3?.5:.2,f=r/e.bspd,d=Mi(i.y+i.vy*f*u-t.y,i.x+i.vx*f*u-t.x);if(t.k==="heavy"){for(let g=-1;g<=1;g++)this.eshoot(t,d+g*.2,{r:.45});t.cd=e.cd}else t.k==="scout"?(this.eshoot(t,d+(Zt()-.5)*.15,{r:.24}),t.cd=++t.n%3?.16:e.cd):(this.eshoot(t,d),this.depth>5&&++t.n%2?t.cd=.25:t.cd=e.cd*(.85+Zt()*.3));if(t.aff==="ring")for(let g=0;g<8;g++)this.eshoot(t,d+g/8*Wi+.39,{spd:9,r:.28});this.fxr("eshot",{x:Q(t.x+me(t.t)*(t.r+.6)),y:Q(t.y+pe(t.t)*(t.r+.6)),a:Q(t.t),k:t.k})}return a&&r<e.range?h():this.flowDir(t)}still(t,e,i,n,r,a,o){if(t.k==="tower"&&r<e.range&&(t.t+=o*.8,t.cd<=0)){t.cd=e.cd;let l=10,c=++t.n%2?0:Ji/l;for(let h=0;h<l;h++)this.eshoot(t,c+h/l*Wi);this.fxr("eshot",{x:Q(t.x),y:Q(t.y),a:0,k:"tower"})}if(t.k==="nest"&&(t.t+=o,t.cd<=0&&(t.cd=e.cd,this.enemies.length<20))){let l=this.spawnPoint(t),c=this.mob(1.6)[0]||"scout";this.spawnEnemy(c,l.x,l.y)}t.k==="gen"&&(t.t+=o*3,this.enemies.find(c=>oe[c.k].boss)||this.kill(t,-1))}boss(t,e,i,n,r){let a=+t.k[4],o=t.hp/t.max,l=oe[t.k],c=o>.66?0:o>.33?1:2,h=1+this.heat*.05+c*.12;if(a===2&&t.gens===void 0&&(t.gens=0),a===2&&c>t.gens){t.gens=c,t.inv=!0,this.fxr("shieldup",{x:Q(t.x),y:Q(t.y)});for(let[m,p]of[[9,7],[55,37]]){let v=this.idx(m,p);this.grid[v]&&this.emit("tl",[v,0]),this.spawnEnemy("gen",m,p)}}t.inv&&!this.enemies.some(m=>m.k==="gen")&&(t.inv=!1,this.fxr("shielddown",{x:Q(t.x),y:Q(t.y)}));let u=t.act;if(t.t+=fi(Gi(i,t.t),-2.2*r,2.2*r),!u)return t.rest=(t.rest??1.4)-r*h,t.rest>0?n>l.pref?[me(i),pe(i)]:[-pe(i)*t.st,me(i)*t.st]:(t.bag?.length||(t.bag=[["fan","charge","ring","summon","charge",...c?["spiral"]:[]],["rain","sweep","fan","spiral",...c?["ring","summon"]:[]],["spiral","rain","sweep","ring","charge","fan",...c?["wall"]:["summon"]]][a].sort(()=>Zt()-.5)),t.act={k:t.bag.pop(),t:0,n:0,c:0},[0,0]);u.t+=r*h,u.c-=r*h;let f=!1,d=[0,0],g=(m,p,v,_,y,E={})=>this.emit("bm",{e:t.id,a:Q(m),av:p,warn:v,dur:_,w:y,L:60,dmg:Q(15*this.mul().dmg),...E}),b=()=>this.fxr("eshot",{x:Q(t.x),y:Q(t.y),a:Q(t.t),k:"boss"});switch(u.k){case"fan":if(u.c<=0){u.c=.55;let m=5+a+c,p=u.n%2?.07:-.07;for(let v=0;v<m;v++)this.eshoot(t,i+p+(v-(m-1)/2)*.15,{spd:14,r:.38});b(),f=++u.n>=4+c}d=[-pe(i)*.6*t.st,me(i)*.6*t.st];break;case"ring":if(u.c<=0){u.c=.75;let m=18+a*4+c*2,p=u.n*.13,v=_e(Zt()*m);for(let _=0;_<m;_++)(_-v+m)%m>1&&this.eshoot(t,p+_/m*Wi,{spd:9.5,r:.36});b(),f=++u.n>=3+c}break;case"spiral":if(u.c<=0){u.c=.085;let m=2+(a>1)+(c>1),p=u.d||=Zt()<.5?1:-1;for(let v=0;v<m;v++)this.eshoot(t,u.n*.17*p+v/m*Wi,{spd:10,r:.33});u.n%3===0&&b(),u.n++}f=u.t>3.6;break;case"charge":if(!u.n)u.n=1,t.ca=i,g(i,0,0,.85/h,t.r,{vis:1,L:34}),this.fxr("warn",{x:Q(t.x),y:Q(t.y)});else if(u.n===1&&u.t>.85)u.n=2,t.charge=1.05,this.chHit=new Set,this.fxr("roar",{x:Q(t.x),y:Q(t.y)});else if(u.n===2&&t.charge<=0){t.vx*=.1,t.vy*=.1,c&&!u.r?(u.r=1,u.n=0,u.t=0):f=!0;for(let m=0;m<12;m++)this.eshoot(t,m/12*Wi,{spd:11})}break;case"rain":if(u.c<=0){u.c=.8;for(let m of this.actives()){this.zone(m.x,m.y,2.8,1.25,20,"rain");for(let p=0;p<3+c;p++)this.zone(m.x+(Zt()-.5)*20,m.y+(Zt()-.5)*16,2.6,1.3+Zt()*.4,20,"rain")}b(),f=++u.n>=3+c}d=[me(i)*.5,pe(i)*.5];break;case"sweep":if(!u.n){u.n=1;let m=2+(a>1)+(c>1),p=(Zt()<.5?1:-1)*(.42+c*.06);for(let v=0;v<m;v++)g(i+Ji/m+v/m*Wi,p,1.3,4.2,.35);this.fxr("warn",{x:Q(t.x),y:Q(t.y)})}f=u.t>5.6*h;break;case"summon":{let m=Math.round((3+a+c)*this.mul().cnt);if(this.enemies.length<12)for(let p=0;p<m;p++){let v=this.spawnPoint();this.spawnEnemy(a===0?p%2?"bomber":"scout":this.mob(3)[0]||"grunt",v.x,v.y)}b(),f=!0;break}case"wall":if(u.c<=0){u.c=1.15;let m=30,p=_e(Zt()*m);for(let v=0;v<m;v++)(v-p+m)%m>3&&(v-p+m/2+m)%m>3&&this.eshoot(t,v/m*Wi,{spd:7.5,r:.42,life:6});b(),f=++u.n>=3}break}if(t.charge>0)for(let m of[this.my])zt(m.x-t.x,m.y-t.y)<t.r+1&&!this.chHit.has(m.i)&&(this.chHit.add(m.i),this.hurt(28*this.mul().dmg,t.x,t.y));return f&&(t.act=null,t.rest=1.1-c*.2,t.st=-t.st),d}guestBossTouch(t){let e=this.my;this.bt=Pe(0,(this.bt||0)-t);for(let i of this.enemies)oe[i.k].boss&&!i.born&&zt(i.vx,i.vy)>14&&zt(i.x-e.x,i.y-e.y)<i.r+1&&this.bt<=0&&(this.bt=1.2,this.hurt(28*(1+.055*this.depth)*(1+.09*this.heat),i.x,i.y))}sync(){return{heat:this.heat,run:this.run,phase:this.phase,node:this.node,grid:Array.from(this.grid).join(""),hp:Array.from(this.hp,t=>Math.round(t)),point:this.point,nests:this.nests,prog:this.prog,fightT:this.fightT,en:this.enemies.map(t=>({id:t.id,k:t.k,x:Q(t.x),y:Q(t.y),hp:t.max,hpNow:Math.round(t.hp),aff:t.aff,born:t.born})),pl:this.players.map(t=>({b:t.b,tank:t.tank,name:t.name,perks:t.perks})),you:{b:this.ally.b,scrap:this.ally.scrap,kills:this.ally.kills,dmg:this.ally.dmg,downs:this.ally.downs,lives:this.ally.lives,tank:this.ally.tank},rdy:this.players.map(t=>t.rdy),result:this.result}}applySync(t){this.reset(),Object.assign(this,{heat:t.heat,run:t.run,phase:t.phase,node:t.node,point:t.point,nests:t.nests,prog:t.prog,fightT:t.fightT||0,result:t.result}),this.grid=Uint8Array.from(t.grid,Number),this.hp=Float32Array.from(t.hp),this.gridV++;for(let i of t.en)this.addEnemy(i);let e=this.ally;if(Object.assign(e,{b:t.pl[0].b,tank:t.pl[0].tank,name:t.pl[0].name,perks:t.pl[0].perks}),this.recalc(e),t.run){let i=this.my;Object.assign(i,t.you),this.recalc(i),i.hp=i.st.maxHp*.6,i.state="ok",i.inv=3,i.x=5,i.y=44/2}this.ui("phase",this.phase)}};function vu(s,t,e,i,n,r){let a=n-e,o=r-i,l=a*a+o*o||1,c=fi(((s-e)*a+(t-i)*o)/l,0,1);return zt(s-e-a*c,t-i-o*c)}function Zd(s,t,e){for(let i=0;;i++){let n=yu(Qs(s.seed+i*7919),s,t);if(n||i>30)return n||yu(Qs(1),{obj:s.obj,mut:null,seed:1},t,!0)}}function yu(s,t,e,i){let n=new Uint8Array(704),r=new Float32Array(704),a=(p,v,_)=>{for(let[y,E]of[[p,v],[31-p,21-v]])y>=1&&E>=1&&y<31&&E<21&&(n[E*32+y]=_)},o=(p,v,_,y,E,M)=>{for(let x=0;x<E;x++)a(p+_*x,v+y*x,typeof M=="function"?M(x):M)},l=t.obj==="boss",c=l?5:11+s.int(4);for(let p=0;p<c;p++){let v=2+s.int(32/2-2),_=2+s.int(18),y=l?s.pick(["b2","b2","h","fuel"]):s.pick(["h","v","L","plus","b2","nest","pond","fuel","dots","h","v","mix"]);if(y==="h"&&o(v,_,1,0,3+s.int(3),s()<.55?Ae:Ve),y==="v"&&o(v,_,0,1,3+s.int(3),s()<.55?Ae:Ve),y==="L"&&(o(v,_,1,0,4,Ve),o(v,_,0,1,3,Ae)),y==="plus"&&(o(v-1,_,1,0,3,Ae),o(v,_-1,0,1,3,Ae),a(v,_,Ve)),y==="b2"&&(o(v,_,1,0,2,Ve),o(v,_+1,1,0,2,Ve)),y==="nest"&&(o(v,_,1,0,4,E=>E%3?Ae:Ve),a(v,_+1,Ae),a(v+3,_+1,Ae),a(v+1,_+1,di)),y==="pond")for(let E=0;E<2+s.int(2);E++)o(v,_+E,1,0,3+s.int(2),ls);if(y==="fuel"&&(a(v,_,di),a(v+1,_,di),s()<.6&&a(v,_+1,di)),y==="dots")for(let E=0;E<5;E++)a(v+s.int(5),_+s.int(4),Ae);y==="mix"&&o(v,_,1,0,5,E=>E===2?di:E%2?Ve:Ae)}if(t.mut==="fuel")for(let p=0;p<14;p++)a(1+s.int(30),1+s.int(20),di);let h=(p,v,_)=>{for(let y=0;y<22;y++)for(let E=0;E<32;E++)zt((E+.5)*2-p,(y+.5)*2-v)<_&&(n[y*32+E]=0)};h(5,44/2,6.5),l&&h(52,44/2,7);let u=null,f=[];if(t.obj==="capture"&&(u={x:64/2+(s()-.3)*14,y:44/2+(s()-.5)*12,r:6},h(u.x,u.y,5)),t.obj==="nests"){f=[{x:57,y:7},{x:57,y:37},{x:64/2+5+s()*6,y:44/2+(s()-.5)*8}];for(let p of f)h(p.x,p.y,3.6)}let d=new Uint8Array(704),g=[_e(22/2)*32+2];d[g[0]]=1;let b=1;for(let p=0;p<g.length;p++){let v=g[p]%32,_=_e(g[p]/32);for(let[y,E]of[[1,0],[-1,0],[0,1],[0,-1]]){let M=v+y,x=_+E,T=x*32+M;M<0||x<0||M>=32||x>=22||d[T]||n[T]===Ve||n[T]===ls||(d[T]=1,b++,g.push(T))}}let m=[...f,u,l?{x:52,y:44/2}:null].filter(Boolean);if(!i&&(b<704*.62||m.some(p=>!d[_e(p.y/2)*32+_e(p.x/2)])))return null;for(let p=0;p<704;p++)!n[p]&&!d[p]&&(n[p]=Ve),r[p]=Yd[n[p]];return{grid:n,hp:r,point:u,nests:f}}var Ku=0,hh=1,ju=2;var wa=1,ll=2,Rr=3,vs=0,si=1,Un=2,Qn=0,Ir=1,Ta=2,uh=3,fh=4,Qu=5;var Ws=100,tf=101,ef=102,nf=103,sf=104,rf=200,af=201,of=202,lf=203,dh=204,ph=205,cf=206,hf=207,uf=208,ff=209,df=210,pf=211,mf=212,gf=213,xf=214,No=0,Uo=1,Fo=2,gr=3,Oo=4,Bo=5,zo=6,ko=7,cl=0,_f=1,vf=2,Fn=0,Ea=1,Aa=2,Ca=3,Ra=4,Ia=5,Pa=6,Xs=7;var mh=300,ts=301,ys=302,La=303,Da=304,Ho=1e3,Cn=1001,Vo=1002,Be=1003,hl=1004;var gh=1005;var Bi=1006,yf=1007;var qs=1008;var qi=1009,xh=1010,_h=1011,Pr=1012,ul=1013,bn=1014,Hi=1015,ri=1016,fl=1017,dl=1018,$s=1020,vh=35902,yh=35899,bh=1021,Mh=1022,Mn=1023,In=1026,On=1027,pl=1028,ml=1029,bs=1030,gl=1031;var xl=1033,Na=33776,Ua=33777,Fa=33778,Oa=33779,_l=35840,vl=35841,yl=35842,bl=35843,Ml=36196,Sl=37492,wl=37496,Tl=37488,El=37489,Ba=37490,Al=37491,Cl=37808,Rl=37809,Il=37810,Pl=37811,Ll=37812,Dl=37813,Nl=37814,Ul=37815,Fl=37816,Ol=37817,Bl=37818,zl=37819,kl=37820,Hl=37821,Vl=36492,Gl=36494,Wl=36495,Xl=36283,ql=36284,za=36285,$l=36286;var jr=2300,Go=2301,Lo=2302,th=2303,eh=2400,ih=2401,nh=2402;var bf=3200;var ka=0,Mf=1,es="",Oi="srgb",Qr="srgb-linear",ta="linear",ge="srgb";var Do=7680;var Sf=519,wf=512,Tf=513,Ef=514,Sh=515,Af=516,Cf=517,wh=518,Th=519,Rf=35044;var Eh="300 es",cn=2e3,xr=2001;function Jd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Kd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kd.Float16Array=Float16Array);function jd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ea(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function If(){let s=ea("canvas");return s.style.display="block",s}var bu={},_r=null;function Ah(...s){let t="THREE."+s.shift();_r?_r("log",t,...s):console.log(t,...s)}function Pf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Bt(...s){s=Pf(s);let t="THREE."+s.shift();if(_r)_r("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Dt(...s){s=Pf(s);let t="THREE."+s.shift();if(_r)_r("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Rn(...s){let t=s.join(" ");t in bu||(bu[t]=!0,Bt(...s))}function Lf(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Df={[No]:No,[Fo]:zo,[Oo]:Oo,[gr]:Bo,[Uo]:Uo,[zo]:Fo,[ko]:ko,[Bo]:gr},Pn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ic=Math.PI/180,ia=180/Math.PI;function Ha(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pi[s&255]+Pi[s>>8&255]+Pi[s>>16&255]+Pi[s>>24&255]+"-"+Pi[t&255]+Pi[t>>8&255]+"-"+Pi[t>>16&15|64]+Pi[t>>24&255]+"-"+Pi[e&63|128]+Pi[e>>8&255]+"-"+Pi[e>>16&255]+Pi[e>>24&255]+Pi[i&255]+Pi[i>>8&255]+Pi[i>>16&255]+Pi[i>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function Qd(s,t){return(s%t+t)%t}function Pc(s,t,e){return(1-e)*s+e*t}function Yl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Ch(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function t0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function e0(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3],f=r[a+0],d=r[a+1],g=r[a+2],b=r[a+3];if(u!==b||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*b;m<0&&(f=-f,d=-d,g=-g,b=-b,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),_=Math.sin(v);p=Math.sin(p*v)/_,o=Math.sin(o*v)/_,l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+b*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+b*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(r/2),f=l(i/2),d=l(n/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-n)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(n+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(n+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-n)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=n+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Lc.copy(this).projectOnVector(t),this.sub(Lc)}reflect(t){return this.sub(Lc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Lc=new O,Mu=new hn,Ht=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],b=n[0],m=n[3],p=n[6],v=n[1],_=n[4],y=n[7],E=n[2],M=n[5],x=n[8];return r[0]=a*b+o*v+l*E,r[3]=a*m+o*_+l*M,r[6]=a*p+o*y+l*x,r[1]=c*b+h*v+u*E,r[4]=c*m+h*_+u*M,r[7]=c*p+h*y+u*x,r[2]=f*b+d*v+g*E,r[5]=f*m+d*_+g*M,r[8]=f*p+d*y+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+i*f+n*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/g;return t[0]=u*b,t[1]=(n*c-h*i)*b,t[2]=(o*i-n*a)*b,t[3]=f*b,t[4]=(h*e-n*l)*b,t[5]=(n*r-o*e)*b,t[6]=d*b,t[7]=(i*l-c*e)*b,t[8]=(a*e-i*r)*b,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Rn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return Rn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return Rn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new Ht,Su=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wu=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i0(){let s={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ge&&(n.r=Zn(n.r),n.g=Zn(n.g),n.b=Zn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ge&&(n.r=mr(n.r),n.g=mr(n.g),n.b=mr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===es?ta:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Qr]:{primaries:t,whitePoint:i,transfer:ta,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oi},outputColorSpaceConfig:{drawingBufferColorSpace:Oi}},[Oi]:{primaries:t,whitePoint:i,transfer:ge,toXYZ:Su,fromXYZ:wu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oi}}}),s}var te=i0();function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function mr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var er,Wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{er===void 0&&(er=ea("canvas")),er.width=t.width,er.height=t.height;let n=er.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=er}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zn(e[i]/255)*255):e[i]=Zn(e[i]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},n0=0,vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=Ha(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Nc(n[a].image)):r.push(Nc(n[a]))}else r=Nc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Nc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Wo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var s0=0,Uc=new O,zi=class s extends Pn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Cn,n=Cn,r=Bi,a=qs,o=Mn,l=qi,c=s.DEFAULT_ANISOTROPY,h=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Ha(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Uc).x}get height(){return this.source.getSize(Uc).y}get depth(){return this.source.getSize(Uc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ho:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case Vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ho:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case Vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};zi.DEFAULT_IMAGE=null;zi.DEFAULT_MAPPING=mh;zi.DEFAULT_ANISOTROPY=1;var Te=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],b=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-b)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+b)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,E=(p+1)/2,M=(h+f)/4,x=(u+b)/4,T=(g+m)/4;return _>y&&_>E?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=M/i,r=x/i):y>E?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=M/n,r=T/n):E<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(E),i=x/r,n=T/r),this.set(i,n,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-b)*(u-b)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-b)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xo=class extends Pn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new zi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends Xo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},na=class extends zi{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Be,this.minFilter=Be,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qo=class extends zi{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Be,this.minFilter=Be,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var de=class s{static{this.prototype.isMatrix4=!0}constructor(t,e,i,n,r,a,o,l,c,h,u,f,d,g,b,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,u,f,d,g,b,m)}set(t,e,i,n,r,a,o,l,c,h,u,f,d,g,b,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=b,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/ir.setFromMatrixColumn(t,0).length(),r=1/ir.setFromMatrixColumn(t,1).length(),a=1/ir.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,b=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-b*c,e[9]=-o*l,e[2]=b-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,b=c*u;e[0]=f+b*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=b+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,b=c*u;e[0]=f-b*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=b-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,b=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+b,e[1]=l*u,e[5]=b*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,b=o*c;e[0]=l*h,e[4]=b-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-b*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,b=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+b,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=b*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(r0,t,a0)}lookAt(t,e,i){let n=this.elements;return Ki.subVectors(t,e),Ki.lengthSq()===0&&(Ki.z=1),Ki.normalize(),cs.crossVectors(i,Ki),cs.lengthSq()===0&&(Math.abs(i.z)===1?Ki.x+=1e-4:Ki.z+=1e-4,Ki.normalize(),cs.crossVectors(i,Ki)),cs.normalize(),ro.crossVectors(Ki,cs),n[0]=cs.x,n[4]=ro.x,n[8]=Ki.x,n[1]=cs.y,n[5]=ro.y,n[9]=Ki.y,n[2]=cs.z,n[6]=ro.z,n[10]=Ki.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],b=i[6],m=i[10],p=i[14],v=i[3],_=i[7],y=i[11],E=i[15],M=n[0],x=n[4],T=n[8],P=n[12],R=n[1],C=n[5],D=n[9],L=n[13],U=n[2],k=n[6],q=n[10],V=n[14],K=n[3],W=n[7],j=n[11],vt=n[15];return r[0]=a*M+o*R+l*U+c*K,r[4]=a*x+o*C+l*k+c*W,r[8]=a*T+o*D+l*q+c*j,r[12]=a*P+o*L+l*V+c*vt,r[1]=h*M+u*R+f*U+d*K,r[5]=h*x+u*C+f*k+d*W,r[9]=h*T+u*D+f*q+d*j,r[13]=h*P+u*L+f*V+d*vt,r[2]=g*M+b*R+m*U+p*K,r[6]=g*x+b*C+m*k+p*W,r[10]=g*T+b*D+m*q+p*j,r[14]=g*P+b*L+m*V+p*vt,r[3]=v*M+_*R+y*U+E*K,r[7]=v*x+_*C+y*k+E*W,r[11]=v*T+_*D+y*q+E*j,r[15]=v*P+_*L+y*V+E*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],b=t[7],m=t[11],p=t[15],v=l*d-c*f,_=o*d-c*u,y=o*f-l*u,E=a*d-c*h,M=a*f-l*h,x=a*u-o*h;return e*(b*v-m*_+p*y)-i*(g*v-m*E+p*M)+n*(g*_-b*E+p*x)-r*(g*y-b*M+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],b=t[13],m=t[14],p=t[15],v=e*o-i*a,_=e*l-n*a,y=e*c-r*a,E=i*l-n*o,M=i*c-r*o,x=n*c-r*l,T=h*b-u*g,P=h*m-f*g,R=h*p-d*g,C=u*m-f*b,D=u*p-d*b,L=f*p-d*m,U=v*L-_*D+y*C+E*R-M*P+x*T;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return t[0]=(o*L-l*D+c*C)*k,t[1]=(n*D-i*L-r*C)*k,t[2]=(b*x-m*M+p*E)*k,t[3]=(f*M-u*x-d*E)*k,t[4]=(l*R-a*L-c*P)*k,t[5]=(e*L-n*R+r*P)*k,t[6]=(m*y-g*x-p*_)*k,t[7]=(h*x-f*y+d*_)*k,t[8]=(a*D-o*R+c*T)*k,t[9]=(i*R-e*D-r*T)*k,t[10]=(g*M-b*y+p*v)*k,t[11]=(u*y-h*M-d*v)*k,t[12]=(o*P-a*C-l*T)*k,t[13]=(e*C-i*P+n*T)*k,t[14]=(b*_-g*E-m*v)*k,t[15]=(h*E-u*_+f*v)*k,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,b=a*h,m=a*u,p=o*u,v=l*c,_=l*h,y=l*u,E=i.x,M=i.y,x=i.z;return n[0]=(1-(b+p))*E,n[1]=(d+y)*E,n[2]=(g-_)*E,n[3]=0,n[4]=(d-y)*M,n[5]=(1-(f+p))*M,n[6]=(m+v)*M,n[7]=0,n[8]=(g+_)*x,n[9]=(m-v)*x,n[10]=(1-(f+b))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ir.set(n[0],n[1],n[2]).length(),o=ir.set(n[4],n[5],n[6]).length(),l=ir.set(n[8],n[9],n[10]).length();r<0&&(a=-a),xn.copy(this);let c=1/a,h=1/o,u=1/l;return xn.elements[0]*=c,xn.elements[1]*=c,xn.elements[2]*=c,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=u,xn.elements[9]*=u,xn.elements[10]*=u,e.setFromRotationMatrix(xn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=cn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-n),f=(e+t)/(e-t),d=(i+n)/(i-n),g,b;if(l)g=r/(a-r),b=a*r/(a-r);else if(o===cn)g=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===xr)g=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=cn,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-n),f=-(e+t)/(e-t),d=-(i+n)/(i-n),g,b;if(l)g=1/(a-r),b=a/(a-r);else if(o===cn)g=-2/(a-r),b=-(a+r)/(a-r);else if(o===xr)g=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ir=new O,xn=new de,r0=new O(0,0,0),a0=new O(1,1,1),cs=new O,ro=new O,Ki=new O,Tu=new de,Eu=new hn,Xi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],f=n[6],d=n[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eu.setFromEuler(this),this.setFromQuaternion(Eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var yr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},o0=0,Au=new O,nr=new hn,Wn=new de,ao=new O,qr=new O,l0=new O,c0=new hn,Cu=new O(1,0,0),Ru=new O(0,1,0),Iu=new O(0,0,1),Pu={type:"added"},h0={type:"removed"},sr={type:"childadded",child:null},Fc={type:"childremoved",child:null},Oc=!0,Bc=!0,mi=class s extends Pn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Ha(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new O,e=new Xi,i=new hn,n=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new de},normalMatrix:{value:new Ht}}),this.matrix=new de,this.matrixWorld=new de,this.matrixAutoUpdate=Oc,this.matrixWorldAutoUpdate=Bc,this.matrixWorldNeedsUpdate=!1,this.layers=new yr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Cu,t)}rotateY(t){return this.rotateOnAxis(Ru,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Au.copy(t).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cu,t)}translateY(t){return this.translateOnAxis(Ru,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ao.copy(t):ao.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(qr,ao,this.up):Wn.lookAt(ao,qr,this.up),this.quaternion.setFromRotationMatrix(Wn),n&&(Wn.extractRotation(n.matrixWorld),nr.setFromRotationMatrix(Wn),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Dt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pu),sr.child=t,this.dispatchEvent(sr),sr.child=null):Dt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(h0),Fc.child=t,this.dispatchEvent(Fc),Fc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pu),sr.child=t,this.dispatchEvent(sr),sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,t,l0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(qr,c0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Oc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Rn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bc=t}};mi.DEFAULT_UP=new O(0,1,0);var pi=class extends mi{constructor(){super(),this.isGroup=!0,this.type="Group"}},u0={type:"move"},br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let b of t.hand.values()){let m=e.getJointPose(b,i),p=this._getHandJoint(c,b);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u0)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new pi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},Us={h:0,s:0,l:0};function zc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=Qd(t,1),e=le(e,0,1),i=le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=zc(a,r,t+1/3),this.g=zc(a,r,t),this.b=zc(a,r,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=Oi){function i(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oi){let i=Nf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oi){return te.workingToColorSpace(Li.copy(this),t),Math.round(le(Li.r*255,0,255))*65536+Math.round(le(Li.g*255,0,255))*256+Math.round(le(Li.b*255,0,255))}getHexString(t=Oi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Li.copy(this),e);let i=Li.r,n=Li.g,r=Li.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Li.copy(this),e),t.r=Li.r,t.g=Li.g,t.b=Li.b,t}getStyle(t=Oi){te.workingToColorSpace(Li.copy(this),t);let e=Li.r,i=Li.g,n=Li.b;return t!==Oi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(Us),_n.s===0&&(_n.h=Us.h),Us.s===0&&(Us.h=_n.h);let i=Pc(_n.h,Us.h,e),n=Pc(_n.s,Us.s,e),r=Pc(_n.l,Us.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Li=new Rt;Rt.NAMES=Nf;var sa=class s{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=i}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ks=class extends mi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},vn=new O,Xn=new O,kc=new O,qn=new O,rr=new O,ar=new O,Lu=new O,Hc=new O,Vc=new O,Gc=new O,Wc=new Te,Xc=new Te,qc=new Te,ra=class s{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),vn.subVectors(t,e),n.cross(vn);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){vn.subVectors(n,e),Xn.subVectors(i,e),kc.subVectors(t,e);let a=vn.dot(vn),o=vn.dot(Xn),l=vn.dot(kc),c=Xn.dot(Xn),h=Xn.dot(kc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Wc.setScalar(0),Xc.setScalar(0),qc.setScalar(0),Wc.fromBufferAttribute(t,e),Xc.fromBufferAttribute(t,i),qc.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Wc,r.x),a.addScaledVector(Xc,r.y),a.addScaledVector(qc,r.z),a}static isFrontFacing(t,e,i,n){return vn.subVectors(i,e),Xn.subVectors(t,e),vn.cross(Xn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),vn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;rr.subVectors(n,i),ar.subVectors(r,i),Hc.subVectors(t,i);let l=rr.dot(Hc),c=ar.dot(Hc);if(l<=0&&c<=0)return e.copy(i);Vc.subVectors(t,n);let h=rr.dot(Vc),u=ar.dot(Vc);if(h>=0&&u<=h)return e.copy(n);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(rr,a);Gc.subVectors(t,r);let d=rr.dot(Gc),g=ar.dot(Gc);if(g>=0&&d<=g)return e.copy(r);let b=d*c-l*g;if(b<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ar,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Lu.subVectors(r,n),o=(u-h)/(u-h+(d-g)),e.copy(n).addScaledVector(Lu,o);let p=1/(m+b+f);return a=b*p,o=f*p,e.copy(i).addScaledVector(rr,a).addScaledVector(ar,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ln=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yn):yn.fromBufferAttribute(r,a),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter($r),lo.subVectors(this.max,$r),or.subVectors(t.a,$r),lr.subVectors(t.b,$r),cr.subVectors(t.c,$r),!$c(f0,or,lr,cr,lo)))return!1;hs.subVectors(lr,or),us.subVectors(cr,lr),Fs.subVectors(or,cr);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-Fs.z,Fs.y,hs.z,0,-hs.x,us.z,0,-us.x,Fs.z,0,-Fs.x,-hs.y,hs.x,0,-us.y,us.x,0,-Fs.y,Fs.x,0];return $c(e,or,lr,cr,lo)?(co.crossVectors(hs,us),e=[co.x,co.y,co.z],$c(e,or,lr,cr,lo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($n),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$n=[new O,new O,new O,new O,new O,new O,new O,new O],yn=new O,oo=new Ln,or=new O,lr=new O,cr=new O,hs=new O,us=new O,Fs=new O,$r=new O,lo=new O,co=new O,Os=new O,f0=[1,0,0,0,1,0,0,0,1];function $c(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Os.fromArray(s,r);let o=n.x*Math.abs(Os.x)+n.y*Math.abs(Os.y)+n.z*Math.abs(Os.z),l=t.dot(Os),c=e.dot(Os),h=i.dot(Os);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Je=new O,ho=new Et,d0=0,wi=class extends Pn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Rf,this.updateRanges=[],this.gpuType=Hi,this.version=0,this._normalizationScale=t!==void 0?Ch(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ho.fromBufferAttribute(this,e),ho.applyMatrix3(t),this.setXY(e,ho.x,ho.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):t0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):e0(t,this.array)}};var Mr=class extends wi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Sr=class extends wi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ne=class extends wi{constructor(t,e,i){super(new Float32Array(t),e,i)}},p0=new Ln,Yr=new O,Yc=new O,ds=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):p0.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Yr.subVectors(t,this.center);let e=Yr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Yr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Yr.copy(t.center).add(Yc)),this.expandByPoint(Yr.copy(t.center).sub(Yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},m0=0,ln=new de,Zc=new mi,hr=new O,ji=new Ln,Zr=new Ln,En=new O,uo=new O,fo=new O,ii=class s extends Pn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=Ha(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jd(t)?Sr:Mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ht().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,i){return ln.makeTranslation(t,e,i),this.applyMatrix4(ln),this}scale(t,e,i){return ln.makeScale(t,e,i),this.applyMatrix4(ln),this}lookAt(t){return Zc.lookAt(t),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hr).negate(),this.translate(hr.x,hr.y,hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ji.setFromBufferAttribute(r),this.morphTargetsRelative?(uo.addVectors(this.boundingBox.min,ji.min),fo.addVectors(this.boundingBox.max,ji.max),this.boundingBox.expandByPoint(uo),this.boundingBox.expandByPoint(fo)):(this.boundingBox.expandByPoint(ji.min),this.boundingBox.expandByPoint(ji.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(ji.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(uo.addVectors(ji.min,Zr.min),fo.addVectors(ji.max,Zr.max),ji.expandByPoint(uo),ji.expandByPoint(fo)):(ji.expandByPoint(Zr.min),ji.expandByPoint(Zr.max))}ji.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)En.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(En));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)En.fromBufferAttribute(o,c),l&&(hr.fromBufferAttribute(t,c),En.add(hr)),n=Math.max(n,i.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new wi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new O,l[P]=new O;let h=new O,u=new O,f=new O,d=new Et,g=new Et,b=new Et,m=new O,p=new O;function v(P,R,C){c[P]=c[R]=c[C]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,C),d.fromBufferAttribute(r,P),g.fromBufferAttribute(r,R),b.fromBufferAttribute(r,C),u.sub(h),f.sub(h),g.sub(d),b.sub(d);let D=1/(g.x*b.y-b.x*g.y);isFinite(D)&&(m.copy(u).multiplyScalar(b.y).addScaledVector(f,-g.y).multiplyScalar(D),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-b.x).multiplyScalar(D),o[P].add(m),o[R].add(m),o[C].add(m),l[P].add(p),l[R].add(p),l[C].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let P=0,R=_.length;P<R;++P){let C=_[P],D=C.start,L=C.count;for(let U=D,k=Math.min(t.count,D+L);U<k;U+=3)v(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let y=new O,E=new O,M=new O,x=new O;function T(P){M.fromBufferAttribute(n,P),x.copy(M);let R=o[P];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),E.crossVectors(x,R);let D=E.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,D)}for(let P=0,R=i.count;P<R;++P)c[P]&&T(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new wi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let n=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),b=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(e,g),r.fromBufferAttribute(e,b),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,b),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(b,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let b=0,m=l.length;b<m;b++){o.isInterleavedBufferAttribute?d=l[b]*o.data.stride+o.offset:d=l[b]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new wi(f,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jc=new O,g0=new O,x0=new Ht,Qi=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Jc.subVectors(i,e).cross(g0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Jc),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||x0.getNormalMatrix(t),n=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_0=0,Jn=class extends Pn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Ha(),this.name="",this.type="Material",this.blending=Ir,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=ph,this.blendEquation=Ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Do,this.stencilZFail=Do,this.stencilZPass=Do,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Qi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Et().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Yn=new O,Kc=new O,po=new O,mo=new O,aa=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Kc.copy(t).add(e).multiplyScalar(.5),po.copy(e).sub(t).normalize(),mo.copy(this.origin).sub(Kc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(po),o=mo.dot(this.direction),l=-mo.dot(po),c=mo.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let b=1/h;u*=b,f*=b,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Kc).addScaledVector(po,f),d}intersectSphere(t,e){if(t.radius<0)return null;Yn.subVectors(t.center,this.origin);let i=Yn.dot(this.direction),n=Yn.dot(Yn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,g=e.x-a.x,b=e.y-a.y,m=e.z-a.z,p=i.x-a.x,v=i.y-a.y,_=i.z-a.z,y=Math.abs(l),E=Math.abs(c),M=Math.abs(h),x,T,P,R,C,D,L,U,k,q,V,K;if(y>=E&&y>=M?(P=l,D=u,k=g,K=p,l>=0?(x=c,T=h,R=f,C=d,L=b,U=m,q=v,V=_):(x=h,T=c,R=d,C=f,L=m,U=b,q=_,V=v)):E>=M?(P=c,D=f,k=b,K=v,c>=0?(x=h,T=l,R=d,C=u,L=m,U=g,q=_,V=p):(x=l,T=h,R=u,C=d,L=g,U=m,q=p,V=_)):(P=h,D=d,k=m,K=_,h>=0?(x=l,T=c,R=u,C=f,L=g,U=b,q=p,V=v):(x=c,T=l,R=f,C=u,L=b,U=g,q=v,V=p)),P===0)return null;let W=x/P,j=T/P,vt=1/P,yt=R-W*D,ie=C-j*D,Z=L-W*k,gt=U-j*k,Mt=q-W*K,Lt=V-j*K,xt=Mt*gt-Lt*Z,Wt=yt*Lt-ie*Mt,Ye=Z*ie-gt*yt;if(n){if(xt<0||Wt<0||Ye<0)return null}else if((xt<0||Wt<0||Ye<0)&&(xt>0||Wt>0||Ye>0))return null;let Nt=xt+Wt+Ye;if(Nt===0)return null;let ve=vt*(xt*D+Wt*k+Ye*K);return(Nt>0?ve<0:ve>0)?null:this.at(ve/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class extends Jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Du=new de,Bs=new aa,go=new ds,Nu=new O,xo=new O,_o=new O,vo=new O,Uu=new O,Fu=new O,Ou=new O,yo=new Et,bo=new Et,Mo=new Et,jc=new Te,So=new Te,Bu=new O,wo=new O,jt=class extends mi{constructor(t=new ii,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){So.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(jc.fromBufferAttribute(a[c],e),o?So.addScaledVector(jc,u):So.addScaledVector(jc.sub(i),u))}i.add(So)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(r),Bs.copy(t.ray).recast(t.near),!(go.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(go,Nu)===null||Bs.origin.distanceToSquared(Nu)>(t.far-t.near)**2))&&(Du.copy(r).invert(),Bs.copy(t.ray).applyMatrix4(Du),!(i.boundingBox!==null&&Bs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Bs)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=_;y<E;y+=3){let M=o.getX(y),x=o.getX(y+1),T=o.getX(y+2);n=To(this,p,t,i,c,h,u,M,x,T),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),b=Math.min(o.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let v=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);n=To(this,a,t,i,c,h,u,v,_,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,b=f.length;g<b;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=v,E=_;y<E;y+=3){let M=y,x=y+1,T=y+2;n=To(this,p,t,i,c,h,u,M,x,T),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let g=Math.max(0,d.start),b=Math.min(l.count,d.start+d.count);for(let m=g,p=b;m<p;m+=3){let v=m,_=m+1,y=m+2;n=To(this,a,t,i,c,h,u,v,_,y),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function v0(s,t,e,i,n,r,a,o){let l;if(t.side===si?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===vs,o),l===null)return null;wo.copy(o),wo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(wo);return c<e.near||c>e.far?null:{distance:c,point:wo.clone(),object:s}}function To(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,xo),s.getVertexAttribute("position",l,_o),s.getVertexAttribute("position",c,vo);let h=v0(s,t,e,i,xo,_o,vo,Bu);if(h){let u=new O;ra.getBarycoord(Bu,xo,_o,vo,u),n&&(s.getVertexAttribute("uv",o,yo),s.getVertexAttribute("uv",l,bo),s.getVertexAttribute("uv",c,Mo),h.uv=new Et().addScaledVector(yo,u.x).addScaledVector(bo,u.y).addScaledVector(Mo,u.z)),r&&(s.getVertexAttribute("uv1",o,yo),s.getVertexAttribute("uv1",l,bo),s.getVertexAttribute("uv1",c,Mo),h.uv1=new Et().addScaledVector(yo,u.x).addScaledVector(bo,u.y).addScaledVector(Mo,u.z)),a&&(s.getVertexAttribute("normal",o,Uu),s.getVertexAttribute("normal",l,Fu),s.getVertexAttribute("normal",c,Ou),h.normal=new O().addScaledVector(Uu,u.x).addScaledVector(Fu,u.y).addScaledVector(Ou,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};ra.getNormal(xo,_o,vo,f.normal),h.face=f,h.barycoord=u}return h}var oa=class extends zi{constructor(t=null,e=1,i=1,n,r,a,o,l,c=Be,h=Be,u,f){super(null,a,o,l,c,h,n,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wr=class extends wi{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ur=new de,zu=new de,Eo=[],ku=new Ln,y0=new de,Jr=new jt,Kr=new ds,Kn=class extends jt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,y0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ur),ku.copy(t.boundingBox).applyMatrix4(ur),this.boundingBox.union(ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ur),Kr.copy(t.boundingSphere).applyMatrix4(ur),this.boundingSphere.union(Kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(Jr.geometry=this.geometry,Jr.material=this.material,Jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kr.copy(this.boundingSphere),Kr.applyMatrix4(i),t.ray.intersectsSphere(Kr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,ur),zu.multiplyMatrices(i,ur),Jr.matrixWorld=zu,Jr.raycast(t,Eo);for(let a=0,o=Eo.length;a<o;a++){let l=Eo[a];l.instanceId=r,l.object=this,e.push(l)}Eo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(n*this.count),n,this.count,pl,Hi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},zs=new ds,b0=new Et(.5,.5),Ao=new O,ps=class{constructor(t=new Qi,e=new Qi,i=new Qi,n=new Qi,r=new Qi,a=new Qi){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=cn,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],b=r[9],m=r[10],p=r[11],v=r[12],_=r[13],y=r[14],E=r[15];if(n[0].setComponents(c-a,d-h,p-g,E-v).normalize(),n[1].setComponents(c+a,d+h,p+g,E+v).normalize(),n[2].setComponents(c+o,d+u,p+b,E+_).normalize(),n[3].setComponents(c-o,d-u,p-b,E-_).normalize(),i)n[4].setComponents(l,f,m,y).normalize(),n[5].setComponents(c-l,d-f,p-m,E-y).normalize();else if(n[4].setComponents(c-l,d-f,p-m,E-y).normalize(),e===cn)n[5].setComponents(c+l,d+f,p+m,E+y).normalize();else if(e===xr)n[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(t){zs.center.set(0,0,0);let e=b0.distanceTo(t.center);return zs.radius=.7071067811865476+e,zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Ao.x=n.normal.x>0?t.max.x:t.min.x,Ao.y=n.normal.y>0?t.max.y:t.min.y,Ao.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hu=new de,$o=class s{constructor(){this.coordinateSystem=cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Hu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new ps),i[n].setFromProjectionMatrix(Hu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new ps),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var la=class extends zi{constructor(t=[],e=ts,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ca=class extends zi{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var jn=class extends zi{constructor(t,e,i=bn,n,r,a,o=Be,l=Be,c,h=In,u=1){if(h!==In&&h!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ha=class extends jn{constructor(t,e=bn,i=ts,n,r,a=Be,o=Be,l,c=In){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ua=class extends zi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ki=class s extends ii{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,n,a,2),g("x","z","y",1,-1,t,i,-e,n,a,3),g("x","y","z",1,-1,t,e,i,n,r,4),g("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2));function g(b,m,p,v,_,y,E,M,x,T,P){let R=y/x,C=E/T,D=y/2,L=E/2,U=M/2,k=x+1,q=T+1,V=0,K=0,W=new O;for(let j=0;j<q;j++){let vt=j*C-L;for(let yt=0;yt<k;yt++){let ie=yt*R-D;W[b]=ie*v,W[m]=vt*_,W[p]=U,c.push(W.x,W.y,W.z),W[b]=0,W[m]=0,W[p]=M>0?1:-1,h.push(W.x,W.y,W.z),u.push(yt/x),u.push(1-j/T),V+=1}}for(let j=0;j<T;j++)for(let vt=0;vt<x;vt++){let yt=f+vt+k*j,ie=f+vt+k*(j+1),Z=f+(vt+1)+k*(j+1),gt=f+(vt+1)+k*j;l.push(yt,ie,gt),l.push(ie,Z,gt),K+=6}o.addGroup(d,K,P),d+=K,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fa=class s extends ii{constructor(t=1,e=1,i=4,n=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:n,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),n=Math.max(3,Math.floor(n)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=i*2+r,b=n+1,m=new O,p=new O;for(let v=0;v<=g;v++){let _=0,y=0,E=0,M=0;if(v<=i){let P=v/i,R=P*Math.PI/2;y=-h-t*Math.cos(R),E=t*Math.sin(R),M=-t*Math.cos(R),_=P*u}else if(v<=i+r){let P=(v-i)/r;y=-h+P*e,E=t,M=0,_=u+P*f}else{let P=(v-i-r)/i,R=P*Math.PI/2;y=h+t*Math.sin(R),E=t*Math.cos(R),M=t*Math.sin(R),_=u+f+P*u}let x=Math.max(0,Math.min(1,_/d)),T=0;v===0?T=-.5/n:v===g&&(T=.5/n);for(let P=0;P<=n;P++){let R=P/n,C=R*Math.PI*2,D=Math.sin(C),L=Math.cos(C);p.x=-E*L,p.y=y,p.z=E*D,o.push(p.x,p.y,p.z),m.set(-E*L,M,E*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+T,x)}if(v>0){let P=(v-1)*b;for(let R=0;R<n;R++){let C=P+R,D=P+R+1,L=v*b+R,U=v*b+R+1;a.push(C,D,L),a.push(D,U,L)}}}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Tr=class s extends ii{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new Et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*n;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},da=class s extends ii{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,b=[],m=i/2,p=0;v(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ne(u,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function v(){let y=new O,E=new O,M=0,x=(e-t)/i;for(let T=0;T<=r;T++){let P=[],R=T/r,C=R*(e-t)+t;for(let D=0;D<=n;D++){let L=D/n,U=L*l+o,k=Math.sin(U),q=Math.cos(U);E.x=C*k,E.y=-R*i+m,E.z=C*q,u.push(E.x,E.y,E.z),y.set(k,x,q).normalize(),f.push(y.x,y.y,y.z),d.push(L,1-R),P.push(g++)}b.push(P)}for(let T=0;T<n;T++)for(let P=0;P<r;P++){let R=b[P][T],C=b[P+1][T],D=b[P+1][T+1],L=b[P][T+1];(t>0||P!==0)&&(h.push(R,C,L),M+=3),(e>0||P!==r-1)&&(h.push(C,D,L),M+=3)}c.addGroup(p,M,0),p+=M}function _(y){let E=g,M=new Et,x=new O,T=0,P=y===!0?t:e,R=y===!0?1:-1;for(let D=1;D<=n;D++)u.push(0,m*R,0),f.push(0,R,0),d.push(.5,.5),g++;let C=g;for(let D=0;D<=n;D++){let U=D/n*l+o,k=Math.cos(U),q=Math.sin(U);x.x=P*q,x.y=m*R,x.z=P*k,u.push(x.x,x.y,x.z),f.push(0,R,0),M.x=k*.5+.5,M.y=q*.5*R+.5,d.push(M.x,M.y),g++}for(let D=0;D<n;D++){let L=E+D,U=C+D;y===!0?h.push(U,U+1,L):h.push(U+1,U,L),T+=3}c.addGroup(p,T,y===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yo=class s extends ii{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),c(i),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let _=new O,y=new O,E=new O;for(let M=0;M<e.length;M+=3)d(e[M+0],_),d(e[M+1],y),d(e[M+2],E),l(_,y,E,v)}function l(v,_,y,E){let M=E+1,x=[];for(let T=0;T<=M;T++){x[T]=[];let P=v.clone().lerp(y,T/M),R=_.clone().lerp(y,T/M),C=M-T;for(let D=0;D<=C;D++)D===0&&T===M?x[T][D]=P:x[T][D]=P.clone().lerp(R,D/C)}for(let T=0;T<M;T++)for(let P=0;P<2*(M-T)-1;P++){let R=Math.floor(P/2);P%2===0?(f(x[T][R+1]),f(x[T+1][R]),f(x[T][R])):(f(x[T][R+1]),f(x[T+1][R+1]),f(x[T+1][R]))}}function c(v){let _=new O;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(v),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let v=new O;for(let _=0;_<r.length;_+=3){v.x=r[_+0],v.y=r[_+1],v.z=r[_+2];let y=m(v)/2/Math.PI+.5,E=p(v)/Math.PI+.5;a.push(y,1-E)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let _=a[v+0],y=a[v+2],E=a[v+4],M=Math.max(_,y,E),x=Math.min(_,y,E);M>.9&&x<.1&&(_<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),E<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,_){let y=v*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let v=new O,_=new O,y=new O,E=new O,M=new Et,x=new Et,T=new Et;for(let P=0,R=0;P<r.length;P+=9,R+=6){v.set(r[P+0],r[P+1],r[P+2]),_.set(r[P+3],r[P+4],r[P+5]),y.set(r[P+6],r[P+7],r[P+8]),M.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),T.set(a[R+4],a[R+5]),E.copy(v).add(_).add(y).divideScalar(3);let C=m(E);b(M,R+0,v,C),b(x,R+2,_,C),b(T,R+4,y,C)}}function b(v,_,y,E){E<0&&v.x===1&&(a[_]=v.x-1),y.x===0&&y.z===0&&(a[_]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Dn=class s extends Yo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Nn=class s extends ii{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],b=[],m=[];for(let p=0;p<h;p++){let v=p*f-a;for(let _=0;_<c;_++){let y=_*u-r;g.push(y,-v,0),b.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let _=v+c*p,y=v+c*(p+1),E=v+1+c*(p+1),M=v+1+c*p;d.push(_,y,M),d.push(y,E,M)}this.setIndex(d),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(b,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},ms=class s extends ii{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],l=[],c=[],h=[],u=t,f=(e-t)/n,d=new O,g=new Et;for(let b=0;b<=n;b++){for(let m=0;m<=i;m++){let p=r+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let b=0;b<n;b++){let m=b*(i+1);for(let p=0;p<i;p++){let v=p+m,_=v,y=v+i+1,E=v+i+2,M=v+1;o.push(_,y,M),o.push(y,E,M)}}this.setIndex(o),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var pa=class s extends ii{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,f=new O,d=[],g=[],b=[],m=[];for(let p=0;p<=i;p++){let v=[],_=p/i,y=a+_*o,E=t*Math.cos(y),M=Math.sqrt(t*t-E*E),x=0;p===0&&a===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let P=T/e,R=n+P*r;u.x=-M*Math.cos(R),u.y=E,u.z=M*Math.sin(R),g.push(u.x,u.y,u.z),f.copy(u).normalize(),b.push(f.x,f.y,f.z),m.push(P+x,1-_),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<e;v++){let _=h[p][v+1],y=h[p][v],E=h[p+1][v],M=h[p+1][v+1];(p!==0||a>0)&&d.push(_,y,M),(p!==i-1||l<Math.PI)&&d.push(y,E,M)}this.setIndex(d),this.setAttribute("position",new ne(g,3)),this.setAttribute("normal",new ne(b,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ma=class s extends ii{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],c=[],h=[],u=[],f=new O,d=new O,g=new O;for(let b=0;b<=i;b++){let m=a+b/i*o;for(let p=0;p<=n;p++){let v=p/n*r;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(p/n),u.push(b/i)}}for(let b=1;b<=i;b++)for(let m=1;m<=n;m++){let p=(n+1)*b+m-1,v=(n+1)*(b-1)+m-1,_=(n+1)*(b-1)+m,y=(n+1)*b+m;l.push(p,v,y),l.push(v,_,y)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ys(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Vu(n))n.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Vu(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Di(s){let t={};for(let e=0;e<s.length;e++){let i=Ys(s[e]);for(let n in i)t[n]=i[n]}return t}function Vu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function M0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Rh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var is={clone:Ys,merge:Di},S0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,w0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S0,this.fragmentShader=w0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=M0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Rt().setHex(n.value);break;case"v2":this.uniforms[i].value=new Et().fromArray(n.value);break;case"v3":this.uniforms[i].value=new O().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Te().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ht().fromArray(n.value);break;case"m4":this.uniforms[i].value=new de().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Er=class extends Ke{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ni=class extends Jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ga=class extends Jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ka,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zo=class extends Jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jo=class extends Jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Co(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var gs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ko=class extends gs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:r=t,o=2*e-i;break;case nh:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:a=t,l=2*i-e;break;case nh:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(i-e)/(n-e),b=g*g,m=b*g,p=-f*m+2*f*b-f*g,v=(1+f)*m+(-1.5-2*f)*b+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*b+.5*g,y=d*m-d*b;for(let E=0;E!==o;++E)r[E]=p*a[h+E]+v*a[c+E]+_*a[l+E]+y*a[u+E];return r}},jo=class extends gs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Qo=class extends gs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},tl=class extends gs{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(n-e),b=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*b+a[l+m]*g;return r}let f=o*2,d=t-1;for(let g=0;g!==o;++g){let b=a[c+g],m=a[l+g],p=d*f+g*2,v=u[p],_=u[p+1],y=t*f+g*2,E=h[y],M=h[y+1],x=E0(i,e,v,E,n);r[g]=Uf(x,b,_,M,m)}return r}};function Uf(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function T0(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function E0(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Uf(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=T0(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var tn=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fr(e,this.TimeBufferType),this.values=fr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:fr(t.times,Array),values:fr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Co(t.settings)&&(i.settings={inTangents:fr(t.settings.inTangents,Array),outTangents:fr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new tl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jr:e=this.InterpolantFactoryMethodDiscrete;break;case Go:e=this.InterpolantFactoryMethodLinear;break;case Lo:e=this.InterpolantFactoryMethodSmooth;break;case th:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Bt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jr;case this.InterpolantFactoryMethodLinear:return Go;case this.InterpolantFactoryMethodSmooth:return Lo;case this.InterpolantFactoryMethodBezier:return th}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Co(this.settings)&&(Gu(this.settings.inTangents,t),Gu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Co(this.settings)&&(Wu(this.settings.inTangents,t),Wu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Dt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Dt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Dt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Dt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&jd(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Dt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Lo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let u=o*i,f=u-i,d=u+i;for(let g=0;g!==i;++g){let b=e[u+g];if(b!==e[f+g]||b!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Co(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Gu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Wu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}tn.prototype.ValueTypeName="";tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=Go;var xs=class extends tn{constructor(t,e,i){super(t,e,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=jr;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends tn{constructor(t,e,i,n){super(t,e,i,n)}};el.prototype.ValueTypeName="color";var il=class extends tn{constructor(t,e,i,n){super(t,e,i,n)}};il.prototype.ValueTypeName="number";var nl=class extends gs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},xa=class extends tn{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends tn{constructor(t,e,i){super(t,e,i)}};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=jr;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends tn{constructor(t,e,i,n){super(t,e,i,n)}};sl.prototype.ValueTypeName="vector";var rl=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ff=new rl,al=class{constructor(t){this.manager=t!==void 0?t:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};al.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hs=class extends mi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},_a=class extends Hs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Qc=new de,Xu=new O,qu=new O,Ar=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=qi,this.map=null,this.mapPass=null,this.matrix=new de,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Xu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Qc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Qc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,l=n?n.x/r.x:0,c=n?n.y/r.y:0;t.coordinateSystem===xr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Qc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ro=new O,Io=new hn,An=new O,va=class extends mi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new de,this.projectionMatrix=new de,this.projectionMatrixInverse=new de,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ro,Io,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Io,An.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ro,Io,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Io,An.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},fs=new O,$u=new Et,Yu=new Et,Si=class extends va{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ia*2*Math.atan(Math.tan(Ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fs.x,fs.y).multiplyScalar(-t/fs.z),fs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fs.x,fs.y).multiplyScalar(-t/fs.z)}getViewSize(t,e){return this.getViewBounds(t,$u,Yu),e.subVectors(Yu,$u)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ic*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},sh=class extends Ar{constructor(){super(new Si(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=ia*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||n!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=n,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ya=class extends Hs{constructor(t,e,i=0,n=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.target=new mi,this.distance=i,this.angle=n,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new sh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},rh=class extends Ar{constructor(){super(new Si(90,1,.5,500)),this.isPointLightShadow=!0}},Vs=class extends Hs{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Gs=class extends va{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ah=class extends Ar{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends Hs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mi.DEFAULT_UP),this.updateMatrix(),this.target=new mi,this.shadow=new ah}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var dr=-90,pr=1,Cr=class extends mi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Si(dr,pr,t,e);n.layers=this.layers,this.add(n);let r=new Si(dr,pr,t,e);r.layers=this.layers,this.add(r);let a=new Si(dr,pr,t,e);a.layers=this.layers,this.add(a);let o=new Si(dr,pr,t,e);o.layers=this.layers,this.add(o);let l=new Si(dr,pr,t,e);l.layers=this.layers,this.add(l);let c=new Si(dr,pr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===cn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=b,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ol=class extends Si{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ma=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=A0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function A0(){this._document.hidden===!1&&this.reset()}var Ih="\\[\\]\\.:\\/",C0=new RegExp("["+Ih+"]","g"),Ph="[^"+Ih+"]",R0="[^"+Ih.replace("\\.","")+"]",I0=/((?:WC+[\/:])*)/.source.replace("WC",Ph),P0=/(WCOD+)?/.source.replace("WCOD",R0),L0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ph),D0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ph),N0=new RegExp("^"+I0+P0+L0+D0+"$"),U0=["material","materials","bones","map"],Po=["__proto__","constructor","prototype"],oh=class{constructor(t,e,i){let n=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(C0,"")}static parseTrackName(t){let e=N0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);U0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Po.includes(i)||Po.includes(e.objectIndex)||Po.includes(n)||Po.includes(r)){Dt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Dt("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Dt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=oh;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ag=new Float32Array(1);var Zu=new de,Sa=class{constructor(t,e,i=0,n=1/0){this.ray=new aa(t,e),this.near=i,this.far=n,this.camera=null,this.layers=new yr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Dt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zu),this}intersectObject(t,e=!0,i=[]){return lh(t,this,i,e),i.sort(Ju),i}intersectObjects(t,e=!0,i=[]){for(let n=0,r=t.length;n<r;n++)lh(t[n],this,i,e);return i.sort(Ju),i}};function Ju(s,t){return s.distance-t.distance}function lh(s,t,e,i){let n=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(n=!1),n===!0&&i===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)lh(r[a],t,e,!0)}}var ch=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};function Lh(s,t,e,i){let n=F0(i);switch(e){case bh:return s*t;case pl:return s*t/n.components*n.byteLength;case ml:return s*t/n.components*n.byteLength;case bs:return s*t*2/n.components*n.byteLength;case gl:return s*t*2/n.components*n.byteLength;case Mh:return s*t*3/n.components*n.byteLength;case Mn:return s*t*4/n.components*n.byteLength;case xl:return s*t*4/n.components*n.byteLength;case Na:case Ua:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Fa:case Oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case vl:case bl:return Math.max(s,16)*Math.max(t,8)/4;case _l:case yl:return Math.max(s,8)*Math.max(t,8)/2;case Ml:case Sl:case Tl:case El:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case wl:case Ba:case Al:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case zl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Vl:case Gl:case Wl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Xl:case ql:return Math.ceil(s/4)*Math.ceil(t/4)*8;case za:case $l:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F0(s){switch(s){case qi:case xh:return{byteLength:1,components:1};case Pr:case _h:case ri:return{byteLength:2,components:1};case fl:case dl:return{byteLength:2,components:4};case bn:case ul:case Hi:return{byteLength:4,components:1};case vh:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function sd(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function W0(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(n);let d=0;for(let g=1;g<f.length;g++){let b=f[d],m=f[g];m.start<=b.start+b.count+1?b.count=Math.max(b.count,m.start+m.count-b.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,b=f.length;g<b;g++){let m=f[g];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var X0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,$0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Y0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Z0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,sp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,rp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,pp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,mp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Sp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Up=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Fp=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Op=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Vp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Gp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Wp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,$p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,t1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,e1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,o1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,c1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,h1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,p1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,C1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,R1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,I1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,L1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,N1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,B1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,z1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,H1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,V1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,G1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,K1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,j1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Q1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,rm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,am=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,om=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,um=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,dm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_m=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ym=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,bm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Jt={alphahash_fragment:X0,alphahash_pars_fragment:q0,alphamap_fragment:$0,alphamap_pars_fragment:Y0,alphatest_fragment:Z0,alphatest_pars_fragment:J0,aomap_fragment:K0,aomap_pars_fragment:j0,batching_pars_vertex:Q0,batching_vertex:tp,begin_vertex:ep,beginnormal_vertex:ip,bsdfs:np,iridescence_fragment:sp,bumpmap_pars_fragment:rp,clipping_planes_fragment:ap,clipping_planes_pars_fragment:op,clipping_planes_pars_vertex:lp,clipping_planes_vertex:cp,color_fragment:hp,color_pars_fragment:up,color_pars_vertex:fp,color_vertex:dp,common:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:xp,emissivemap_fragment:_p,emissivemap_pars_fragment:vp,colorspace_fragment:yp,colorspace_pars_fragment:bp,envmap_fragment:Mp,envmap_common_pars_fragment:Sp,envmap_pars_fragment:wp,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Fp,envmap_vertex:Ep,fog_vertex:Ap,fog_pars_vertex:Cp,fog_fragment:Rp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Lp,lights_lambert_fragment:Dp,lights_lambert_pars_fragment:Np,lights_pars_begin:Up,lights_toon_fragment:Op,lights_toon_pars_fragment:Bp,lights_phong_fragment:zp,lights_phong_pars_fragment:kp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Gp,lights_fragment_maps:Wp,lights_fragment_end:Xp,lightprobes_pars_fragment:qp,logdepthbuf_fragment:$p,logdepthbuf_pars_fragment:Yp,logdepthbuf_pars_vertex:Zp,logdepthbuf_vertex:Jp,map_fragment:Kp,map_pars_fragment:jp,map_particle_fragment:Qp,map_particle_pars_fragment:t1,metalnessmap_fragment:e1,metalnessmap_pars_fragment:i1,morphinstance_vertex:n1,morphcolor_vertex:s1,morphnormal_vertex:r1,morphtarget_pars_vertex:a1,morphtarget_vertex:o1,normal_fragment_begin:l1,normal_fragment_maps:c1,normal_pars_fragment:h1,normal_pars_vertex:u1,normal_vertex:f1,normalmap_pars_fragment:d1,clearcoat_normal_fragment_begin:p1,clearcoat_normal_fragment_maps:m1,clearcoat_pars_fragment:g1,iridescence_pars_fragment:x1,opaque_fragment:_1,packing:v1,premultiplied_alpha_fragment:y1,project_vertex:b1,dithering_fragment:M1,dithering_pars_fragment:S1,roughnessmap_fragment:w1,roughnessmap_pars_fragment:T1,shadowmap_pars_fragment:E1,shadowmap_pars_vertex:A1,shadowmap_vertex:C1,shadowmask_pars_fragment:R1,skinbase_vertex:I1,skinning_pars_vertex:P1,skinning_vertex:L1,skinnormal_vertex:D1,specularmap_fragment:N1,specularmap_pars_fragment:U1,tonemapping_fragment:F1,tonemapping_pars_fragment:O1,transmission_fragment:B1,transmission_pars_fragment:z1,uv_pars_fragment:k1,uv_pars_vertex:H1,uv_vertex:V1,worldpos_vertex:G1,background_vert:W1,background_frag:X1,backgroundCube_vert:q1,backgroundCube_frag:$1,cube_vert:Y1,cube_frag:Z1,depth_vert:J1,depth_frag:K1,distance_vert:j1,distance_frag:Q1,equirect_vert:tm,equirect_frag:em,linedashed_vert:im,linedashed_frag:nm,meshbasic_vert:sm,meshbasic_frag:rm,meshlambert_vert:am,meshlambert_frag:om,meshmatcap_vert:lm,meshmatcap_frag:cm,meshnormal_vert:hm,meshnormal_frag:um,meshphong_vert:fm,meshphong_frag:dm,meshphysical_vert:pm,meshphysical_frag:mm,meshtoon_vert:gm,meshtoon_frag:xm,points_vert:_m,points_frag:vm,shadow_vert:ym,shadow_frag:bm,sprite_vert:Mm,sprite_frag:Sm},Wa=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new la(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new ki(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:si,blending:Qn});r.uniforms.tEquirect.value=e;let a=new jt(n,r),o=e.minFilter;return e.minFilter===qs&&(e.minFilter=Bi),new Cr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Cr(1,10,null),this._boxMesh=new jt(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ts||t.mapping===ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Of(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jl(s,t,e){return new Wa(s,{minFilter:qs,generateMipmaps:t,type:ri,colorSpace:Qr,depthBuffer:e})}function Nr(s,t,e){return new Ke({name:s,uniforms:t,vertexShader:Jt.cube_vert,fragmentShader:e,side:si,blending:Qn,depthTest:!1,depthWrite:!1})}function Of(s){return Nr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Bf(s){return Nr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var wm=256,zf=256,Tm=512,Uh=class{constructor(t){this._cubeMapGenerator=new Kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(Yl(6/r),16),wm),o=Math.min(2*a,zf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=jl(a,!1,!1),i.texture.minFilter=Bi);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Em());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===ts||t.mapping===ys?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Yl(n),zf),Tm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Em(){return Nr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var mt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},zn={basic:{uniforms:Di([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Di([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Di([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Di([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Di([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Di([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Di([mt.points,mt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Di([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Di([mt.common,mt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Di([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Di([mt.sprite,mt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distance:{uniforms:Di([mt.common,mt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distance_vert,fragmentShader:Jt.distance_frag},shadow:{uniforms:Di([mt.lights,mt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};zn.physical={uniforms:Di([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Zl={r:0,b:0,g:0},Am=new de,rd=new Ht;rd.set(-1,0,0,0,1,0,0,0,1);function Cm(s,t,e,i,n,r){let a=new Rt(0),o=n===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function b(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let x=M.mapping;(x===ts||x===ys||x===La||x===Da)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(E):M=t.get(M)}return M}function m(E){let M=E.background,x=d.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(E,x));let T=E.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==T){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Uh(s)),x.renderTarget=g.fromTexture(M,T,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function p(E){let M=!1,x=b(E);x===null?_(a,o):x&&x.isColor&&(_(x,1),M=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(E,M){let x=b(M);x&&x.isCubeTexture?(c===void 0&&(c=new jt(new ki(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Ys(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,P,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Am.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rd),c.material.toneMapped=te.getTransfer(x.colorSpace)!==ge,(h!==x||u!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new jt(new Nn(2,2),new Ke({name:"BackgroundMaterial",uniforms:Ys(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=te.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=s.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function _(E,M){E.getRGB(Zl,Rh(s)),e.buffers.color.setClear(Zl.r,Zl.g,Zl.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),o=M,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,_(a,o)},render:p,addToRenderList:v,dispose:y}}function Rm(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function o(C,D,L,U,k){let q=!1,V=u(C,U,L,D);r!==V&&(r=V,c(r.object)),q=d(C,U,L,k),q&&g(C,U,L,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,y(C,D,L,U),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return s.createVertexArray()}function c(C){return s.bindVertexArray(C)}function h(C){return s.deleteVertexArray(C)}function u(C,D,L,U){let k=U.wireframe===!0,q=i[D.id];q===void 0&&(q={},i[D.id]=q);let V=C.isInstancedMesh===!0?C.id:0,K=q[V];K===void 0&&(K={},q[V]=K);let W=K[L.id];W===void 0&&(W={},K[L.id]=W);let j=W[k];return j===void 0&&(j=f(l()),W[k]=j),j}function f(C){let D=[],L=[],U=[];for(let k=0;k<e;k++)D[k]=0,L[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:U,object:C,attributes:{},index:null}}function d(C,D,L,U){let k=r.attributes,q=D.attributes,V=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let vt=k[W],yt=q[W];if(yt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(yt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(yt=C.instanceColor)),vt===void 0||vt.attribute!==yt||yt&&vt.data!==yt.data)return!0;V++}return r.attributesNum!==V||r.index!==U}function g(C,D,L,U){let k={},q=D.attributes,V=0,K=L.getAttributes();for(let W in K)if(K[W].location>=0){let vt=q[W];vt===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(vt=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(vt=C.instanceColor));let yt={};yt.attribute=vt,vt&&vt.data&&(yt.data=vt.data),k[W]=yt,V++}r.attributes=k,r.attributesNum=V,r.index=U}function b(){let C=r.newAttributes;for(let D=0,L=C.length;D<L;D++)C[D]=0}function m(C){p(C,0)}function p(C,D){let L=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;L[C]=1,U[C]===0&&(s.enableVertexAttribArray(C),U[C]=1),k[C]!==D&&(s.vertexAttribDivisor(C,D),k[C]=D)}function v(){let C=r.newAttributes,D=r.enabledAttributes;for(let L=0,U=D.length;L<U;L++)D[L]!==C[L]&&(s.disableVertexAttribArray(L),D[L]=0)}function _(C,D,L,U,k,q,V){V===!0?s.vertexAttribIPointer(C,D,L,k,q):s.vertexAttribPointer(C,D,L,U,k,q)}function y(C,D,L,U){b();let k=U.attributes,q=L.getAttributes(),V=D.defaultAttributeValues;for(let K in q){let W=q[K];if(W.location>=0){let j=k[K];if(j===void 0&&(K==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),K==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){let vt=j.normalized,yt=j.itemSize,ie=t.get(j);if(ie===void 0)continue;let Z=ie.buffer,gt=ie.type,Mt=ie.bytesPerElement,Lt=gt===s.INT||gt===s.UNSIGNED_INT||j.gpuType===ul;if(j.isInterleavedBufferAttribute){let xt=j.data,Wt=xt.isInterleavedBuffer===!0?xt.stride:xt.itemSize,Ye=j.offset;if(xt.isInstancedInterleavedBuffer||xt.isInstancedBufferAttribute){for(let Nt=0;Nt<W.locationSize;Nt++)p(W.location+Nt,xt.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Nt=0;Nt<W.locationSize;Nt++)m(W.location+Nt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let Nt=0;Nt<W.locationSize;Nt++)_(W.location+Nt,yt/W.locationSize,gt,vt,Wt*Mt,(Ye+yt/W.locationSize*Nt)*Mt,Lt)}else{if(j.isInstancedBufferAttribute){for(let xt=0;xt<W.locationSize;xt++)p(W.location+xt,j.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let xt=0;xt<W.locationSize;xt++)m(W.location+xt);s.bindBuffer(s.ARRAY_BUFFER,Z);for(let xt=0;xt<W.locationSize;xt++)_(W.location+xt,yt/W.locationSize,gt,vt,yt*Mt,yt/W.locationSize*xt*Mt,Lt)}}else if(V!==void 0){let vt=V[K];if(vt!==void 0)switch(vt.length){case 2:s.vertexAttrib2fv(W.location,vt);break;case 3:s.vertexAttrib3fv(W.location,vt);break;case 4:s.vertexAttrib4fv(W.location,vt);break;default:s.vertexAttrib1fv(W.location,vt)}}}}v()}function E(){P();for(let C in i){let D=i[C];for(let L in D){let U=D[L];for(let k in U){let q=U[k];for(let V in q)h(q[V].object),delete q[V];delete U[k]}}delete i[C]}}function M(C){if(i[C.id]===void 0)return;let D=i[C.id];for(let L in D){let U=D[L];for(let k in U){let q=U[k];for(let V in q)h(q[V].object),delete q[V];delete U[k]}}delete i[C.id]}function x(C){for(let D in i){let L=i[D];for(let U in L){let k=L[U];if(k[C.id]===void 0)continue;let q=k[C.id];for(let V in q)h(q[V].object),delete q[V];delete k[C.id]}}}function T(C){for(let D in i){let L=i[D],U=C.isInstancedMesh===!0?C.id:0,k=L[U];if(k!==void 0){for(let q in k){let V=k[q];for(let K in V)h(V[K].object),delete V[K];delete k[q]}delete L[U],Object.keys(L).length===0&&delete i[D]}}}function P(){R(),a=!0,r!==n&&(r=n,c(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:b,enableAttribute:m,disableUnusedAttributes:v}}function Im(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pm(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==Mn&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==qi&&x!==Hi&&!T&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:b,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:_,maxFragmentUniforms:y,maxSamples:E,samples:M}}function Lm(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Qi,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||n;return n=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,b=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,_=v*4,y=p.clippingState||null;l.value=y,y=h(g,f,_,d);for(let E=0;E!==_;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){let b=u!==null?u.length:0,m=null;if(b!==0){if(m=l.value,g!==!0||m===null){let p=d+b*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=d;_!==b;++_,y+=4)a.copy(u[_]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=b,t.numIntersection=0,m}}var kf=256,Dm=3,Nm=20,ad=256,od=16,Um=3,Fm=new O,Om=new Rt,Dr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Fm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,b=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(t.background=l.getClearColor(Om));let m=new Cr(i,n,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,t.background=b,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kf,Yl(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===ys?this._setSize(t.image.length===0?kf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=jl(t,!1,!1),i=Math.log2(t)-Dm;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bm(),this._integrationMaterial=zm());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/od);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-Um)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ad*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=km());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Bm(){return Nr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function zm(){return Nr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:od}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function km(){return Nr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Hm(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===La||d===Da)if(t.has(f)){let g=t.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let b=new Wa(g.height);return b.fromEquirectangularTexture(s,f),t.set(f,b),f.addEventListener("dispose",c),o(b.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===La||d===Da,b=d===ts||d===ys;if(g||b){let m=e.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new Dr(s)),m=g?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return g&&v&&v.height>0||b&&v&&l(v)?(i===null&&(i=new Dr(s)),m=g?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===La?f.mapping=ts:d===Da&&(f.mapping=ys),f}function l(f){let d=0,g=6;for(let b=0;b<g;b++)f[b]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Vm(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Rn("WebGLRenderer: "+i+" extension not supported."),n}}}function Gm(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(g=>delete n[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete n[g.id],a.unregister(g);let b=r.get(g);b&&(t.remove(b),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,b){return n[b.id]!==void 0||(b.addEventListener("dispose",o),n[b.id]=new WeakRef(b),a.register(b,b.id,b),e.memory.geometries++),b}function h(g){let b=g.attributes;for(let m in b)t.update(b[m],s.ARRAY_BUFFER)}function u(g){let b=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=b!==null?b.count:m.count-1,_=m.count>=65535?Sr:Mr,y=new _(Math.ceil(v/3)*6,1),E=y.array;if(b!==null){let x=b.array;p=b.version;for(let T=0,P=0;T<v;T+=3){let R=x[T+0],C=x[T+1],D=x[T+2];E[P++]=R,E[P++]=C,E[P++]=C,E[P++]=D,E[P++]=D,E[P++]=R}}else{p=m.version;for(let x=0,T=0;x<v;x+=3){let P=x+0,R=x+1,C=x+2;E[T++]=P,E[T++]=R,E[T++]=R,E[T++]=C,E[T++]=C,E[T++]=P}}y.version=p;let M=r.get(g);M&&t.remove(M),r.set(g,y)}function f(g){let b=r.get(g);if(b){let m=g.index;m!==null&&b.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in n){let b=n[g].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Wm(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){s.drawElements(i,f,r,u*a),e.update(f,i,1)}function c(u,f,d){d!==0&&(s.drawElementsInstanced(i,f,r,u*a,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let b=0;for(let m=0;m<d;m++)b+=f[m];e.update(b,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Xm(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Dt("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function qm(s,t,e){let i=new WeakMap,n=new Te;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let P=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),b===!0&&(_=3);let y=o.attributes.position.count*_,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*E*4*u),x=new na(M,y,E,u);x.type=Hi,x.needsUpdate=!0;let T=_*4;for(let R=0;R<u;R++){let C=m[R],D=p[R],L=v[R],U=y*E*4*R;for(let k=0;k<C.count;k++){let q=k*T;d===!0&&(n.fromBufferAttribute(C,k),M[U+q+0]=n.x,M[U+q+1]=n.y,M[U+q+2]=n.z,M[U+q+3]=0),g===!0&&(n.fromBufferAttribute(D,k),M[U+q+4]=n.x,M[U+q+5]=n.y,M[U+q+6]=n.z,M[U+q+7]=0),b===!0&&(n.fromBufferAttribute(L,k),M[U+q+8]=n.x,M[U+q+9]=n.y,M[U+q+10]=n.z,M[U+q+11]=L.itemSize===4?n.w:1)}}f={count:u,texture:x,size:new Et(y,E)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let b=0;b<c.length;b++)d+=c[b];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function $m(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Ym={[Ea]:"LINEAR_TONE_MAPPING",[Aa]:"REINHARD_TONE_MAPPING",[Ca]:"CINEON_TONE_MAPPING",[Ra]:"ACES_FILMIC_TONE_MAPPING",[Pa]:"AGX_TONE_MAPPING",[Xs]:"NEUTRAL_TONE_MAPPING",[Ia]:"CUSTOM_TONE_MAPPING"};function Zm(s,t,e,i,n,r){let a=new Xe(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ii;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let u=new Er({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new jt(h,u),d=new Gs(-1,1,1,-1,0,1),g=null,b=null,m=!1,p,v=null,_=[],y=!1,E=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let T=0;T<_.length;T++){let P=_[T];P.setSize&&P.setSize(M,x)}},this.setEffects=function(M){_=M,y=_.length>0&&_[0].isRenderPass===!0;let x=a.width,T=a.height;_.length>0&&o===null&&(o=new Xe(x,T,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new Xe(x,T,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let P=n===!0&&_.some(R=>R.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new jn(x,T),r===!0&&(c.format=On,c.type=$s)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let R=0;R<_.length;R++){let C=_[R];C.setSize&&C.setSize(x,T),P&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===Fn&&_.length===0)return!1;if(v=x,x!==null){let T=x.width,P=x.height;(a.width!==T||a.height!==P)&&this.setSize(T,P)}return y===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=Fn,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=p,m=!0;let x=performance.now(),T=(x-E)/1e3;E=x;let P=a,R=o;for(let C=0;C<_.length;C++){let D=_[C];D.enabled!==!1&&(D.render(M,R,P,T),D.needsSwap!==!1&&(P=R,R=R===o?l:o))}if(g!==M.outputColorSpace||b!==M.toneMapping){g=M.outputColorSpace,b=M.toneMapping,u.defines={},te.getTransfer(g)===ge&&(u.defines.SRGB_TRANSFER="");let C=Ym[b];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(v),M.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ld=new zi,cd=new jn(1,1),hd=new ha(1),ud=new na,fd=new qo,dd=new la,Hf=[],Vf=[],Gf=new Float32Array(16),Wf=new Float32Array(9),Xf=new Float32Array(4);function Ur(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Hf[n];if(r===void 0&&(r=new Float32Array(n),Hf[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ai(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function oi(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function tc(s,t){let e=Vf[t];e===void 0&&(e=new Int32Array(t),Vf[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function Jm(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Km(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;s.uniform2fv(this.addr,t),oi(e,t)}}function jm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ai(e,t))return;s.uniform3fv(this.addr,t),oi(e,t)}}function Qm(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;s.uniform4fv(this.addr,t),oi(e,t)}}function t2(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ai(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),oi(e,t)}else{if(ai(e,i))return;Xf.set(i),s.uniformMatrix2fv(this.addr,!1,Xf),oi(e,i)}}function e2(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ai(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),oi(e,t)}else{if(ai(e,i))return;Wf.set(i),s.uniformMatrix3fv(this.addr,!1,Wf),oi(e,i)}}function i2(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ai(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),oi(e,t)}else{if(ai(e,i))return;Gf.set(i),s.uniformMatrix4fv(this.addr,!1,Gf),oi(e,i)}}function n2(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function s2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;s.uniform2iv(this.addr,t),oi(e,t)}}function r2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ai(e,t))return;s.uniform3iv(this.addr,t),oi(e,t)}}function a2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;s.uniform4iv(this.addr,t),oi(e,t)}}function o2(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function l2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ai(e,t))return;s.uniform2uiv(this.addr,t),oi(e,t)}}function c2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ai(e,t))return;s.uniform3uiv(this.addr,t),oi(e,t)}}function h2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ai(e,t))return;s.uniform4uiv(this.addr,t),oi(e,t)}}function ec(s){return s.version===0&&(s.compareFunction=Th,s.needsUpdate=!0),s}function u2(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=ec(cd):r=ld,e.setTexture2D(t||r,n)}function f2(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||fd,n)}function d2(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=ec(hd):r=dd,e.setTextureCube(t||r,n)}function p2(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||ud,n)}function m2(s){switch(s){case 5126:return Jm;case 35664:return Km;case 35665:return jm;case 35666:return Qm;case 35674:return t2;case 35675:return e2;case 35676:return i2;case 5124:case 35670:return n2;case 35667:case 35671:return s2;case 35668:case 35672:return r2;case 35669:case 35673:return a2;case 5125:return o2;case 36294:return l2;case 36295:return c2;case 36296:return h2;case 35678:case 36198:case 36298:case 36306:case 35682:return u2;case 35679:case 36299:case 36307:return f2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return p2}}function g2(s,t){s.uniform1fv(this.addr,t)}function x2(s,t){let e=Ur(t,this.size,2);s.uniform2fv(this.addr,e)}function _2(s,t){let e=Ur(t,this.size,3);s.uniform3fv(this.addr,e)}function v2(s,t){let e=Ur(t,this.size,4);s.uniform4fv(this.addr,e)}function y2(s,t){let e=Ur(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function b2(s,t){let e=Ur(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function M2(s,t){let e=Ur(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function S2(s,t){s.uniform1iv(this.addr,t)}function w2(s,t){s.uniform2iv(this.addr,t)}function T2(s,t){s.uniform3iv(this.addr,t)}function E2(s,t){s.uniform4iv(this.addr,t)}function A2(s,t){s.uniform1uiv(this.addr,t)}function C2(s,t){s.uniform2uiv(this.addr,t)}function R2(s,t){s.uniform3uiv(this.addr,t)}function I2(s,t){s.uniform4uiv(this.addr,t)}function P2(s,t,e){let i=this.cache,n=t.length,r=tc(e,n);ai(i,r)||(s.uniform1iv(this.addr,r),oi(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=ec(cd):a=ld;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function L2(s,t,e){let i=this.cache,n=t.length,r=tc(e,n);ai(i,r)||(s.uniform1iv(this.addr,r),oi(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||fd,r[a])}function D2(s,t,e){let i=this.cache,n=t.length,r=tc(e,n);ai(i,r)||(s.uniform1iv(this.addr,r),oi(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=ec(hd):a=dd;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function N2(s,t,e){let i=this.cache,n=t.length,r=tc(e,n);ai(i,r)||(s.uniform1iv(this.addr,r),oi(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||ud,r[a])}function U2(s){switch(s){case 5126:return g2;case 35664:return x2;case 35665:return _2;case 35666:return v2;case 35674:return y2;case 35675:return b2;case 35676:return M2;case 5124:case 35670:return S2;case 35667:case 35671:return w2;case 35668:case 35672:return T2;case 35669:case 35673:return E2;case 5125:return A2;case 36294:return C2;case 36295:return R2;case 36296:return I2;case 35678:case 36198:case 36298:case 36306:case 35682:return P2;case 35679:case 36299:case 36307:return L2;case 35680:case 36300:case 36308:case 36293:return D2;case 36289:case 36303:case 36311:case 36292:return N2}}var Fh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=m2(e.type)}},Oh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U2(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function qf(s,t){s.seq.push(t),s.map[t.id]=t}function F2(s,t,e){let i=s.name,n=i.length;for(Dh.lastIndex=0;;){let r=Dh.exec(i),a=Dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){qf(e,c===void 0?new Fh(o,s,t):new Oh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Bh(o),qf(e,u)),e=u}}}var Lr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);F2(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function $f(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var O2=37297,B2=0;function z2(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Yf=new Ht;function k2(s){te._getMatrix(Yf,te.workingColorSpace,s);let t=`mat3( ${Yf.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case ta:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Zf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+z2(s.getShaderSource(t),o)}else return r}function H2(s,t){let e=k2(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V2={[Ea]:"Linear",[Aa]:"Reinhard",[Ca]:"Cineon",[Ra]:"ACESFilmic",[Pa]:"AgX",[Xs]:"Neutral",[Ia]:"Custom"};function G2(s,t){let e=V2[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Jl=new O;function W2(){te.getLuminanceCoefficients(Jl);let s=Jl.x.toFixed(4),t=Jl.y.toFixed(4),e=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X2(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function q2(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $2(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Ga(s){return s!==""}function Jf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Kf(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Y2=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(s){return s.replace(Y2,Z2)}function Z2(s,t){let e=Jt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zh(e)}var J2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jf(s){return s.replace(J2,K2)}function K2(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Qf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var j2={[wa]:"SHADOWMAP_TYPE_PCF",[Rr]:"SHADOWMAP_TYPE_VSM"};function Q2(s){return j2[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var t3={[ys]:"ENVMAP_MODE_REFRACTION"};function e3(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":t3[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var i3={[cl]:"ENVMAP_BLENDING_MULTIPLY",[_f]:"ENVMAP_BLENDING_MIX",[vf]:"ENVMAP_BLENDING_ADD"};function n3(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":i3[s.combine]||"ENVMAP_BLENDING_NONE"}function s3(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Q2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=e3(e),u=n3(e),f=X2(e),d=q2(r),g=n.createProgram(),b,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ga).join(`
`),b.length>0&&(b+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ga).join(`
`),m.length>0&&(m+=`
`)):(b=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),m=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fn?"#define TONE_MAPPING":"",e.toneMapping!==Fn?Jt.tonemapping_pars_fragment:"",e.toneMapping!==Fn?G2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,H2("linearToOutputTexel",e.outputColorSpace),W2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ga).join(`
`)),a=zh(a),a=Jf(a,e),a=Kf(a,e),o=zh(o),o=Jf(o,e),o=Kf(o,e),a=jf(a),o=jf(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,b=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,m=["#define varying in",e.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+b+a,_=p+m+o,y=$f(n,n.VERTEX_SHADER,v),E=$f(n,n.FRAGMENT_SHADER,_);n.attachShader(g,y),n.attachShader(g,E),e.index0AttributeName!==void 0?n.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function M(R){if(s.debug.checkShaderErrors){let C=n.getProgramInfoLog(g)||"",D=n.getShaderInfoLog(y)||"",L=n.getShaderInfoLog(E)||"",U=C.trim(),k=D.trim(),q=L.trim(),V=!0,K=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,g,y,E);else{let W=Zf(n,y,"vertex"),j=Zf(n,E,"fragment");Dt("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+W+`
`+j)}else U!==""?Bt("WebGLProgram: Program Info Log:",U):(k===""||q==="")&&(K=!1);K&&(R.diagnostics={runnable:V,programLog:U,vertexShader:{log:k,prefix:b},fragmentShader:{log:q,prefix:m}})}n.deleteShader(y),n.deleteShader(E),x=new Lr(n,g),T=$2(n,g)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(g,O2)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B2++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=E,this}var r3=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Hh(t),e.set(t,i)),i}},Hh=class{constructor(t){this.id=r3++,this.code=t,this.usedTimes=0}};function a3(s){return s===bs||s===Ba||s===za}function o3(s,t,e,i,n,r){let a=new yr,o=new kh,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,T,P,R,C,D){let L=R.fog,U=C.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||k,q),K=f[x.type],W=i.precision;x.precision!==null&&(W=i.getMaxPrecision(x.precision),W!==x.precision&&Bt("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let j=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,vt=j!==void 0?j.length:0,yt=0;U.morphAttributes.position!==void 0&&(yt=1),U.morphAttributes.normal!==void 0&&(yt=2),U.morphAttributes.color!==void 0&&(yt=3);let ie,Z,gt,Mt;if(K){let pt=zn[K];ie=pt.vertexShader,Z=pt.fragmentShader}else{ie=x.vertexShader,Z=x.fragmentShader;let pt=o.getVertexShaderStage(x),Yt=o.getFragmentShaderStage(x);o.update(x,pt,Yt),gt=pt.id,Mt=Yt.id}let Lt=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Wt=C.isInstancedMesh===!0,Ye=C.isBatchedMesh===!0,Nt=!!x.map,ve=!!x.matcap,Ne=!!V,re=Ne&&V.isPMREMTexture===!0,vi=!!x.aoMap,ze=!!x.lightMap,sn=!!x.bumpMap&&x.wireframe===!1,Ue=!!x.normalMap,pn=!!x.displacementMap,yi=!!x.emissiveMap,Zi=!!x.metalnessMap,rn=!!x.roughnessMap,an=x.anisotropy>0,F=x.clearcoat>0,on=x.diffuseRoughness>0,Fe=x.dispersion>0,Oe=x.retroreflectivity>0,lt=x.iridescence>0,ti=x.sheen>0,Ut=x.transmission>0,Gt=an&&!!x.anisotropyMap,A=F&&!!x.clearcoatMap,S=F&&!!x.clearcoatNormalMap,B=F&&!!x.clearcoatRoughnessMap,tt=on&&!!x.diffuseRoughnessMap,J=lt&&!!x.iridescenceMap,rt=lt&&!!x.iridescenceThicknessMap,ct=ti&&!!x.sheenColorMap,$=ti&&!!x.sheenRoughnessMap,Y=!!x.specularMap,ot=!!x.specularColorMap,bt=!!x.specularIntensityMap,I=Ut&&!!x.transmissionMap,X=Ut&&!!x.thicknessMap,et=!!x.gradientMap,st=!!x.alphaMap,ft=x.alphaTest>0,dt=!!x.alphaHash,Ft=!!x.extensions,it=Fn;x.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(it=s.toneMapping);let $t=re?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,At={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:ie,fragmentShader:Z,defines:x.defines,customVertexShaderID:gt,customFragmentShaderID:Mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Ye,batchingColor:Ye&&C._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&C.instanceColor!==null,instancingMorph:Wt&&C.morphTexture!==null,outputColorSpace:Lt===null?s.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Nt,matcap:ve,envMap:Ne,envMapMode:Ne&&V.mapping,envMapPMREM:re,envMapMaxLod:re?$t.length-1:null,envMapSize:re?$t[0].width:null,aoMap:vi,lightMap:ze,bumpMap:sn,normalMap:Ue,displacementMap:pn,emissiveMap:yi,normalMapObjectSpace:Ue&&x.normalMapType===Mf,normalMapTangentSpace:Ue&&x.normalMapType===ka,packedNormalMap:Ue&&x.normalMapType===ka&&a3(x.normalMap.format),metalnessMap:Zi,roughnessMap:rn,anisotropy:an,anisotropyMap:Gt,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:B,diffuseRoughness:on,diffuseRoughnessMap:tt,dispersion:Fe,retroreflection:Oe,iridescence:lt,iridescenceMap:J,iridescenceThicknessMap:rt,sheen:ti,sheenColorMap:ct,sheenRoughnessMap:$,specularMap:Y,specularColorMap:ot,specularIntensityMap:bt,transmission:Ut,transmissionMap:I,thicknessMap:X,gradientMap:et,opaque:x.transparent===!1&&x.blending===Ir&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:ft,alphaHash:dt,combine:x.combine,mapUv:Nt&&d(x.map.channel),aoMapUv:vi&&d(x.aoMap.channel),lightMapUv:ze&&d(x.lightMap.channel),bumpMapUv:sn&&d(x.bumpMap.channel),normalMapUv:Ue&&d(x.normalMap.channel),displacementMapUv:pn&&d(x.displacementMap.channel),emissiveMapUv:yi&&d(x.emissiveMap.channel),metalnessMapUv:Zi&&d(x.metalnessMap.channel),roughnessMapUv:rn&&d(x.roughnessMap.channel),anisotropyMapUv:Gt&&d(x.anisotropyMap.channel),clearcoatMapUv:A&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(x.sheenRoughnessMap.channel),specularMapUv:Y&&d(x.specularMap.channel),specularColorMapUv:ot&&d(x.specularColorMap.channel),specularIntensityMapUv:bt&&d(x.specularIntensityMap.channel),transmissionMapUv:I&&d(x.transmissionMap.channel),thicknessMapUv:X&&d(x.thicknessMap.channel),alphaMapUv:st&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ue||an),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Nt||st),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&Ue===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:xt,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:yt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Nt&&x.map.isVideoTexture===!0&&te.getTransfer(x.map.colorSpace)===ge,decodeVideoTextureEmissive:yi&&x.emissiveMap.isVideoTexture===!0&&te.getTransfer(x.emissiveMap.colorSpace)===ge,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Un,flipSided:x.side===si,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ft&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&x.extensions.multiDraw===!0||Ye)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function b(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)T.push(P),T.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(m(T,x),p(T,x)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let T=f[x.type],P;if(T){let R=zn[T];P=is.clone(R.uniforms)}else P=x.uniforms;return P}function _(x,T){let P=h.get(T);return P!==void 0?++P.usedTimes:(P=new s3(s,T,x,n),c.push(P),h.set(T,P)),P}function y(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:b,getUniforms:v,acquireProgram:_,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:M}}function l3(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function c3(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function td(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ed(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,b,m,p){let v=s[t];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:b,renderOrder:f.renderOrder,z:m,group:p},s[t]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=a(f),v.groupOrder=b,v.renderOrder=f.renderOrder,v.z=m,v.group=p),t++,v}function l(f,d,g,b,m,p,v){v.reversedDepth===!0&&(m=-m);let _=o(f,d,g,b,m,p);g.transmission>0?i.push(_):g.transparent===!0?n.push(_):e.push(_)}function c(f,d,g,b,m,p){let v=o(f,d,g,b,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?n.unshift(v):e.unshift(v)}function h(f,d){e.length>1&&e.sort(f||c3),i.length>1&&i.sort(d||td),n.length>1&&n.sort(d||td)}function u(){for(let f=t,d=s.length;f<d;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:u,sort:h}}function h3(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new ed,s.set(i,[a])):n>=r.length?(a=new ed,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function u3(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Rt};break;case"SpotLight":e={position:new O,direction:new O,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new O,halfWidth:new O,halfHeight:new O};break}return s[t.id]=e,e}}}function f3(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var d3=0;function p3(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function m3(s){let t=new u3,e=f3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new O,r=new de,a=new de;function o(c){let h=0,u=0,f=0,d=0,g=0,b=0,m=0,p=0,v=0,_=0,y=0,E=0,M=0,x=0,T=0,P=0;c.sort(p3);for(let C=0,D=c.length;C<D;C++){let L=c[C],U=L.color,k=L.intensity,q=L.distance,V=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===bs?V=L.shadow.map.texture:V=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=U.r*k,u+=U.g*k,f+=U.b*k;else if(L.isSunLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[g]=j,i.sunShadowMap[g]=V;let vt=W.getViewportCount();for(let yt=0;yt<vt;yt++)i.sunShadowMatrix[b+yt]=W.getMatrix(yt),i.sunShadowCascade[b+yt]=W._cascadeData[yt];b+=vt,g++}i.sun[d]=K,d++}else if(L.isDirectionalLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=L.shadow.matrix,E++}i.directional[m]=K,m++}else if(L.isSpotLight){let K=t.get(L);K.position.setFromMatrixPosition(L.matrixWorld),K.color.copy(U).multiplyScalar(k),K.distance=q,K.coneCos=Math.cos(L.angle),K.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),K.decay=L.decay,i.spot[v]=K;let W=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,W.updateMatrices(L),L.castShadow&&P++),i.spotLightMatrix[v]=W.matrix,L.castShadow){let j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,i.spotShadow[v]=j,i.spotShadowMap[v]=V,x++}v++}else if(L.isRectAreaLight){let K=t.get(L);K.color.copy(U).multiplyScalar(k),K.halfWidth.set(L.width*.5,0,0),K.halfHeight.set(0,L.height*.5,0),i.rectArea[_]=K,_++}else if(L.isPointLight){let K=t.get(L);if(K.color.copy(L.color).multiplyScalar(L.intensity),K.distance=L.distance,K.decay=L.decay,L.castShadow){let W=L.shadow,j=e.get(L);j.shadowIntensity=W.intensity,j.shadowBias=W.bias,j.shadowNormalBias=W.normalBias,j.shadowRadius=W.radius,j.shadowMapSize=W.mapSize,j.shadowCameraNear=W.camera.near,j.shadowCameraFar=W.camera.far,i.pointShadow[p]=j,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=L.shadow.matrix,M++}i.point[p]=K,p++}else if(L.isHemisphereLight){let K=t.get(L);K.skyColor.copy(L.color).multiplyScalar(k),K.groundColor.copy(L.groundColor).multiplyScalar(k),i.hemi[y]=K,y++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let R=i.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==p||R.spotLength!==v||R.rectAreaLength!==_||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==x||R.numSpotMaps!==T)&&(i.sun.length=d,i.directional.length=m,i.spot.length=v,i.rectArea.length=_,i.point.length=p,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,R.sunLength=d,R.directionalLength=m,R.pointLength=p,R.spotLength=v,R.rectAreaLength=_,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=x,R.numSpotMaps=T,i.version=d3++)}function l(c,h){let u=0,f=0,d=0,g=0,b=0,m=0,p=h.matrixWorldInverse;for(let v=0,_=c.length;v<_;v++){let y=c[v];if(y.isSunLight){let E=i.sun[u];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),u++}else if(y.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(p),f++}else if(y.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(n),E.direction.transformDirection(p),g++}else if(y.isRectAreaLight){let E=i.rectArea[b];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(y.isPointLight){let E=i.point[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function id(s){let t=new m3(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function g3(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new id(s),t.set(n,[o])):r>=a.length?(o=new id(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var x3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,v3=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],y3=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],nd=new de,Va=new O,Nh=new O;function b3(s,t,e){let i=new ps,n=new Et,r=new Et,a=new Te,o=new Zo,l=new Jo,c={},h=e.maxTextureSize,u={[vs]:si,[si]:vs,[Un]:Un},f=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:x3,fragmentShader:_3}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ii;g.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new jt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let p=this.type;this.render=function(M,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===ll&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wa);let P=s.getRenderTarget(),R=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Qn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let L=p!==this.type;L&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=M.length;U<k;U++){let q=M[U],V=q.shadow;if(V===void 0){Bt("WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;n.copy(V.mapSize);let K=V.getFrameExtents();n.multiply(K),r.copy(V.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/K.x),n.x=r.x*K.x,V.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/K.y),n.y=r.y*K.y,V.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(V.camera._reversedDepth=W,V.map===null||L===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===Rr){if(q.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Xe(n.x,n.y,{format:bs,type:ri,minFilter:Bi,magFilter:Bi,generateMipmaps:!1}),V.map.texture.name=q.name+".shadowMap",V.map.depthTexture=new jn(n.x,n.y,Hi),V.map.depthTexture.name=q.name+".shadowMapDepth",V.map.depthTexture.format=In,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Be,V.map.depthTexture.magFilter=Be}else q.isPointLight?(V.map=new Wa(n.x),V.map.depthTexture=new ha(n.x,bn)):(V.map=new Xe(n.x,n.y),V.map.depthTexture=new jn(n.x,n.y,bn)),V.map.depthTexture.name=q.name+".shadowMap",V.map.depthTexture.format=In,this.type===wa?(V.map.depthTexture.compareFunction=W?wh:Sh,V.map.depthTexture.minFilter=Bi,V.map.depthTexture.magFilter=Bi):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Be,V.map.depthTexture.magFilter=Be);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==n.x||V.map.height!==n.y)&&V.map.setSize(n.x,n.y);let j=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();q.isPointLight!==!0&&V.updateMatrices(q,T);let vt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let yt=0;yt<j;yt++){let ie=V.getCamera(yt);if(q.isPointLight){let Z=V.camera,gt=V.matrix,Mt=q.distance||Z.far;Mt!==Z.far&&(Z.far=Mt,Z.updateProjectionMatrix()),Va.setFromMatrixPosition(q.matrixWorld),Z.position.copy(Va),Nh.copy(Z.position),Nh.add(v3[yt]),Z.up.copy(y3[yt]),Z.lookAt(Nh),Z.updateMatrixWorld(),gt.makeTranslation(-Va.x,-Va.y,-Va.z),nd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(nd,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)s.setRenderTarget(V.map,yt),s.clear();else{yt===0&&(s.setRenderTarget(V.map),s.clear());let Z=V.getViewport(yt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),D.viewport(a)}i=V.getFrustum(yt),y(x,T,ie,q,vt,this.type)}V.isPointLightShadow!==!0&&this.type===Rr&&v(V,T),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(P,R,C)};function v(M,x){let T=t.update(b);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Xe(n.x,n.y,{format:bs,type:ri}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(x,null,T,f,b,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(x,null,T,d,b,null)}function _(M,x,T,P){let R=null,C=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(C!==void 0)R=C;else if(R=T.isPointLight===!0?l:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=R.uuid,L=x.uuid,U=c[D];U===void 0&&(U={},c[D]=U);let k=U[L];k===void 0&&(k=R.clone(),U[L]=k,x.addEventListener("dispose",E)),R=k}if(R.visible=x.visible,R.wireframe=x.wireframe,P===Rr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let D=s.properties.get(R);D.light=T}return R}function y(M,x,T,P,R,C){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&C===Rr)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let U=t.update(M),k=M.material;if(Array.isArray(k)){let q=U.groups;for(let V=0,K=q.length;V<K;V++){let W=q[V],j=k[W.materialIndex];if(j&&j.visible){let vt=_(M,j,P,C);M.onBeforeShadow(s,M,x,T,U,vt,W),s.renderBufferDirect(T,null,U,vt,M,W),M.onAfterShadow(s,M,x,T,U,vt,W)}}}else if(k.visible){let q=_(M,k,P,C);M.onBeforeShadow(s,M,x,T,U,q,null),s.renderBufferDirect(T,null,U,q,M,null),M.onAfterShadow(s,M,x,T,U,q,null)}}let L=M.children;for(let U=0,k=L.length;U<k;U++)y(L[U],x,T,P,R,C)}function E(M){M.target.removeEventListener("dispose",E);for(let T in c){let P=c[T],R=M.target.uuid;R in P&&(P[R].dispose(),delete P[R])}}}function M3(s,t){function e(){let I=!1,X=new Te,et=null,st=new Te(0,0,0,0);return{setMask:function(ft){et!==ft&&!I&&(s.colorMask(ft,ft,ft,ft),et=ft)},setLocked:function(ft){I=ft},setClear:function(ft,dt,Ft,it,$t){$t===!0&&(ft*=it,dt*=it,Ft*=it),X.set(ft,dt,Ft,it),st.equals(X)===!1&&(s.clearColor(ft,dt,Ft,it),st.copy(X))},reset:function(){I=!1,et=null,st.set(-1,0,0,0)}}}function i(){let I=!1,X=!1,et=null,st=null,ft=null;return{setReversed:function(dt){if(X!==dt){let Ft=t.get("EXT_clip_control");dt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT),X=dt;let it=ft;ft=null,this.setClear(it)}},getReversed:function(){return X},setTest:function(dt){dt?xt(s.DEPTH_TEST):Wt(s.DEPTH_TEST)},setMask:function(dt){et!==dt&&!I&&(s.depthMask(dt),et=dt)},setFunc:function(dt){if(X&&(dt=Df[dt]),st!==dt){switch(dt){case No:s.depthFunc(s.NEVER);break;case Uo:s.depthFunc(s.ALWAYS);break;case Fo:s.depthFunc(s.LESS);break;case gr:s.depthFunc(s.LEQUAL);break;case Oo:s.depthFunc(s.EQUAL);break;case Bo:s.depthFunc(s.GEQUAL);break;case zo:s.depthFunc(s.GREATER);break;case ko:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}st=dt}},setLocked:function(dt){I=dt},setClear:function(dt){ft!==dt&&(ft=dt,X&&(dt=1-dt),s.clearDepth(dt))},reset:function(){I=!1,et=null,st=null,ft=null,X=!1}}}function n(){let I=!1,X=null,et=null,st=null,ft=null,dt=null,Ft=null,it=null,$t=null;return{setTest:function(At){I||(At?xt(s.STENCIL_TEST):Wt(s.STENCIL_TEST))},setMask:function(At){X!==At&&!I&&(s.stencilMask(At),X=At)},setFunc:function(At,pt,Yt){(et!==At||st!==pt||ft!==Yt)&&(s.stencilFunc(At,pt,Yt),et=At,st=pt,ft=Yt)},setOp:function(At,pt,Yt){(dt!==At||Ft!==pt||it!==Yt)&&(s.stencilOp(At,pt,Yt),dt=At,Ft=pt,it=Yt)},setLocked:function(At){I=At},setClear:function(At){$t!==At&&(s.clearStencil(At),$t=At)},reset:function(){I=!1,X=null,et=null,st=null,ft=null,dt=null,Ft=null,it=null,$t=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],b=null,m=!1,p=null,v=null,_=null,y=null,E=null,M=null,x=null,T=new Rt(0,0,0),P=0,R=!1,C=null,D=null,L=null,U=null,k=null,q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,K=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=K>=2);let j=null,vt={},yt=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),Z=new Te().fromArray(yt),gt=new Te().fromArray(ie);function Mt(I,X,et,st){let ft=new Uint8Array(4),dt=s.createTexture();s.bindTexture(I,dt),s.texParameteri(I,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(I,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ft=0;Ft<et;Ft++)I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY?s.texImage3D(X,0,s.RGBA,1,1,st,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(X+Ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return dt}let Lt={};Lt[s.TEXTURE_2D]=Mt(s.TEXTURE_2D,s.TEXTURE_2D,1),Lt[s.TEXTURE_CUBE_MAP]=Mt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Lt[s.TEXTURE_2D_ARRAY]=Mt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Lt[s.TEXTURE_3D]=Mt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xt(s.DEPTH_TEST),a.setFunc(gr),Ue(!1),pn(hh),xt(s.CULL_FACE),ze(Qn);function xt(I){h[I]!==!0&&(s.enable(I),h[I]=!0)}function Wt(I){h[I]!==!1&&(s.disable(I),h[I]=!1)}function Ye(I,X){return I===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===X&&f[s.READ_FRAMEBUFFER]===X?!1:(s.bindFramebuffer(s.FRAMEBUFFER,X),f[s.DRAW_FRAMEBUFFER]=X,f[s.READ_FRAMEBUFFER]=X,!0):f[I]===X?!1:(s.bindFramebuffer(I,X),f[I]=X,!0)}function Nt(I){return I===s.FRAMEBUFFER&&(I=s.DRAW_FRAMEBUFFER),f[I]||null}function ve(I,X){let et=g,st=!1;if(I){et=d.get(X),et===void 0&&(et=[],d.set(X,et));let ft=I.textures;if(et.length!==ft.length||et[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Ft=ft.length;dt<Ft;dt++)et[dt]=s.COLOR_ATTACHMENT0+dt;et.length=ft.length,st=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,st=!0);st&&s.drawBuffers(et)}function Ne(I){return b!==I?(s.useProgram(I),b=I,!0):!1}let re={[Ws]:s.FUNC_ADD,[tf]:s.FUNC_SUBTRACT,[ef]:s.FUNC_REVERSE_SUBTRACT};re[nf]=s.MIN,re[sf]=s.MAX;let vi={[rf]:s.ZERO,[af]:s.ONE,[of]:s.SRC_COLOR,[dh]:s.SRC_ALPHA,[df]:s.SRC_ALPHA_SATURATE,[uf]:s.DST_COLOR,[cf]:s.DST_ALPHA,[lf]:s.ONE_MINUS_SRC_COLOR,[ph]:s.ONE_MINUS_SRC_ALPHA,[ff]:s.ONE_MINUS_DST_COLOR,[hf]:s.ONE_MINUS_DST_ALPHA,[pf]:s.CONSTANT_COLOR,[mf]:s.ONE_MINUS_CONSTANT_COLOR,[gf]:s.CONSTANT_ALPHA,[xf]:s.ONE_MINUS_CONSTANT_ALPHA};function ze(I,X,et,st,ft,dt,Ft,it,$t,At){if(I===Qn){m===!0&&(Wt(s.BLEND),m=!1);return}if(m===!1&&(xt(s.BLEND),m=!0),I!==Qu){if(I!==p||At!==R){if((v!==Ws||E!==Ws)&&(s.blendEquation(s.FUNC_ADD),v=Ws,E=Ws),At)switch(I){case Ir:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ta:s.blendFunc(s.ONE,s.ONE);break;case uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case fh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Dt("WebGLState: Invalid blending: ",I);break}else switch(I){case Ir:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ta:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uh:Dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fh:Dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Dt("WebGLState: Invalid blending: ",I);break}_=null,y=null,M=null,x=null,T.set(0,0,0),P=0,p=I,R=At}return}ft=ft||X,dt=dt||et,Ft=Ft||st,(X!==v||ft!==E)&&(s.blendEquationSeparate(re[X],re[ft]),v=X,E=ft),(et!==_||st!==y||dt!==M||Ft!==x)&&(s.blendFuncSeparate(vi[et],vi[st],vi[dt],vi[Ft]),_=et,y=st,M=dt,x=Ft),(it.equals(T)===!1||$t!==P)&&(s.blendColor(it.r,it.g,it.b,$t),T.copy(it),P=$t),p=I,R=!1}function sn(I,X){I.side===Un?Wt(s.CULL_FACE):xt(s.CULL_FACE);let et=I.side===si;X&&(et=!et),Ue(et),I.blending===Ir&&I.transparent===!1?ze(Qn):ze(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let st=I.stencilWrite;o.setTest(st),st&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Zi(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xt(s.SAMPLE_ALPHA_TO_COVERAGE):Wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(I){C!==I&&(I?s.frontFace(s.CW):s.frontFace(s.CCW),C=I)}function pn(I){I!==Ku?(xt(s.CULL_FACE),I!==D&&(I===hh?s.cullFace(s.BACK):I===ju?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Wt(s.CULL_FACE),D=I}function yi(I){I!==L&&(V&&s.lineWidth(I),L=I)}function Zi(I,X,et){I?(xt(s.POLYGON_OFFSET_FILL),(U!==X||k!==et)&&(U=X,k=et,a.getReversed()&&(X=-X,et=-et),s.polygonOffset(X,et))):Wt(s.POLYGON_OFFSET_FILL)}function rn(I){I?xt(s.SCISSOR_TEST):Wt(s.SCISSOR_TEST)}function an(I){I===void 0&&(I=s.TEXTURE0+q-1),j!==I&&(s.activeTexture(I),j=I)}function F(I,X,et){et===void 0&&(j===null?et=s.TEXTURE0+q-1:et=j);let st=vt[et];st===void 0&&(st={type:void 0,texture:void 0},vt[et]=st),(st.type!==I||st.texture!==X)&&(j!==et&&(s.activeTexture(et),j=et),s.bindTexture(I,X||Lt[I]),st.type=I,st.texture=X)}function on(){let I=vt[j];I!==void 0&&I.type!==void 0&&(s.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Fe(){try{s.compressedTexImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function Oe(){try{s.compressedTexImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function lt(){try{s.texSubImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function ti(){try{s.texSubImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function Ut(){try{s.compressedTexSubImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function Gt(){try{s.compressedTexSubImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function A(){try{s.texStorage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function S(){try{s.texStorage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function B(){try{s.texImage2D(...arguments)}catch(I){Dt("WebGLState:",I)}}function tt(){try{s.texImage3D(...arguments)}catch(I){Dt("WebGLState:",I)}}function J(I){return u[I]!==void 0?u[I]:s.getParameter(I)}function rt(I,X){u[I]!==X&&(s.pixelStorei(I,X),u[I]=X)}function ct(I){Z.equals(I)===!1&&(s.scissor(I.x,I.y,I.z,I.w),Z.copy(I))}function $(I){gt.equals(I)===!1&&(s.viewport(I.x,I.y,I.z,I.w),gt.copy(I))}function Y(I,X){let et=c.get(X);et===void 0&&(et=new WeakMap,c.set(X,et));let st=et.get(I);st===void 0&&(st=s.getUniformBlockIndex(X,I.name),s.uniformBlockBinding(X,st,st),et.set(I,st))}function ot(I,X,et){let ft=c.get(X).get(I);l[ft]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,ft,et),l[ft]=et)}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,vt={},f={},l={},d=new WeakMap,g=[],b=null,m=!1,p=null,v=null,_=null,y=null,E=null,M=null,x=null,T=new Rt(0,0,0),P=0,R=!1,C=null,D=null,L=null,U=null,k=null,Z.set(0,0,s.canvas.width,s.canvas.height),gt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xt,disable:Wt,bindFramebuffer:Ye,getBoundFramebuffer:Nt,drawBuffers:ve,useProgram:Ne,setBlending:ze,setMaterial:sn,setFlipSided:Ue,setCullFace:pn,setLineWidth:yi,setPolygonOffset:Zi,setScissorTest:rn,activeTexture:an,bindTexture:F,unbindTexture:on,compressedTexImage2D:Fe,compressedTexImage3D:Oe,texImage2D:B,texImage3D:tt,pixelStorei:rt,getParameter:J,updateUBOMapping:Y,uniformBlockBinding:ot,texStorage2D:A,texStorage3D:S,texSubImage2D:lt,texSubImage3D:ti,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Gt,scissor:ct,viewport:$,reset:bt}}function S3(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,b=new FinalizationRegistry(A=>g.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,S){return m?new OffscreenCanvas(A,S):ea("canvas")}function v(A,S,B){let tt=1,J=Gt(A);if((J.width>B||J.height>B)&&(tt=B/Math.max(J.width,J.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let rt=Math.floor(tt*J.width),ct=Math.floor(tt*J.height);f===void 0&&(f=p(rt,ct));let $=S?p(rt,ct):f;return $.width=rt,$.height=ct,$.getContext("2d").drawImage(A,0,0,rt,ct),Bt("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+rt+"x"+ct+")."),$}else return"data"in A&&Bt("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function _(A){return A.type===Hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function y(A){s.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(A,S,B,tt,J,rt=!1){if(A!==null){if(s[A]!==void 0)return s[A];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ct;tt&&(ct=t.get("EXT_texture_norm16"),ct||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=S;if(S===s.RED&&(B===s.FLOAT&&($=s.R32F),B===s.HALF_FLOAT&&($=s.R16F),B===s.UNSIGNED_BYTE&&($=s.R8),B===s.UNSIGNED_SHORT&&ct&&($=ct.R16_EXT),B===s.SHORT&&ct&&($=ct.R16_SNORM_EXT)),S===s.RED_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.R8UI),B===s.UNSIGNED_SHORT&&($=s.R16UI),B===s.UNSIGNED_INT&&($=s.R32UI),B===s.BYTE&&($=s.R8I),B===s.SHORT&&($=s.R16I),B===s.INT&&($=s.R32I)),S===s.RG&&(B===s.FLOAT&&($=s.RG32F),B===s.HALF_FLOAT&&($=s.RG16F),B===s.UNSIGNED_BYTE&&($=s.RG8),B===s.UNSIGNED_SHORT&&ct&&($=ct.RG16_EXT),B===s.SHORT&&ct&&($=ct.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RG8UI),B===s.UNSIGNED_SHORT&&($=s.RG16UI),B===s.UNSIGNED_INT&&($=s.RG32UI),B===s.BYTE&&($=s.RG8I),B===s.SHORT&&($=s.RG16I),B===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RGB8UI),B===s.UNSIGNED_SHORT&&($=s.RGB16UI),B===s.UNSIGNED_INT&&($=s.RGB32UI),B===s.BYTE&&($=s.RGB8I),B===s.SHORT&&($=s.RGB16I),B===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(B===s.UNSIGNED_BYTE&&($=s.RGBA8UI),B===s.UNSIGNED_SHORT&&($=s.RGBA16UI),B===s.UNSIGNED_INT&&($=s.RGBA32UI),B===s.BYTE&&($=s.RGBA8I),B===s.SHORT&&($=s.RGBA16I),B===s.INT&&($=s.RGBA32I)),S===s.RGB&&(B===s.UNSIGNED_SHORT&&ct&&($=ct.RGB16_EXT),B===s.SHORT&&ct&&($=ct.RGB16_SNORM_EXT),B===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),B===s.UNSIGNED_INT_10F_11F_11F_REV&&($=s.R11F_G11F_B10F)),S===s.RGBA){let Y=rt?ta:te.getTransfer(J);B===s.FLOAT&&($=s.RGBA32F),B===s.HALF_FLOAT&&($=s.RGBA16F),B===s.UNSIGNED_BYTE&&($=Y===ge?s.SRGB8_ALPHA8:s.RGBA8),B===s.UNSIGNED_SHORT&&ct&&($=ct.RGBA16_EXT),B===s.SHORT&&ct&&($=ct.RGBA16_SNORM_EXT),B===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),B===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(A,S){let B;return A?S===null||S===bn||S===$s?B=s.DEPTH24_STENCIL8:S===Hi?B=s.DEPTH32F_STENCIL8:S===Pr&&(B=s.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===bn||S===$s?B=s.DEPTH_COMPONENT24:S===Hi?B=s.DEPTH_COMPONENT32F:S===Pr&&(B=s.DEPTH_COMPONENT16),B}function T(A,S){return _(A)===!0||A.isFramebufferTexture&&A.minFilter!==Be&&A.minFilter!==Bi?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function P(A){let S=new WeakRef(A);i.get(A).__ref=S,g.add(S),b.register(A,S,S)}function R(A){let S=i.get(A).__ref;S!==void 0&&(g.delete(S),b.unregister(S))}function C(A){L(A.target)}function D(A){U(A.target)}function L(A){A.removeEventListener("dispose",C),R(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function U(A){A.removeEventListener("dispose",D),R(A),K(A)}function k(){for(let A of g){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):L(S))}g.clear(),u.clear()}function q(A){let S=i.get(A);if(S.__webglInit===void 0)return;let B=A.source,tt=d.get(B);if(tt){let J=tt[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(A),Object.keys(tt).length===0&&d.delete(B)}i.remove(A)}function V(A){let S=i.get(A);s.deleteTexture(S.__webglTexture);let B=A.source,tt=d.get(B);delete tt[S.__cacheKey],a.memory.textures--}function K(A){let S=i.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let B=A.depthTexture;if(B&&B.renderTarget===A&&L(B),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(S.__webglFramebuffer[J]))for(let rt=0;rt<S.__webglFramebuffer[J].length;rt++)s.deleteFramebuffer(S.__webglFramebuffer[J][rt]);else s.deleteFramebuffer(S.__webglFramebuffer[J]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[J])}else{if(Array.isArray(S.__webglFramebuffer))for(let J=0;J<S.__webglFramebuffer.length;J++)s.deleteFramebuffer(S.__webglFramebuffer[J]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let J=0;J<S.__webglColorRenderbuffer.length;J++)S.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[J]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let tt=A.textures;for(let J=0,rt=tt.length;J<rt;J++){let ct=i.get(tt[J]);ct.__webglTexture&&(s.deleteTexture(ct.__webglTexture),a.memory.textures--),i.remove(tt[J])}i.remove(A)}let W=0;function j(){W=0}function vt(){return W}function yt(A){W=A}function ie(){let A=W;return A>=n.maxTextures&&Bt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+n.maxTextures),W+=1,A}function Z(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function gt(A,S){let B=i.get(A);if(A.isVideoTexture&&ti(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&B.__version!==A.version){let tt=A.image;if(tt===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{ze(B,A,S);return}}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,B.__webglTexture,s.TEXTURE0+S)}function Mt(A,S){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){ze(B,A,S);return}else A.isExternalTexture&&(B.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,B.__webglTexture,s.TEXTURE0+S)}function Lt(A,S){let B=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){ze(B,A,S);return}e.bindTexture(s.TEXTURE_3D,B.__webglTexture,s.TEXTURE0+S)}function xt(A,S){let B=i.get(A);if(A.version>0&&B.__version!==A.version){sn(B,A,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,B.__webglTexture,s.TEXTURE0+S)}let Wt={[Ho]:s.REPEAT,[Cn]:s.CLAMP_TO_EDGE,[Vo]:s.MIRRORED_REPEAT},Ye={[Be]:s.NEAREST,[hl]:s.NEAREST_MIPMAP_NEAREST,[gh]:s.NEAREST_MIPMAP_LINEAR,[Bi]:s.LINEAR,[yf]:s.LINEAR_MIPMAP_NEAREST,[qs]:s.LINEAR_MIPMAP_LINEAR},Nt={[wf]:s.NEVER,[Th]:s.ALWAYS,[Tf]:s.LESS,[Sh]:s.LEQUAL,[Ef]:s.EQUAL,[wh]:s.GEQUAL,[Af]:s.GREATER,[Cf]:s.NOTEQUAL};function ve(A,S){let B=S.magFilter,tt=S.minFilter;if(S.type===Hi&&S.format!==In&&S.format!==On&&t.has("OES_texture_float_linear")===!1&&((B!==Be||tt!==Be&&tt!==hl)&&Rn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Be,tt=tt!==Be&&tt!==Bi&&S.mipmaps.length>0?hl:Be),s.texParameteri(A,s.TEXTURE_WRAP_S,Wt[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,Wt[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,Wt[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Ye[B]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Ye[tt]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Nt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Be||S.minFilter!==gh&&S.minFilter!==qs||S.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");s.texParameterf(A,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ne(A,S){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",C),P(S));let tt=S.source,J=d.get(tt);J===void 0&&(J={},d.set(tt,J));let rt=Z(S);if(rt!==A.__cacheKey){J[rt]===void 0&&(J[rt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[rt].usedTimes++;let ct=J[A.__cacheKey];ct!==void 0&&(J[A.__cacheKey].usedTimes--,ct.usedTimes===0&&V(S)),A.__cacheKey=rt,A.__webglTexture=J[rt].texture}return B}function re(A,S,B){return Math.floor(Math.floor(A/B)/S)}function vi(A,S,B,tt){let rt=A.updateRanges;if(rt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,B,tt,S.data);else{rt.sort((bt,I)=>bt.start-I.start);let ct=0;for(let bt=1;bt<rt.length;bt++){let I=rt[ct],X=rt[bt],et=I.start+I.count,st=re(X.start,S.width,4),ft=re(I.start,S.width,4);X.start<=et+1&&st===ft&&re(X.start+X.count-1,S.width,4)===st?I.count=Math.max(I.count,X.start+X.count-I.start):(++ct,rt[ct]=X)}rt.length=ct+1;let $=e.getParameter(s.UNPACK_ROW_LENGTH),Y=e.getParameter(s.UNPACK_SKIP_PIXELS),ot=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let bt=0,I=rt.length;bt<I;bt++){let X=rt[bt],et=Math.floor(X.start/4),st=Math.ceil(X.count/4),ft=et%S.width,dt=Math.floor(et/S.width),Ft=st,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(s.UNPACK_SKIP_ROWS,dt),e.texSubImage2D(s.TEXTURE_2D,0,ft,dt,Ft,it,B,tt,S.data)}A.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,$),e.pixelStorei(s.UNPACK_SKIP_PIXELS,Y),e.pixelStorei(s.UNPACK_SKIP_ROWS,ot)}}function ze(A,S,B){let tt=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(tt=s.TEXTURE_3D);let J=Ne(A,S),rt=S.source;e.bindTexture(tt,A.__webglTexture,s.TEXTURE0+B);let ct=i.get(rt);if(rt.version!==ct.__version||J===!0){if(e.activeTexture(s.TEXTURE0+B),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let it=te.getPrimaries(te.workingColorSpace),$t=S.colorSpace===es?null:te.getPrimaries(S.colorSpace),At=S.colorSpace===es||it===$t?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let Y=v(S.image,!1,n.maxTextureSize);Y=Ut(S,Y);let ot=r.convert(S.format,S.colorSpace),bt=r.convert(S.type),I=M(S.internalFormat,ot,bt,S.normalized,S.colorSpace,S.isVideoTexture);ve(tt,S);let X,et=S.mipmaps,st=S.isVideoTexture!==!0,ft=ct.__version===void 0||J===!0,dt=rt.dataReady,Ft=T(S,Y);if(S.isDepthTexture)I=x(S.format===On,S.type),ft&&(st?e.texStorage2D(s.TEXTURE_2D,1,I,Y.width,Y.height):e.texImage2D(s.TEXTURE_2D,0,I,Y.width,Y.height,0,ot,bt,null));else if(S.isDataTexture)if(et.length>0){st&&ft&&e.texStorage2D(s.TEXTURE_2D,Ft,I,et[0].width,et[0].height);for(let it=0,$t=et.length;it<$t;it++)X=et[it],st?dt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,X.width,X.height,ot,bt,X.data):e.texImage2D(s.TEXTURE_2D,it,I,X.width,X.height,0,ot,bt,X.data);S.generateMipmaps=!1}else st?(ft&&e.texStorage2D(s.TEXTURE_2D,Ft,I,Y.width,Y.height),dt&&vi(S,Y,ot,bt)):e.texImage2D(s.TEXTURE_2D,0,I,Y.width,Y.height,0,ot,bt,Y.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){st&&ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,I,et[0].width,et[0].height,Y.depth);for(let it=0,$t=et.length;it<$t;it++)if(X=et[it],S.format!==Mn)if(ot!==null)if(st){if(dt)if(S.layerUpdates.size>0){let At=Lh(X.width,X.height,S.format,S.type);for(let pt of S.layerUpdates){let Yt=X.data.subarray(pt*At/X.data.BYTES_PER_ELEMENT,(pt+1)*At/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,pt,X.width,X.height,1,ot,Yt)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,Y.depth,ot,X.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,I,X.width,X.height,Y.depth,0,X.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?dt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,X.width,X.height,Y.depth,ot,bt,X.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,I,X.width,X.height,Y.depth,0,ot,bt,X.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{st&&ft&&e.texStorage2D(s.TEXTURE_2D,Ft,I,et[0].width,et[0].height);for(let it=0,$t=et.length;it<$t;it++)X=et[it],S.format!==Mn?ot!==null?st?dt&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,X.width,X.height,ot,X.data):e.compressedTexImage2D(s.TEXTURE_2D,it,I,X.width,X.height,0,X.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?dt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,X.width,X.height,ot,bt,X.data):e.texImage2D(s.TEXTURE_2D,it,I,X.width,X.height,0,ot,bt,X.data)}else if(S.isDataArrayTexture)if(st){if(ft&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ft,I,Y.width,Y.height,Y.depth),dt)if(S.layerUpdates.size>0){let it=Lh(Y.width,Y.height,S.format,S.type);for(let $t of S.layerUpdates){let At=Y.data.subarray($t*it/Y.data.BYTES_PER_ELEMENT,($t+1)*it/Y.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,$t,Y.width,Y.height,1,ot,bt,At)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,ot,bt,Y.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,I,Y.width,Y.height,Y.depth,0,ot,bt,Y.data);else if(S.isData3DTexture)st?(ft&&e.texStorage3D(s.TEXTURE_3D,Ft,I,Y.width,Y.height,Y.depth),dt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,ot,bt,Y.data)):e.texImage3D(s.TEXTURE_3D,0,I,Y.width,Y.height,Y.depth,0,ot,bt,Y.data);else if(S.isFramebufferTexture){if(ft)if(st)e.texStorage2D(s.TEXTURE_2D,Ft,I,Y.width,Y.height);else{let it=Y.width,$t=Y.height;for(let At=0;At<Ft;At++)e.texImage2D(s.TEXTURE_2D,At,I,it,$t,0,ot,bt,null),it>>=1,$t>>=1}}else if(S.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Y.hasAttribute("drawable")||Y.setAttribute("drawable",""),Y.parentNode!==it){it.appendChild(Y),u.add(S),it.onpaint=Yt=>{let Ze=Yt.changedElements;for(let mn of u)Ze.includes(mn.image)&&(mn.needsUpdate=!0)},it.requestPaint();return}let $t;try{$t=it.getElementImageDefaultSize(Y)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;it.requestPaint();return}let At=Math.ceil($t.width),pt=Math.ceil($t.height);if(At===0||pt===0)return;(ft||A.__width!==At||A.__height!==pt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,At,pt,0,s.RGBA,s.UNSIGNED_BYTE,null),A.__width=At,A.__height=pt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,Y,{width:At,height:pt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&ft){let it=Gt(et[0]);e.texStorage2D(s.TEXTURE_2D,Ft,I,it.width,it.height)}for(let it=0,$t=et.length;it<$t;it++)X=et[it],st?dt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ot,bt,X):e.texImage2D(s.TEXTURE_2D,it,I,ot,bt,X);S.generateMipmaps=!1}else if(st){if(ft){let it=Gt(Y);e.texStorage2D(s.TEXTURE_2D,Ft,I,it.width,it.height)}dt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ot,bt,Y)}else e.texImage2D(s.TEXTURE_2D,0,I,ot,bt,Y);_(S)&&S.mipmapsAutoUpdate===!0&&y(tt),ct.__version=rt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function sn(A,S,B){if(S.image.length!==6)return;let tt=Ne(A,S),J=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+B);let rt=i.get(J);if(J.version!==rt.__version||tt===!0){e.activeTexture(s.TEXTURE0+B);let ct=te.getPrimaries(te.workingColorSpace),$=S.colorSpace===es?null:te.getPrimaries(S.colorSpace),Y=S.colorSpace===es||ct===$?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let ot=S.isCompressedTexture||S.image[0].isCompressedTexture,bt=S.image[0]&&S.image[0].isDataTexture,I=[];for(let pt=0;pt<6;pt++)!ot&&!bt?I[pt]=v(S.image[pt],!0,n.maxCubemapSize):I[pt]=bt?S.image[pt].image:S.image[pt],I[pt]=Ut(S,I[pt]);let X=I[0],et=r.convert(S.format,S.colorSpace),st=r.convert(S.type),ft=M(S.internalFormat,et,st,S.normalized,S.colorSpace),dt=S.isVideoTexture!==!0,Ft=rt.__version===void 0||tt===!0,it=J.dataReady,$t=T(S,X);ve(s.TEXTURE_CUBE_MAP,S);let At;if(S.isDepthTexture){if(ft=x(S.format===On,S.type),Ft)if(dt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ft,X.width,X.height);else for(let pt=0;pt<6;pt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,X.width,X.height,0,et,st,null)}else if(ot){dt&&Ft&&e.texStorage2D(s.TEXTURE_CUBE_MAP,$t,ft,X.width,X.height);for(let pt=0;pt<6;pt++){At=I[pt].mipmaps;for(let Yt=0;Yt<At.length;Yt++){let Ze=At[Yt];S.format!==Mn?et!==null?dt?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,0,0,Ze.width,Ze.height,et,Ze.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,ft,Ze.width,Ze.height,0,Ze.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,0,0,Ze.width,Ze.height,et,st,Ze.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt,ft,Ze.width,Ze.height,0,et,st,Ze.data)}}}else{if(At=S.mipmaps,dt&&Ft){At.length>0&&$t++;let pt=Gt(I[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,$t,ft,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(bt){dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,I[pt].width,I[pt].height,et,st,I[pt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,I[pt].width,I[pt].height,0,et,st,I[pt].data);for(let Yt=0;Yt<At.length;Yt++){let mn=At[Yt].image[pt].image;dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,0,0,mn.width,mn.height,et,st,mn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,ft,mn.width,mn.height,0,et,st,mn.data)}}else{dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,et,st,I[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ft,et,st,I[pt]);for(let Yt=0;Yt<At.length;Yt++){let Ze=At[Yt];dt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,0,0,et,st,Ze.image[pt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Yt+1,ft,et,st,Ze.image[pt])}}}_(S)&&S.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),rt.__version=J.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Ue(A,S,B,tt,J,rt){let ct=r.convert(B.format,B.colorSpace),$=r.convert(B.type),Y=M(B.internalFormat,ct,$,B.normalized,B.colorSpace),ot=i.get(S),bt=i.get(B);if(bt.__renderTarget=S,!ot.__hasExternalTextures){let I=Math.max(1,S.width>>rt),X=Math.max(1,S.height>>rt);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,rt,Y,I,X,S.depth,0,ct,$,null):e.texImage2D(J,rt,Y,I,X,0,ct,$,null)}e.bindFramebuffer(s.FRAMEBUFFER,A),lt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,J,bt.__webglTexture,0,Oe(S)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,J,bt.__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function pn(A,S,B){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){let tt=S.depthTexture,J=tt&&tt.isDepthTexture?tt.type:null,rt=x(S.stencilBuffer,J),ct=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;lt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Oe(S),rt,S.width,S.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe(S),rt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,rt,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,A)}else{let tt=S.textures;for(let J=0;J<tt.length;J++){let rt=tt[J],ct=r.convert(rt.format,rt.colorSpace),$=r.convert(rt.type),Y=M(rt.internalFormat,ct,$,rt.normalized,rt.colorSpace);lt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Oe(S),Y,S.width,S.height):B?s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe(S),Y,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Y,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function yi(A,S,B){let tt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(S.depthTexture);J.__renderTarget=S;let rt=tt?S.depthTexture.image[0]:S.depthTexture.image;(!J.__webglTexture||rt.width!==S.width||rt.height!==S.height)&&(rt.width=S.width,rt.height=S.height,S.depthTexture.needsUpdate=!0),tt?xt(S.depthTexture,0):gt(S.depthTexture,0);let ct=J.__webglTexture,$=Oe(S),Y=tt?s.TEXTURE_CUBE_MAP_POSITIVE_X+B:s.TEXTURE_2D,ot=S.depthTexture.format===On?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===In)lt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,Y,ct,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ot,Y,ct,0);else if(S.depthTexture.format===On)lt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,Y,ct,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,ot,Y,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zi(A){let S=i.get(A),B=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let tt=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),tt){let J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,tt.removeEventListener("dispose",J)};tt.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=tt}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(B)for(let tt=0;tt<6;tt++)yi(S.__webglFramebuffer[tt],A,tt);else A.texture.mipmaps.length>0?yi(S.__webglFramebuffer[0],A,0):yi(S.__webglFramebuffer,A,0);else if(B){S.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[tt]),S.__webglDepthbuffer[tt]===void 0)S.__webglDepthbuffer[tt]=s.createRenderbuffer(),pn(S.__webglDepthbuffer[tt],A,!1);else{let J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,rt)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),pn(S.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,rt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function rn(A,S,B){let tt=i.get(A);S!==void 0&&Ue(tt.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),B!==void 0&&Zi(A)}function an(A){let S=A.texture,B=i.get(A),tt=i.get(S);A.addEventListener("dispose",D),P(A);let J=A.textures,rt=A.isWebGLCubeRenderTarget===!0,ct=J.length>1;if(ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=S.version,a.memory.textures++),rt){B.__webglFramebuffer=[];for(let $=0;$<6;$++)if(S.mipmaps.length>0){B.__webglFramebuffer[$]=[];for(let Y=0;Y<S.mipmaps.length;Y++)B.__webglFramebuffer[$][Y]=s.createFramebuffer()}else B.__webglFramebuffer[$]=s.createFramebuffer()}else{if(S.mipmaps.length>0){B.__webglFramebuffer=[];for(let $=0;$<S.mipmaps.length;$++)B.__webglFramebuffer[$]=s.createFramebuffer()}else B.__webglFramebuffer=s.createFramebuffer();if(ct)for(let $=0,Y=J.length;$<Y;$++){let ot=i.get(J[$]);ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture(),a.memory.textures++)}if(A.samples>0&&lt(A)===!1){B.__webglMultisampledFramebuffer=s.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){let Y=J[$];B.__webglColorRenderbuffer[$]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,B.__webglColorRenderbuffer[$]);let ot=r.convert(Y.format,Y.colorSpace),bt=r.convert(Y.type),I=M(Y.internalFormat,ot,bt,Y.normalized,Y.colorSpace,A.isXRRenderTarget===!0),X=Oe(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,X,I,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+$,s.RENDERBUFFER,B.__webglColorRenderbuffer[$])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=s.createRenderbuffer(),pn(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),ve(s.TEXTURE_CUBE_MAP,S);for(let $=0;$<6;$++)if(S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)Ue(B.__webglFramebuffer[$][Y],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,Y);else Ue(B.__webglFramebuffer[$],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);_(S)?y(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let $=0,Y=J.length;$<Y;$++){let ot=J[$],bt=i.get(ot),I=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(I=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(I,bt.__webglTexture),ve(I,ot),Ue(B.__webglFramebuffer,A,ot,s.COLOR_ATTACHMENT0+$,I,0),_(ot)&&y(I)}e.unbindTexture()}else{let $=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&($=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture($,tt.__webglTexture),ve($,S),S.mipmaps.length>0)for(let Y=0;Y<S.mipmaps.length;Y++)Ue(B.__webglFramebuffer[Y],A,S,s.COLOR_ATTACHMENT0,$,Y);else Ue(B.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,$,0);_(S)?y($):S.mipmaps.length>0&&s.texParameteri($,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Zi(A)}function F(A){let S=A.textures;for(let B=0,tt=S.length;B<tt;B++){let J=S[B];if(_(J)&&J.mipmapsAutoUpdate===!0){let rt=E(A),ct=i.get(J).__webglTexture;e.bindTexture(rt,ct),y(rt),e.unbindTexture()}}}let on=[];function Fe(A){if(A.samples>0){if(lt(A)===!1){let S=A.textures,B=A.width,tt=A.height,J=s.COLOR_BUFFER_BIT,rt=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=i.get(A),$=S.length>1;if($)for(let ot=0;ot<S.length;ot++)e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ot=0;ot<S.length;ot++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),$){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let bt=i.get(S[ot]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,bt,0)}s.blitFramebuffer(0,0,B,tt,0,0,B,tt,J,s.NEAREST),l===!0&&(on.length=0,on.push(s.COLOR_ATTACHMENT0+ot),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&on.push(rt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,on))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),$)for(let ot=0;ot<S.length;ot++){e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let bt=i.get(S[ot]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ct.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Oe(A){return Math.min(n.maxSamples,A.samples)}function lt(A){let S=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ti(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Ut(A,S){let B=A.colorSpace,tt=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==Qr&&B!==es&&(te.getTransfer(B)===ge?(tt!==Mn||J!==qi)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Dt("WebGLTextures: Unsupported texture color space:",B)),S}function Gt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=ie,this.resetTextureUnits=j,this.getTextureUnits=vt,this.setTextureUnits=yt,this.setTexture2D=gt,this.setTexture2DArray=Mt,this.setTexture3D=Lt,this.setTextureCube=xt,this.rebindTextures=rn,this.setupRenderTarget=an,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Zi,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=lt,this.dispose=k}function w3(s,t){function e(i,n=es){let r,a=te.getTransfer(n);if(i===qi)return s.UNSIGNED_BYTE;if(i===fl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===dl)return s.UNSIGNED_SHORT_5_5_5_1;if(i===vh)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===yh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===xh)return s.BYTE;if(i===_h)return s.SHORT;if(i===Pr)return s.UNSIGNED_SHORT;if(i===ul)return s.INT;if(i===bn)return s.UNSIGNED_INT;if(i===Hi)return s.FLOAT;if(i===ri)return s.HALF_FLOAT;if(i===bh)return s.ALPHA;if(i===Mh)return s.RGB;if(i===Mn)return s.RGBA;if(i===In)return s.DEPTH_COMPONENT;if(i===On)return s.DEPTH_STENCIL;if(i===pl)return s.RED;if(i===ml)return s.RED_INTEGER;if(i===bs)return s.RG;if(i===gl)return s.RG_INTEGER;if(i===xl)return s.RGBA_INTEGER;if(i===Na||i===Ua||i===Fa||i===Oa)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_l||i===vl||i===yl||i===bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ml||i===Sl||i===wl||i===Tl||i===El||i===Ba||i===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ml||i===Sl)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tl)return r.COMPRESSED_R11_EAC;if(i===El)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ba)return r.COMPRESSED_RG11_EAC;if(i===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cl||i===Rl||i===Il||i===Pl||i===Ll||i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===kl||i===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Cl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Il)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ll)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ul)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ol)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Bl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hl)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vl||i===Gl||i===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Vl)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xl||i===ql||i===za||i===$l)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$l)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$s?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var T3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E3=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ua(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ke({vertexShader:T3,fragmentShader:E3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Nn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Gh=class extends Pn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,b=typeof XRWebGLBinding<"u",m=new Vh,p={},v=e.getContextAttributes(),_=null,y=null,E=[],M=[],x=new Et,T=null,P=null,R=new Si;R.viewport=new Te;let C=new Si;C.viewport=new Te;let D=[R,C],L=new ol,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let gt=E[Z];return gt===void 0&&(gt=new br,E[Z]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(Z){let gt=E[Z];return gt===void 0&&(gt=new br,E[Z]=gt),gt.getGripSpace()},this.getHand=function(Z){let gt=E[Z];return gt===void 0&&(gt=new br,E[Z]=gt),gt.getHandSpace()};function q(Z){let gt=M.indexOf(Z.inputSource);if(gt===-1)return;let Mt=E[gt];Mt!==void 0&&(Mt.update(Z.inputSource,Z.frame,c||a),Mt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){n.removeEventListener("select",q),n.removeEventListener("selectstart",q),n.removeEventListener("selectend",q),n.removeEventListener("squeeze",q),n.removeEventListener("squeezestart",q),n.removeEventListener("squeezeend",q),n.removeEventListener("end",V),n.removeEventListener("inputsourceschange",K);for(let Z=0;Z<E.length;Z++){let gt=M[Z];gt!==null&&(M[Z]=null,E[Z].disconnect(gt))}U=null,k=null,m.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(_),d=null,f=null,u=null,n=null,y=null,ie.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),P!==null){let Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&b&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Z){if(n=Z,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",q),n.addEventListener("selectstart",q),n.addEventListener("selectend",q),n.addEventListener("squeeze",q),n.addEventListener("squeezestart",q),n.addEventListener("squeezeend",q),n.addEventListener("end",V),n.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Lt=null,xt=null;v.depth&&(xt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=v.stencil?On:In,Lt=v.stencil?$s:bn);let Wt={colorFormat:e.RGBA8,depthFormat:xt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Wt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Xe(f.textureWidth,f.textureHeight,{format:Mn,type:qi,depthTexture:new jn(f.textureWidth,f.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Mt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(n,e,Mt),n.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Xe(d.framebufferWidth,d.framebufferHeight,{format:Mn,type:qi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),ie.setContext(n),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(Z){for(let gt=0;gt<Z.removed.length;gt++){let Mt=Z.removed[gt],Lt=M.indexOf(Mt);Lt>=0&&(M[Lt]=null,E[Lt].disconnect(Mt))}for(let gt=0;gt<Z.added.length;gt++){let Mt=Z.added[gt],Lt=M.indexOf(Mt);if(Lt===-1){for(let Wt=0;Wt<E.length;Wt++)if(Wt>=M.length){M.push(Mt),Lt=Wt;break}else if(M[Wt]===null){M[Wt]=Mt,Lt=Wt;break}if(Lt===-1)break}let xt=E[Lt];xt&&xt.connect(Mt)}}function W(Z,gt){gt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(gt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(n===null)return;let gt=Z.near,Mt=Z.far;m.texture!==null&&(m.depthNear>0&&(gt=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),L.near=C.near=R.near=gt,L.far=C.far=R.far=Mt,(U!==L.near||k!==L.far)&&(n.updateRenderState({depthNear:L.near,depthFar:L.far}),U=L.near,k=L.far),L.layers.mask=Z.layers.mask|6,R.layers.mask=L.layers.mask&-5,C.layers.mask=L.layers.mask&-3;let Lt=Z.parent,xt=L.cameras;W(L,Lt);for(let Wt=0;Wt<xt.length;Wt++)W(xt[Wt],Lt);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,L,Lt)};function j(Z,gt,Mt){Mt===null?Z.matrix.copy(gt.matrixWorld):(Z.matrix.copy(Mt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(gt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(gt.projectionMatrix),Z.projectionMatrixInverse.copy(gt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ia*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(Z){return p[Z]};let vt=null;function yt(Z,gt){if(h=gt.getViewerPose(c||a),g=gt,h!==null){let Mt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Lt=!1;Mt.length!==L.cameras.length&&(L.cameras.length=0,Lt=!0);for(let Nt=0;Nt<Mt.length;Nt++){let ve=Mt[Nt],Ne=null;if(d!==null)Ne=d.getViewport(ve);else{let vi=u.getViewSubImage(f,ve);Ne=vi.viewport,Nt===0&&(t.setRenderTargetTextures(y,vi.colorTexture,vi.depthStencilTexture),t.setRenderTarget(y))}let re=D[Nt];re===void 0&&(re=new Si,re.layers.enable(Nt),re.viewport=new Te,D[Nt]=re),re.matrix.fromArray(ve.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(ve.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Nt===0&&(L.matrix.copy(re.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Lt===!0&&L.cameras.push(re)}let xt=n.enabledFeatures;if(xt&&xt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&b){u=i.getBinding();let Nt=u.getDepthInformation(Mt[0]);Nt&&Nt.isValid&&Nt.texture&&m.init(Nt,n.renderState)}if(xt&&xt.includes("camera-access")&&b){t.state.unbindTexture(),u=i.getBinding();for(let Nt=0;Nt<Mt.length;Nt++){let ve=Mt[Nt].camera;if(ve){let Ne=p[ve];Ne||(Ne=new ua,p[ve]=Ne);let re=u.getCameraImage(ve);Ne.sourceTexture=re}}}}for(let Mt=0;Mt<E.length;Mt++){let Lt=M[Mt],xt=E[Mt];Lt!==null&&xt!==void 0&&xt.update(Lt,gt,c||a)}vt&&vt(Z,gt),gt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:gt}),g=null}let ie=new sd;ie.setAnimationLoop(yt),this.setAnimationLoop=function(Z){vt=Z},this.dispose=function(){}}},A3=new de,pd=new Ht;pd.set(-1,0,0,0,1,0,0,0,1);function C3(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Rh(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,v,_,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),b(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===si&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===si&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),_=v.envMap,y=v.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(A3.makeRotationFromEuler(y)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===si&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function b(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function R3(s,t,e,i){let n={},r={};function a(v,_){let y=_.program;i.uniformBlockBinding(v,y,n[v.id])}function o(v,_){let y=n[v.id];y===void 0&&(g(v),y=l(v),n[v.id]=y,v.addEventListener("dispose",m));let E=_.program;i.updateUBOMapping(v,E);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let _=s.createBuffer(),y=v.__size,E=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,y,E),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function c(v){let _=n[v.id],y=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let M=0,x=y.length;M<x;M++){let T=y[M];if(Array.isArray(T))for(let P=0,R=T.length;P<R;P++)h(T[P],M,P,E);else h(T,M,0,E)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,_,y,E){if(f(v,_,y,E)===!0){let M=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let P=0;P<x.length;P++){let R=x[P],C=b(R,!0);u(R,v.__data,T),T+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,v.__data)}}function u(v,_,y){typeof v=="number"||typeof v=="boolean"?_[y]=v:v.isMatrix3?(_[y]=v.elements[0],_[y+1]=v.elements[1],_[y+2]=v.elements[2],_[y+3]=0,_[y+4]=v.elements[3],_[y+5]=v.elements[4],_[y+6]=v.elements[5],_[y+7]=0,_[y+8]=v.elements[6],_[y+9]=v.elements[7],_[y+10]=v.elements[8],_[y+11]=0):ArrayBuffer.isView(v)?_.set(v.subarray(0,_.length-y),y):v.toArray(_,y)}function f(v,_,y,E){let M=v.value,x=_+"_"+y;if(Array.isArray(M)){E[x]===void 0&&(E[x]=[]);let T=E[x],P=!1;for(let R=0;R<M.length;R++)d(M[R],T,R)===!0&&(P=!0);return P}return d(M,E,x)}function d(v,_,y){if(_[y]===void 0)return typeof v=="number"||typeof v=="boolean"?_[y]=v:ArrayBuffer.isView(v)?_[y]=v.slice():_[y]=v.clone(),!0;{let E=_[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return _[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function g(v){let _=v.uniforms,y=0,E=16;for(let x=0,T=_.length;x<T;x++){let P=Array.isArray(_[x])?_[x]:[_[x]];for(let R=0,C=P.length;R<C;R++){let D=P[R],L=Array.isArray(D.value)?D.value:[D.value],U=Array.isArray(_[x])||Array.isArray(D.value),k=y;for(let V=0,K=L.length;V<K;V++){let W=L[V],j=b(W,U),vt=y%E,yt=vt%j.boundary,ie=vt+yt;y+=yt,ie!==0&&E-ie<j.storage&&(y+=E-ie),V===0&&(k=y),y+=j.storage}let q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new q((y-k)/Float32Array.BYTES_PER_ELEMENT),D.__offset=k}}let M=y%E;return M>0&&(y+=E-M),v.__size=y,v.__cache={},this}function b(v,_){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",v),_===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let _=v.target;_.removeEventListener("dispose",m),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function p(){for(let v in n)s.deleteBuffer(n[v]);n={},r={}}return{bind:a,update:o,dispose:p}}var I3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bn=null;function P3(){return Bn===null&&(Bn=new oa(I3,16,16,bs,ri),Bn.name="DFG_LUT",Bn.minFilter=Bi,Bn.magFilter=Bi,Bn.wrapS=Cn,Bn.wrapT=Cn,Bn.generateMipmaps=!1,Bn.needsUpdate=!0),Bn}var Ql=class{constructor(t={}){let{canvas:e=If(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=qi}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let b=d,m=new Set([xl,gl,ml]),p=new Set([qi,bn,Pr,$s,fl,dl]),v=new Uint32Array(4),_=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,x=[],T=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,C=!1,D=null,L=null,U=null,k=null;this._outputColorSpace=Oi;let q=0,V=0,K=null,W=-1,j=null,vt=new Te,yt=new Te,ie=null,Z=new Rt(0),gt=0,Mt=e.width,Lt=e.height,xt=1,Wt=null,Ye=null,Nt=new Te(0,0,Mt,Lt),ve=new Te(0,0,Mt,Lt),Ne=!1,re=new ps,vi=new $o,ze=!1,sn=!1,Ue=new de,pn=new O,yi=new Te,Zi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function an(){return K===null?xt:1}let F=i;function on(w,N){return e.getContext(w,N)}let Fe,Oe,lt,ti,Ut,Gt,A,S,B,tt,J,rt,ct,$,Y,ot,bt,I,X,et,st,ft,dt;try{let w={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",pt,!1),F===null){let N="webgl2";if(F=on(N,w),F===null)throw on(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ft()}catch(w){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Dt("WebGLRenderer: "+w.message),w}function Ft(){Fe=new Vm(F),Fe.init(),st=new w3(F,Fe),Oe=new Pm(F,Fe,t,st),lt=new M3(F,Fe),Oe.reversedDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),L=F.createFramebuffer(),U=F.createFramebuffer(),k=F.createFramebuffer(),ti=new Xm(F),Ut=new l3,Gt=new S3(F,Fe,lt,Ut,Oe,st,ti),A=new Hm(R),S=new W0(F),ft=new Rm(F,S),B=new Gm(F,S,ti,ft),tt=new $m(F,B,S,ft,ti),I=new qm(F,Oe,Gt),Y=new Lm(Ut),J=new o3(R,A,Fe,Oe,ft,Y),rt=new C3(R,Ut),ct=new h3,$=new g3(Fe),bt=new Cm(R,A,lt,tt,g,l),ot=new b3(R,tt,Oe),dt=new R3(F,ti,Oe,lt),X=new Im(F,Fe,ti),et=new Wm(F,Fe,ti),ti.programs=J.programs,R.capabilities=Oe,R.extensions=Fe,R.properties=Ut,R.renderLists=ct,R.shadowMap=ot,R.state=lt,R.info=ti}b!==qi&&(P=new Zm(b,e.width,e.height,o,n,r));let it=new Gh(R,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let w=Fe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Fe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return xt},this.setPixelRatio=function(w){w===void 0||w===xt||(xt=w,this.setSize(Mt,Lt,!1))},this.getSize=function(w){return w.set(Mt,Lt)},this.setSize=function(w,N,G=!0){if(it.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=w,Lt=N,e.width=Math.floor(w*xt),e.height=Math.floor(N*xt),G===!0&&(e.style.width=w+"px",e.style.height=N+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.getDrawingBufferSize=function(w){return w.set(Mt*xt,Lt*xt).floor()},this.setDrawingBufferSize=function(w,N,G){Mt=w,Lt=N,xt=G,e.width=Math.floor(w*G),e.height=Math.floor(N*G),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,N)},this.setEffects=function(w){if(b===qi){Dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let N=0;N<w.length;N++)if(w[N].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(vt)},this.getViewport=function(w){return w.copy(Nt)},this.setViewport=function(w,N,G,z){w.isVector4?Nt.set(w.x,w.y,w.z,w.w):Nt.set(w,N,G,z),lt.viewport(vt.copy(Nt).multiplyScalar(an()).round())},this.getScissor=function(w){return w.copy(ve)},this.setScissor=function(w,N,G,z){w.isVector4?ve.set(w.x,w.y,w.z,w.w):ve.set(w,N,G,z),lt.scissor(yt.copy(ve).multiplyScalar(an()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(w){lt.setScissorTest(Ne=w)},this.setOpaqueSort=function(w){Wt=w},this.setTransparentSort=function(w){Ye=w},this.getClearColor=function(w){return w.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(w=!0,N=!0,G=!0){let z=0;if(w){let H=!1;if(K!==null){let ht=K.texture.format;H=m.has(ht)}if(H){let ht=K.texture.type,St=p.has(ht),ut=bt.getClearColor(),_t=bt.getClearAlpha(),It=ut.r,Ot=ut.g,ae=ut.b;St?(v[0]=It,v[1]=Ot,v[2]=ae,v[3]=_t,F.clearBufferuiv(F.COLOR,0,v)):(_[0]=It,_[1]=Ot,_[2]=ae,_[3]=_t,F.clearBufferiv(F.COLOR,0,_))}else z|=F.COLOR_BUFFER_BIT}N&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),P!==null&&P.dispose(),bt.dispose(),ct.dispose(),$.dispose(),Gt.dispose(),Ut.dispose(),A.dispose(),tt.dispose(),B.dispose(),ft.dispose(),dt.dispose(),J.dispose(),it.dispose(),it.removeEventListener("sessionstart",ru),it.removeEventListener("sessionend",au),Ls.stop()};function $t(w){w.preventDefault(),Ah("WebGLRenderer: Context Lost."),C=!0}function At(){Ah("WebGLRenderer: Context Restored."),C=!1;let w=ti.autoReset,N=ot.enabled,G=ot.autoUpdate,z=ot.needsUpdate,H=ot.type;Ft(),ti.autoReset=w,ot.enabled=N,ot.autoUpdate=G,ot.needsUpdate=z,ot.type=H}function pt(w){Dt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){let N=w.target;N.removeEventListener("dispose",Yt),Ze(N)}function Ze(w){mn(w),Ut.remove(w)}function mn(w){let N=Ut.get(w).programs;N!==void 0&&(N.forEach(function(G){J.releaseProgram(G)}),(w.isShaderMaterial||w.isNodeMaterial)&&J.releaseShaderCache(w))}this.renderBufferDirect=function(w,N,G,z,H,ht){N===null&&(N=Zi);let St=H.isMesh&&H.matrixWorld.determinantAffine()<0,ut=Xd(w,N,G,z,H);lt.setMaterial(z,St);let _t=G.index,It=1;if(z.wireframe===!0){if(_t=B.getWireframeAttribute(G),_t===void 0)return;It=2}let Ot=G.drawRange,ae=G.attributes.position,Tt=Ot.start*It,Qt=(Ot.start+Ot.count)*It;ht!==null&&(Tt=Math.max(Tt,ht.start*It),Qt=Math.min(Qt,(ht.start+ht.count)*It)),_t!==null?(Tt=Math.max(Tt,0),Qt=Math.min(Qt,_t.count)):ae!=null&&(Tt=Math.max(Tt,0),Qt=Math.min(Qt,ae.count));let ke=Qt-Tt;if(ke<0||ke===1/0)return;ft.setup(H,z,ut,G,_t);let Ee,Me=X;if(_t!==null&&(Ee=S.get(_t),Me=et,Me.setIndex(Ee)),H.isMesh)z.wireframe===!0?(lt.setLineWidth(z.wireframeLinewidth*an()),Me.setMode(F.LINES)):Me.setMode(F.TRIANGLES);else if(H.isLine){let Ci=z.linewidth;Ci===void 0&&(Ci=1),lt.setLineWidth(Ci*an()),H.isLineSegments?Me.setMode(F.LINES):H.isLineLoop?Me.setMode(F.LINE_LOOP):Me.setMode(F.LINE_STRIP)}else H.isPoints?Me.setMode(F.POINTS):H.isSprite&&Me.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))Me.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ci=H._multiDrawStarts,wt=H._multiDrawCounts,Fi=H._multiDrawCount,xe=_t?S.get(_t).bytesPerElement:1,Ds=Ut.get(z).currentProgram.getUniforms();for(let Ri=0;Ri<Fi;Ri++)Ds.setValue(F,"_gl_DrawID",Ri),Me.render(Ci[Ri]/xe,wt[Ri])}else if(H.isInstancedMesh)Me.renderInstances(Tt,ke,H.count);else if(G.isInstancedBufferGeometry){let Ci=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,wt=Math.min(G.instanceCount,Ci);Me.renderInstances(Tt,ke,wt)}else Me.render(Tt,ke)};function su(w,N,G,z){D!==null&&w.isNodeMaterial&&D.setObject(z,w),ze===!0&&Y.setState(w,G,!1),w.transparent===!0&&w.side===Un&&w.forceSinglePass===!1?(w.side=si,w.needsUpdate=!0,Xr(w,N,z),w.side=vs,w.needsUpdate=!0,Xr(w,N,z),w.side=Un):Xr(w,N,z)}this.compile=function(w,N,G=null){G===null&&(G=w),D!==null&&D.renderStart(w,N,G),M=$.get(G),M.init(N),T.push(M),G.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),w!==G&&w.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),sn=this.localClippingEnabled,ze=Y.init(this.clippingPlanes,sn),ze===!0&&Y.setGlobalState(this.clippingPlanes,N),D!==null&&ot.render(M.state.shadowsArray,G,N);let z=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ht=H.material;if(ht)if(Array.isArray(ht))for(let St=0;St<ht.length;St++){let ut=ht[St];su(ut,G,N,H),z.add(ut)}else su(ht,G,N,H),z.add(ht)}),M=T.pop(),D!==null&&D.renderEnd(),z},this.compileAsync=function(w,N,G=null){let z=this.compile(w,N,G);return new Promise(H=>{function ht(){if(z.forEach(function(St){let _t=Ut.get(St).currentProgram;(_t===void 0||_t.isReady())&&z.delete(St)}),z.size===0){H(w);return}setTimeout(ht,10)}Fe.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ec=null;function Gd(w){Ec&&Ec(w)}function ru(){Ls.stop()}function au(){Ls.start()}let Ls=new sd;Ls.setAnimationLoop(Gd),typeof self<"u"&&Ls.setContext(self),this.setAnimationLoop=function(w){Ec=w,it.setAnimationLoop(w),w===null?Ls.stop():Ls.start()},it.addEventListener("sessionstart",ru),it.addEventListener("sessionend",au),this.render=function(w,N){if(N!==void 0&&N.isCamera!==!0){Dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;D!==null&&D.renderStart(w,N);let G=it.enabled===!0&&it.isPresenting===!0,z=P!==null&&(K===null||G)&&P.begin(R,K);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(N),N=it.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,N,K),M=$.get(w,T.length),M.init(N),M.state.textureUnits=Gt.getTextureUnits(),T.push(M),Ue.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?vi.setFromArrayCamera(N):re.setFromProjectionMatrix(Ue,cn,N.reversedDepth),sn=this.localClippingEnabled,ze=Y.init(this.clippingPlanes,sn),E=ct.get(w,x.length),E.init(),x.push(E),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let St=R.xr.getDepthSensingMesh();St!==null&&Ac(St,N,-1/0,R.sortObjects)}Ac(w,N,0,R.sortObjects),E.finish(),D!==null&&D.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(Wt,Ye),rn=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,rn&&bt.addToRenderList(E,w),this.info.autoReset===!0&&this.info.reset(),ze===!0&&Y.beginShadows();let H=M.state.shadowsArray;if(ot.render(H,w,N),ze===!0&&Y.endShadows(),(z&&P.hasRenderPass())===!1){let St=E.opaque,ut=E.transmissive;if(M.setupLights(),N.isArrayCamera){let _t=N.cameras;if(ut.length>0)for(let It=0,Ot=_t.length;It<Ot;It++){let ae=_t[It];lu(St,ut,w,ae)}rn&&bt.render(w);for(let It=0,Ot=_t.length;It<Ot;It++){let ae=_t[It];ou(E,w,ae,ae.viewport)}}else ut.length>0&&lu(St,ut,w,N),rn&&bt.render(w),ou(E,w,N)}K!==null&&V===0&&(Gt.updateMultisampleRenderTarget(K),Gt.updateRenderTargetMipmap(K)),z&&P.end(R),w.isScene===!0&&w.onAfterRender(R,w,N),ft.resetDefaultState(),W=-1,j=null,T.pop(),T.length>0?(M=T[T.length-1],Gt.setTextureUnits(M.state.textureUnits),ze===!0&&Y.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,D!==null&&D.renderEnd()};function Ac(w,N,G,z){if(w.visible===!1)return;if(w.layers.test(N.layers)){if(w.isGroup)G=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(N);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let St=N.isArrayCamera?vi:re;if(!w.frustumCulled||w.intersectsFrustum(St)){z&&yi.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ue);let ut=tt.update(w),_t=w.material;_t.visible&&E.push(w,ut,_t,G,yi.z,null,N)}}else if(w.isMesh||w.isLine||w.isPoints){let St=N.isArrayCamera?vi:re;if(!w.frustumCulled||w.intersectsFrustum(St)){let ut=tt.update(w),_t=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),yi.copy(w.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),yi.copy(ut.boundingSphere.center)),yi.applyMatrix4(w.matrixWorld).applyMatrix4(Ue)),Array.isArray(_t)){let It=ut.groups;for(let Ot=0,ae=It.length;Ot<ae;Ot++){let Tt=It[Ot],Qt=_t[Tt.materialIndex];Qt&&Qt.visible&&E.push(w,ut,Qt,G,yi.z,Tt,N)}}else _t.visible&&E.push(w,ut,_t,G,yi.z,null,N)}}}let ht=w.children;for(let St=0,ut=ht.length;St<ut;St++)Ac(ht[St],N,G,z)}function ou(w,N,G,z){let{opaque:H,transmissive:ht,transparent:St}=w;M.setupLightsView(G),ze===!0&&Y.setGlobalState(R.clippingPlanes,G),z&&lt.viewport(vt.copy(z)),H.length>0&&ja(H,N,G),ht.length>0&&ja(ht,N,G),St.length>0&&ja(St,N,G),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function lu(w,N,G,z){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Tt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new Xe(1,1,{generateMipmaps:!0,type:Tt?ri:qi,minFilter:qs,samples:Math.max(4,Oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let ht=M.state.transmissionRenderTarget[z.id],St=z.viewport||vt;ht.setSize(St.z*R.transmissionResolutionScale,St.w*R.transmissionResolutionScale);let ut=R.getRenderTarget(),_t=R.getActiveCubeFace(),It=R.getActiveMipmapLevel();R.setRenderTarget(ht),R.getClearColor(Z),gt=R.getClearAlpha(),gt<1&&R.setClearColor(16777215,.5),R.clear(),rn&&bt.render(G);let Ot=R.toneMapping;R.toneMapping=Fn;let ae=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),ze===!0&&Y.setGlobalState(R.clippingPlanes,z),ja(w,G,z),Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Qt=0,ke=N.length;Qt<ke;Qt++){let Ee=N[Qt],{object:Me,geometry:Ci,material:wt,group:Fi}=Ee;if(wt.side===Un&&Me.layers.test(z.layers)){let xe=wt.side;wt.side=si,wt.needsUpdate=!0,cu(Me,G,z,Ci,wt,Fi),wt.side=xe,wt.needsUpdate=!0,Tt=!0}}Tt===!0&&(Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht))}R.setRenderTarget(ut,_t,It),R.setClearColor(Z,gt),ae!==void 0&&(z.viewport=ae),R.toneMapping=Ot}function ja(w,N,G){let z=N.isScene===!0?N.overrideMaterial:null;for(let H=0,ht=w.length;H<ht;H++){let St=w[H],{object:ut,geometry:_t,group:It}=St,Ot=St.material;Ot.allowOverride===!0&&z!==null&&(Ot=z),ut.layers.test(G.layers)&&cu(ut,N,G,_t,Ot,It)}}function cu(w,N,G,z,H,ht){D!==null&&H.isNodeMaterial&&D.setObject(w,H),w.onBeforeRender(R,N,G,z,H,ht),w.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(R,N,G,z,w,ht),H.transparent===!0&&H.side===Un&&H.forceSinglePass===!1?(H.side=si,H.needsUpdate=!0,R.renderBufferDirect(G,N,z,H,w,ht),H.side=vs,H.needsUpdate=!0,R.renderBufferDirect(G,N,z,H,w,ht),H.side=Un):R.renderBufferDirect(G,N,z,H,w,ht),w.onAfterRender(R,N,G,z,H,ht)}function hu(w){let N=0;for(let G of w)G.texture!==null&&N++;return N}function Xr(w,N,G){N.isScene!==!0&&(N=Zi);let z=Ut.get(w),H=M.state.lights,ht=M.state.shadowsArray,St=H.state.version,ut=J.getParameters(w,H.state,ht,N,G,M.state.lightProbeGridArray),_t=J.getProgramCacheKey(ut),It=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Ot=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;z.envMap=A.get(w.envMap||z.environment,Ot),z.envMapRotation=z.environment!==null&&w.envMap===null?N.environmentRotation:w.envMapRotation,It===void 0&&(w.addEventListener("dispose",Yt),It=new Map,z.programs=It,z.programVariants=new Map);let ae=It.get(_t);if(ae!==void 0){if(z.currentProgram===ae&&z.lightsStateVersion===St)return fu(w,ut),ae}else ut.uniforms=J.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,G,ut),w.onBeforeCompile(ut,R),ae=J.acquireProgram(ut,_t),It.set(_t,ae),z.uniforms=ut.uniforms;let Tt=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Tt.clippingPlanes=Y.uniform),fu(w,ut),z.needsLights=$d(w),z.lightsStateVersion=St,z.needsLights&&(Tt.ambientLightColor.value=H.state.ambient,Tt.sunLights.value=H.state.sun,Tt.sunLightShadows.value=H.state.sunShadow,Tt.directionalLights.value=H.state.directional,Tt.directionalLightShadows.value=H.state.directionalShadow,Tt.spotLights.value=H.state.spot,Tt.spotLightShadows.value=H.state.spotShadow,Tt.rectAreaLights.value=H.state.rectArea,Tt.ltc_1.value=H.state.rectAreaLTC1,Tt.ltc_2.value=H.state.rectAreaLTC2,Tt.pointLights.value=H.state.point,Tt.pointLightShadows.value=H.state.pointShadow,Tt.hemisphereLights.value=H.state.hemi,Tt.sunShadowMatrix.value=H.state.sunShadowMatrix,Tt.sunShadowCascade.value=H.state.sunShadowCascade,Tt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Tt.spotLightMatrix.value=H.state.spotLightMatrix,Tt.spotLightMap.value=H.state.spotLightMap,Tt.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=hu(M.state.lightProbeGridArray),z.currentProgram=ae,z.uniformsList=null,ae}function Wd(w,N,G,z,H){let ht=Ut.get(w),St=ht.currentProgram.id+","+z+","+H,ut=ht.programVariants.get(St);return ut===void 0?(ut=Xr(w,N,G),ht.programVariants.set(St,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=z,ht.toneMapping=H),ut}function uu(w){if(w.uniformsList===null){let N=w.currentProgram.getUniforms();w.uniformsList=Lr.seqWithValue(N.seq,w.uniforms)}return w.uniformsList}function fu(w,N){let G=Ut.get(w);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function Xd(w,N,G,z,H){N.isScene!==!0&&(N=Zi),Gt.resetTextureUnits();let ht=N.fog,St=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,ut=K===null?R.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:te.workingColorSpace,_t=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,It=A.get(z.envMap||St,_t),Ot=z.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,ae=!!G.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Tt=!!G.morphAttributes.position,Qt=!!G.morphAttributes.normal,ke=!!G.morphAttributes.color,Ee=Fn;z.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ee=R.toneMapping);let Me=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ci=Me!==void 0?Me.length:0,wt=Ut.get(z),Fi=M.state.lights;if(ze===!0&&(sn===!0||w!==j)){let Ie=w===j&&z.id===W;Y.setState(z,w,Ie)}let xe=!1,Ds=!1;z.version===wt.__version?wt.needsLights&&wt.lightsStateVersion!==Fi.state.version||H.isBatchedMesh&&wt.batching===!1||!H.isBatchedMesh&&wt.batching===!0||H.isBatchedMesh&&wt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&wt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&wt.instancing===!1||!H.isInstancedMesh&&wt.instancing===!0||H.isSkinnedMesh&&wt.skinning===!1||!H.isSkinnedMesh&&wt.skinning===!0||H.isInstancedMesh&&wt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&wt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&wt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&wt.instancingMorph===!1&&H.morphTexture!==null||wt.envMap!==It||z.fog===!0&&wt.fog!==ht||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==Y.numPlanes||wt.numIntersection!==Y.numIntersection)||wt.vertexAlphas!==Ot||wt.vertexTangents!==ae||wt.morphTargets!==Tt||wt.morphNormals!==Qt||wt.morphColors!==ke||wt.morphTargetsCount!==Ci||wt.numLightProbeGrids!==hu(M.state.lightProbeGridArray)?xe=!0:(wt.outputColorSpace!==ut||wt.toneMapping!==Ee)&&(Ds=!0):(xe=!0,wt.__version=z.version);let Ri=wt.currentProgram;(xe===!0||Ds===!0)&&(Ri=Ds===!0?Wd(z,N,H,ut,Ee):Xr(z,N,H),D&&z.isNodeMaterial&&D.onUpdateProgram(z,Ri,wt));let Qa=!1,as=!1,Ns=!1,fe=Ri.getUniforms(),ui=wt.uniforms;if(lt.useProgram(Ri.program)&&(Qa=!0,as=!0,Ns=!0),z.id!==W&&(W=z.id,as=!0),Qa||j!==w){lt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),fe.setValue(F,"projectionMatrix",w.projectionMatrix),fe.setValue(F,"viewMatrix",w.matrixWorldInverse);let ei=fe.map.cameraPosition;ei!==void 0&&ei.setValue(F,pn.setFromMatrixPosition(w.matrixWorld)),Oe.logarithmicDepthBuffer&&fe.setValue(F,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&fe.setValue(F,"isOrthographic",w.isOrthographicCamera===!0),j!==w&&(j=w,as=!0,Ns=!0)}if(wt.needsLights&&(Fi.state.sunShadowMap.length>0&&fe.setValue(F,"sunShadowMap",Fi.state.sunShadowMap,Gt),Fi.state.directionalShadowMap.length>0&&fe.setValue(F,"directionalShadowMap",Fi.state.directionalShadowMap,Gt),Fi.state.spotShadowMap.length>0&&fe.setValue(F,"spotShadowMap",Fi.state.spotShadowMap,Gt),Fi.state.pointShadowMap.length>0&&fe.setValue(F,"pointShadowMap",Fi.state.pointShadowMap,Gt)),H.isSkinnedMesh){fe.setOptional(F,H,"bindMatrix"),fe.setOptional(F,H,"bindMatrixInverse");let Ie=H.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),fe.setValue(F,"boneTexture",Ie.boneTexture,Gt))}H.isBatchedMesh&&(fe.setOptional(F,H,"batchingTexture"),fe.setValue(F,"batchingTexture",H._matricesTexture,Gt),fe.setOptional(F,H,"batchingIdTexture"),fe.setValue(F,"batchingIdTexture",H._indirectTexture,Gt),fe.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&fe.setValue(F,"batchingColorTexture",H._colorsTexture,Gt));let gn=G.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&I.update(H,G,Ri),(as||wt.receiveShadow!==H.receiveShadow)&&(wt.receiveShadow=H.receiveShadow,fe.setValue(F,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(ui.envMapIntensity.value=N.environmentIntensity),ui.dfgLUT!==void 0&&(ui.dfgLUT.value=P3()),as){if(fe.setValue(F,"toneMappingExposure",R.toneMappingExposure),wt.needsLights&&qd(ui,Ns),ht&&z.fog===!0&&rt.refreshFogUniforms(ui,ht),rt.refreshMaterialUniforms(ui,z,xt,Lt,M.state.transmissionRenderTarget[w.id]),wt.needsLights&&wt.numLightProbeGrids>0){let Ie=y,ei=0;for(let wn of M.state.lightProbeGridArray)wn.texture!==null&&(Ie.textures[ei]=wn.texture,Ie.min[ei]=wn.boundingBox.min,Ie.max[ei]=wn.boundingBox.max,Ie.resolution[ei]=wn.resolution,Ie.intensity[ei]=wn.intensity,ei++);for(let wn in Ie)Ie[wn].length=ei;ui.probesSH.value=Ie.textures,ui.probesMin.value=Ie.min,ui.probesMax.value=Ie.max,ui.probesResolution.value=Ie.resolution,ui.probesIntensity.value=Ie.intensity}Lr.upload(F,uu(wt),ui,Gt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Lr.upload(F,uu(wt),ui,Gt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&fe.setValue(F,"center",H.center),fe.setValue(F,"modelViewMatrix",H.modelViewMatrix),fe.setValue(F,"normalMatrix",H.normalMatrix),fe.setValue(F,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let Ie=z.uniformsGroups;for(let ei=0,wn=Ie.length;ei<wn;ei++){let pu=Ie[ei];dt.update(pu,Ri),dt.bind(pu,Ri)}}return Ri}function qd(w,N){w.ambientLightColor.needsUpdate=N,w.sunLights.needsUpdate=N,w.sunLightShadows.needsUpdate=N,w.directionalLights.needsUpdate=N,w.directionalLightShadows.needsUpdate=N,w.pointLights.needsUpdate=N,w.pointLightShadows.needsUpdate=N,w.spotLights.needsUpdate=N,w.spotLightShadows.needsUpdate=N,w.rectAreaLights.needsUpdate=N,w.hemisphereLights.needsUpdate=N}function $d(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(w,N,G){let z=Ut.get(w);z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ut.get(w.texture).__webglTexture=N,Ut.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:G,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,N){let G=Ut.get(w);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(w,N=0,G=0){K=w,q=N,V=G;let z=null,H=!1,ht=!1;if(w){let ut=Ut.get(w);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(F.FRAMEBUFFER,ut.__webglFramebuffer),vt.copy(w.viewport),yt.copy(w.scissor),ie=w.scissorTest,lt.viewport(vt),lt.scissor(yt),lt.setScissorTest(ie),W=-1;return}else if(ut.__webglFramebuffer===void 0)Gt.setupRenderTarget(w);else if(ut.__hasExternalTextures)Gt.rebindTextures(w,Ut.get(w.texture).__webglTexture,Ut.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ot=w.depthTexture;if(ut.__boundDepthTexture!==Ot){if(Ot!==null&&Ut.has(Ot)&&(w.width!==Ot.image.width||w.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(w)}}let _t=w.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ht=!0);let It=Ut.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(It[N])?z=It[N][G]:z=It[N],H=!0):w.samples>0&&Gt.useMultisampledRTT(w)===!1?z=Ut.get(w).__webglMultisampledFramebuffer:Array.isArray(It)?z=It[G]:z=It,vt.copy(w.viewport),yt.copy(w.scissor),ie=w.scissorTest}else vt.copy(Nt).multiplyScalar(xt).round(),yt.copy(ve).multiplyScalar(xt).round(),ie=Ne;if(G!==0&&(z=L),lt.bindFramebuffer(F.FRAMEBUFFER,z)&&lt.drawBuffers(w,z),lt.viewport(vt),lt.scissor(yt),lt.setScissorTest(ie),H){let ut=Ut.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,ut.__webglTexture,G)}else if(ht){let ut=N;for(let _t=0;_t<w.textures.length;_t++){let It=Ut.get(w.textures[_t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_t,It.__webglTexture,G,ut)}}else if(w!==null&&G!==0){let ut=Ut.get(w.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ut.__webglTexture,G)}W=-1};function du(w){let N=Ut.get(w);return(N.__readFormat!==w.format||N.__readType!==w.type)&&(N.__readFormat=w.format,N.__readType=w.type,N.__formatReadable=Oe.textureFormatReadable(w.format),N.__typeReadable=Oe.textureTypeReadable(w.type)),N}this.readRenderTargetPixels=function(w,N,G,z,H,ht,St,ut=0){if(!(w&&w.isWebGLRenderTarget)){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t){let It=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,_t);try{let Ot=w.textures[ut],ae=Ot.format,Tt=Ot.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let Qt=du(Ot);if(Qt.__formatReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){Dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=w.width-z&&G>=0&&G<=w.height-H&&F.readPixels(N,G,z,H,st.convert(ae),st.convert(Tt),ht)}finally{lt.bindFramebuffer(F.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(w,N,G,z,H,ht,St,ut=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ut.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t)if(N>=0&&N<=w.width-z&&G>=0&&G<=w.height-H){let It=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,_t);let Ot=w.textures[ut],ae=Ot.format,Tt=Ot.type;w.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ut);let Qt=du(Ot);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ke),F.bufferData(F.PIXEL_PACK_BUFFER,ht.byteLength,F.STREAM_READ),F.readPixels(N,G,z,H,st.convert(ae),st.convert(Tt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(F.READ_FRAMEBUFFER,It);let Ee=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Lf(F,Ee,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ke),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ht),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ke),F.deleteSync(Ee),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,N=null,G=0){let z=Math.pow(2,-G),H=Math.floor(w.image.width*z),ht=Math.floor(w.image.height*z),St=N!==null?N.x:0,ut=N!==null?N.y:0;Gt.setTexture2D(w,0),lt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,St,ut,H,ht),lt.unbindTexture()},this.copyTextureToTexture=function(w,N,G=null,z=null,H=0,ht=0){let St,ut,_t,It,Ot,ae,Tt,Qt,ke,Ee=w.isCompressedTexture?w.mipmaps[ht]:w.image;if(G!==null)St=G.max.x-G.min.x,ut=G.max.y-G.min.y,_t=G.isBox3?G.max.z-G.min.z:1,It=G.min.x,Ot=G.min.y,ae=G.isBox3?G.min.z:0;else{let fe=Math.pow(2,-H);St=Math.floor(w.width*fe),ut=Math.floor(w.height*fe),w.isDataArrayTexture?_t=Ee.depth:w.isData3DTexture?_t=Math.floor(Ee.depth*fe):_t=1,It=0,Ot=0,ae=0}z!==null?(Tt=z.x,Qt=z.y,ke=z.z):(Tt=0,Qt=0,ke=0);let Me=st.convert(N.format),Ci=st.convert(N.type),wt;N.isData3DTexture?(Gt.setTexture3D(N,0),wt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Gt.setTexture2DArray(N,0),wt=F.TEXTURE_2D_ARRAY):(Gt.setTexture2D(N,0),wt=F.TEXTURE_2D),lt.activeTexture(F.TEXTURE0),lt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),lt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),lt.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);let Fi=lt.getParameter(F.UNPACK_ROW_LENGTH),xe=lt.getParameter(F.UNPACK_IMAGE_HEIGHT),Ds=lt.getParameter(F.UNPACK_SKIP_PIXELS),Ri=lt.getParameter(F.UNPACK_SKIP_ROWS),Qa=lt.getParameter(F.UNPACK_SKIP_IMAGES);lt.pixelStorei(F.UNPACK_ROW_LENGTH,Ee.width),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ee.height),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,It),lt.pixelStorei(F.UNPACK_SKIP_ROWS,Ot),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,ae);let as=w.isDataArrayTexture||w.isData3DTexture,Ns=N.isDataArrayTexture||N.isData3DTexture;if(w.isDepthTexture){let fe=Ut.get(w),ui=Ut.get(N),gn=Ut.get(fe.__renderTarget),Ie=Ut.get(ui.__renderTarget);lt.bindFramebuffer(F.READ_FRAMEBUFFER,gn.__webglFramebuffer),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let ei=0;ei<_t;ei++)as&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.get(w).__webglTexture,H,ae+ei),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ut.get(N).__webglTexture,ht,ke+ei)),F.blitFramebuffer(It,Ot,It+St,Ot+ut,Tt,Qt,Tt+St,Qt+ut,F.DEPTH_BUFFER_BIT,F.NEAREST);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Ut.has(w)){let fe=Ut.get(w),ui=Ut.get(N);lt.bindFramebuffer(F.READ_FRAMEBUFFER,U),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,k);for(let gn=0;gn<_t;gn++)as?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,fe.__webglTexture,H,ae+gn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,fe.__webglTexture,H),Ns?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ui.__webglTexture,ht,ke+gn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ui.__webglTexture,ht),H!==0?F.blitFramebuffer(It,Ot,It+St,Ot+ut,Tt,Qt,Tt+St,Qt+ut,F.COLOR_BUFFER_BIT,F.NEAREST):Ns?F.copyTexSubImage3D(wt,ht,Tt,Qt,ke+gn,It,Ot,St,ut):F.copyTexSubImage2D(wt,ht,Tt,Qt,It,Ot,St,ut);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Ns?w.isDataTexture||w.isData3DTexture?F.texSubImage3D(wt,ht,Tt,Qt,ke,St,ut,_t,Me,Ci,Ee.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(wt,ht,Tt,Qt,ke,Ee.width,Ee.height,_t,Me,Ee.data):F.texSubImage3D(wt,ht,Tt,Qt,ke,St,ut,_t,Me,Ci,Ee):w.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ht,Tt,Qt,St,ut,Me,Ci,Ee.data):w.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ht,Tt,Qt,Ee.width,Ee.height,Me,Ee.data):F.texSubImage2D(F.TEXTURE_2D,ht,Tt,Qt,St,ut,Me,Ci,Ee);lt.pixelStorei(F.UNPACK_ROW_LENGTH,Fi),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,xe),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ds),lt.pixelStorei(F.UNPACK_SKIP_ROWS,Ri),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,Qa),ht===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&F.generateMipmap(wt),lt.unbindTexture()},this.initRenderTarget=function(w){Ut.get(w).__webglFramebuffer===void 0&&Gt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Gt.setTextureCube(w,0):w.isData3DTexture?Gt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Gt.setTexture2DArray(w,0):Gt.setTexture2D(w,0),lt.unbindTexture()},this.resetState=function(){q=0,V=0,K=null,lt.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var ic=class extends ks{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ki;t.deleteAttribute("uv");let e=new ni({side:si}),i=new ni,n=new Vs(16777215,900,28,2);n.position.set(.418,16.199,.3),this.add(n);let r=new jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Kn(t,i,6),o=new mi;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new jt(t,Fr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new jt(t,Fr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new jt(t,Fr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new jt(t,Fr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new jt(t,Fr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new jt(t,Fr(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Fr(s){return new ga({color:0,emissive:16777215,emissiveIntensity:s})}var Or={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var en=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},L3=new Gs(-1,1,1,-1,0,1),Wh=class extends ii{constructor(){super(),this.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ne([0,2,0,0,2,0],2))}},D3=new Wh,Ms=class{constructor(t){this._mesh=new jt(D3,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,L3)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var nc=class extends en{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Ke?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=is.clone(t.uniforms),this.material=new Ke({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ms(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Xa=class extends en{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let n=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),r.buffers.stencil.setFunc(n.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(n.EQUAL,1,4294967295),r.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),r.buffers.stencil.setLocked(!0)}},sc=class extends en{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var rc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Et);this._width=i.width,this._height=i.height,e=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ri}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new nc(Or),this.copyPass.material.blending=Qn,this.timer=new Ma}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let n=0,r=this.passes.length;n<r;n++){let a=this.passes[n];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Xa!==void 0&&(a instanceof Xa?i=!0:a instanceof sc&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ac=class extends en{constructor(t,e,i=null,n=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Rt}render(t,e,i){let n=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=n}};var gd={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Rt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Br=class s extends en{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new Et(t.x,t.y):new Et(256,256),this.clearColor=new Rt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(r,a,{type:ri,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Xe(r,a,{type:ri,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Xe(r,a,{type:ri,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=gd;this.highPassUniforms=is.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ke({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Et(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=is.clone(Or.uniforms),this.blendMaterial=new Ke({uniforms:this.copyUniforms,vertexShader:Or.vertexShader,fragmentShader:Or.fragmentShader,premultipliedAlpha:!0,blending:Ta,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Rt,this._oldClearAlpha=1,this._basic=new Ge,this._fsQuad=new Ms(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,n),this.renderTargetsVertical[r].setSize(i,n),this.separableBlurMaterials[r].uniforms.invSize.value=new Et(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(i*i))/i);let n=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;n.push((a*o+(a+1)*l)/c),r.push(c)}return new Ke({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new Et(.5,.5)},direction:{value:new Et(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:n},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Ke({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Br.BlurDirectionX=new Et(1,0);Br.BlurDirectionY=new Et(0,1);var qa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var oc=class extends en{constructor(){super(),this.isOutputPass=!0,this.uniforms=is.clone(qa.uniforms),this.material=new Er({name:qa.name,uniforms:this.uniforms,vertexShader:qa.vertexShader,fragmentShader:qa.fragmentShader}),this._fsQuad=new Ms(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},te.getTransfer(this._outputColorSpace)===ge&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ea?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Aa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ca?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ra?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Pa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ia&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var $a=new O;function un(s,t,e,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),l=Math.PI/4;$a.copy(t),$a[i]=0,$a.normalize();let c=.5*a/(a+o),h=1-$a.angleTo(s)/l;return Math.sign($a[e])===1?h*c:o/(a+o)+c+c*(1-h)}var lc=class s extends ki{constructor(t=1,e=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,c=new O,h=new O(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,b=new O,m=.5/a;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:b.set(1,0,0),d[v+0]=un(b,c,"z","y",r,i),d[v+1]=1-un(b,c,"y","z",r,e);break;case 1:b.set(-1,0,0),d[v+0]=1-un(b,c,"z","y",r,i),d[v+1]=1-un(b,c,"y","z",r,e);break;case 2:b.set(0,1,0),d[v+0]=1-un(b,c,"x","z",r,t),d[v+1]=un(b,c,"z","x",r,i);break;case 3:b.set(0,-1,0),d[v+0]=1-un(b,c,"x","z",r,t),d[v+1]=1-un(b,c,"z","x",r,i);break;case 4:b.set(0,0,1),d[v+0]=1-un(b,c,"x","y",r,t),d[v+1]=1-un(b,c,"y","x",r,e);break;case 5:b.set(0,0,-1),d[v+0]=un(b,c,"x","y",r,t),d[v+1]=1-un(b,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};function Xh(s,t=!1){let e=s[0].index!==null,i=new Set(Object.keys(s[0].attributes)),n=new Set(Object.keys(s[0].morphAttributes)),r={},a={},o=s[0].morphTargetsRelative,l=new ii;l.morphTargetsRelative=o;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let d=s[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=xd(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let b=0;b<a[h].length;++b)d.push(a[h][b][f]);let g=xd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function xd(s){let t,e,i,n=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Hi:h.gpuType;if(n===-1&&(n=u),n!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new wi(a,e,i),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){let b=h.getComponent(f,g);o.setComponent(f+u,g,b)}}else a.set(h.array,l);l+=h.count*e}return n!==void 0&&(o.gpuType=n),o}var N3=new Float64Array(1),e_=new Int32Array(N3.buffer);var Ya=new Rt;function hc(s,t,e=0,i=0,n=0,r=0,a=0,o=0,l=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),s.deleteAttribute("uv1"),(r||a||o)&&s.applyMatrix4(new de().makeRotationFromEuler(new Xi(r,a,o))),s.translate(e,i,n),Ya.set(t),l&&Ya.multiplyScalar(l);let c=s.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h[u*3]=Ya.r,h[u*3+1]=Ya.g,h[u*3+2]=Ya.b;return s.setAttribute("color",new wi(h,3)),s.userData.glow=!!l,s}var nt=(s,t,e,i,n,r,a,o={})=>hc(o.sharp?new ki(s,t,e):new lc(s,t,e,2,o.r??Math.min(s,t,e)*.22),i,n,r,a,o.rx,o.ry,o.rz,o.glow),at=(s,t,e,i,n,r,a,o={})=>hc(new da(s,t,e,o.s||18),i,n,r,a,o.rx,o.ry,o.rz,o.glow),li=(s,t,e,i,n,r={})=>hc(new pa(s,16,10,0,7,0,r.half?Math.PI/2:Math.PI),t,e,i,n,0,0,0,r.glow),ue=(s,t,e,i,n,r,a,o={})=>at(t,s,e,i,n+e/2,r,a,{rz:-Math.PI/2,...o}),gi=s=>{let t=s.filter(i=>!i.userData.glow),e=s.filter(i=>i.userData.glow);return{p:t.length?Xh(t):null,g:e.length?Xh(e):null}},Vt="#2b2a30",U3="#37363d",be="#8d929c",$i="#f3e6c8",F3="#ffe9a8";function Ni(s,t,e=.42,i=.62,n=U3){let r=[];for(let a of[-1,1]){let o=a*(t/2-e/2);r.push(nt(s,i,e,n,0,i/2,o,{r:i*.42}));let l=Math.max(3,Math.round(s/.5));for(let h=0;h<l;h++)r.push(at(i*.3,i*.3,.06,be,-s/2+s/l*(h+.5),i*.46,o+a*e*.5,{rx:Math.PI/2,s:12}));let c=Math.round(s/.26);for(let h=0;h<c;h++)r.push(nt(.1,.06,e*1.02,"#1f1e24",-s/2+.16+(s-.32)/(c-1)*h,i+.005,o,{sharp:1}))}return r}var Sn=(s,t,e,i=F3)=>[-1,1].flatMap(n=>[at(.12,.12,.1,Vt,s,t,n*e,{rz:Math.PI/2}),at(.09,.09,.12,i,s+.02,t,n*e,{rz:Math.PI/2,glow:2.2})]),cc=(s,t)=>"#"+new Rt(s).offsetHSL(0,0,t).getHexString(),O3={scout:s=>({body:[...Ni(2.1,1.7,.36,.52),nt(1.9,.36,1.06,s,0,.62,0),nt(.8,.3,1,cc(s,-.08),.75,.56,0,{rz:-.42}),nt(1.3,.1,1.72,s,-.1,.62,0),nt(.18,.08,1.5,$i,-1,1.06,0),nt(.1,.34,.1,Vt,-.98,.88,.5),nt(.1,.34,.1,Vt,-.98,.88,-.5),nt(.62,.02,.2,$i,.2,.82,0,{sharp:1}),...Sn(1.02,.66,.42)],turret:[at(.44,.54,.34,s,0,.17,0),at(.3,.36,.1,$i,-.05,.38,0),nt(.4,.22,.4,Vt,.4,.17,0),li(.07,"#ff5a3c",-.05,.46,0,{glow:1.6})],barrel:[ue(.07,.07,.95,be,.45,.2,.1),ue(.07,.07,.95,be,.45,.2,-.1),ue(.1,.1,.16,Vt,1.24,.2,.1),ue(.1,.1,.16,Vt,1.24,.2,-.1)],ty:.8}),hammer:s=>({body:[...Ni(2.4,2,.52,.72),nt(2.2,.5,1.2,s,0,.78,0),nt(.5,.42,1.9,cc(s,-.1),1,.8,0,{rz:-.3}),nt(2,.14,2.04,s,-.1,.82,0),nt(.3,.3,1,Vt,-1.15,.9,0),at(.12,.12,.42,be,-1.15,1.15,.36),at(.12,.12,.42,be,-1.15,1.15,-.36),...Sn(1.2,.98,.6)],turret:[nt(1.3,.58,1.24,s,-.05,.3,0,{r:.16}),nt(.5,.4,1,cc(s,-.1),.6,.28,0),at(.26,.3,.16,$i,-.25,.66,.26),nt(.5,.05,.16,$i,-.3,.6,-.35,{sharp:1}),nt(.3,.36,.9,Vt,-.82,.3,0)],barrel:[ue(.2,.16,1.1,be,.7,.3,0),ue(.27,.27,.36,Vt,1.65,.3,0),ue(.24,.24,.12,s,1.05,.3,0)],ty:1}),engineer:s=>({body:[...Ni(2.2,1.85,.42,.62),nt(2,.42,1.12,s,0,.7,0),nt(.6,.34,1.1,cc(s,-.08),.88,.66,0,{rz:-.35}),nt(1.7,.1,1.86,s,0,.71,0),nt(.55,.36,.66,$i,-.85,1.04,0),nt(.57,.08,.68,Vt,-.85,1.1,0),nt(.22,.24,.5,"#d8463a",.1,.86,.68),at(.14,.14,.4,be,-.3,.9,-.7,{rz:Math.PI/2}),...Sn(1.08,.78,.44)],turret:[at(.52,.62,.42,s,0,.21,0,{s:8}),li(.3,$i,-.05,.42,0,{half:1}),at(.02,.02,.8,Vt,-.36,.8,.3,{s:6}),li(.06,"#7dfff0",-.36,1.22,.3,{glow:2}),nt(.26,.26,.42,Vt,.5,.22,0)],barrel:[ue(.11,.1,1.05,be,.5,.22,0),ue(.15,.15,.22,Vt,1.4,.22,0)],ty:.9}),porcupine:s=>({body:[...Ni(2.2,1.9,.44,.6),nt(2,.42,1.14,s,0,.68,0),nt(1.8,.1,1.92,s,0,.7,0),...[-.7,-.25,.2,.65].flatMap(t=>[-1,1].map(e=>at(0,.11,.36,$i,t,.82,e*.84,{rx:e*.7,s:8}))),nt(.3,.5,1.5,Vt,1.08,.6,0,{rz:-.25}),...Sn(1.12,.92,.5)],turret:[nt(1,.44,.9,s,0,.24,0,{r:.14}),...[-1,1].flatMap(t=>[nt(.9,.42,.36,Vt,-.05,.42,t*.62),...[0,1].flatMap(e=>[0,1].map(i=>at(.08,.08,.05,"#ff7a4a",.41,.33+i*.18,t*.62+(e-.5)*.17,{rz:Math.PI/2,s:10,glow:1.3})))]),at(.2,.24,.12,$i,-.15,.5,0)],barrel:[ue(.16,.24,.8,be,.45,.24,0),ue(.27,.29,.16,Vt,1.2,.24,0)],ty:.88}),e_scout:()=>({body:[...Ni(1.6,1.4,.3,.44),nt(1.4,.34,.86,"#f0c330",0,.54,0),nt(.5,.26,.84,"#b98d16",.6,.5,0,{rz:-.4}),...Sn(.82,.58,.3,"#ff3b4e")],turret:[at(.32,.4,.3,Vt,0,.15,0,{s:8}),li(.09,"#ff3b4e",.2,.3,0,{glow:2})],barrel:[ue(.06,.06,.8,be,.3,.16,0)],ty:.68}),e_grunt:()=>({body:[...Ni(2,1.7,.4,.56),nt(1.8,.4,1,"#5b6274",0,.66,0),nt(1.5,.1,1.72,"#454b5b",0,.68,0),nt(.3,.2,.7,Vt,-.9,.86,0),...Sn(.98,.72,.4,"#ffd23b")],turret:[at(.48,.58,.4,"#b01f3c",0,.2,0,{s:6}),at(.2,.22,.12,Vt,-.1,.44,0)],barrel:[ue(.1,.1,.95,be,.45,.2,0),ue(.14,.14,.18,Vt,1.25,.2,0)],ty:.85}),e_bomber:()=>({body:[...Ni(1.5,1.5,.34,.5,"#2a2320"),nt(1.2,.3,.8,"#3a3236",0,.5,0)],turret:[li(.58,"#26242c",0,.34,0),at(.16,.18,.2,be,0,.92,0),li(.13,"#ff5a1f",0,1.08,0,{glow:3}),...[0,1,2,3].map(s=>nt(.1,.5,.5,"#ff8a1f",Math.cos(s*1.57)*.55,.34,Math.sin(s*1.57)*.55,{ry:-s*1.57,r:.04}))],barrel:[],ty:.62}),e_heavy:()=>({body:[...Ni(2.7,2.35,.6,.84),nt(2.5,.6,1.4,"#5b6a4a",0,.9,0),nt(.6,.5,2.3,"#424e35",1.1,.86,0,{rz:-.35}),nt(2.2,.14,2.36,"#424e35",-.1,.95,0),...Sn(1.36,1,.8,"#ffb13b")],turret:[nt(1.5,.66,1.5,"#5b6a4a",-.05,.34,0,{r:.2}),at(.28,.34,.2,Vt,-.3,.76,.3),nt(.36,.4,1.3,Vt,-.85,.36,0)],barrel:[-.4,0,.4].flatMap(s=>[ue(.13,.12,1,be,.65,.34,s),ue(.18,.18,.22,Vt,1.5,.34,s)]),ty:1.2}),e_sniper:()=>({body:[...Ni(2.2,1.5,.34,.5),nt(1.9,.32,.9,"#7a4fd0",0,.58,0),nt(.7,.24,1.5,"#553399",-.6,.64,0)],turret:[nt(.9,.36,.62,"#7a4fd0",-.1,.2,0),at(.16,.16,.5,Vt,.05,.48,0,{rz:Math.PI/2}),at(.12,.12,.06,"#ff2f6a",.32,.48,0,{rz:Math.PI/2,glow:2.6})],barrel:[ue(.075,.06,1.9,be,.3,.2,0),ue(.13,.13,.24,Vt,2.1,.2,0)],ty:.76}),e_mortar:()=>({body:[...Ni(2,1.85,.44,.6),nt(1.9,.46,1.1,"#a8783c",0,.7,0),nt(.5,.5,1.3,"#7d5627",-.8,.95,0),...[-.4,0,.4].map(s=>li(.17,Vt,-.8,1.26,s))],turret:[at(.56,.66,.3,"#7d5627",0,.15,0),at(.36,.44,1,Vt,.16,.66,0,{rz:-.5}),at(.4,.4,.16,"#a8783c",.4,1.08,0,{rz:-.5}),at(.27,.27,.04,"#ff7a1f",.44,1.16,0,{rz:-.5,glow:1.8})],barrel:[],ty:.92}),e_shield:()=>({body:[...Ni(2,1.9,.44,.6),nt(1.7,.42,1.1,"#2f7fae",0,.68,0),nt(.24,1.35,2.5,"#4aa7d8",1.12,.85,0,{r:.1}),nt(.1,.24,2,$i,1.24,1.1,0),nt(.24,1.2,.66,"#4aa7d8",.98,.8,1.36,{ry:.7}),nt(.24,1.2,.66,"#4aa7d8",.98,.8,-1.36,{ry:-.7})],turret:[at(.42,.5,.42,"#255f82",0,.3,0,{s:8}),li(.08,"#ffdf5a",-.05,.56,0,{glow:2})],barrel:[ue(.1,.1,1.2,be,.35,.68,0)],ty:.88}),e_medic:()=>({body:[...Ni(1.9,1.7,.4,.54),nt(1.8,.6,1.1,"#e8e4da",-.05,.76,0),nt(.5,.03,.16,"#3fd46a",-.2,1.08,0,{sharp:1,glow:1.4}),nt(.16,.03,.5,"#3fd46a",-.2,1.08,0,{sharp:1,glow:1.4}),...Sn(.94,.7,.4,"#6dff9a")],turret:[at(.2,.3,.4,Vt,.3,.2,0),at(.42,.42,.08,"#3fd46a",.3,.5,0,{glow:1.3}),at(.26,.26,.1,"#e8e4da",.3,.56,0)],barrel:[],ty:1.02}),e_miner:()=>({body:[...Ni(1.9,1.7,.42,.56),nt(1.7,.4,1,"#c26a9a",0,.66,0),nt(.7,.46,1.3,Vt,-.85,.8,0),...[-.4,0,.4].map(s=>at(.18,.2,.1,"#ff5a7a",-.85,1.07,s,{glow:1.1})),at(0,.34,.8,be,1.2,.6,0,{rz:-Math.PI/2,s:10})],turret:[nt(.7,.34,.7,"#8e4470",.2,.18,0)],barrel:[],ty:.86}),e_tower:()=>({body:[at(1.2,1.4,.6,"#5a5660",0,.3,0,{s:8}),at(.95,1.05,.3,"#c9402f",0,.72,0,{s:8})],turret:[at(.6,.75,.5,Vt,0,.25,0,{s:10}),...[...Array(5)].map((s,t)=>ue(.11,.11,.8,be,.4,.26,0).rotateY(t/5*Math.PI*2)),li(.24,"#ff4a3c",0,.55,0,{glow:2})],barrel:[],ty:.9}),e_nest:()=>({body:[nt(3.2,1,3,"#5a5660",0,.5,0),nt(2.6,.7,2.4,"#c9402f",0,1.3,0),nt(.2,.9,1.5,"#ffb13b",1.62,.5,0,{glow:1.1,r:.04}),at(.24,.32,1.6,Vt,-.9,2.1,.7),at(.24,.32,1.3,Vt,-.9,1.9,-.7),...[-.8,0,.8].map(s=>nt(1.6,.06,.24,$i,.2,1.68,s,{sharp:1}))],turret:[at(.5,.5,.2,be,0,0,0,{s:8}),nt(1.2,.14,.2,Vt,0,.12,0),nt(.2,.14,1.2,Vt,0,.12,0)],barrel:[],ty:1.75}),e_gen:()=>({body:[at(1.15,1.35,.5,Vt,0,.25,0,{s:8}),at(.5,.7,1.4,be,0,1.1,0)],turret:[hc(new ma(.8,.14,8,22),"#5ad7ff",0,0,0,Math.PI/2,0,0,1.8),li(.4,"#c5f3ff",0,.6,0,{glow:2.2}),nt(1.9,.1,.16,$i,0,0,0)],barrel:[],ty:1.3}),e_boss0:()=>({body:[...Ni(5,4.4,1,1.5),nt(4.4,1.1,2.6,"#d9a11c",-.1,1.5,0),nt(3.4,.22,4.5,"#a87508",-.4,1.62,0),nt(1.4,1.2,2.4,"#8f2f1f",-1.6,2.3,0),at(.26,.3,1.5,Vt,-1.8,3.2,.7),at(.26,.3,1.5,Vt,-1.8,3.2,-.7),at(.8,.8,5.2,"#8f2f1f",2.9,.95,0,{rx:Math.PI/2,s:12}),...[...Array(24)].map((s,t)=>{let e=t%4*1.57+(t>>2)*.5;return at(0,.18,.6,$i,2.9+Math.cos(e)*1,.95+Math.sin(e)*1,-2.3+(t>>2)*.92,{rz:e-Math.PI/2,s:6})}),...Sn(2.1,1.9,1,"#ff4a3c")],turret:[at(1.05,1.25,.8,"#d9a11c",0,.4,0,{s:8}),at(.4,.5,.3,Vt,-.3,.95,0),li(.22,"#ff4a3c",.5,.85,0,{glow:2.4})],barrel:[ue(.24,.2,1.9,be,.9,.45,.4),ue(.24,.2,1.9,be,.9,.45,-.4),ue(.32,.32,.4,Vt,2.5,.45,.4),ue(.32,.32,.4,Vt,2.5,.45,-.4)],ty:2.05}),e_boss1:()=>({body:[...Ni(5.6,4.8,1.1,1.5,"#2c3440"),nt(5,1.3,3,"#3f6f9a",-.2,1.6,0),nt(3.8,.24,4.9,"#dfeaf2",-.5,1.7,0),nt(.5,1.8,3.4,"#dfeaf2",2.9,1,1.3,{ry:.7}),nt(.5,1.8,3.4,"#dfeaf2",2.9,1,-1.3,{ry:-.7}),nt(1.6,1,2.4,"#dfeaf2",-1.8,2.6,0),nt(.1,.36,2,"#8fe8ff",-.98,2.8,0,{glow:1.8,r:.03}),at(.4,.45,1.3,"#d8463a",-2.2,3.5,0),...Sn(2.4,2.3,1.1,"#8fe8ff")],turret:[nt(2.2,.9,2.2,"#3f6f9a",0,.45,0,{r:.3}),li(.5,"#8fe8ff",0,1,0,{half:1,glow:1.8})],barrel:[ue(.42,.34,1.8,be,1,.45,0),ue(.55,.55,.5,Vt,2.6,.45,0),ue(.3,.3,.06,"#8fe8ff",3.08,.45,0,{glow:2.4})],ty:2.3}),e_boss2:()=>({body:[...Ni(6.4,5.6,1.4,1.8),nt(5.8,1.5,3.4,"#8c1f2b",-.1,1.9,0),nt(4.6,.3,5.7,"#5e1019",-.3,2.05,0),nt(.9,1.3,5.2,"#3a3038",2.8,1.5,0,{rz:-.4}),...[-1,1].flatMap(s=>[at(.7,.85,.7,"#3a3038",1.4,2.5,s*2.1,{s:8}),ue(.18,.16,1.4,be,1.9,2.6,s*2.1),at(.7,.85,.7,"#3a3038",-1.6,2.5,s*2.1,{s:8}),at(.3,.36,1.6,Vt,-2.7,3,s*1)]),nt(3,.05,.5,"#f2b53a",-.3,2.68,0,{sharp:1}),...Sn(3.1,2.4,1.6,"#ff3b2e")],turret:[at(1.5,1.8,1.2,"#8c1f2b",0,.6,0,{s:8}),at(1,1.2,.5,"#f2b53a",-.1,1.4,0,{s:8}),...[...Array(5)].map((s,t)=>at(0,.2,.6,"#f2b53a",-.1+Math.cos(t*1.257)*.8,1.9,Math.sin(t*1.257)*.8,{s:6})),li(.4,"#ff3b2e",-.1,1.75,0,{glow:2.6})],barrel:[ue(.42,.34,2.6,be,1.3,.65,.62),ue(.42,.34,2.6,be,1.3,.65,-.62),ue(.55,.55,.6,Vt,3.6,.65,.62),ue(.55,.55,.6,Vt,3.6,.65,-.62)],ty:2.7}),gturret:s=>({body:[at(.75,.95,.24,Vt,0,.12,0,{s:6}),at(.24,.34,.6,be,0,.5,0)],turret:[nt(.8,.44,.7,s,0,.2,0),nt(.3,.1,.72,$i,-.1,.42,0)],barrel:[ue(.07,.07,.8,be,.35,.2,.16),ue(.07,.07,.8,be,.35,.2,-.16)],ty:.78}),drone:s=>({body:[nt(.42,.18,.42,s,0,0,0),li(.1,"#c5fff6",.18,-.02,0,{glow:2}),...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([t,e])=>at(.2,.2,.04,Vt,t*.3,.1,e*.3))],turret:[],barrel:[],ty:0})},B3={};function z3(s,t=""){return B3[s+t]||=(()=>{let e=O3[s](t);return{body:gi(e.body),turret:e.turret.length?gi(e.turret):null,barrel:e.barrel.length?gi(e.barrel):null,ty:e.ty}})()}var k3=new ni({vertexColors:!0,roughness:.42,metalness:.08}),H3=new Ge({vertexColors:!0}),Ss=class{constructor(t,e="",i=1){let n=z3(t,e);this.mat=k3.clone(),this.root=new pi,this.hull=new pi,this.tur=new pi,this.bar=new pi;let r=(a,o)=>{if(o){if(o.p){let l=new jt(o.p,this.mat);l.castShadow=l.receiveShadow=!0,a.add(l)}o.g&&a.add(new jt(o.g,H3))}};r(this.hull,n.body),r(this.tur,n.turret),r(this.bar,n.barrel),this.tur.position.y=n.ty,this.tur.add(this.bar),this.root.add(this.hull,this.tur),this.root.scale.setScalar(i),this.scale=i,this.recoil=0,this.tilt=0}pose(t,e,i,n,r=0){this.root.position.set(t,r,e),this.hull.rotation.y=-i,this.tur.rotation.y=-n,this.bar.position.x=-this.recoil*.35}tint(t,e){this.mat.emissive.set(t),this.mat.emissiveIntensity=e}dispose(){this.root.removeFromParent(),this.mat.dispose()}};var{sin:ce,cos:qe,min:Ti,max:$e,hypot:ws,random:Ct,PI:Ce,floor:uc,abs:fc}=Math,xi=Ce*2,Ui=new hn,ci=new O,fn=new O,_i=new de,_d=new Xi,hi=new Rt,Za=new O(0,1,0),vd=new O(1,0,0),qh=new de().makeScale(0,0,0),yd=[{bg:"#e9b777",ground:"#dcae6c",ground2:"#c99656",line:"#b5824a",sun:"#fff0cf",sunI:2.15,sky:"#ffe9c4",low:"#b06a3a",hemi:.75,steel:["#a9a49a","#8b867e"],brick:["#a8764c","#8f603b"],ditch:"#7b4a24",ditch2:"#925b2e",fog:[55,120],track:"#8a5a2c"},{bg:"#b6d3e6",ground:"#e4eff6",ground2:"#cfe0ec",line:"#b3cbdc",sun:"#fff6ee",sunI:1.75,sky:"#e8f5ff",low:"#8fb0cc",hemi:.8,steel:["#7f94a8","#66798c"],brick:["#8fd0ec","#6fb4d6"],ditch:"#3f86b4",ditch2:"#5fa8d2",fog:[55,120],track:"#a9c1d2"},{bg:"#33222a",ground:"#5a4c55",ground2:"#4b3f49",line:"#d29a34",sun:"#ffd2b0",sunI:1.9,sky:"#c9a6b8",low:"#5a2a2a",hemi:.8,steel:["#6c6f7c","#53555f"],brick:["#b5663a","#8e4c28"],ditch:"#ff5a14",ditch2:"#ffb03a",fog:[48,105],track:"#352c33"}],dc=class{constructor(t,e){this.canvas=t,this.ov=e,this.g=e.getContext("2d");let i=this.r=new Ql({canvas:t,antialias:!1,powerPreference:"high-performance"});i.shadowMap.enabled=!0,i.shadowMap.type=ll,i.toneMapping=Xs,i.toneMappingExposure=1.02;let n=this.scene=new ks;n.environment=new Dr(i).fromScene(new ic,.04).texture,n.environmentIntensity=.45,this.cam=new Si(40,1,1,220),this.sun=new ba("#fff",3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let r=this.sun.shadow.camera;r.left=-34,r.right=34,r.top=30,r.bottom=-30,r.near=5,r.far=110,this.sun.shadow.bias=-6e-4,this.sun.shadow.normalBias=.03,this.hemi=new _a("#fff","#888",1),n.add(this.sun,this.sun.target,this.hemi),this.boomL=[...Array(3)].map(()=>{let o=new Vs("#ff9a4a",0,18,1.6);return n.add(o),o}),this.boomI=0,this.heads=[0,1].map(()=>{let o=new ya("#fff0cc",0,34,.62,.6,1.1);return n.add(o,o.target),o}),this.comp=new rc(i,new Xe(4,4,{type:ri,samples:4})),this.comp.addPass(new ac(n,this.cam)),this.bloom=new Br(new Et(4,4),.45,.45,1.25),this.comp.addPass(this.bloom),this.comp.addPass(new oc),this.world=new pi,this.arena=new pi,this.lobby=new pi,n.add(this.world,this.arena,this.lobby),this.solid=this.pool(900,new ki(1,1,1),new ni({roughness:.6}),!0),this.puff=this.pool(520,new Dn(.5,1),new ni({roughness:1,flatShading:!0}),!0),this.hot=this.pool(900,new Dn(.5,1),new Ge,!1);let a=new Dn(1,2);this.bCore=this.inst(500,a,new Ge),this.bRim=this.inst(500,a,new Ge({side:si})),this.gearG=gi([at(.26,.26,.14,"#ffcf4a",0,0,0,{rx:Ce/2,s:8}),...[...Array(6)].map((o,l)=>nt(.16,.14,.14,"#ffcf4a",qe(l*1.047)*.3,ce(l*1.047)*.3,0,{rz:l*1.047,sharp:1})),at(.11,.11,.16,"#8a5a10",0,0,0,{rx:Ce/2,s:8})]).p,this.gears=this.inst(260,this.gearG,new ni({vertexColors:!0,metalness:.35,roughness:.3,emissive:"#7a4a00",emissiveIntensity:.6}),!0),this.hearts=this.inst(40,gi([nt(.8,.5,.6,"#e8e4da",0,0,0),nt(.42,.06,.14,"#e33b3b",0,.27,0,{sharp:1}),nt(.14,.06,.42,"#e33b3b",0,.27,0,{sharp:1}),nt(.42,.14,.04,"#e33b3b",0,0,.31,{sharp:1}),nt(.14,.42,.04,"#e33b3b",0,0,.31,{sharp:1})]).p,new ni({vertexColors:!0,roughness:.4,emissive:"#fff",emissiveIntensity:.12}),!0),this.mineM=this.inst(70,gi([at(.42,.55,.2,"#2b2a30",0,.1,0,{s:10}),at(.2,.24,.1,"#8d929c",0,.24,0,{s:8})]).p,new ni({vertexColors:!0,roughness:.5}),!0),this.tr=this.decals(1600,this.trackTex()),this.sc=this.decals(120,this.scorchTex()),this.rings=[...Array(26)].map(()=>{let o=new jt(new ms(.86,1,48).rotateX(-Ce/2),new Ge({transparent:!0,depthWrite:!1}));return o.visible=!1,o.position.y=.2,this.world.add(o),o}),this.zoneM=[...Array(60)].map(()=>{let o=new pi,l=new jt(new Tr(1,40).rotateX(-Ce/2),new Ge({color:"#ff2038",transparent:!0,opacity:.3,depthWrite:!1})),c=new jt(new ms(.93,1,48).rotateX(-Ce/2),new Ge({color:"#ff2038",transparent:!0,opacity:.95,depthWrite:!1}));return o.add(l,c),o.visible=!1,o.position.y=.09,this.world.add(o),o}),this.shells=[...Array(24)].map(()=>{let o=new jt(new fa(.26,.6,4,10),new ni({color:"#2b2a30"}));return o.castShadow=!0,o.visible=!1,this.world.add(o),o}),this.beamM=[...Array(12)].map(()=>{let o=new jt(new ki(1,1,1).translate(.5,0,0),new Ge({transparent:!0,depthWrite:!1}));return o.visible=!1,this.world.add(o),o}),this.domeM=[0,1,2].map(()=>{let o=new jt(new Dn(1,3),new Ge({color:"#8fe8ff",transparent:!0,opacity:.16,depthWrite:!1})),l=new jt(new Dn(1.002,2),new Ge({color:"#dffaff",wireframe:!0,transparent:!0,opacity:.35}));return o.add(l),o.visible=!1,this.world.add(o),o}),this.point=new pi;{let o=new jt(new ms(.955,1,64).rotateX(-Ce/2),new Ge({color:"#ffd84a",transparent:!0,depthWrite:!1})),l=new jt(new Tr(.955,64).rotateX(-Ce/2),new Ge({color:"#ffd84a",transparent:!0,opacity:.16,depthWrite:!1}));this.point.add(o,l),this.point.position.y=.07,this.world.add(this.point)}this.under=[0,1].map(o=>{let l=new jt(new ms(1.42,1.62,40).rotateX(-Ce/2),new Ge({color:Se[o],transparent:!0,opacity:.85,depthWrite:!1}));return l.position.y=.06,this.world.add(l),l}),this.tanks=new Map,this.pt=[null,null],this.drones=[],this.gt=new Map,this.nums=[],this.pings=[],this.arcs=[],this.shake=0,this.kick=new Et,this.look=new O(64/2,0,44/2),this.zoom=1,this.time=0,this.gridV=-1,this.ray=new Sa,this.plane=new Qi(new O(0,1,0),-.95),this.quality=2,this.hurtT=0,this.shakeK=.3,this.buildLobby(),addEventListener("resize",()=>this.resize()),this.resize()}resize(){let t=innerWidth,e=innerHeight,i=Ti(devicePixelRatio||1,[.75,1,1.5][this.quality]);this.r.setPixelRatio(i),this.r.setSize(t,e,!1),this.comp.setPixelRatio(i),this.comp.setSize(t,e),this.cam.aspect=t/e,this.cam.updateProjectionMatrix();let n=Ti(devicePixelRatio||1,2);this.ov.width=t*n,this.ov.height=e*n,this.g.setTransform(n,0,0,n,0,0),this.w=t,this.h=e}setQuality(t){this.quality=t,this.sun.shadow.mapSize.setScalar(t?2048:1024),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null,this.bloom.enabled=t>0,this.resize()}inst(t,e,i,n=!1){let r=new Kn(e,i,t);return r.frustumCulled=!1,r.castShadow=n,r.count=0,r.setColorAt(0,hi.set("#fff")),this.world.add(r),r}pool(t,e,i,n){return{i:this.inst(t,e,i,n),n:t,l:[]}}add(t,e){t.l.length>=t.n&&t.l.shift(),e.t=0,e.c0=new Rt(e.c).multiplyScalar(e.glow||1),e.c1&&(e.c1=new Rt(e.c1).multiplyScalar(e.glow1??1)),e.rx=Ct()*6,e.ry=Ct()*6,t.l.push(e)}runPool(t,e){let i=t.l,n=0;for(let r=0;r<i.length;r++){let a=i[r];if(a.t+=e,a.t>=a.life)continue;i[n]=a;let o=a.t/a.life;a.vy-=(a.g||0)*e;let l=1-Ti(.9,(a.drag||0)*e);a.vx*=l,a.vz*=l,a.drag&&!a.g&&(a.vy*=l),a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e;let c=a.s0+(a.s1-a.s0)*o;if(a.g&&a.y<c/2&&(a.y=c/2,a.vy<-2?a.vy*=-.35:a.vy=0,a.vx*=.8,a.vz*=.8),a.st){ci.set(a.vx,a.vy,a.vz);let h=ci.length();Ui.setFromUnitVectors(vd,h>.001?ci.multiplyScalar(1/h):vd),_i.compose(fn.set(a.x,a.y,a.z),Ui,ci.set(c*a.st,c,c))}else if(a.len)Ui.setFromAxisAngle(Za,-a.a),_i.compose(fn.set(a.x,a.y,a.z),Ui,ci.set(a.len,c,c));else{let h=a.g?5*(1-o):0;a.rx+=h*e,a.ry+=h*e,Ui.setFromEuler(_d.set(a.rx,a.ry,0)),_i.compose(fn.set(a.x,a.y,a.z),Ui,ci.set(c,c,c))}t.i.setMatrixAt(n,_i),t.i.setColorAt(n,a.c1?hi.copy(a.c0).lerp(a.c1,o):a.c0),n++}i.length=n,t.i.count=n,t.i.instanceMatrix.needsUpdate=!0,t.i.instanceColor.needsUpdate=!0}decals(t,e){let i=new Nn(1,1).rotateX(-Ce/2),n=new Ge({map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),r=new Kn(i,n,t);r.frustumCulled=!1;for(let a=0;a<t;a++)r.setMatrixAt(a,qh);return this.world.add(r),{i:r,n:t,k:0}}decal(t,e,i,n,r,a){_i.compose(ci.set(e,.03,i),Ui.setFromAxisAngle(Za,-n),fn.set(r,1,a)),t.i.setMatrixAt(t.k,_i),t.i.instanceMatrix.needsUpdate=!0,t.k=(t.k+1)%t.n}clearDecals(){for(let t of[this.tr,this.sc]){for(let e=0;e<t.n;e++)t.i.setMatrixAt(e,qh);t.i.instanceMatrix.needsUpdate=!0}}tex(t,e,i){let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let r=new ca(n);return r.colorSpace=Oi,r.anisotropy=8,r}trackTex(){return this.tex(32,64,t=>{t.fillStyle="rgba(30,20,14,.34)";for(let e of[2,47])for(let i=0;i<2;i++)t.fillRect(3+i*16,e,9,15)})}scorchTex(){return this.tex(128,128,t=>{let e=t.createRadialGradient(64,64,4,64,64,62);e.addColorStop(0,"rgba(15,10,10,.75)"),e.addColorStop(.5,"rgba(20,14,12,.45)"),e.addColorStop(1,"rgba(20,14,12,0)"),t.fillStyle=e,t.fillRect(0,0,128,128)})}buildLobby(){let t=this.lobby,e=new ni({vertexColors:!0,roughness:.55}),i=gi([at(9.5,10,.8,"#d98c4a",0,-.4,0,{s:48}),at(9.2,9.2,.06,"#e8b077",0,.02,0,{s:48}),...[-1,1].flatMap(r=>[at(2.3,2.6,.5,"#f3e6c8",r*3.3,.25,0,{s:36}),at(2.1,2.1,.08,r<0?Se[0]:Se[1],r*3.3,.52,0,{s:36})]),...[...Array(26)].map((r,a)=>{let o=a/26*xi;return nt(.5,.5,.5,a%2?"#f3e6c8":"#2b2a30",qe(o)*9,.28,ce(o)*9,{ry:-o})})]),n=new jt(i.p,e);n.receiveShadow=n.castShadow=!0,t.add(n),this.lt=[null,null]}showLobby(t,e){this.lobby.visible=t,this.arena.visible=this.world.visible=!t,this.inLobby=t,t&&(this.applyLook({...yd[0],bg:"#f0a35e"}),this.scene.fog=null,e.forEach((i,n)=>{if(this.lt[n]?.k!==i&&(this.lt[n]?.dispose(),this.lt[n]=null,i)){let r=this.lt[n]=new Ss(i,Se[n],1.45);r.k=i,r.spin=.8,this.lobby.add(r.root)}}))}applyLook(t,e){this.L=t;let i=e?"#0b0f1c":t.bg;this.scene.background=new Rt(i),this.scene.fog=new sa(i,...t.fog),this.sun.color.set(e?"#8fa8ff":t.sun),this.sun.intensity=e?.35:t.sunI,this.hemi.color.set(e?"#6f86c8":t.sky),this.hemi.groundColor.set(t.low),this.hemi.intensity=e?.3:t.hemi,this.scene.environmentIntensity=e?.08:.34,this.heads.forEach(n=>n.intensity=e?420:0)}build(t){this.gridV=t.gridV;let e=t.run.zone%3,i=yd[e],n=this.arena,r=Qs(t.node.seed+3);this.zoneI=e,n.traverse(C=>{C.isMesh&&(C.geometry.dispose(),C.material.map&&C.material.map.dispose(),C.material.dispose())}),n.clear(),this.clearDecals();for(let C of[this.solid,this.puff,this.hot])C.l.length=0;this.applyLook(i,t.node.mut==="night"),this.showLobby(!1);let a=32,o=32*a,l=22*a,c=this.tex(o,l,C=>{C.fillStyle=i.ground,C.fillRect(0,0,o,l);for(let D=0;D<260;D++){let L=r()*o,U=r()*l,k=20+r()*110,q=C.createRadialGradient(L,U,0,L,U,k),V=r()<.5?i.ground2:i.ground;q.addColorStop(0,V+"99"),q.addColorStop(1,V+"00"),C.fillStyle=q,C.fillRect(L-k,U-k,k*2,k*2)}if(C.globalAlpha=e===2?.5:.28,C.strokeStyle=e===2?"#2d242b":i.line,C.lineWidth=e===2?2:1.5,e===2){for(let D=0;D<=32;D+=2)C.beginPath(),C.moveTo(D*a,0),C.lineTo(D*a,l),C.stroke();for(let D=0;D<=22;D+=2)C.beginPath(),C.moveTo(0,D*a),C.lineTo(o,D*a),C.stroke()}else for(let D=0;D<46;D++){let L=r()*o,U=r()*l;C.beginPath(),C.moveTo(L,U);for(let k=0;k<5;k++)L+=14+r()*26,U+=(r()-.5)*16,C.lineTo(L,U);C.stroke()}C.globalAlpha=1;for(let D=0;D<900;D++){C.fillStyle=r()<.5?i.ground2:i.line,C.globalAlpha=.35;let L=1+r()*3;C.fillRect(r()*o,r()*l,L,L)}if(C.globalAlpha=1,t.node.mut==="ice"){C.fillStyle="rgba(190,232,255,.45)",C.fillRect(0,0,o,l),C.strokeStyle="rgba(255,255,255,.6)",C.lineWidth=2;for(let D=0;D<70;D++){let L=r()*o,U=r()*l;C.beginPath(),C.moveTo(L,U),C.lineTo(L+40+r()*60,U-20-r()*30),C.stroke()}}C.filter="blur(9px)",C.fillStyle="rgba(30,14,10,.55)";for(let D=0;D<704;D++)t.grid[D]&&t.grid[D]!==ls&&C.fillRect(D%32*a-5,uc(D/32)*a-5,a+10,a+12);C.strokeStyle="rgba(30,14,10,.6)",C.lineWidth=22,C.strokeRect(0,0,o,l),C.filter="none"}),h=new jt(new Nn(64,44).rotateX(-Ce/2),new ni({map:c,roughness:t.node.mut==="ice"?.18:.88,metalness:0}));h.position.set(64/2,0,44/2),h.receiveShadow=!0,n.add(h);let u=new jt(new Nn(400,400).rotateX(-Ce/2),new ni({color:hi.set(i.ground2).clone().multiplyScalar(.92),roughness:1}));u.position.set(64/2,-.35,44/2),u.receiveShadow=!0,n.add(u);let f=()=>new ni({vertexColors:!0,roughness:e===1?.3:.7,metalness:.02}),d=(C,D,L={})=>{if(!D.length)return null;let U=new Kn(C,L.mat||f(),D.length);return U.castShadow=L.sh!==!1,U.receiveShadow=!0,U.frustumCulled=!1,D.forEach((k,q)=>{_i.compose(ci.set(k[0],k[1]||0,k[2]),Ui.setFromAxisAngle(Za,k[3]||0),fn.setScalar(k[4]||1)),U.setMatrixAt(q,_i)}),n.add(U),U},[g,b]=i.steel,[m,p]=i.brick,v=gi([nt(1.98,1.5,1.98,g,0,.75,0,{r:.12}),nt(1.5,.12,1.5,b,0,1.52,0,{r:.05}),...[[1,1],[1,-1],[-1,1],[-1,-1]].map(([C,D])=>at(.1,.1,.08,b,C*.82,1.52,D*.82,{s:8})),nt(2,.2,2,b,0,.3,0,{r:.04})]).p,_=[];for(let C=0;C<3;C++)for(let D=0;D<2;D++)for(let L=0;L<2;L++){let U=C%2;_.push(nt(.94,.4,.94,(D+C+L)%2?m:p,(D-.5)*.98,.22+C*.42,(L-.5)*.98,{r:.07}))}let y=gi(_).p,E=gi([at(.72,.72,1.5,"#d8342b",0,.75,0,{s:20}),at(.76,.76,.1,"#8f1d17",0,.42,0,{s:20}),at(.76,.76,.1,"#8f1d17",0,1.08,0,{s:20}),at(.66,.66,.06,"#f3e6c8",0,1.51,0,{s:20}),nt(.1,.5,.5,"#ffd23b",.7,.75,0,{rx:Ce/4,sharp:1}),nt(.5,.5,.1,"#ffd23b",0,.75,.7,{rz:Ce/4,sharp:1}),nt(.44,.03,.44,"#ffd23b",0,1.545,0,{ry:Ce/4,sharp:1})]).p;this.tileRef=new Map;let M={[Ve]:[],[Ae]:[],[di]:[],[ls]:[]};for(let C=0;C<704;C++)t.grid[C]&&M[t.grid[C]].push([(C%32+.5)*2,0,(uc(C/32)+.5)*2,0,1,C]);for(let[C,D]of[[v,Ve],[y,Ae],[E,di]]){let L=d(C,M[D]);M[D].forEach((U,k)=>{this.tileRef.set(U[5],{m:L,j:k,x:U[0],z:U[2],k:D,s:0}),L.setColorAt(k,hi.set("#fff"))})}if(M[ls].length){let C=d(new Nn(2,2).rotateX(-Ce/2),M[ls].map(D=>[D[0],.05,D[2]]),{sh:!1,mat:this.ditchMat(i,e===2)});C.receiveShadow=!1}let x=[],T=gi([nt(2,1.1,1.3,g,0,.45,0,{r:.2}),nt(1.2,.2,1.34,e===2?"#d29a34":b,0,.72,0,{r:.05})]).p;for(let C=0;C<32;C++)x.push([C*2+1,0,-.7],[C*2+1,0,44+.7]);for(let C=-1;C<=22;C++)x.push([-.7,0,C*2+1,Ce/2],[64+.7,0,C*2+1,Ce/2]);d(T,x);let P=(C,D,L)=>[...Array(C)].map(()=>{let U=r()*xi,k=D+r()*(L-D),q=64/2+qe(U)*(64/2+k),V=44/2+ce(U)*(44/2+k);return[q,-.35,V,r()*xi,.7+r()*.9]}).filter(U=>U[0]<-3.5||U[0]>64+3.5||U[2]<-3.5||U[2]>44+3.5),R=(C,D)=>gi([$h(1.5,C,0,.6,0),$h(.9,D,1.3,.35,.5),$h(.6,C,-1.1,.2,.9)]).p;e===0&&(d(R("#c08650","#a56c3b"),P(46,4,34)),d(gi([at(.42,.5,3.2,"#4f8f4a",0,1.6,0,{s:10}),li(.42,"#4f8f4a",0,3.2,0),at(.26,.26,1,"#4f8f4a",.7,1.7,0,{rz:Ce/2,s:8}),at(.26,.26,1.1,"#5da356",1.15,2.2,0,{s:8}),li(.26,"#5da356",1.15,2.75,0),at(.24,.24,.8,"#5da356",-.6,1.2,0,{rz:Ce/2,s:8}),at(.24,.24,.8,"#5da356",-.95,1.55,0,{s:8}),li(.24,"#5da356",-.95,1.95,0),li(.18,"#ff7aa8",0,3.65,0)]).p,P(44,3.5,24))),e===1&&(d(R("#dcebf5","#b9d3e4"),P(36,4,34)),d(gi([at(.3,.36,1.2,"#7a5638",0,.6,0,{s:8}),at(.2,1.7,1.7,"#2f6b5c",0,1.7,0,{s:9}),at(.1,1.35,1.5,"#3a7f6c",0,2.7,0,{s:9}),at(0,1,1.4,"#e9f4fb",0,3.6,0,{s:9})]).p,P(80,3.5,34))),e===2&&(d(gi([nt(5,2.4,2.4,"#a5482f",0,1.2,0),...[-2,-1.2,-.4,.4,1.2,2].map(C=>nt(.14,2.2,2.5,"#7d3321",C,1.2,0,{sharp:1}))]).p,P(34,5,26)),d(gi([at(.9,1.3,9,"#6c6f7c",0,4.5,0,{s:14}),at(1.05,1.05,.6,"#d8463a",0,8,0,{s:14}),at(.7,.7,.1,"#30262c",0,9.05,0,{s:14})]).p,P(22,7,34)),d(gi([at(1.7,1.7,2.6,"#c98a2e",0,1.3,0,{s:20}),at(1.75,1.75,.2,"#8f5c14",0,2.2,0,{s:20})]).p,P(24,4,22))),this.look.set(5,0,44/2)}ditchMat(t,e){this.dU={t:{value:0},a:{value:new Rt(t.ditch)},b:{value:new Rt(t.ditch2)},k:{value:e?1.7:1}};let i=this.dU;return new Ke({uniforms:i,vertexShader:"varying vec3 p;void main(){p=(modelMatrix*instanceMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying vec3 p;uniform float t,k;uniform vec3 a,b;vec2 h(vec2 q){return fract(sin(vec2(dot(q,vec2(127.1,311.7)),dot(q,vec2(269.5,183.3))))*43758.5);}void main(){vec2 q=p.xz*.55,i=floor(q),f=fract(q);float m=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),o=h(i+g);o=.5+.5*sin(t*.7+6.28*o);m=min(m,length(g+o-f));}float c=smoothstep(.35,.75,m);gl_FragColor=vec4(mix(a*.75,b,c)*k,1.);}"})}flashTile(t){let e=this.tileRef.get(t);!e||!e.m||(e.s=1,(this.hotTiles||=new Set).add(e))}killTile(t){let e=this.tileRef.get(t);e&&(e.m.setMatrixAt(e.j,qh),e.m.instanceMatrix.needsUpdate=!0,this.tileRef.delete(t),this.hotTiles?.delete(e))}debris(t,e,i,n,r,a=8,o=.35){for(let l=0;l<n;l++){let c=Ct()*xi,h=a*(.3+Ct());this.add(this.solid,{x:t+qe(c)*.4,y:i,z:e+ce(c)*.4,vx:qe(c)*h,vy:4+Ct()*a,vz:ce(c)*h,g:26,s0:o*(.5+Ct()),s1:0,life:.8+Ct()*.8,c:Array.isArray(r)?r[uc(Ct()*r.length)]:r})}}sparks(t,e,i,n,r,a,o="#ffd27a",l=16,c=3){for(let h=0;h<n;h++){let u=r+(Ct()-.5)*a,f=l*(.4+Ct()*.8);this.add(this.hot,{x:t,y:i,z:e,vx:qe(u)*f,vy:(Ct()-.2)*l*.5,vz:ce(u)*f,drag:5,s0:.17,s1:.02,st:4,life:.16+Ct()*.2,c:o,glow:c})}}smoke(t,e,i,n,r,a="#6f6660",o=2.5){for(let l=0;l<n;l++){let c=Ct()*xi,h=Ct()*r;this.add(this.puff,{x:t+qe(c)*h,y:i+Ct()*.6,z:e+ce(c)*h,vx:qe(c)*r*1.4,vy:o*(.5+Ct()),vz:ce(c)*r*1.4,drag:2.5,s0:r*(.5+Ct()*.5),s1:0,life:.5+Ct()*.7,c:a})}}ring(t,e,i,n,r=.35,a=.9){let o=this.rings.find(l=>!l.visible)||this.rings[0];o.visible=!0,o.position.x=t,o.position.z=e,o.material.color.set(n).multiplyScalar(1.6),o.u={t:0,r:i,life:r,op:a}}boom(t,e,i,n){let r=i>3.2,a=n==="salute"?["#ff5a8a","#ffe05a","#6af0ff","#9aff7a"]:null;for(let l=0;l<6+i*4;l++){let c=Ct()*xi,h=Ct()*i*.55;this.add(this.hot,{x:t+qe(c)*h,y:.5+Ct()*i*.4,z:e+ce(c)*h,vx:qe(c)*i*2,vy:1+Ct()*i*1.6,vz:ce(c)*i*2,drag:4,s0:i*(.35+Ct()*.4),s1:0,life:.18+Ct()*.26,c:a?a[l%4]:l%3?"#ffb13b":"#fff0b8",glow:1.9,c1:a?a[l%4]:"#ff4a14",glow1:1.1})}this.smoke(t,e,.6,4+i*2,i*.55,this.zoneI===1?"#8b98a6":"#5b4c48"),this.sparks(t,e,.8,6+i*3,0,xi,a?a[uc(Ct()*4)]:"#ffc05a",10+i*4),this.ring(t,e,i*1.15,"#fff2c8",.28),this.decal(this.sc,t,e,Ct()*6,i*1.7,i*1.7);let o=this.boomL[this.boomI++%3];o.position.set(t,2.2,e),o.u=i*55,r&&this.quake(.4,t,e)}quake(t,e,i){let n=e===void 0?0:ws(e-this.look.x,i-this.look.z);this.shake=$e(this.shake,Ti(.8,t)*$e(0,1-n/30))}num(t,e,i,n={}){this.nums.length>60&&this.nums.shift(),this.nums.push({x:t+(Ct()-.5)*(n.w||1.2),y:e+(Ct()-.5)*(n.w||0),h:2,v:i,t:0,...n})}fx(t,e,i){switch(t){case"shot":{let n=Se[e.i],r=this.pt[e.i];r&&(r.recoil=1),this.add(this.hot,{x:e.x,y:1.05,z:e.y,vx:0,vy:0,vz:0,s0:e.k==="hammer"?1.5:.8,s1:0,life:.07,c:"#fff0b8",glow:2.6}),this.sparks(e.x,e.y,1.05,e.k==="hammer"||e.k==="porcupine"?8:2,e.a,.7,n,18),e.k==="hammer"||e.k==="porcupine"?(this.smoke(e.x,e.y,.9,3,.5,"#b9aea2",1),e.i===i.me&&this.kick.set(-qe(e.a)*.5,-ce(e.a)*.5)):e.i===i.me&&this.kick.set(-qe(e.a)*.1,-ce(e.a)*.1);break}case"eshot":this.add(this.hot,{x:e.x,y:1,z:e.y,vx:0,vy:0,vz:0,s0:e.k==="boss"?3:1,s1:0,life:.1,c:"#ff5a7a",glow:2});break;case"spark":this.sparks(e.x,e.y,.95,e.crit?9:4,e.a+Ce,2.2,e.crit?"#ff6a3a":"#ffe08a",e.crit?20:13);break;case"ric":this.sparks(e.x,e.y,.95,5,0,xi,e.s?"#8fe0ff":"#ffffff",12);break;case"wall":this.sparks(e.x,e.y,.95,3,0,xi,e.own===2?"#ff4a6a":"#ffe08a",8),e.g===Ae&&this.debris(e.x,e.y,1,2,this.L.brick,5,.2);break;case"absorb":this.sparks(e.x,e.y,1,3,0,xi,"#8fe8ff",8);break;case"boom":this.boom(e.x,e.y,e.r,e.k);break;case"tile":this.flashTile(e.i);break;case"tiledie":this.killTile(e.i),e.g===Ae?(this.debris(e.x,e.y,.9,14,this.L.brick,7,.45),this.smoke(e.x,e.y,.5,3,.8,this.L.brick[1],1.5)):e.g===Ve&&this.debris(e.x,e.y,.9,16,this.L.steel,9,.5);break;case"die":{let n=oe[e.k],r=n.boss||e.k==="nest"||e.k==="gen";this.boom(e.x,e.y,e.r*(r?2.4:1.5));let a=this.tanks.get(e.id);if(a&&(this.wrecks||=[],this.wrecks.push({t:a,v:7+Ct()*4,y:0,s:(Ct()-.5)*8,x:(Ct()-.5)*5,z:(Ct()-.5)*5,l:0}),this.tanks.delete(e.id)),this.debris(e.x,e.y,1,r?40:10,["#37363d","#8d929c","#c9402f"],r?14:8,r?.7:.35),n.boss){this.quake(1.3),this.late||=[];for(let o=0;o<9;o++)this.late.push({t:o*.16,f:()=>this.boom(e.x+(Ct()-.5)*7,e.y+(Ct()-.5)*7,2+Ct()*2.4)})}break}case"hurt":{let n=this.pt[e.i];n&&(n.fl=1),this.sparks(e.x,e.y,1,8,0,xi,"#ff6a4a",12),e.i===i.me&&(this.quake(.32),this.hurtT=1);break}case"heal":this.num(e.x,e.y,"+"+Math.round(e.v),{c:"#6dff9a"});break;case"num":this.num(e.x,e.y,e.v?Math.round(e.v):"\u0449\u0438\u0442",{crit:e.crit,cross:e.cross,q:e.q,w:e.w,c:e.v?0:"#8fe8ff"});break;case"dash":for(let n=0;n<9;n++)this.add(this.puff,{x:e.x+(Ct()-.5),y:.4,z:e.y+(Ct()-.5),vx:-qe(e.a)*(3+Ct()*8),vy:1+Ct()*2,vz:-ce(e.a)*(3+Ct()*8),drag:3,s0:.9,s1:0,life:.45,c:this.L.ground2});this.sparks(e.x,e.y,.5,8,e.a+Ce,.8,Se[e.i],20);break;case"wave2":this.ring(e.x,e.y,e.r,"#8fe8ff",.35),this.quake(.2,e.x,e.y);break;case"ability":this.ring(e.x,e.y,4,Se[e.i],.4);break;case"arc":for(let n=1;n<e.length;n++)this.bolt(e[n-1],e[n],"#8fd8ff");break;case"bolt":for(let n=0;n<6;n++)this.add(this.hot,{x:e.x+(Ct()-.5)*.7,y:1+n*1.6,z:e.y+(Ct()-.5)*.7,vx:0,vy:0,vz:0,s0:.9,s1:0,life:.2,c:"#bfe6ff",glow:3});this.ring(e.x,e.y,2.2,"#8fd8ff",.3),this.sparks(e.x,e.y,.5,10,0,xi,"#8fd8ff",16);break;case"spawn":this.ring(e.x,e.y,oe[e.k].r*2,"#ff4a5a",.8,.7);break;case"land":this.smoke(e.x,e.y,.3,5,oe[e.k].r,this.L.ground2,1),this.quake(oe[e.k].boss?.9:.05,e.x,e.y);break;case"down":this.boom(e.x,e.y,2.4),this.quake(.5);break;case"revive":this.ring(e.x,e.y,5,"#6dff9a",.6),this.sparks(e.x,e.y,.6,24,0,xi,"#6dff9a",16);break;case"pick":this.sparks(e.x,e.y,1,3,0,xi,e.k==="scrap"?"#ffcf4a":"#6dff9a",6);break;case"mortar":this.smoke(e.x,e.y,1.6,4,.6,"#b9aea2",3);break;case"roar":case"warn":this.quake(.25);break;case"shieldup":this.ring(e.x,e.y,9,"#8fe8ff",.7);break;case"shielddown":this.ring(e.x,e.y,9,"#ffcf4a",.7),this.quake(.6);break;case"ping":this.pings.push({...e,t:0}),this.ring(e.x,e.y,2.6,Se[e.i],.8);break}}bolt(t,e,i){let n=$e(2,Math.ceil(ws(e[0]-t[0],e[1]-t[1])/1.1)),r=t[0],a=t[1];for(let o=1;o<=n;o++){let l=o/n,c=o===n?0:.7,h=t[0]+(e[0]-t[0])*l+(Ct()-.5)*c,u=t[1]+(e[1]-t[1])*l+(Ct()-.5)*c,f=ws(h-r,u-a);this.add(this.hot,{x:(h+r)/2,y:1.1,z:(u+a)/2,vx:0,vy:0,vz:0,s0:.2,s1:.04,len:f*1.15,a:Math.atan2(u-a,h-r),life:.16,c:i,glow:3}),r=h,a=u}}aim(t,e){ci.set(t/this.w*2-1,-(e/this.h)*2+1,0),this.ray.setFromCamera(ci,this.cam);let i=this.ray.ray.intersectPlane(this.plane,fn);return i?[i.x,i.z]:null}scr(t,e,i=0){return ci.set(t,i,e).project(this.cam),[(ci.x*.5+.5)*this.w,(-ci.y*.5+.5)*this.h,ci.z]}frame(t,e,i){if(this.time+=e,this.g.clearRect(0,0,this.w,this.h),this.inLobby)return this.frameLobby(e);let n=t.my,r=this.time,a=n.state==="dead",o=a&&t.ally.active?t.ally:n;if(this.late){for(let _ of this.late)_.t-=e,_.t<=0&&_.f();this.late=this.late.filter(_=>_.t>0)}this.zoom+=((t.node?.obj==="boss"?1.16:1)-this.zoom)*Ti(1,2*e);let l=(i.ax-o.x)*.2,c=(i.ay-o.y)*.2,h=ws(l,c),u=h>4?4/h:1,f=Ti(1,7*e);this.look.x+=(Ti(56,$e(8,o.x+l*u))-this.look.x)*f,this.look.z+=(Ti(39,$e(6,o.y+c*u))-this.look.z)*f,this.shake=$e(0,this.shake-e*2.4),this.kick.multiplyScalar(1-Ti(1,12*e));let d=this.shake*this.shakeK*.55,g=this.zoom*(this.cam.aspect<1.5?1.15:1),b=this.look.x+ce(r*38)*d+this.kick.x*this.shakeK,m=this.look.z+qe(r*33)*d+this.kick.y*this.shakeK;this.cam.position.set(b,27*g+0,m+17.5*g),this.cam.lookAt(b,0,m+.8),this.sun.target.position.set(this.look.x,0,this.look.z),this.sun.position.set(this.look.x-18,40,this.look.z+16),this.dU&&(this.dU.t.value=r),t.players.forEach((_,y)=>{let E=this.under[y];E.visible=_.active&&_.state!=="dead",E.position.x=_.x,E.position.z=_.y;let M=this.pt[y],x=_.tank;if(M&&(M.k!==x||!_.active)&&(M.dispose(),M=this.pt[y]=null),!_.active)return;M||(M=this.pt[y]=new Ss(x,Se[y]),M.k=x,M.lx=_.x,M.ly=_.y,M.fl=0,this.world.add(M.root)),M.root.visible=_.state!=="dead",M.recoil=$e(0,M.recoil-e*8),M.fl=$e(0,M.fl-e*6);let T=_.state==="down";M.pose(_.x,_.y,_.a,_.t,0),M.tur.rotation.z=T?.35:0,M.tur.position.x=T?-.3:0;let P=ws(_.vx,_.vy);M.hull.rotation.x=0,M.hull.position.y=P>1?fc(ce(r*22))*.04:0,M.fl>0?M.tint("#ff4a3a",M.fl):_.inv>.3&&y===t.me?M.tint("#ffffff",.25+.25*ce(r*30)):_.abT>0&&_.tank==="scout"?M.tint(Se[y],.5):M.tint("#000",0);let R=ws(_.x-M.lx,_.y-M.ly);R>.62&&(R<4&&this.decal(this.tr,_.x,_.y,Math.atan2(_.y-M.ly,_.x-M.lx),.72,1.75),M.lx=_.x,M.ly=_.y,Ct()<.35&&P>5&&this.add(this.puff,{x:_.x-qe(_.a),y:.25,z:_.y-ce(_.a),vx:0,vy:1,vz:0,drag:1,s0:.45,s1:0,life:.5,c:this.L.ground2})),(T||_.hp<_.st.maxHp*.3)&&Ct()<e*9&&this.add(this.puff,{x:_.x,y:1.3,z:_.y,vx:Ct()-.5,vy:3,vz:Ct()-.5,drag:.6,s0:.6,s1:0,life:.9,c:"#3a3436"});let C=this.heads[y];C.intensity&&(C.position.set(_.x+qe(_.t)*.8,2.1,_.y+ce(_.t)*.8),C.target.position.set(_.x+qe(_.t)*13,0,_.y+ce(_.t)*13))}),t.node?.mut==="night"&&(this.boomL[2].position.set(n.x,4,n.y),this.boomL[2].u||(this.boomL[2].intensity=26));let p=0;t.players.forEach((_,y)=>{let E=_.active&&_.state==="ok"&&_.b.drone||0;for(let M=0;M<E;M++){let x=this.drones[p];(!x||x.i!==y)&&(x?.dispose(),x=this.drones[p]=new Ss("drone",Se[y]),x.i=y,this.world.add(x.root));let T=t.dronePos(_,M);x.root.visible=!0,x.pose(T.x,T.y,_.t,0,2+ce(r*4+M)*.15),p++}});for(let _=p;_<this.drones.length;_++)this.drones[_].root.visible=!1;for(let _ of t.turrets){let y=this.gt.get(_.id);y||(y=new Ss("gturret",Se[_.own]),this.gt.set(_.id,y),this.world.add(y.root)),y.pose(_.x,_.y,0,_.a,0),y.root.scale.setScalar(Ti(1,(_.max-_.t)*5,_.t*4))}for(let[_,y]of this.gt)t.turrets.some(E=>E.id===_)||(y.dispose(),this.gt.delete(_));let v=new Set;for(let _ of t.enemies){v.add(_.id);let y=this.tanks.get(_.id),E=oe[_.k];y||(y=new Ss("e_"+_.k,"",_.aff?1.32:1),y.lx=_.x,y.ly=_.y,this.tanks.set(_.id,y),this.world.add(y.root));let M=_.born||0,x=Ti(1,M/(E.boss?.6:.45));if(y.root.visible=M<(E.boss?.6:.45),y.recoil=$e(0,y.recoil-e*6),y.pose(_.x,_.y,_.a,_.t,x*x*16),_.flash=$e(0,(_.flash||0)-e*9),_.k==="bomber"){let P=_.aim?24:8;y.tint("#ff3a14",.35+.35*ce(r*P))}else _.flash>0?y.tint("#ffffff",_.flash*(E.boss?.28:.9)):_.inv?y.tint("#5ad7ff",.5+.2*ce(r*6)):_.burn>0?y.tint("#ff5a14",.45):_.frost>0?y.tint("#6ac8ff",.45):_.aff?y.tint("#ffb000",.22+.1*ce(r*5)):y.tint("#000",0);_.k==="bomber"&&_.flash>0&&y.tint("#fff",.9),_.burn>0&&Ct()<e*14&&this.add(this.hot,{x:_.x+(Ct()-.5)*_.r,y:1,z:_.y+(Ct()-.5)*_.r,vx:0,vy:3,vz:0,s0:.5,s1:0,life:.35,c:"#ffb13b",glow:1.8,c1:"#ff3a14"}),_.healed>0&&Ct()<e*9&&this.add(this.hot,{x:_.x+(Ct()-.5)*_.r*2,y:.6,z:_.y+(Ct()-.5)*_.r*2,vx:0,vy:3,vz:0,s0:.25,s1:0,life:.6,c:"#5aff8a",glow:1.6});let T=ws(_.x-y.lx,_.y-y.ly);T>(E.boss?1.1:.7)&&(T<5&&!M&&this.decal(this.tr,_.x,_.y,Math.atan2(_.y-y.ly,_.x-y.lx),E.boss?1.2:.75,E.boss?4.6:_.r*1.9),y.lx=_.x,y.ly=_.y)}for(let[_,y]of this.tanks)v.has(_)||(y.dispose(),this.tanks.delete(_));if(this.wrecks){for(let _ of this.wrecks){_.l+=e,_.v-=26*e,_.y+=_.v*e,_.y<0&&(_.y=0,_.v*=-.3,_.x*=.5,_.z*=.5,_.s*=.3);let y=_.t;y.tint("#000",0),y.mat.color.setScalar($e(.18,1-_.l*3)),y.tur.position.y+=_.v*e*.8,y.tur.position.y<.3&&(y.tur.position.y=.3),y.tur.position.x+=_.x*e,y.tur.position.z+=_.z*e,y.tur.rotation.z+=_.s*e,y.tur.rotation.x+=_.s*e,_.l>1.3&&(y.root.position.y-=e*1.6),_.l>2.2&&y.dispose()}this.wrecks=this.wrecks.filter(_=>_.l<=2.2)}this.runBullets(t,e),this.runThings(t,e,r),this.runPool(this.solid,e),this.runPool(this.puff,e),this.runPool(this.hot,e);for(let _ of this.rings)if(_.visible){let y=_.u;y.t+=e;let E=y.t/y.life;if(E>=1){_.visible=!1;continue}let M=y.r*(.25+.75*(1-(1-E)*(1-E)));_.scale.set(M,1,M),_.material.opacity=y.op*(1-E)}for(let _ of this.boomL)_.u?(_.intensity=_.u,_.u=_.u>4?_.u*(1-Ti(1,9*e)):0):t.node?.mut==="night"&&_===this.boomL[2]||(_.intensity=0);this.comp.render(),this.overlay(t,e,i)}frameLobby(t){let e=this.time,i=this.cam.aspect>1.15;this.cam.position.set(i?-2.2:0,i?7.2:10,i?19.5:24),this.cam.lookAt(i?-2.2:0,i?.9:-3.5,0),this.cam.setViewOffset(this.w,this.h,i?-this.w*.12:0,0,this.w,this.h),this.sun.target.position.set(0,0,0),this.sun.position.set(-14,26,16),this.lt.forEach((n,r)=>{if(!n)return;let a=r?3.3:-3.3;n.pose(a,0,(r?2.3:.9)+ce(e*.5+r)*.35,(r?2.1:1.1)+ce(e*.9+r*2)*.6,.56+(n.spin>0?n.spin*n.spin*5:0)),n.spin=$e(0,n.spin-t*2.4)}),this.comp.render(),this.cam.clearViewOffset()}runBullets(t,e){let i=0,n=this.bCore,r=this.bRim,a=this.pc||(this.pc=Se.map(o=>new Rt(o)));for(let o of t.bullets){if(i>=500)break;let l=o.own===2,c=o.r*(l?1:.95),h=Math.atan2(o.vy,o.vx),u=l?o.k===2?5:1:o.k===1?1.7:o.k===2?2:2.8;Ui.setFromAxisAngle(Za,-h),_i.compose(ci.set(o.x,.98,o.y),Ui,fn.set(c*u,c,c)),n.setMatrixAt(i,_i),fn.set(c*u+.11,c+.11,c+.11),_i.compose(ci,Ui,fn),r.setMatrixAt(i,_i),l?(n.setColorAt(i,hi.setRGB(2.6,.75,1)),r.setColorAt(i,hi.setRGB(.5,0,.08))):(o.k===4?hi.setRGB(3,2.1,.4):(o.own?hi.setRGB(.35,2.1,2.3):hi.setRGB(2.5,1.65,.3),o.pow&&hi.multiplyScalar(1.5).addScalar(.7)),n.setColorAt(i,hi),r.setColorAt(i,hi.copy(a[o.own]).multiplyScalar(o.own?.35:.5))),o.k===2&&!l&&Ct()<e*60&&this.add(this.puff,{x:o.x,y:1,z:o.y,vx:0,vy:.6,vz:0,s0:.42,s1:0,life:.4,c:"#d8cfc6"}),i++}for(let o of[n,r])o.count=i,o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0}runThings(t,e,i){let n=0,r=0,a=0;for(let h of t.pickups){let u=.6+ce(i*4+h.x)*.12+$e(0,.4-h.age)*3;if(Ui.setFromAxisAngle(Za,i*2.5+h.y),h.k==="scrap"){if(n<260){let f=h.v>4?1.7:h.v>1?1.35:1.1;Ui.setFromEuler(_d.set(-.95,0,i*2.5+h.y)),_i.compose(ci.set(h.x,u,h.y),Ui,fn.setScalar(f)),this.gears.setMatrixAt(n++,_i)}}else r<40&&(_i.compose(ci.set(h.x,u,h.y),Ui,fn.setScalar(1)),this.hearts.setMatrixAt(r++,_i))}this.gears.count=n,this.hearts.count=r,this.gears.instanceMatrix.needsUpdate=this.hearts.instanceMatrix.needsUpdate=!0;for(let h of t.mines){if(a>=70)break;let u=h.age>.7&&ce(i*9+h.id)>.3;_i.compose(ci.set(h.x,0,h.y),Ui.identity(),fn.setScalar(1.15)),this.mineM.setMatrixAt(a,_i),this.mineM.setColorAt(a,h.own===2?hi.set(u?"#ff5a6a":"#ffffff").multiplyScalar(u?4:1):hi.set(Se[h.own]).multiplyScalar(u?4:1.6)),a++}this.mineM.count=a,this.mineM.instanceMatrix.needsUpdate=!0,this.mineM.instanceColor.needsUpdate=!0,this.zoneM.forEach((h,u)=>{let f=t.zones[u];if(h.visible=!!f,!f)return;let d=1-f.t/f.max;h.position.x=f.x,h.position.z=f.y,h.scale.set(f.r,1,f.r),h.children[0].scale.setScalar($e(.02,d)),h.children[0].material.opacity=.25+.3*d}),this.shells.forEach((h,u)=>{let f=t.zones.filter(d=>d.k==="mortar"||d.k==="rain")[u];h.visible=!!f&&f.t<.8,h.visible&&h.position.set(f.x,.5+f.t*34,f.y)}),this.beamM.forEach((h,u)=>{let f=t.beams[u];if(h.visible=!!f&&f.len!==void 0,!h.visible)return;let d=f.t>=f.warn;if(h.position.set(f.x,f.vis?.12:1.05,f.y),h.rotation.y=-f.a,f.vis)h.scale.set(f.len*Ti(1,f.t*6),.02,f.w*2),h.material.color.set("#ff2038"),h.material.opacity=.28+.14*ce(i*26);else if(!d)h.scale.set(f.len,.05,.1),h.material.color.set("#ff3a5a"),h.material.opacity=.5+.4*ce(i*24);else{let g=f.w*2*(.9+.15*ce(i*40));h.scale.set(f.len,g,g),h.material.color.setRGB(3.2,.9,1.2),h.material.opacity=.95,Ct()<.7&&this.sparks(f.x+qe(f.a)*f.len,f.y+ce(f.a)*f.len,1,2,f.a+Ce,2,"#ff6a8a",12)}});let o=0;for(let h of t.enemies)if(h.k==="sniper"&&h.aim>0){let u=this.beamM[11-o++%6];if(u.visible)continue;u.visible=!0,u.position.set(h.x,1,h.y),u.rotation.y=-h.t;let f=t.cast(h.x,h.y,h.t,40),d=h.aim>.72;u.scale.set(f,.04,d?.16:.07),u.material.color.set(d?"#ffffff":"#ff2f6a").multiplyScalar(d?2.2:1.5),u.material.opacity=.35+h.aim*.6}if(this.domeM.forEach((h,u)=>{let f=t.domes[u];if(h.visible=!!f,!f)return;let d=f.r*Ti(1,(f.max-f.t)*6,f.t*6);h.position.set(f.x,0,f.y),h.scale.setScalar($e(.01,d)),h.rotation.y=i*.3}),this.point.visible=!!t.point&&t.phase==="fight",t.point){this.point.position.x=t.point.x,this.point.position.z=t.point.y,this.point.scale.set(t.point.r,1,t.point.r);let h=$e(.01,t.prog/100);this.point.children[1].scale.set(h,1,h),this.point.children[1].material.opacity=.32}let[l,c]=t.players;if(l.active&&c.active&&l.state==="ok"&&c.state==="ok"&&(l.b.r_wire||c.b.r_wire)&&ws(l.x-c.x,l.y-c.y)<20&&(this.wt=(this.wt||0)-e)<0&&(this.wt=.07,this.bolt([l.x,l.y],[c.x,c.y],"#ffe05a")),this.hotTiles)for(let h of this.hotTiles)h.s=$e(0,h.s-e*7),h.m.setColorAt(h.j,hi.setScalar(1+h.s*1.4)),h.m.instanceColor.needsUpdate=!0,h.s||this.hotTiles.delete(h);for(let h of t.players)if(h.active&&h.b.r_uran&&h.state==="ok"&&Ct()<e*16){let u=Ct()*xi,f=Ct()*6;this.add(this.hot,{x:h.x+qe(u)*f,y:.3,z:h.y+ce(u)*f,vx:0,vy:1.5,vz:0,s0:.2,s1:0,life:.7,c:"#8aff4a",glow:1.7})}}overlay(t,e,i){let n=this.g,r="'Golos Text Variable',sans-serif",a="'Dela Gothic One',sans-serif";n.textAlign="center",n.textBaseline="middle",n.lineJoin="round";let o=(u,f,d,g,b,m,p="rgba(28,22,24,.8)")=>{n.fillStyle=p,n.fillRect(u-d/2-2,f-2,d+4,g+4),n.fillStyle=m,n.fillRect(u-d/2,f,d*$e(0,Ti(1,b)),g)};for(let u of t.enemies){let f=oe[u.k];if(f.boss||u.born||u.hp>=u.max&&!u.aff)continue;let[d,g]=this.scr(u.x,u.y-.2,2.6+(f.r>1.5?1:0));o(d,g,u.aff?54:34,u.aff?6:4,u.hp/u.max,u.aff?"#ffb21f":"#ff5148")}t.players.forEach((u,f)=>{if(!u.active||u.state==="dead")return;let[d,g]=this.scr(u.x,u.y,2.5);if(f!==t.me&&(o(d,g-6,52,6,u.hp/u.st.maxHp,Se[f]),n.font=`700 13px ${r}`,n.strokeStyle="rgba(28,22,24,.85)",n.lineWidth=4,n.strokeText(u.name,d,g-18),n.fillStyle="#fff",n.fillText(u.name,d,g-18)),u.state==="down"){let[b,m]=this.scr(u.x,u.y,.6);n.lineWidth=7,n.strokeStyle="rgba(28,22,24,.75)",n.beginPath(),n.arc(b,m,44,0,xi),n.stroke(),n.strokeStyle="#6dff9a",n.beginPath(),n.arc(b,m,44,-Ce/2,-Ce/2+xi*Ti(1,u.rev)),n.stroke();let p=!t.ally.active,v=f===t.me?p?"\u042D\u043A\u0438\u043F\u0430\u0436 \u0447\u0438\u043D\u0438\u0442 \u0442\u0430\u043D\u043A":"\u0416\u0434\u0438 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0430":"\u041F\u043E\u0434\u044A\u0435\u0434\u044C \u0438 \u043F\u043E\u0447\u0438\u043D\u0438";n.font=`700 14px ${r}`,n.lineWidth=4,n.strokeStyle="rgba(28,22,24,.85)";let _=p?v:`${v} \xB7 ${Math.ceil(u.bleed)}`;n.strokeText(_,b,m+62),n.fillStyle="#fff",n.fillText(_,b,m+62)}});for(let u of this.nums){u.t+=e;let f=u.q?.4:.75,d=u.t/f;if(d>1)continue;let[g,b]=this.scr(u.x,u.y,u.h+d*1.6),m=u.crit?1.45:u.cross?1.15:1;n.globalAlpha=d>.6?(1-d)/.4:1,n.font=`${(u.q?11:16)*m*(1+$e(0,.25-d)*1.6)}px ${a}`,n.lineWidth=5,n.strokeStyle="rgba(28,22,24,.9)",n.strokeText(u.v,g,b),n.fillStyle=u.c||(u.crit?"#ff7a3a":u.cross?"#ffe05a":"#fff"),n.fillText(u.v,g,b)}n.globalAlpha=1,this.nums=this.nums.filter(u=>u.t<.75);let l=(u,f,d,g)=>{let[b,m]=this.scr(u,f,1),p=46;if(b>p&&b<this.w-p&&m>p&&m<this.h-p)return!1;let v=this.w/2,_=this.h/2,y=b-v,E=m-_,M=Ti((v-p)/fc(y||1),(_-p)/fc(E||1));return b=v+y*M,m=_+E*M,n.save(),n.translate(b,m),n.save(),n.rotate(Math.atan2(E,y)),n.fillStyle=d,n.strokeStyle="rgba(28,22,24,.9)",n.lineWidth=4,n.beginPath(),n.moveTo(16,0),n.lineTo(-9,-12),n.lineTo(-4,0),n.lineTo(-9,12),n.closePath(),n.stroke(),n.fill(),n.restore(),g&&(n.font=`700 12px ${r}`,n.lineWidth=4,n.strokeText(g,0,24),n.fillStyle="#fff",n.fillText(g,0,24)),n.restore(),!0};if(t.phase==="fight"){if(t.enemies.length<7)for(let u of t.enemies)u.born||l(u.x,u.y,"#ff5148");for(let u of t.enemies)(u.k==="nest"||u.k==="gen"||oe[u.k].boss)&&l(u.x,u.y,"#ffb21f");t.point&&l(t.point.x,t.point.y,"#ffd84a","\u0422\u043E\u0447\u043A\u0430")}t.ally.active&&t.ally.state!=="dead"&&l(t.ally.x,t.ally.y,Se[1-t.me],t.ally.state==="down"?"\u041F\u043E\u0434\u043D\u0438\u043C\u0438!":t.ally.name);for(let u of this.pings)if(u.t+=e,!l(u.x,u.y,Se[u.i],"\u0421\u044E\u0434\u0430")){let[f,d]=this.scr(u.x,u.y,1.6+fc(ce(u.t*5))*.8);n.fillStyle=Se[u.i],n.strokeStyle="rgba(28,22,24,.9)",n.lineWidth=5,n.beginPath(),n.moveTo(f,d),n.lineTo(f-13,d-26),n.lineTo(f+13,d-26),n.closePath(),n.stroke(),n.fill()}this.pings=this.pings.filter(u=>u.t<3.5),this.hurtT=$e(0,this.hurtT-e*2.4);let c=t.my.state==="ok"&&t.my.hp<t.my.st.maxHp*.3?.25+.12*ce(this.time*6):0,h=$e(this.hurtT*.6,c);if(h>.01){let u=n.createRadialGradient(this.w/2,this.h/2,this.h*.42,this.w/2,this.h/2,this.w*.62);u.addColorStop(0,"rgba(220,20,30,0)"),u.addColorStop(1,`rgba(220,20,30,${h})`),n.fillStyle=u,n.fillRect(0,0,this.w,this.h)}if(i.mouse&&(t.phase==="fight"||t.phase==="clear")&&!i.menu){let{mx:u,my:f}=i,d=11+(this.pt[t.me]?.recoil||0)*5;n.lineCap="round";for(let[g,b]of[["rgba(28,22,24,.9)",6],["#fff",2.5]]){n.strokeStyle=g,n.lineWidth=b;for(let m=0;m<4;m++){let p=m*Ce/2;n.beginPath(),n.moveTo(u+qe(p)*d,f+ce(p)*d),n.lineTo(u+qe(p)*(d+7),f+ce(p)*(d+7)),n.stroke()}}n.fillStyle=Se[t.me],n.beginPath(),n.arc(u,f,3,0,xi),n.fill(),n.lineCap="butt"}}},$h=(s,t,e,i,n)=>{let r=new Dn(s,0);r.deleteAttribute("uv"),r.translate(e,i,n);let a=r.attributes.position.count,o=new Float32Array(a*3);hi.set(t);for(let l=0;l<a;l++){let c=.92+(l/3|0)%3*.07;o[l*3]=hi.r*c,o[l*3+1]=hi.g*c,o[l*3+2]=hi.b*c}return r.setAttribute("color",new wi(o,3)),r};var V3=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt","wss://test.mosquitto.org:8081/mqtt"],G3=[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],bd="abcdefghjkmnpqrstuvwxyz23456789",Yh=new TextEncoder,W3=new TextDecoder,gc=()=>Array.from(crypto.getRandomValues(new Uint8Array(12)),s=>bd[s%bd.length]).join(""),Zh=class{constructor(t,e,i,n){Object.assign(this,{url:t,topic:e,onmsg:i,onup:n,up:!1,dead:!1,wait:1500}),this.open()}open(){if(this.dead)return;let t;try{t=new WebSocket(this.url,"mqtt")}catch{return this.retry()}this.ws=t,t.binaryType="arraybuffer",this.buf=new Uint8Array(0),t.onopen=()=>this.pkt(16,[...pc("MQTT"),4,2,0,50,...pc("t"+gc())]),t.onmessage=e=>this.feed(new Uint8Array(e.data)),t.onclose=()=>{this.up=!1,clearInterval(this.pi),this.retry()},t.onerror=()=>{}}retry(){this.dead||(setTimeout(()=>this.open(),this.wait),this.wait=Math.min(15e3,this.wait*1.7))}pkt(t,e){if(this.ws.readyState!==1)return;let i=[],n=e.length;do{let a=n%128;n=Math.floor(n/128),i.push(n?a|128:a)}while(n);let r=new Uint8Array(1+i.length+e.length);r[0]=t,r.set(i,1),r.set(e,1+i.length),this.ws.send(r)}feed(t){let e=new Uint8Array(this.buf.length+t.length);e.set(this.buf),e.set(t,this.buf.length);let i=0;for(;!(e.length-i<2);){let n=0,r=1,a=i+1,o;do{if(a>=e.length){this.buf=e.slice(i);return}o=e[a++],n+=(o&127)*r,r*=128}while(o&128);if(e.length<a+n)break;let l=e[i]>>4,c=e.subarray(a,a+n);if(i=a+n,l===2&&c[1]===0)this.pkt(130,[0,1,...pc(this.topic),0]),this.pi=setInterval(()=>this.pkt(192,[]),25e3),this.wait=1500;else if(l===9)this.up=!0,this.onup();else if(l===3){let h=c[0]<<8|c[1];this.onmsg(c.slice(2+h))}}this.buf=e.slice(i)}pub(t,e){if(!this.up)return;let i=pc(t),n=new Uint8Array(i.length+e.length);n.set(i),n.set(e,i.length),this.pkt(48,n)}close(){this.dead=!0,clearInterval(this.pi);try{this.ws.close()}catch{}}},pc=s=>{let t=Yh.encode(s);return[t.length>>8,t.length&255,...t]},mc=class{constructor(t,e,i){Object.assign(this,{code:t,host:e,on:i,up:!1,mode:"",last:0,seen:new Set,n:0,me:gc(),peer:null,ping:0,q:Promise.resolve(),closed:!1}),this.noRtc=/[?&]relay/.test(location.search),this.init()}async init(){let t=new Uint8Array(await crypto.subtle.digest("SHA-256",Yh.encode("tanchiki:"+this.code)));this.key=await crypto.subtle.importKey("raw",t.slice(0,16),"AES-GCM",!1,["encrypt","decrypt"]);let e="tnk1/"+Array.from(t.slice(16,26),i=>i.toString(16).padStart(2,"0")).join("")+"/";this.closed||(this.out=e+(this.host?"g":"h"),this.br=V3.map(i=>new Zh(i,e+(this.host?"h":"g"),n=>{this.q=this.q.then(()=>this.inBroker(n)).catch(()=>{})},()=>{this.on.state("ready"),this.host||this.hello()})),this.timer=setInterval(()=>this.tick(),1e3))}hello(){this.up||this.sig({k:"hi",id:this.me})}tick(){let t=performance.now();if(!this.up){this.host||this.hello();return}this.raw(["!",[Math.round(t),0]],!0),t-this.last>9e3&&this.drop(),this.mode==="relay"&&this.dcOk()&&(this.mode="p2p",this.on.state("p2p"))}drop(){this.up&&(this.up=!1,this.mode="",this.kill(),this.peer=null,this.on.down())}kill(){this.pc&&(this.pc.onconnectionstatechange=null,this.pc.close()),this.pc=this.dr=this.du=null}async sig(t){return this.brokerSend(JSON.stringify(t))}async brokerSend(t){let e=crypto.getRandomValues(new Uint8Array(12)),i=++this.n,n=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:e},this.key,Yh.encode(JSON.stringify([this.me,i])+`
`+t))),r=new Uint8Array(12+n.length);r.set(e),r.set(n,12);for(let a of this.br)a.pub(this.out,r)}async inBroker(t){if(t.length<29)return;let e;try{e=W3.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:t.slice(0,12)},this.key,t.slice(12)))}catch{return}let i=e.indexOf(`
`),n=e.slice(0,i);if(this.seen.has(n))return;this.seen.add(n),this.seen.size>3e3&&(this.seen=new Set([...this.seen].slice(-800)));let[r,a]=JSON.parse(n);this.order(r,a,JSON.parse(e.slice(i+1)))}order(t,e,i){let n=(this.ord||={})[t]||={next:e,buf:new Map};if(e<n.next)return;n.buf.set(e,i);let r=()=>{for(;n.buf.has(n.next);){let a=n.buf.get(n.next);n.buf.delete(n.next++),this.ch=(this.ch||Promise.resolve()).then(()=>this.handle(t,a)).catch(()=>{})}};r(),n.buf.size&&!n.tm&&(n.tm=setTimeout(()=>{n.tm=0,n.buf.size&&(n.next=Math.min(...n.buf.keys()),r())},350))}async handle(t,e){if(Array.isArray(e)){t===this.peer&&this.recv(e);return}if(this.host){if(e.k==="hi"){if(this.up&&this.peer!==t)return this.sig({k:"full",to:t});if(this.up||this.peer===t){this.up&&this.sig({k:"ok",to:t});return}this.peer=t,this.offer(t),this.sig({k:"ok",to:t})}}else if(e.to!==this.me)return;if(e.k==="full"&&this.on.state("full"),e.k==="ok"&&!this.up&&!this.host&&(this.peer=t,this.sig({k:"ok2",to:t}),this.start()),e.k==="ok2"&&this.host&&t===this.peer&&!this.up&&this.start(),t===this.peer){if(e.k==="sdp"){this.host||this.mkPc(t),await this.pc.setRemoteDescription(e.d);for(let i of this.ice||[])this.pc.addIceCandidate(i).catch(()=>{});this.ice=[],this.host||(await this.pc.setLocalDescription(await this.pc.createAnswer()),this.sig({k:"sdp",to:t,d:this.pc.localDescription}))}e.k==="ice"&&(this.pc?.remoteDescription?this.pc.addIceCandidate(e.d).catch(()=>{}):(this.ice||=[]).push(e.d))}}start(){this.up=!0,this.last=performance.now(),this.mode="relay",this.on.state("relay"),this.on.up()}mkPc(t){this.kill(),this.ice=this.ice||[];let e=this.pc=new RTCPeerConnection({iceServers:G3});return e.onicecandidate=i=>i.candidate&&this.sig({k:"ice",to:t,d:i.candidate}),e.ondatachannel=i=>this.chan(i.channel),e.onconnectionstatechange=()=>{e.connectionState==="failed"&&this.mode==="p2p"&&(this.mode="relay",this.on.state("relay"))},e}async offer(t){if(this.noRtc)return;this.ice=[];let e=this.mkPc(t);this.chan(e.createDataChannel("r")),this.chan(e.createDataChannel("u",{ordered:!1,maxRetransmits:0})),await e.setLocalDescription(await e.createOffer()),this.sig({k:"sdp",to:t,d:e.localDescription})}chan(t){t.label==="r"?this.dr=t:this.du=t,t.onmessage=e=>this.recv(JSON.parse(e.data))}dcOk(){return this.dr?.readyState==="open"&&this.du?.readyState==="open"}recv(t){if(this.last=performance.now(),t[0]==="bye")return this.drop();if(t[0]==="!"){t[1][1]?this.ping=Math.round(this.last-t[1][0]):this.raw(["!",[t[1][0],1]],!0);return}this.up&&this.on.msg(t[0],t[1])}raw(t,e){let i=JSON.stringify(t);if(this.mode==="p2p"&&this.dcOk())try{(e?this.du:this.dr).send(i);return}catch{}this.sq=(this.sq||Promise.resolve()).then(()=>this.brokerSend(i)).catch(()=>{})}send(t,e,i=!1){this.up&&this.raw([t,e],i)}close(){this.up&&this.raw(["bye"],!1),this.closed=!0,clearInterval(this.timer);for(let t of this.br||[])t.close();this.kill(),this.up=!1}};var ee,Hr,Ja,Jh,Es,Ts={},Zs="menu",zr=0,X3=0,kr=0,As={sfx:.7,mus:.45};function vc(){if(ee){ee.resume();return}ee=new AudioContext;let s=ee.createDynamicsCompressor();s.threshold.value=-16,s.ratio.value=6,s.connect(ee.destination),Hr=ee.createGain(),Ja=ee.createGain(),Hr.connect(s),Ja.connect(s),Kh(),Es=ee.createDelay(1),Es.delayTime.value=.363;let t=ee.createGain();t.gain.value=.35;let e=ee.createGain();e.gain.value=.3,Es.connect(t).connect(Es),Es.connect(e).connect(Ja),Jh=ee.createBuffer(1,ee.sampleRate*1.5,ee.sampleRate);let i=Jh.getChannelData(0);for(let n=0;n<i.length;n++)i[n]=Math.random()*2-1;kr=ee.currentTime+.1,setInterval($3,40)}function Kh(){Hr&&(Hr.gain.value=As.sfx*.9,Ja.gain.value=As.mus*.5)}var Vr=(s,t=0)=>{Zs=s,zr=t};function Md(s,t,e,i,n){s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(i,t+e),s.gain.exponentialRampToValueAtTime(1e-4,t+e+n)}function Kt(s,t,e,i,n,{t:r=ee.currentTime,a=.002,pan:o=0,out:l=Hr,cut:c=0}={}){let h=ee.createOscillator(),u=ee.createGain();h.type=s,h.frequency.setValueAtTime(t,r),e!==t&&h.frequency.exponentialRampToValueAtTime(Math.max(20,e),r+i),Md(u,r,a,n,i);let f=h;if(c){let d=ee.createBiquadFilter();d.type="lowpass",d.frequency.value=c,f=f.connect(d)}if(f=f.connect(u),o){let d=ee.createStereoPanner();d.pan.value=o,f=f.connect(d)}return f.connect(l),h.start(r),h.stop(r+a+i+.03),u}function Vi(s,t,e,i,{t:n=ee.currentTime,type:r="lowpass",q:a=.8,pan:o=0,out:l=Hr,a:c=.001}={}){let h=ee.createBufferSource(),u=ee.createBiquadFilter(),f=ee.createGain();h.buffer=Jh,u.type=r,u.Q.value=a,u.frequency.setValueAtTime(e,n),u.frequency.exponentialRampToValueAtTime(Math.max(30,i),n+s),Md(f,n,c,t,s);let d=h.connect(u).connect(f);if(o){let g=ee.createStereoPanner();g.pan.value=o,d=d.connect(g)}d.connect(l),h.start(n,Math.random()),h.stop(n+c+s+.03)}var ns=(s,t)=>{let e=performance.now();return e-(Ts[s]||0)<t?!1:(Ts[s]=e,!0)},xc=(s,t)=>s+Math.random()*(t-s);function Re(s,t={},e={v:1,pan:0}){if(!ee||e.v<.03)return;let{v:i,pan:n}=e,r={pan:n};switch(s){case"shot":if(t.k==="scout"){if(!ns("ss"+t.i,40))return;Kt("square",xc(420,480),120,.07,.09*i,r),Vi(.06,.16*i,5e3,900,r)}else t.k==="hammer"?(Kt("sine",190,38,.32,.6*i,r),Vi(.24,.42*i,2600,160,r)):t.k==="porcupine"?(Vi(.2,.42*i,4200,260,r),Kt("triangle",210,55,.16,.36*i,r)):(Kt("square",320,75,.11,.14*i,r),Vi(.1,.22*i,3600,400,r));break;case"eshot":ns("es",55)&&Kt("sawtooth",t.k==="sniper"?900:t.k==="boss"?180:260,t.k==="sniper"?120:90,t.k==="sniper"?.25:.12,.09*i,{pan:n,cut:1800});break;case"boom":{if(!ns("bm",35))return;let a=Math.min(1,t.r/5);Vi(.35+a*.5,(.35+a*.4)*i,1500-a*600,60,r),Kt("sine",120-a*30,26,.35+a*.35,(.4+a*.35)*i,r),t.k==="salute"&&Kt("triangle",xc(700,1300),300,.25,.1*i,r);break}case"spark":ns("sp",45)&&Vi(.045,.1*i,t.crit?7e3:4200,1800,{pan:n,type:"bandpass",q:2}),t.crit&&ns("cr",80)&&Kt("square",1200,700,.07,.05*i,r);break;case"ric":ns("rc",60)&&Kt("triangle",xc(1500,2400),xc(600,900),.14,.07*i,r);break;case"tiledie":Vi(.22,.26*i,1200,200,r);break;case"hurt":Kt("sawtooth",210,60,.2,.26*i,{pan:n,cut:1300}),Vi(.14,.3*i,900,150,r);break;case"down":Kt("sawtooth",330,40,.9,.3,{cut:900}),Vi(.9,.4,900,50);break;case"revive":[392,523,659,784].forEach((a,o)=>Kt("triangle",a,a,.22,.16,{t:ee.currentTime+o*.07}));break;case"dash":Vi(.24,.24*i,500,3800,{pan:n,type:"bandpass",q:1.2});break;case"ability":Kt("sawtooth",160,640,.3,.14*i,{pan:n,cut:2400}),Kt("sine",80,320,.3,.25*i,r);break;case"pick":t.k==="scrap"?ns("pk",28)&&(Ts.pn=performance.now()-(Ts.pt||0)<400?Math.min(14,(Ts.pn||0)+1):0,Ts.pt=performance.now(),Kt("triangle",780*2**(Ts.pn/24),780*2**(Ts.pn/24),.07,.07)):Kt("sine",520,1040,.18,.2);break;case"arc":case"bolt":ns("ar",60)&&(Vi(.13,.22*i,8e3,2200,{pan:n,type:"highpass"}),Kt("sawtooth",1300,90,.12,.08*i,r));break;case"spawn":ns("sw",90)&&Kt("sine",700,180,.35,.05*i,r);break;case"roar":Kt("sawtooth",70,150,.7,.4,{cut:700,a:.05}),Vi(.8,.3,300,1200,{a:.1});break;case"warn":for(let a=0;a<3;a++)Kt("square",640,640,.09,.09,{t:ee.currentTime+a*.16,cut:2400});break;case"wave":Kt("sawtooth",196,196,.35,.16,{cut:1400,a:.02}),Kt("sawtooth",294,294,.5,.16,{cut:1400,a:.02,t:ee.currentTime+.2});break;case"win":[392,494,587,784,988].forEach((a,o)=>{Kt("triangle",a,a,.4,.17,{t:ee.currentTime+o*.09}),Kt("square",a/2,a/2,.3,.04,{t:ee.currentTime+o*.09,cut:1600})});break;case"lose":[392,349,311,233].forEach((a,o)=>Kt("sawtooth",a,a*.97,.5,.14,{t:ee.currentTime+o*.24,cut:1100,a:.02}));break;case"ping":Kt("sine",880,880,.12,.2),Kt("sine",1318,1318,.2,.2,{t:ee.currentTime+.1});break;case"ui":Kt("triangle",520,660,.05,.12);break;case"card":Kt("triangle",330,660,.12,.2),Kt("sine",990,1320,.2,.1,{t:ee.currentTime+.07});break;case"no":Kt("square",170,130,.13,.09,{cut:900});break;case"coin":for(let a=0;a<9;a++)Kt("triangle",1500+a%2*400,1500+a%2*400,.05,.08,{t:ee.currentTime+a*a*.022});break}}var q3=[[[0,3,7],[-4,0,3],[3,7,10],[-2,2,5]],[[0,3,7],[5,8,12],[-4,0,3],[-5,-1,2]],[[0,3,7],[1,5,8],[0,3,7],[-2,1,5]]],_c=[45,43,40],dn=s=>440*2**((s-69)/12);function $3(){if(ee.state!=="running")return;kr<ee.currentTime-.3&&(kr=ee.currentTime+.05);let s=Zs==="boss"?138:Zs==="fight"?126:100,t=60/s/4;for(;kr<ee.currentTime+.14;)Y3(X3++,kr,t),kr+=t}function Y3(s,t,e){if(As.mus<.01)return;let i=s%16,n=(s>>4)%4,r=q3[Zs==="boss"?2:zr%3][n],a=_c[zr%3]+r[0],o=Ja,l=Zs==="fight"||Zs==="boss",c=Zs==="boss";if(l){if((i%4===0||c&&i===14)&&Kt("sine",130,42,.17,.75,{t,out:o}),(i===4||i===12)&&(Vi(.14,.32,3200,900,{t,out:o,type:"bandpass",q:.7}),Kt("triangle",210,130,.09,.2,{t,out:o})),(i%2===0||c)&&Vi(i%4===2?.07:.025,i%4===2?.12:.07,9e3,7e3,{t,out:o,type:"highpass"}),([0,3,6,8,11,14].includes(i)||c)&&Kt("sawtooth",dn(a-12+(i===14?12:0)),dn(a-12),e*1.5,.27,{t,out:o,cut:c?760:520}),i%2===0&&(s>>6)%2===0){let h=a+24+[0,r[1]-r[0],r[2]-r[0],12][(i/2+n)%4];Kt("square",dn(h),dn(h),e*1.2,.055,{t,out:o,cut:2400}).connect(Es)}if((s>>6)%2===1&&[0,6,10].includes(i)){let h=a+24+[r[2]-r[0],12,r[1]-r[0]][[0,6,10].indexOf(i)];Kt("sawtooth",dn(h),dn(h),e*3,.06,{t,out:o,cut:1900,a:.01}).connect(Es)}}else{if(i===0)for(let h of r)Kt("triangle",dn(_c[zr%3]+12+h),dn(_c[zr%3]+12+h),e*15,.11,{t,out:o,a:.25});if(i%4===0){let h=_c[zr%3]+24+r[(i/4+n)%3];Kt("sine",dn(h),dn(h),.4,.13,{t,out:o}).connect(Es)}(i===0||i===10)&&Kt("sine",dn(a-12),dn(a-12),.35,.3,{t,out:o}),i===8&&Vi(.05,.05,7e3,5e3,{t,out:o,type:"highpass"})}}var Sd={"heavy-bullets":'<path fill="currentColor" d="M96 36.61L41.21 173.6c.26.6.84 1.4 2.15 2.5c2.16 1.8 6.2 4 11.49 5.8c10.57 3.5 25.9 5.5 41.15 5.5c15.2 0 30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c1.3-1.2 1.9-1.9 2.2-2.5zm160 0L201.2 173.6c.3.6.9 1.3 2.2 2.5c2.1 1.8 6.2 4 11.4 5.8c10.6 3.5 26 5.5 41.2 5.5c15.3 0 30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c1.3-1.2 1.9-1.9 2.2-2.5zm160 0L361.2 173.6c.3.6.9 1.3 2.2 2.5c2.1 1.8 6.2 4 11.4 5.8c10.6 3.5 26 5.5 41.2 5.5s30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c1.3-1.2 1.9-1.9 2.2-2.5zM41 195.7v17c0 1 .2 1.8 2.36 3.7c2.16 1.8 6.2 4 11.49 5.8c10.57 3.5 25.9 5.5 41.15 5.5c15.2 0 30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c2.2-1.9 2.4-2.7 2.4-3.7v-17c-2.6 1.2-5.3 2.3-8.2 3.2c-13.4 4.5-30 6.5-46.8 6.5c-16.75 0-33.42-2-46.85-6.5c-2.87-.9-5.59-2-8.15-3.2m160 0v17c0 1 .2 1.8 2.4 3.7c2.1 1.8 6.2 4 11.4 5.8c10.6 3.5 26 5.5 41.2 5.5c15.3 0 30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c2.2-1.9 2.4-2.7 2.4-3.7v-17c-2.6 1.2-5.3 2.3-8.2 3.2c-13.4 4.5-30 6.5-46.8 6.5s-33.4-2-46.8-6.5c-2.9-.9-5.6-2-8.2-3.2m160 0v17c0 1 .2 1.8 2.4 3.7c2.1 1.8 6.2 4 11.4 5.8c10.6 3.5 26 5.5 41.2 5.5s30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c2.2-1.9 2.4-2.7 2.4-3.7v-17c-2.6 1.2-5.3 2.3-8.2 3.2c-13.4 4.5-30 6.5-46.8 6.5s-33.4-2-46.8-6.5c-2.9-.9-5.6-2-8.2-3.2M41 236v158.3l17.06 34.1l-16.71 33.4c.3.6.87 1.3 2.01 2.3c2.16 1.8 6.2 4 11.49 5.8c10.57 3.5 25.9 5.5 41.15 5.5c15.2 0 30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c1.2-1 1.7-1.7 2.1-2.3l-16.8-33.4l17.1-34.1V236c-2.6 1.2-5.3 2.3-8.2 3.2c-13.4 4.5-30 6.5-46.8 6.5c-16.75 0-33.42-2-46.85-6.5c-2.87-.9-5.59-2-8.15-3.2m160 0v158.3l17.1 34.1l-16.8 33.4c.4.6.9 1.3 2.1 2.3c2.1 1.8 6.2 4 11.4 5.8c10.6 3.5 26 5.5 41.2 5.5c15.3 0 30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c1.2-1 1.7-1.7 2.1-2.3l-16.8-33.4l17.1-34.1V236c-2.6 1.2-5.3 2.3-8.2 3.2c-13.4 4.5-30 6.5-46.8 6.5s-33.4-2-46.8-6.5c-2.9-.9-5.6-2-8.2-3.2m160 0v158.3l17.1 34.1l-16.8 33.4c.4.6.9 1.3 2.1 2.3c2.1 1.8 6.2 4 11.4 5.8c10.6 3.5 26 5.5 41.2 5.5s30.6-2 41.2-5.5c5.2-1.8 9.3-4 11.4-5.8c1.2-1 1.7-1.7 2.1-2.3l-16.8-33.4l17.1-34.1V236c-2.6 1.2-5.3 2.3-8.2 3.2c-13.4 4.5-30 6.5-46.8 6.5s-33.4-2-46.8-6.5c-2.9-.9-5.6-2-8.2-3.2"/>',"reload-gun-barrel":'<path fill="currentColor" d="m50.54 27.87l-19.1 62.25l14.35 4.4l18.93-62.3zm31.39 9.62L62.99 99.8l141.51 43.4l19.2-62.24zM240.7 86.76l-18.8 61.14c16.5 3.8 37 5.5 56.3 4.8c17.5-.6 34-3.4 45.3-7.1c-7.3-9.4-19.5-21-33.5-31.3c-15.6-11.4-33.5-21.4-49.3-27.54M78.36 158c7.76 20.9 21.19 45.8 37.24 67.8c22 30.1 49.3 55 70 60.7l16 4.5l-46.8 27.7c36.5 4.1 100.6 3.3 131.5-4.3c-15.3-27.6-25.4-63.4-29.3-89.8l-22.6 37.6l-3.7-.2c-32.4-2.2-57.3-21.9-74.3-45.7c-12.9-18.1-21.6-38.8-26.6-57.6c-18.6 10.3-34.4 7.6-51.44-.7M384 190.5c-39.3 0-75.7 12.6-105.3 34c2.3 15.7 4.1 28.9 7.3 41.6c.5 0 .9-.1 1.4-.1h1.8c9-.1 17.8 2.2 25.6 6.7c23.8 13.8 32 44.5 18.3 68.3c-13.8 23.8-44.5 32-68.3 18.3c-8.5-4.9-15-12.1-19.3-20.3c-12.7 1-25.9 1.4-38.9 1.2c-1.6 9.8-2.5 19.9-2.5 30.2c0 47.9 18.7 91.4 49.2 123.6h83.1c-1.4-4.6-2.2-9.5-2.2-14.6c0-27.5 22.5-50 50-50s50 22.5 50 50c0 5.1-.8 10-2.2 14.6h62v-21.7c-13.1 4.3-27.8 3.3-40.6-4.1c-23.8-13.8-32-44.5-18.3-68.3c8.5-14.8 24-24.2 41-25h1.8c5.5-.1 10.9.8 16.1 2.5v-14.2c-21.9 7.1-46.7-1.8-58.7-22.5c-13.7-23.8-5.5-54.5 18.3-68.3c7.3-4.2 15.5-6.4 23.9-6.6h1.7c5.1.1 10.1.9 14.8 2.4V228c-30.4-23.5-68.6-37.5-110-37.5m0 20.9c27.5 0 50 22.5 50 50s-22.5 50-50 50s-50-22.5-50-50s22.5-50 50-50m0 18c-17.8 0-32 14.2-32 32s14.2 32 32 32s32-14.2 32-32s-14.2-32-32-32m0 16c8.8 0 16 7.2 16 16s-7.2 16-16 16s-16-7.2-16-16s7.2-16 16-16m93.9 38.4c-5.4.1-10.7 1.5-15.3 4.2c-15.4 8.9-20.6 28.3-11.7 43.7c8.8 15.2 27.8 20.5 43.1 12v-23.5c-1.1 3.8-3.6 7.3-7.4 9.4c-7.7 4.4-17.4 1.7-21.8-5.9s-1.8-17.4 5.8-21.8c2.3-1.4 4.9-2.1 7.6-2.2c5.9-.2 11.4 2.9 14.3 8c.7 1.2 1.1 2.4 1.5 3.6v-23.6c-4.8-2.6-10.4-4-16.1-3.9M384 354.4c8.8 0 16 7.2 16 16s-7.2 16-16 16s-16-7.2-16-16s7.2-16 16-16m-95.6 20.5h1.7c17.7.2 34 9.7 42.8 25c13.7 23.8 5.5 54.5-18.3 68.3c-23.8 13.7-54.5 5.5-68.3-18.3c-13.7-23.8-5.5-54.5 18.3-68.3c7.2-4.2 15.4-6.5 23.8-6.7m.4 18c-5.3.1-10.6 1.6-15.2 4.3c-15.4 8.9-20.6 28.3-11.7 43.7s28.3 20.6 43.7 11.7s20.6-28.3 11.7-43.7c-5.9-10.2-16.8-16.3-28.5-16m188.1 0c-10.9.5-20.8 6.5-26.2 16c-8.9 15.4-3.7 34.8 11.7 43.7c10.2 5.9 22.1 5.6 31.6.3v-24.5q-.6 2.4-1.8 4.5c-4.4 7.6-14.2 10.2-21.8 5.8s-10.3-14.1-5.9-21.8c2.7-4.7 7.7-7.7 13.1-8h1.2c2.7.1 5.3.8 7.6 2.1c4 2.3 6.7 6.1 7.6 10.3V397c-4.5-2.6-9.7-4-14.8-4.1zm-187.7 16c5.8-.1 11.3 2.9 14.2 8c4.4 7.6 1.8 17.4-5.8 21.8c-7.6 4.5-17.5 1.9-21.9-5.8s-1.8-17.5 5.9-21.9c2.3-1.3 4.9-2 7.6-2.1m95 38.5c-17.8 0-32 14.2-32 32c0 5.3 1.3 10.2 3.5 14.6h22c-5.6-2.5-9.5-8.1-9.5-14.6c0-8.8 7.2-16 16-16s16 7.2 16 16c0 6.5-3.9 12.1-9.5 14.6h22c2.2-4.4 3.5-9.3 3.5-14.6c0-17.8-14.2-32-32-32"/>',"armor-upgrade":'<path fill="currentColor" d="m256 21.95l-5.4 4.03C187.5 73.41 125.4 104.5 30.58 120.3l-7.5 1.2v7.6c0 19 8.4 48.7 22.1 85.1c13.6 36.5 32.8 78.8 55.02 119.2c22.3 40.4 47.4 78.9 73.8 107.7c26.1 28.9 53.5 48.9 82 48.9s55.9-20 82.2-48.9c26.2-28.8 51.3-67.3 73.7-107.7c22.2-40.4 41.3-82.7 55-119.2c13.6-36.4 22-66.1 22-85.1v-7.6l-7.4-1.2c-94.6-15.8-156.9-46.89-220.1-94.32zm0 22.2c61.1 45.04 124.4 76.15 214.4 92.35c-1.9 15.2-9 41.4-20.3 71.5c-4.1 10.8-8.6 22.2-13.7 34H288v-48.9l64 16l-96-111.96l-96 111.96l64-16V242H75.57c-5-11.8-9.59-23.2-13.69-34c-11.2-30.1-18.4-56.3-20.3-71.5C131.6 120.3 194.8 89.19 256 44.15"/>',"big-gear":'<path fill="currentColor" d="m438.582 296.069l53.302-14.694l-.024-50.728l-53.278-14.743c-4.76-21.901-13.445-42.325-25.185-60.608l27.323-48.157l-35.904-35.855l-48.078 27.3C338.4 86.818 317.975 78.16 296.053 73.347l-14.746-53.224H230.64l-14.77 53.224c-21.874 4.813-42.324 13.472-60.61 25.235l-48.13-27.298l-35.88 35.883l27.3 48.077c-11.74 18.336-20.401 38.76-25.236 60.66l-53.198 14.744v50.727l53.198 14.694a186.3 186.3 0 0 0 25.235 60.658l-27.298 48.157l35.88 35.83l48.128-27.274a186.2 186.2 0 0 0 60.66 25.186l14.72 53.25l50.693-.024l14.72-53.225c21.923-4.813 42.348-13.47 60.686-25.212l48.127 27.327l35.805-35.883l-27.273-48.155c11.714-18.31 20.4-38.708 25.185-60.635M200.588 122.394h110.819l78.333 78.358v9.207h-55.162c-15.844-26.933-45.134-45.051-78.582-45.051c-33.445 0-62.735 18.118-78.578 45.051H122.23v-9.207zm55.408 88.542c24.88 0 45.072 20.196 45.072 45.052c0 24.929-20.19 45.1-45.072 45.1c-24.872 0-45.068-20.17-45.068-45.1c0-24.856 20.196-45.052 45.068-45.052m55.411 179.05H200.588l-78.357-78.358v-9.612h55.106a91.7 91.7 0 0 0 14.253 18.417c17.206 17.206 40.082 26.681 64.407 26.681c24.333 0 47.208-9.476 64.415-26.683a91.6 91.6 0 0 0 14.25-18.415h55.079v9.612z"/>',cannon:'<path fill="currentColor" d="m142.373 116.285l-15.92 9.79l19.223 31.257c-17.208 13.06-28.326 33.725-28.326 56.994c0 21.555 9.55 40.866 24.632 53.977l-71.76 92.16L20.66 379.69v17.828h71.834l73.588-95.78h8.22c-5.383 42.56 21.434 83.807 63.995 95.21c46.448 12.447 94.437-15.26 106.883-61.708a86.7 86.7 0 0 0 2.273-33.502h35.3v-30.61l109.858-7.968v-96.365l-286.655-21.91a71.6 71.6 0 0 0-17.094-2.072c-9.53 0-18.62 1.88-26.934 5.265l-19.553-31.793zM260.637 244.04a69 69 0 0 1 17.998 2.37c36.692 9.832 58.323 47.3 48.492 83.992s-47.3 58.326-83.992 48.494c-36.692-9.83-58.326-47.3-48.494-83.992c7.99-29.812 34.222-49.684 63.46-50.814q1.266-.05 2.537-.05zm3.633 19.747l-8.225 30.697l-22.47-22.47l-13.216 13.215l22.47 22.47l-30.695 8.226l4.838 18.053l30.695-8.226l-8.225 30.695l18.053 4.835l8.225-30.693l22.47 22.47l13.214-13.216l-22.468-22.47l30.695-8.226l-4.837-18.052l-30.695 8.224l8.224-30.697l-18.052-4.838z"/>',crosshair:'<path fill="currentColor" d="M247 32v23.21C143.25 59.8 59.798 143.25 55.21 247H32v18h23.21C59.8 368.75 143.25 452.202 247 456.79V480h18v-23.21C368.75 452.2 452.202 368.75 456.79 265H480v-18h-23.21C452.2 143.25 368.75 59.798 265 55.21V32zm0 41.223V128h18V73.223C359 77.76 434.24 153 438.777 247H384v18h54.777C434.24 359 359 434.24 265 438.777V384h-18v54.777C153 434.24 77.76 359 73.223 265H128v-18H73.223C77.76 153 153 77.76 247 73.223M247 224v23h-23v18h23v23h18v-23h23v-18h-23v-23z"/>',"computer-fan":'<path fill="currentColor" d="M256 21.688C126.7 21.688 21.687 126.698 21.687 256C21.688 385.3 126.7 490.313 256 490.313S490.313 385.301 490.313 256S385.3 21.687 256 21.687zm-201.47 9A22.53 22.53 0 0 0 32 53.218A22.53 22.53 0 0 0 54.53 75.75a22.53 22.53 0 0 0 22.532-22.53a22.53 22.53 0 0 0-22.53-22.532zm404.25 0a22.53 22.53 0 0 0-22.53 22.53a22.53 22.53 0 0 0 22.53 22.532a22.53 22.53 0 0 0 22.533-22.53a22.53 22.53 0 0 0-22.532-22.532zm-202.78 9c119.573 0 216.313 96.74 216.313 216.312S375.573 472.313 256 472.313S39.687 375.572 39.687 256S136.428 39.687 256 39.687zm43.684 22.433q-.727-.014-1.41.003c-6.047.15-9.43 2.236-8.545 6.738c10.475 42.195 11.75 85.79-5.087 124.314a69.65 69.65 0 0 1 30.556 27.297c28.976-24.022 58.114-55.318 76.618-79.786c26.14-34.564-61.598-77.91-92.134-78.563zm-98.278 4.392c-40.03-.548-110.755 59.8-90.63 66.685c41.8 12.03 80.21 32.736 105.154 66.608c11.014-7.883 24.416-12.613 38.882-12.86c-6.316-37.106-18.853-77.99-30.79-106.25c-4.202-9.947-12.412-14.044-22.616-14.183M438.22 190.227c-1.095.02-2.198.483-3.298 1.443c-31.292 30.16-68.396 53.055-110.16 57.748a70 70 0 0 1 .322 6.582a68.57 68.57 0 0 1-8.732 33.53c35.294 13.084 76.97 22.67 107.416 26.462c49.867 6.21 33.393-126.102 14.453-125.765zm-353.636 5.58c-48.158.507-27.205 141.674-7.564 124.533c31.307-30.175 68.43-53.08 110.218-57.756a68.56 68.56 0 0 1 8.395-40.086c-35.305-13.093-77.003-22.687-107.46-26.48a26.5 26.5 0 0 0-3.59-.21zM256 204.917c-11.406 0-21.907 3.696-30.387 9.958a143 143 0 0 1 5.55 11.074c6.763-5.608 15.427-8.99 24.837-8.99c.844 0 1.68.035 2.51.09c-.264-3.93-.632-7.967-1.108-12.1c-.467-.01-.932-.034-1.402-.034zm20.42 4.22a143 143 0 0 1-6.785 10.302c9.298 3.5 16.938 10.46 21.336 19.29a255 255 0 0 0 10-7.066a50.98 50.98 0 0 0-24.55-22.527zm-63.98 20.088c-4.77 7.775-7.524 16.938-7.524 26.775c0 1.94.116 3.85.324 5.73c4.05.066 8.14.303 12.268.727a39 39 0 0 1-.55-6.457c0-7.987 2.44-15.436 6.606-21.643a257 257 0 0 0-11.123-5.132zM256 234.96c-11.728 0-21.04 9.312-21.04 21.04s9.312 21.04 21.04 21.04s21.04-9.312 21.04-21.04s-9.312-21.04-21.04-21.04m38.494 14.6c.353 2.098.547 4.247.547 6.44c0 8-2.446 15.46-6.624 21.672a258 258 0 0 0 11.125 5.133c4.785-7.782 7.544-16.955 7.544-26.805c0-1.935-.115-3.84-.322-5.72c-4.05-.062-8.14-.297-12.268-.72zm-73.478 23.686a257 257 0 0 0-10 7.065a51 51 0 0 0 24.52 22.534a143 143 0 0 1 6.786-10.3c-9.287-3.51-16.918-10.472-21.306-19.298zm59.773 12.846c-6.758 5.583-15.403 8.95-24.79 8.95c-.865 0-1.72-.04-2.572-.097c.264 3.93.632 7.968 1.107 12.102c.488.013.974.037 1.465.037c11.385 0 21.867-3.684 30.338-9.924a142 142 0 0 1-5.55-11.068zm-84.005 5.408c-28.992 24.028-58.15 55.347-76.664 79.828c-32.065 42.4 107.234 98.014 102.09 71.82c-10.48-42.204-11.75-85.81 5.1-124.343a69.66 69.66 0 0 1-30.525-27.305zm99.242 20.727c-11.02 7.875-24.43 12.594-38.902 12.828c6.316 37.11 18.854 77.997 30.793 106.26c20.686 48.97 138.5-43.86 113.242-52.5c-41.79-12.027-80.187-32.73-105.133-66.588M52.803 436.25a22.53 22.53 0 0 0-22.532 22.53a22.53 22.53 0 0 0 22.533 22.533a22.53 22.53 0 0 0 22.53-22.532a22.53 22.53 0 0 0-22.53-22.53zm406.156 0a22.53 22.53 0 0 0-22.532 22.53a22.53 22.53 0 0 0 22.53 22.533a22.53 22.53 0 0 0 22.532-22.532a22.53 22.53 0 0 0-22.53-22.53z"/>',"rocket-thruster":'<path fill="currentColor" d="M36.078 16L16 35.55v50.247L87.684 16zm121.83 0l-97.834 95.26c8.838-.48 17.72-.946 27.207-1.367L183.71 16h-25.8zm107.768 0L217.72 62.693c11.73-7.19 24.684-14.537 37.987-21.455c17.973-9.346 36.334-17.656 52.807-23.023c2.466-.804 4.865-1.53 7.234-2.215zm105.627 0l-4.29 3.432c56.944 23.005 97.62 63.682 120.628 120.627l8.16-10.2C475.674 75.84 440.51 38.356 388.93 16H371.3zm55.894 0C455.86 34.214 478.884 58.318 496 88.027V63.582C484.442 45.14 469.57 29.234 451.488 16zm52.176 0A192 192 0 0 1 496 33.447V16zM341.316 30.266c-6.124-.108-15.98 1.4-27.226 5.064c-14.994 4.886-32.696 12.84-50.078 21.88a520 520 0 0 0-18.948 10.384c27.085 5.188 54.39 17.866 79.737 35.3l69.516-49.654c-14.42-8.99-30.465-16.435-48.207-22.35c-1.126-.374-2.752-.588-4.794-.624m68.713 33.87l-69.99 49.995a318 318 0 0 1 28.007 24.895a318 318 0 0 1 24.902 28.002l49.988-69.986a181.6 181.6 0 0 0-32.91-32.905zm-193.41 18.08c-19.394.162-36.698 5.932-49.39 18.626a58.5 58.5 0 0 0-6.992 8.447c7.737.345 15.336.865 22.698 1.606c8.6-7.025 20.286-10.66 34.26-10.71c9.396-.034 19.82 1.55 31.025 4.802c29.88 8.675 64.076 29.196 94.372 59.492c30.296 30.297 50.82 64.496 59.494 94.374c8.674 29.877 5.474 54.205-8.582 68.26a40.5 40.5 0 0 1-7.076 5.63a235 235 0 0 1-5.32 22.106c9.518-3 18.04-7.923 25.124-15.006c20.31-20.31 22.893-52.42 13.14-86.01c-9.36-32.248-30.12-66.993-60.245-98.2l-.09-.093l-.057-.056a308 308 0 0 0-3.66-3.73h-.002a308 308 0 0 0-3.726-3.66l-.06-.06a2 2 0 0 1-.1-.093c-31.205-30.12-65.946-50.88-98.192-60.24c-12.596-3.658-24.985-5.58-36.62-5.483zM453.83 112.76l-49.652 69.515c17.437 25.354 30.1 52.67 35.285 79.762a519 519 0 0 0 10.4-18.974c9.04-17.382 16.992-35.084 21.877-50.078c4.886-14.993 5.94-27.516 4.44-32.017c-5.914-17.742-13.36-33.785-22.35-48.207zm-315.766 14.306c-24.424-.103-49.52 1.074-72.78 2.217c7.69 2.09 14.93 3.963 22.872 6.343c29.69 8.9 59.69 19.512 74.75 40.217l12.465 17.137l-20.988-2.93c-45.902-6.41-74.37 5.044-101.47 15.693c33.77 7.288 58.506 15.248 87.683 36.73l13.96 10.278l-16.44 5.504C78.56 278.195 47.45 315.047 16 357.834v22.143c9.58-5.07 19.283-10.596 29.057-15.934c27.153-14.832 55.85-28.346 85.502-19.572l7.84 2.32l-1.56 8.028c-6.803 35.01-28.027 91.445-48.008 141.182h15.455c44.07-50.768 93.33-113.807 108.994-146.596l7.16-14.984l8.644 14.178c5.784 9.484 3.667 19.766.973 31.724s-7.28 25.69-12.178 39.88c-6.224 18.024-12.536 36.71-16.552 52.19c12.538-12.48 25.598-29.23 36.842-46.912c16.8-26.42 29.886-55.1 33.586-72.515l5.015-23.613l11.668 21.134c12.356 22.385 10.967 52.3 6.996 84.723c-2.37 19.346-5.82 39.638-8.854 59.653c14.87-22.31 32.57-48.36 48.307-77.36c24.843-45.79 43.262-96.883 34.79-143.876c-2.723-15.107-13.146-34.003-28.327-52.83c-21.165 6.466-42.44 20.892-62.875 40.822c17.09-29.95 23.5-49.964 37.183-65.225c-24.578 10.682-57.176 29.572-91.263 62.765c19.654-25.258 40.095-64.07 53.935-91.478c-20.372 15.64-51.45 31.377-71.21 43.81c9.8-15.11 30.47-43.68 36.517-66.957c-10.983-4.976-21.758-8.688-31.87-10.765l-.148-.032l-.15-.035c-20.223-4.873-46.176-6.523-73.404-6.64zM31.73 138.86L16 154.177V179.3l35.928-34.984c-7.012-1.842-13.946-3.663-20.2-5.455zm82.047 25.04l-8.13 7.916a180 180 0 0 1 21.603-1.504c-4.143-2.217-8.685-4.355-13.473-6.412M52.14 223.916L16 259.106v50.244l75.926-73.928C79.87 230.577 67.19 227.2 52.14 223.916M496 287.72L346.97 432.83c-13.02 23.235-27.113 44.683-39.44 63.172h26.163L496 337.965zm-384.45 72.075c-3.92 0-7.91.426-11.972 1.203L16 442.378V467.5l97.834-95.258c1.202-4.276 2.285-8.36 3.193-12.162a52 52 0 0 0-5.476-.285zM496 368.81L365.373 496h25.8L496 393.934zm-295.277 45.924l-27.32 26.602c-14.17 18.31-29.498 36.993-44.624 54.664h14.282l44.74-43.56c3.907-12.385 8.606-25.225 12.92-37.706z"/>',magnet:'<path fill="currentColor" d="M146.063 25.656c-30.86.074-60.556 12.052-85.094 36.313C3.285 119 12.986 194.422 63.905 245.343c12.042 12.04 47.124 35.39 78.75 55.437l36.938-36.967c-23.064-18.33-46.265-37.235-54.375-45.344c-38.193-38.193-42.604-75.96-13.44-105.126c29.167-29.166 66.482-24.61 105.126 14.03c8.09 8.09 26.932 31.048 45.22 53.907l37.03-37.03c-20.045-31.623-43.335-66.74-55.375-78.78c-30.685-26.483-64.868-39.892-97.718-39.814zM309.375 160.47L273.845 196c13.103 16.54 24.525 31.2 29.5 37.656l31.53-31.53s-10.95-18.314-25.5-41.657zm54.125 33.124c-31.963 73.943-90.175 135.65-167.313 169.22c96.67-10.858 166.86-86.763 167.313-169.22m58.438 0C378.812 293.36 300.23 376.616 196.155 421.906c130.426-14.648 225.167-117.06 225.78-228.312zm72.53 0C437.49 325.414 333.7 435.407 196.19 495.25c172.33-19.356 297.47-154.66 298.28-301.656zM194.345 275.5l-35.438 35.438c23.348 14.552 41.656 25.5 41.656 25.5l31.532-31.532a4741 4741 0 0 1-37.75-29.406"/>',wrench:'<path fill="currentColor" d="M151 16c-14.774 0-30 15.226-30 30v105c0 14.774 11.946 26.718 26.718 26.718H181V334.28h-33.282c-14.773 0-26.718 11.946-26.718 26.718v105c0 14.774 15.227 30 30 30h30v-90l75-45l75 45v90h30c14.774 0 30-15.226 30-30v-105c0-14.773-11.946-26.718-26.718-26.718H331V177.718h33.282C379.056 177.718 391 165.772 391 151V46c0-14.773-15.226-30-30-30h-30v90l-75 45l-75-45V16z"/>',ricochet:'<path fill="currentColor" d="M375.8 280.9c48.7 0 88.3 39.5 88.3 88.2c0 48.9-39.6 87.9-88.3 87.9s-88.2-39-88.2-87.9c0-48.7 39.5-88.2 88.2-88.2m-35.2-34l24.9 13.2c-97.1 0-102.8 86.2-102.8 86.2l-12.9-22.4c12.3-36.4 47-71.9 90.8-77m-37.1-19.6c-34.2 7.2-61.3 34.8-72.6 64l8.4 14.5c14.8-31 43.2-59.4 78.7-70.8zm-82.6 46.5l-20.5-35.5l-37.4 42.6l11.4-54l-94.45 8.3l87.25-48.3l-67.53-76.3l83.03 34.3V57.6l34.3 76.9l68.5-69.6l-36.3 98.6L489 147.8v28l-232.1 26.8l26 13.8c-27.2 11.1-49.2 33.1-62 57.4M31 250.4l94.3-60.4L27 216v63l87.6-30.1zm78.1-92.4L27 177v20l100.1-25.1zM301 143.7l153.8-11.9L489 120V94zM290.4 116l-10.8 17.6L489 81V70z"/>',"supersonic-bullet":'<path fill="currentColor" d="M52.75 18.77C219.1 90.98 350.8 176.7 426.6 273.5C363.1 354.7 262.1 428.8 135.1 494h40c79.3-43.1 147.9-89.9 202.6-140.5c-39.1 50.4-88.1 97.4-144.9 140.5h30.4c80.1-63.9 144.3-136.2 185.4-216.3l2.2-4.2l-2.2-4.3C399.4 173.5 315.9 89.89 211 18.77h-33.9C257.6 70.37 325.9 128.8 377 193.4C305.7 128.5 210.5 70.41 98.51 18.77zm286.85 0C419.5 87.02 464.5 168.5 472.2 250.8c7.7 83.6-22.8 168.6-96.8 243.2h25.8c20.8-22.7 37.9-46.5 51.5-70.9c-7.6 24.5-17.1 48.2-28.8 70.9h20.9c72.3-148.7 61.7-336.5-17.8-475.23h-21.6c20 33.13 35.9 69.56 47.3 107.83c-20.6-38.1-49.1-74.46-85-107.83zM19.29 100.4v18.7c98.91.5 192.11 33.8 275.81 93.3c-83.7-43.1-177-67.4-275.81-67.8v18.7c126.31.5 243.11 41.3 341.91 111.2C262 345.4 146.2 389 19.29 389.6v18.6c97.11-.4 187.91-25.2 269.81-67.6c-82.1 58.6-172.8 92.6-269.81 93.2v18.7c138.51-.8 264.11-66.9 369.61-172.2l6.7-6.6l-6.7-6.7c-104-106.4-248.8-163.9-369.61-166.6M200.8 236.3v80.3c48.2 0 92-15.6 129-40.8c-36.9-25-81.1-39.5-129-39.5m-164.17.5V316h22.33v-79.2zm41.02 0V316H179.3v-79.2z"/>',bullets:'<path fill="currentColor" d="m162.322 17.943l-28.316 105.682l18.053 4.838l4.194-15.654l169.764 45.487l11.28-42.088l-169.872-45.105l4.838-18.052l169.87 45.103l4.038-15.066L176.404 37.6l3.97-14.82zM361.336 98.7l-14.453 53.943c53.99 13.97 102.986 20.59 150.95 10.964c-37.1-32.648-82.453-50.034-136.497-64.906zM128.676 145l-41.82 101.104l17.27 7.142l6.216-15.023L272.75 305.4l16.36-39.556l-162.43-67.12l7.142-17.27l162.432 67.118l6.254-15.12l-162.406-67.18l5.843-14.13zm186.818 105.95l-21.344 51.605c51.717 20.872 99.435 33.81 148.24 30.502c-32.538-37.196-75.244-60.332-126.896-82.106zM77.107 266.067l-54.705 94.752l16.186 9.346l8.133-14.086l152.23 87.893l20.472-35.452l-152.435-87.55l9.344-16.183l152.434 87.545l9.117-15.79L85.65 288.647l7.643-13.238l-16.186-9.344zM248.46 395.594l-27.92 48.363c48.526 27.46 94.13 46.532 142.942 49.647c-27.38-41.132-66.678-69.662-115.02-98.01z"/>',"split-arrows":'<path fill="currentColor" d="M135.3 38.88L25.22 73.93l74.73 87.97l12.75-44.5c44.9 15 73.8 35.5 91.6 58.3c20.6 26.2 27.5 56.2 25.7 88.9c-3.6 65.4-45.7 139.7-83.8 185.5l27.6 23c31.7-37.9 65.6-91.6 82.2-149.5c16.6 57.9 50.5 111.6 82.2 149.5l27.6-23C327.7 404.3 285.6 330 282 264.6c-1.8-32.7 5.1-62.7 25.7-88.9c17.8-22.8 46.7-43.3 91.5-58.3l12.8 44.5l74.8-87.97l-110.1-35.05l12.6 43.94c-50.8 16.8-86.7 40.98-110 70.68c-10.3 13.2-17.9 27.2-23.3 41.9c-5.4-14.7-13-28.7-23.3-41.9c-23.3-29.7-59.2-53.88-110-70.68z"/>',"return-arrow":'<path fill="currentColor" d="m19.828 18.256l-.002.015c249.642 36.995 371.904 169.983 397.32 278.01c-2.094 5.977-4.496 11.044-7.068 14.968c-17.29 26.383-62.522 40.075-101.654 28.596c5.984-19.75 10.132-39.834 12.07-59.12c-95.46 8.177-212.544 8.42-301.207-22.642c41.727 95.317 99.325 164.465 164.983 230.08c18.296-2.164 35.807-11.35 51.837-25.37c85.218 34.667 188.066-2.555 226.748-60.68c46.922-70.5 74.07-317.52-167.462-383.856H232.81c160.326 54.874 195.73 167.74 191.573 239.03c-37.15-93.627-137.68-191.855-312.38-239.03H19.83z"/>',flame:'<path fill="currentColor" d="M245.05 15.514c34.29 48.815-23.535 320.54-90.302 136.72C106.796 325.11 38.956 332.518 38.876 252.55c-71.6 79.31 43.824 220.767 87.376 243.935h52.127c-45.92-40.016-76.784-78-82.176-135.968c47.312 9.423 71.855 20.96 81.263-62.048c60.736 86.59 100.944-49.376 137.184-107.12c-1.647 40.32-3.343 93.456 22.848 129.888c8.736 12.143 33.232 16.11 54.736 15.807c-9.92 16.08-44.848 69.376-17.008 89.2s33.072-.384 25.856 16.176c-13.264 20.88-22.992 39.375-59.072 54.063h56.064c59.44-18.72 111.807-91.663 94.607-135.535c-22.015 18.657-43.774 30.897-61.294 29.537c49.12-72.08 37.84-145.903 14.752-221.342c-20.224 72.383-33.488 82.495-54.576 99.52c29.104-68.657-85.44-214.448-146.51-253.15z"/>',"snowflake-1":'<path fill="currentColor" d="M316.28 19.063L211.19 47.25l36.625 67.78l-61.25 16.44L184 54.53L80.437 82.313L52.47 186.72l77 2.186L113 250.344l-67.875-36.22L17.22 318.19l75.843 75.843l40.593-65.56l45.25 45.25l-65.562 40.624l76.53 76.53l103.782-27.812l-36.5-68.03l61.53-16.47l2.377 77.157l104.687-28.064l27.97-104.437l-77.158-2.376L393 259.47l68.03 36.5l27.908-104.22l-77-77.03l-40.47 65.718l-44.624-44.657l65.406-40.75zM253.19 125l11.53 21.344l-22.874 69.72l-54.094-49.095l-.813-24.19l66.25-17.78zm64.062 16.75l48.28 48.313l-13 21.125l-71.81 15.062l15.467-71.375zm-176.438 47.47l23.75.686l48.938 54.656l-69.563 22.282L123 255.656l17.813-66.437zm221.094 53.56l21.125 11.345l-17.78 66.375l-23.97-.75l-48.5-53.938l69.126-23.03zm-139.25 41.5l-14.625 71.376l-19.53 12.094l-48.875-48.906l12.094-19.5zm40.438 11.064l54.5 48.344l.72 23.53l-66.533 17.844l-11.124-20.75l22.438-68.968z"/>',"mine-explosion":'<path fill="currentColor" d="m287.586 15.297l3.504 110.963l31.537-110.963zm-95.78.238l-1.75 236.047l-170.533-43.33L130.486 377.69l-88.77-5.174l114.432 112.357l-44.466-75.867L186.896 417l-51.748-109.94l110.114 79.956l-12.635-185.23l.002.003l75.212 170.57l75.816-89.95l-6.62 154.582l60.173-39.978l-20.388 79.486l75.756-142.787l-75.924 1.94L487.32 155.87l-131.402 73.08l-12.264-139.69l-65.41 140.336l-86.435-214.06h-.003zM45.503 44.095L39.355 75.94L154.285 218h.002l-77.6-166.836l-31.185-7.07zm422.27 24.776l-31.184 7.07l-43.738 107.37l81.068-82.59l-6.147-31.85zM279.208 403.61c-40.176 0-72.708 32.537-72.708 72.71c0 5.725.636 10.706 1.887 16.05c7.25-32.545 36.097-56.655 70.82-56.655c34.82 0 63.673 23.97 70.82 56.656c1.218-5.277 1.888-10.404 1.888-16.05c0-40.175-32.536-72.71-72.71-72.71z"/>',"land-mine":'<path fill="currentColor" d="m223.688 25.72l21.218 166.78h30.75l21.22-166.78zm19.468 184.093v34.25h34.25v-34.25zm17.156 79.968c-1.442 0-2.884.04-4.312.064c-1.226.02-2.44.057-3.656.094l-1.063.03c-1.3.045-2.587.093-3.874.157c-1.203.06-2.403.11-3.594.188c-.217.012-.438.017-.656.03c-39.48 2.43-74.968 12.954-101.22 25.938c-15 7.42-26.97 15.677-34.78 23.25c-7.808 7.576-10.78 14.353-10.78 17.314c0 2.96 2.228 7.307 9.686 12.594c7.46 5.286 19.353 10.675 34.407 15.187c30.106 9.025 72.746 14.844 119.843 14.844c47.096 0 89.767-5.82 119.875-14.845c15.053-4.512 26.947-9.9 34.406-15.188c7.46-5.286 9.687-9.633 9.687-12.593s-2.972-9.738-10.78-17.313c-7.808-7.573-19.78-15.83-34.78-23.25c-26.25-12.983-61.764-23.507-101.25-25.936c-.22-.015-.437-.017-.658-.03c-1.19-.078-2.39-.13-3.593-.19c-1.288-.063-2.576-.11-3.876-.155c-.136-.006-.27-.028-.406-.033c-.23-.007-.458.007-.688 0c-1.195-.035-2.388-.074-3.594-.093c-1.438-.024-2.89-.063-4.344-.063zm0 18.69c26.39 0 50.255 4.41 66.688 11.03c8.216 3.31 14.52 7.202 18.313 10.813c3.79 3.61 4.906 6.395 4.906 8.78c0 2.386-1.116 5.172-4.908 8.782c-1.58 1.506-3.62 3.053-6.03 4.594c-4.953-15.806-38.422-28.033-79-28.033c-40.555 0-73.986 12.21-78.97 28c-2.396-1.533-4.426-3.064-6-4.562c-3.79-3.61-4.906-6.396-4.906-8.78c0-2.387 1.115-5.172 4.906-8.783c3.792-3.61 10.097-7.502 18.313-10.812c16.433-6.62 40.297-11.03 66.688-11.03zM77.75 358.25c-22.095 13.71-34.938 30.062-34.938 47.625c0 48.377 97.367 87.594 217.47 87.594c120.1 0 217.468-39.218 217.468-87.595c0-17.54-12.807-33.864-34.844-47.563c-.61 10.722-7.856 19.54-17.5 26.375c-10.08 7.144-23.57 12.956-39.875 17.844c-32.61 9.777-76.607 15.626-125.217 15.626s-92.607-5.85-125.22-15.625c-16.305-4.887-29.764-10.7-39.843-17.842c-9.662-6.848-16.915-15.69-17.5-26.438z"/>',"delivery-drone":'<path fill="currentColor" d="M407 24.98v14.04h16V25zM88.99 25v14.03H105V25zM487 57H344.9v15.96H487zm-320 0H25v15.98h142zm256 33.93h-16.1v27.97l13.7.1h2.4zm-318 .1H88.97v28.07H105zm272 45.87l-.1 32.1h-78.5l-16-32h-52.8l-16 32.1l-78.6-.1v-32H55.03l-12.04 48L199 214.4V208c.1-31.4 25.7-56.9 57.1-57c31.3 0 57 25.6 56.9 57c0 4.1.1 6.4.1 6.4L469 185.1L457 137zM256.1 169c-21.6 0-39 17.4-39.1 39.1c.1 21.5 17.5 38.9 39.1 38.9s39-17.4 38.9-39c.1-21.5-17.3-39-38.9-39m-.2 14c13.8 0 25 11.3 25.1 25c0 13.7-11.3 25.1-25 25c-13.7 0-25.1-11.3-25-24.9c0-13.8 11.3-25 24.9-25.1m-54.7 40.5L215 279h82l13.9-55.4c-6.8 23.9-28.8 41.4-54.8 41.4c-26.1 0-48.1-17.6-54.9-41.5m-35.8 4.2L60.35 321.1l83.85 107.7c5-5 11.3-8.8 18.2-11.1L100.2 318l87.9-73l-3.4-13.4zm181.3.2l-19.4 3.8l-3.3 13.4l87.8 73l-62.2 99.6c7 2.3 13.2 6.2 18.3 11.3l83.8-107.8zM176 433.6c-15 0-26.9 11.9-26.9 26.7c0 14.9 11.9 26.7 27 26.8c14.9-.1 26.9-12 26.9-26.8c-.1-14.8-11.9-26.7-27-26.7m159.9 0c-14.9.1-27 11.9-26.9 26.8c0 14.7 11.9 26.6 27 26.6c15 0 27-11.8 26.9-26.7c.1-14.8-11.9-26.7-27-26.7"/>',gears:'<path fill="currentColor" d="M179.625 22.313L163.22 58.937a88 88 0 0 0-9.72-.624c-10.577-.066-20.857 1.808-30.47 5.28L99.78 31.032L55.75 63.188l24.063 33.657a87.95 87.95 0 0 0-14.5 35.75l-42.72 4.687l5.345 54.25l45.468-5A89.9 89.9 0 0 0 94 213.502l-19.406 43.375l49.375 22.094l19.5-43.564c11.656 1.242 23.08.128 33.75-3l28.124 38.53l31.72-23.186l11.655 20.156A209 209 0 0 0 209.624 307l-49.22-28.344l-25.718 46.72l48.125 27.937a206.7 206.7 0 0 0-14.343 53.812H112.5v53.72h56.22a204.4 204.4 0 0 0 8.03 35.06h169.312c-23.915-10.758-40.562-34.788-40.562-62.717c0-37.964 30.754-68.75 68.72-68.75c37.963 0 68.75 30.786 68.75 68.75c0 27.93-16.67 51.96-40.595 62.718h91.5V200.375l-11.688-6.406L454.594 242A204.3 204.3 0 0 0 401 227.28v-55.53h-53.72v55.47c-18.303 2.377-35.83 7.183-52.31 14.03l-27.126-47.28l-36 20.25l-9.25-12.97a88.7 88.7 0 0 0 15.5-31.72l44.437-4.843l-5.342-54.25l-42.25 4.157A89 89 0 0 0 212.376 81.5L229 44.406zm-27.344 84.25c23.3-.24 42.94 17.827 44.376 41.343c1.48 24.275-17.004 45.144-41.28 46.625c-24.278 1.483-45.145-16.974-46.626-41.25c-1.48-24.274 16.973-45.142 41.25-46.624c.76-.046 1.53-.086 2.28-.094"/>',"spiked-armor":'<path fill="currentColor" d="M261.61 17.086c-1.54-.042-3.12.127-4.657.127c-12.09 0-23.35 4.608-32.758 12.512l-47.045-9.737l25.846 40.922a89.5 89.5 0 0 0-3.803 13.52L153.3 93.924l46.333 19.685c2.916 13.003 8.493 24.604 15.83 33.808c-8.44 1.31-16.06 3.917-22.904 7.637l-61.8-34.916l34.474 61.038c-4.273 6.62-7.887 14.01-10.886 22.01l-72.526.675l63.283 37.34c-1.184 8.643-1.897 17.604-2.167 26.77l-65.317 18.16l66.466 18.482a355 355 0 0 0 4.73 34.358h22.69l-1.024-104.38l18.688-.183l1.084 110.492l1.047 15.887l-60.99 22.888l63.272 11.732l2.723 41.305l-55.178 20.707l57.242 10.615l1.646 24.975h45.67v-174.63h18.687v174.63h45.545l1.828-24.55l59.524-11.04l-57.104-21.43l3-40.277l64.922-12.037l-62.283-23.373l1.38-18.545l1.053-107.35l18.69.184l-1.026 104.38h24.744a296 296 0 0 0 5.032-34.103l67.386-18.737l-66.613-18.52c-.43-8.708-1.303-17.198-2.62-25.38l65.03-38.37l-75.772-.707c-2.765-6.676-5.943-12.91-9.54-18.61l36.376-64.407l-64.37 36.368a68.3 68.3 0 0 0-21.995-8.207c7.72-9.313 13.61-21.154 16.66-34.523l46.73-19.853l-46.266-19.653a91 91 0 0 0-3.307-12.217l26.566-42.065l-47.68 9.87c-7.905-6.853-17.15-11.348-27.132-12.645c-.5-.075-1.008-.113-1.52-.127zm-4.87 18.844c10.617 0 20.556 5.69 28.377 16.193c6.196 8.322 10.727 19.572 12.348 32.307h-31.338l.002 18.69h31.554c-1.395 13.514-6.065 25.47-12.567 34.204c-7.82 10.505-17.76 16.194-28.377 16.194s-20.556-5.69-28.377-16.194c-6.502-8.733-11.172-20.69-12.566-34.205h31.642l-.002-18.69h-31.422c1.62-12.735 6.15-23.985 12.347-32.307c7.82-10.504 17.76-16.193 28.377-16.193z"/>',"shaking-hands":'<path fill="currentColor" d="m494 61.363l-82.58 77.934l78.994 132.96l3.586-4.458V61.362zM18 62.5v225.893c4.48.582 9.863.903 15.295.96c11.87.125 21.654-.65 27.15-1.144L113.1 154.974zm389.154 104.86l-7.04 4.556c-.15.097-5.362 3.336-6.893 4.29l-10.605 6.42l.15.09c-4.914 3.057-6.28 3.917-11.857 7.38c-2.83 1.757-2.9 1.798-5.584 3.465c-20.29-10.907-42.306-19.29-67.998-25.882c-32.312 9.762-66.542 23.888-100.722 37.142c14.19 17.087 29.96 22.651 45.845 22.85c18.42.23 37.25-7.78 50.218-16.754l7.4-5.12l7.426 10.73l115.453 83.33l45.112-29.987zm-280.677 2.74L81.11 284.887l16.65 12.803l30.795-34.905l2.467-2.795l3.72-.232q2.25-.141 4.44-.13c10.212.066 19.342 2.716 26.19 8.76c5.072 4.472 8.444 10.426 10.4 17.32l2.28-.142c11.995-.75 22.802 1.725 30.63 8.63c7.827 6.907 11.63 17.323 12.38 29.32l.07 1.08c6.44 1.216 12.205 3.752 16.893 7.888c7.828 6.906 11.63 17.32 12.38 29.317l.197 3.12a38 38 0 0 1 1.9.658l2.033-2.853l5.47-7.678l2.813-3.95l7.33 5.223l59.428 42.336c6.464-1.594 10.317-4.075 12.46-7.086c2.147-3.012 3.233-7.47 2.624-14.107l-71.258-51.03l-7.318-5.24l5.19-7.246l6.67-9.365l7.33 5.223l80.335 57.226c6.464-1.593 10.32-4.074 12.463-7.085c2.144-3.01 3.23-7.457 2.625-14.082l-92.398-65.55l-7.34-5.21l10.414-14.68l7.343 5.208l92.414 65.565c6.47-1.594 10.327-4.075 12.473-7.088c2.148-3.015 3.233-7.476 2.62-14.125l-110.44-79.71c-14.655 8.688-33.402 15.648-53.557 15.396c-23.587-.295-48.817-11.566-67.377-40.05a9 9 0 0 1 4.343-13.327c13.014-4.945 26.163-10.17 39.343-15.354l-92.056-6.834zm12.902 107.62l-47.564 53.91c.927 6.746 3.04 10.942 5.887 13.454s7.275 4.085 14.084 4.164l47.563-53.908c-.927-6.747-3.04-10.945-5.887-13.457s-7.274-4.084-14.084-4.162zm43.308 25.81l-53.713 60.88c.926 6.747 3.04 10.945 5.886 13.457c2.85 2.51 7.275 4.083 14.085 4.16l53.713-60.878c-.926-6.748-3.04-10.944-5.887-13.457s-7.273-4.085-14.083-4.164zm29.34 38.286l-47.56 53.91c.927 6.746 3.04 10.943 5.887 13.456c2.848 2.512 7.275 4.083 14.084 4.162L232 359.44c-.927-6.75-3.04-10.947-5.887-13.46c-2.847-2.512-7.274-4.083-14.084-4.162zm24.702 39.137l-38.794 44.28c.925 6.76 3.038 10.962 5.888 13.476c2.845 2.51 7.267 4.082 14.067 4.163l38.796-44.28c-.926-6.758-3.04-10.96-5.89-13.476c-2.844-2.51-7.266-4.08-14.066-4.162zm35.342 4.79c1.694 4.62 2.673 9.74 3.014 15.192l.232 3.704l-8.277 9.448l26.724 19.037c6.464-1.594 10.316-4.075 12.46-7.086c2.145-3.01 3.233-7.464 2.628-14.093l-36.78-26.2z"/>',"medical-pack":'<path fill="currentColor" d="M76 46c-33.24 0-60 26.76-60 60v300c0 33.24 26.76 60 60 60h360c33.24 0 60-26.76 60-60V106c0-33.24-26.76-60-60-60zm120 60h120v90h90v120h-90v90H196v-90h-90V196h90z"/>',"convergence-target":'<path fill="currentColor" d="m172.7 19.27l-25.4 25.46L256 153.5L364.7 44.73l-25.4-25.46L256 102.5zM44.73 147.3l-25.46 25.4L102.5 256l-83.23 83.3l25.46 25.4L153.5 256zm422.47 0L358.6 256l108.6 108.7l25.4-25.4l-83.2-83.3l83.2-83.3zM256 358.5L147.3 467.3l25.4 25.4l83.3-83.2l83.3 83.2l25.4-25.4z"/>',"chain-lightning":'<path fill="currentColor" d="M362.906 29.53c-11.523 11.09-23.063 23.04-34.5 34.5l-.594-11.374l-.5-8.593l-4.03 4.5l-34.063 37.78a36 36 0 0 1 4.186 4.5l28.625-31.75l.595 11.344v.032l.5 8.56l4.03-4.5l35.75-45zm-102.5 7.345c-.202.007-.543.063-1.47.063c-9.874 0-18.81 10.648-18.81 24.906c0 7.198 2.404 13.675 6 18.187l3.843 4.782l-6.095.938c-11.23 1.74-17.873 10.124-21.47 22.78c-3.375 11.884-3.442 27.175-1 42.032h15.657l.218 3.344l3.595 54.5H275.5l4.063-54.53l.25-3.314h16.5c2.712-15.118 2.154-30.222-1.594-41.906c-3.986-12.42-11.072-20.653-21.22-22.562l-5.938-1.125l3.875-4.657c3.758-4.533 6.282-11.065 6.282-18.438c0-13.375-7.965-23.773-16.94-24.938l-.374-.062zm-123 21.438l42.78 38.437l4.72 3.75l-.937-8.53l.03-.032l-1.313-11.282l32.813 25.97c.006-.023.025-.042.03-.064a56 56 0 0 1 2.095-6.03l-37.938-30.063l-4.75-3.75l.938 8.53v.03l1.344 11.314c-13.194-9.388-26.6-19.27-39.814-28.28zm167.188 62.968c.752 6.547.817 13.456.187 20.5l59.19 49.876l-28.845 2.47v.03l-21.72 2l11.72 9.906l9.156 7.72l-9.78 51.843l-1.125 5.938l7.125-4.813v.03l9.406-6.436c-2.196 16.04-4.71 32.486-6.562 48.375L347.53 253l1.126-5.938l-7.125 4.782h-.03l-9.375 6.406l7.563-39.938l62.5 52.657c1.763-5.292 4.22-10.092 7.437-14.095l-57.656-48.563l28.874-2.437v-.03l21.75-2l-11.75-9.876l-43.72-36.845l38.313-7.906l-6.25 9.5v.03l-4.656 7.188l5.908-1.22l55.437-15.124c-15.856 2.117-32.22 4.91-48.22 7.375l6.25-9.5v-.032l4.69-7.188l-5.908 1.22l-51.5 10.655l-36.593-30.844zm-131.78.657l-12.97 56l-1 5.938l7.03-4.938l9.25-6.593l-5.843 35.125l-35.905 73.03c4.675 2.935 8.446 7.525 10.906 13.094l30.19-61.406l9.343 27.406l.03.03L191 280.22l6.78-13.783l3.876-7.875l42.125-19.343l-3.936 10.686l-2.938 8.063l5.5-2.533l50.625-27.187c-14.973 5.627-30.302 12.03-45.342 18.03l3.968-10.655v-.03l2.938-8.064l-5.5 2.532l-43.156 19.813l26.937-54.78L230.812 164l-37.28 75.844l-9.345-27.406l-.03-.032l-6.407-18.5l4.844-29.125l1-5.936l-7.03 4.937l-9.25 6.626c1.84-16.085 3.996-32.543 5.5-48.47M-7.064 164.47l-12.188 9.655l19.844 25.03l.062-24.968zm503.718 3.655c-3.743 7.56-7.457 15.157-11.187 22.625l-4.158-10.625l-3.187-7.97l-2.406 5.532l-12.47 28.532a32 32 0 0 1 3.906 6.31l10.688-24.468l4.16 10.595v.03l3.188 7.94l2.406-5.5l9.03-24.782l.032-8.22zm-481.03 25l-.032 24.97L57.53 271l-28.75-3.313l-.03.032l-13.25-1.44l-.03 9.69l1.124 1.405l61.312 77.375c.087-.323.16-.65.25-.97c1.575-5.542 3.888-10.66 6.97-14.967l-42.69-53.875l28.752 3.343h.03l21.72 2.376l-9.532-12.03l-48.687-61.407l38.343 13.874l5.656 2.03l-3.595-7.78h.03L70.31 215.03c15.484 4.726 31.297 9.83 46.688 14.19l-52.75-22.907l-5.656-2.032l3.593 7.782h-.03L67 222.375l-39.5-14.28zm430.655 10.688c-.198.007-.57.062-1.5.062c-9.875 0-18.78 10.68-18.78 24.938c0 7.197 2.405 13.643 6 18.156l3.813 4.78l-6.063.938c-11.23 1.74-17.904 10.124-21.5 22.78c-3.376 11.885-3.414 27.204-.97 42.063h15.658l.218 3.314l3.594 54.5h34.625l4.063-54.53l.218-3.283h16.499c2.72-15.128 2.19-30.244-1.562-41.936c-3.985-12.42-11.07-20.654-21.22-22.563l-5.937-1.124l3.844-4.656c3.758-4.532 6.314-11.064 6.314-18.438c0-13.375-7.964-23.773-16.938-24.937l-.375-.063zm-323.25 80.28c-.198.008-.57.063-1.5.063c-9.875 0-18.78 10.65-18.78 24.906c0 7.198 2.405 13.675 6 18.188l3.813 4.78l-6.063.94c-11.23 1.74-17.904 10.123-21.5 22.78c-3.378 11.89-3.418 27.196-.97 42.063H99.69l.218 3.312l3.594 54.5h34.625l4.063-54.53l.218-3.283h16.499c2.72-15.13 2.19-30.245-1.562-41.937c-3.985-12.42-11.07-20.653-21.22-22.563l-5.936-1.125l3.843-4.656c3.758-4.53 6.314-11.063 6.314-18.436c0-13.375-7.964-23.773-16.938-24.938l-.375-.062zm275.94 25.688l-30.908 23.845l1.438-11.28l1.03-8.5l-4.78 3.655l-43.22 37.906c13.325-8.852 26.82-18.553 40.126-27.78l-1.47 11.312h.033l-1.064 8.53l4.78-3.687l34.908-26.936c-.356-2.35-.643-4.706-.875-7.063zM167.81 382.03c-.058 2.353-.22 4.737-.437 7.126l37.03 25.313l4.97 3.405l-1.53-8.438l-2.095-11.187c13.81 8.453 27.848 17.358 41.656 25.438l-45.344-35.375l-4.968-3.407l1.53 8.438l2.095 11.187zm293.594.44l6.688 36.686l1.062 5.938l4.938-7.03l6.47-9.377c3.712 15.76 7.27 32.007 11.248 47.5l-6.78-57.093l-1.063-5.938l-4.94 7l-6.467 9.375l-4.938-27.06zM80.312 404.936l-18.5 36.938l-3.593-10.813h-.032l-2.75-8.125l-2.688 5.407l-22.53 52.875c8.167-13.754 16.134-28.352 24.124-42.44l3.562 10.814l.032.03l2.75 8.126l2.687-5.406l23.78-47.406z"/>',"missile-swarm":'<path fill="currentColor" d="M17.34 17.38v34.08C37.24 85.91 61.4 120.5 95.03 151c6.97 24.6 23.57 43.7 46.27 53.9c-5.9-8.2-9.4-18.1-9.6-30.1c12 .1 21.9 3.7 30.1 9.6c-10.1-22.5-28.7-39-52.9-46c-40.28-36.2-66.64-78.82-89.03-121.02zm26.96 0C98.65 32.32 173.5 71.74 240.5 124.5l16.3-11.6C205.6 71.81 149.6 38.58 99.97 17.38zm110.1 0c28.4 8.14 52.8 19.57 75.3 32.83c13 21.96 34.1 36.14 58.6 40.15c-7.8-6.38-13.7-15.05-17-26.58c11.7-2.98 22.1-2.09 31.5 1.46c-15.5-19.08-37.8-30.23-63-30.76c-10.3-6.07-21-11.82-32.3-17.1zm171.3 4.96L321 71.62c-6.1 10.46-12.1 20.92-18.2 31.38c-14.6 11.2-26.3 18.7-40.6 29l39.6 22.8h.1l38.3-13.9c37.3 28.7 84.7 43.6 133.5 39.8c-21.2-44.6-57.8-78.2-101.5-96.03l-7-39.5zM194.9 148.8l-17.2 46.4c-8.6 8.4-17.2 17.1-25.7 25.7c-14.9 5.8-31.2 11.8-46.6 17.5l32.3 32.3l40.6-3.5c28.6 37.3 70.5 64 118.6 72.9c-8.9-48.5-35.6-90.5-73.1-119l3.4-40zm123.3 20l-18.2 6.6c17.1 17.7 33.5 38.1 44.3 52.6c1.1 24.4 12.1 46.1 30.6 61.3c-3.5-9.5-4.3-19.9-1.4-31.6c11.6 3.3 20.2 9.3 26.6 17.1c-4.1-25.4-19-47-42.3-59.9c-12-15.9-25.3-31.3-39.6-46.1M17.34 247.2v49.7c14.05 24.6 33.51 44.5 56.99 61c12.88 23.6 34.67 38.8 60.27 43c-7.8-6.4-13.8-15.1-17.1-26.6c11.7-3 22.2-2.1 31.6 1.5c-15-18.5-36.3-29.5-60.47-30.7c-35.62-23.9-60.18-54.2-71.29-97.9M441.3 249l-28.7 40.4c-10.5 6-20.9 12.1-31.4 18.1c-16.1 1.9-33.2 3.3-49.6 4.8l22.9 39.6l40.1 7.1c17.9 43.5 51.5 80.1 95.7 101.2c4-49.2-10.9-96.7-39.9-133.9l13.7-37.7zm-269.4 83.9l-4.6 49.3c-6.1 10.3-12.2 20.9-18.2 31.4c-13 9.6-27 19.4-40.5 28.9l39.6 22.9l38.3-13.9c37.3 28.7 84.6 43.6 133.4 39.8c-21.1-44.7-57.7-78.3-101.4-96.1l-7-39.5z"/>',"firework-rocket":'<path fill="currentColor" d="M487.375 26.906L356.5 56.47c-23.13 58.833 39.11 126.32 101.313 101.5zm-143.5 99.125L237.78 232.5c-3.703 22.683 2.47 38.328 16.94 46.47l10.718 6.03l-8.688 8.72L57.625 492.686H83.78l314.19-317.28c-23.152-9.146-42.645-27.243-54.095-49.376zM218.75 233.126l-113.53 18.72l97.436 5.968l-121.97 51.156l105.158-9.47l-67.313 61.688l62.564-18.282l54.844-54.812c-13.938-12.937-19.78-32.964-17.188-54.97zM16.844 245.063v32.312l84.937-15.563zm263.75 75.437l-42.688 43.063l-.875 67.75L280.595 320.5zm-161.97 2.625L16.845 341.5v44.094l101.78-62.47zm8.157 61.25l-110.124 47.22v65.124H27.22l1.28-1.283l41.03-41.03l57.25-70.032zm85.314 15.22l-39.156 97.217h38.78l.376-97.218zm58.78 1.967l-10.718 95.25h26.156z"/>',"cannon-ball":'<path fill="currentColor" d="M18.22 19.22V144.5l24.19 19c1.02-5.3 2.84-10.8 5.31-16.5c7.36-16.9 20.6-35.6 38.22-53.25c17.66-17.62 36.26-30.86 53.26-38.22c5.4-2.37 10.7-4.14 15.8-5.19l-25.4-31.12zM164.1 68c-4.3.15-10.5 1.65-17.4 4.69c-14 6.07-31.3 18.07-47.55 34.31c-16.21 16.2-28.21 33.5-34.28 47.5c-3.03 7-4.53 13.1-4.68 17.4c-.13 3.5.46 5.4 1.28 6.6c5.27 4.8 12.65 10.2 18.47 15.3c5.09 4.5 11.53 6 17.5 5.4c5.96-.6 11.96-2.7 18.26-5.7c12.7-6.2 26.8-16.5 40.3-30c13.4-13.5 23.8-27.6 29.9-40.2c3.1-6.4 5.2-12.4 5.8-18.3c.5-5.99-.6-12.73-5.4-17.53c-4.8-5.01-10.5-12.16-16-18.35c-2-.67-4-1.03-6.2-1.12m9 35.2c-.3 2.6-1.6 6.9-4 11.9c-4.8 10.1-14.1 22.9-26.3 35.2c-12.3 12.2-25.1 21.5-35.2 26.4c-5 2.4-9.34 3.6-11.97 3.9c-1.76.2-2.55-.5-2.51-2.5c.25-2.6 1.51-6.9 3.93-11.9c4.85-10.1 14.15-22.9 26.35-35.2c12.2-12.2 25.1-21.5 35.1-26.3c5-2.5 9.4-3.7 12-4c2.1.1 2.8.6 2.6 2.5m17.5 99.9l91.6 137.5l-54.9 4.8l84.7 75.5l-41.3 16.2c80.9 53.3 172.4 74.5 205.1 41.7c32.8-32.7 16.4-131.5-35.7-185.5l-4.1 41.9l-59.3-89.2l-7.6 57zm241.9 192.4c21.8 0 39.3 17.4 39.3 39.3c0 21.8-17.5 39.3-39.3 39.3s-39.3-17.5-39.3-39.3c0-21.9 17.5-39.3 39.3-39.3"/>',enrage:'<path fill="currentColor" d="M185 23.42c53.7 45.44 5.5 70.31-7.8 76.32c-40.5 18.36-87.65-24.61-99.5-67.35C63.43 75.61 30.56 164.5 88.87 200.5c-35.77 39.9-35.73 37-65.22-7.9c-8.45 41.3-2.84 112.6 15.69 164.1c2.04-22.1 5.04-43.5 11.23-60.7l1.09-3l2.78-1.7c45.86-27.2 86.06-36 117.26-40.1c-3-12.3-4.7-25.5-4.7-39.2c0-3 .1-6 .2-8.9l-82.06-40.7l35.46-14.9l-45.34-45.2l89.74 51l-29.2 12.2l32 30.6c2.5-26.4 11.2-50.1 24.3-68.5C207.8 105.5 230.5 91 256 91s48.2 14.5 63.9 36.6c13.2 18.5 21.9 42.4 24.4 68.9l40.1-41.3l-38.1-10.9l84.1-70.13l-42.9 60.53l45.2 14.3l-88.2 49.7c.4 6.3.6 11.8.4 17.5c6.2-.9 12.5-1.5 18.7-1.6c5.8 0 11.5.4 16.7 1.3c14.8 4.2 40.8 45.8 45.1 57.7c-2.9 14.3-13 25.4-22.4 34.8l44.9 95.9c5.9 12.6 2.8 28.4.5 40.3c-2.4 12-9.3 23.5-21.7 27.5c-23.7 5-40.5-7.7-54.3-23c.2 15.2 0 30.1-.4 44.9h94.4c27.4-32.1 28.2-70.2 24.9-111.1c-24.7 25.5-45.1-14.3-57.4-41.6c29.3 26.7 70.1-42.9 59.3-106.7c-5.4 15.8-42.6 27-59-27.7c50.4-13 54.4-78.4 60.5-109.96c-21.2 26.86-33.3 42.06-65.6 24.26c38.8-28.35 7.1-73.26-26.7-91c23 33.73-57.3 89.8-81.1 66.49C306.6 45.5 237.3 16 185 23.42M256 109c-18.7 0-36 10.5-49.2 29c-5.5 7.6-10.1 16.6-13.7 26.5c22.5 12.7 45.4 25.1 57.2 47.7c-1.4 5.3-2.4 10.8-3.9 16L202 217.6c7.1-12.6 27.8-11.6 39.7 3.2c-7.6-11.3-19.1-20-38.9-21l-10.4-33.4c-4.7 13.7-7.4 29.2-7.4 45.6c0 29.2 8.5 55.5 21.8 74c13.2 18.5 30.5 29 49.2 29s36-10.5 49.2-29c1.4-1.9 2.6-3.9 3.9-5.9c-2.2-17.1-3.9-39.4 3.1-52.2c3-4.7 9.9-6.1 14.5-7.6c.8-18.8-2.2-39.9-7.9-55.9l-10 35c-17.1 1.3-27.8 8.2-35.2 17.4c8.1-4.5 25.6-6.4 36.4-8.8c1.1 5.7 2.8 11.4-2.8 17.9c-13.3-4.4-29.6-1.4-40.9 2.8c-1.2-5.4-3.3-11.1-4.7-15.7c11.4-23.2 34.5-36.2 56.9-49.6c-3.5-9.5-8-18-13.3-25.4c-13.2-18.5-30.5-29-49.2-29m70.9 130.6c-2.2 6.6-3 19.7-.8 33.1c2.1 13.7 6.6 27.3 10.2 34.2c6.9 2.5 13.8 5.1 20.7 7.7l25 118c9.6 10.8 24.3 26.9 39.2 22.4c14.2-7.3 10.9-33 9.2-45.6l-48.6-103.9c7.7-11.8 20.9-21.1 24.6-31.2c-5.2-13.2-17.7-31.3-31-40.9c-15.3-.5-35.8 1.9-48.5 6.2m-110.2 4.2c7.8 0 22.1 15 39.8 13.9c15.9-.9 29.4-21.3 39.5-9.2c11 13.3-4 33.9-11.4 40c0 0-14.3-14.7-27.8-13.6c-13.3 1-25.1 16.4-25.1 16.4c-15.8-9.5-28.3-28.6-19.4-44.7c1.1-2 2.6-2.8 4.4-2.8m-39.4 24.9c-29.9 3.7-67.1 11.2-110.7 36.5c-10.07 39-10.68 79.1-14.43 114.8l-23.88 41.2c2.8 14.4 7.46 33.4 23.47 32.1c17.97-2.5 35.79-13.4 42.11-29c-2.43-10.8-6.14-19.3-10.17-28c4.28-33.2 4.25-66 13.33-91.5l2.89-7.8c29.18 6.6 47.78 2.6 70.18-13.4l-1.2 19c-3.4 51.4-12 105.7-10.1 151.4h195.1c1.5-49.8.3-100.3-10.5-154.2c-.7-3.7-1.3-7.6-2-11.8l-17.6-6.6c-3.8-6-6.9-12.9-8.9-18.5c-15.4 18.3-36 30.1-58.9 30.1c-25.5 0-48.2-14.5-63.9-36.6c-5.9-8.2-10.9-17.6-14.8-27.7m-27.7 88.2c-13 4-26.8 3.6-38.1 1.6c-7.3 24.1-7.4 48.4-9.5 74.6c5 12.5 9 21.8 10.4 33.2c-4.1 10.6-10 21-16.47 27.7h44.67c-1.8-43.5 5.1-91.6 9-137.1"/>',"sonic-boom":'<path fill="currentColor" d="M255.594 19.32a238 238 0 0 0-55.256 6.703l29.64 62.618a189.5 189.5 0 0 1 46.448-3.445zm47.213 4.502l13.277 67.563c80.478 21.548 139.744 94.97 139.744 182.242c0 104.193-84.466 188.66-188.66 188.66c-86.638 0-159.628-58.404-181.768-137.986l-60.023-15.71C49.16 414.368 143.55 493.268 256.567 493.268c130.99 0 236.98-105.99 236.98-236.98c0-115.16-81.928-210.986-190.74-232.466M154.137 42.49a237 237 0 0 0-52.9 34.748l44.482 52.03a188.7 188.7 0 0 1 44.897-28.112l-36.48-58.666zM68.89 111.51a236.6 236.6 0 0 0-30.1 51.12l54.462 37.765a188.5 188.5 0 0 1 24.963-42.55zm209.737 52.97c-4.208 0-8.368.204-12.475.59l32.12 67.866a84.2 84.2 0 0 1 26.822 6.17l-22.934-72.53a132.5 132.5 0 0 0-23.533-2.097zM234.67 172a131.4 131.4 0 0 0-35.83 19.398l47.36 55.393c8.293-5.49 17.6-9.572 27.593-11.873zm98.055 4.066l15.125 76.973c14.87 12.698 25.3 30.44 28.62 50.585c12.203 6.997 22.144 17.516 28.41 30.164a131.7 131.7 0 0 0 5.452-37.606c0-53.457-31.85-99.475-77.607-120.116M24.505 207.99a238.6 238.6 0 0 0-4.92 48.297c0 1.402.03 2.8.054 4.196L78.76 283.46a192 192 0 0 1-.254-9.833c0-11.836 1.1-23.413 3.185-34.645l-57.187-30.99zm152.192 4.785a131.7 131.7 0 0 0-19.383 32.04l57.448 39.837c3.517-8.36 8.352-16.023 14.22-22.763l-52.285-49.113zm-28.11 62.453a132.8 132.8 0 0 0-.919 35.004l62.19 24.164a85 85 0 0 1-1.692-16.92c0-3.268.19-6.49.55-9.664L148.59 275.23zm192.854 37.745a51.93 51.93 0 0 0-52.07 52.07a51.93 51.93 0 0 0 52.07 52.07a51.93 51.93 0 0 0 52.072-52.07a51.93 51.93 0 0 0-52.07-52.07zM155.35 342.61c18.774 49.828 66.883 85.28 123.28 85.28c8.855 0 17.505-.88 25.87-2.548a71.45 71.45 0 0 1-23.756-24.018c-26.384-3.79-48.834-19.743-61.506-41.992l-63.888-16.723z"/>',"lightning-arc":'<path fill="currentColor" d="m192.063 20.375l-44.625 98.563l-36.344-13.657l40.312 47.22l29.47-50.656l17.093 159.437l88.874-159.936l7.906 138.22l74.72-140.408l32.905 9.094l-32.594-57.28l-58.75 91.343L300.657 27.28L216.75 153.657l-24.688-133.28zM61.25 100.813c-22.213 0-40.03 17.785-40.03 40a39.896 39.896 0 0 0 40.03 40.03c.558 0 1.104-.04 1.656-.062l19.5 72.814l-27.812 7.437l4.843 18.064l27.813-7.47l6.656 24.876l-27.812 7.438L70.938 322l27.812-7.438l7.156 26.782l-27.78 7.437l4.81 18.033l27.814-7.438l6.906 25.813l-27.78 7.437l4.843 18.063l27.78-7.438l7.188 26.75l-27.813 7.47l4.844 18.06l27.81-7.467l12.25 45.78h19.345l-13.563-50.593l27.813-7.47l-4.844-18.06l-27.81 7.467l-7.157-26.78l27.78-7.438l-4.812-18.064l-27.81 7.438l-6.907-25.813l27.78-7.436l-4.812-18.063l-27.81 7.47l-7.157-26.78l27.78-7.44l-4.843-18.06l-27.78 7.436l-6.657-24.875l27.78-7.436l-4.843-18.03l-27.78 7.436l-19.564-73.03c12.173-6.842 20.344-19.858 20.344-34.907c0-22.215-17.787-40-40-40zm391.188 0c-22.213 0-40.032 17.785-40.032 40c0 15.052 8.19 28.066 20.375 34.906l-19.56 73.03l-27.814-7.438l-4.844 18.032l27.813 7.47l-6.656 24.842l-27.814-7.437l-4.844 18.06l27.813 7.44l-7.156 26.78l-27.814-7.47l-4.844 18.064l27.813 7.437l-6.906 25.814l-27.814-7.438l-4.844 18.063l27.813 7.436l-7.156 26.78l-27.845-7.467l-4.813 18.06l27.813 7.47l-13.563 50.594h19.313l12.25-45.78l27.813 7.467l4.843-18.06l-27.81-7.47l7.186-26.75l27.813 7.438l4.842-18.063L396 385.187l6.906-25.812l27.813 7.438l4.842-18.032l-27.812-7.467l7.156-26.75L442.72 322l4.842-18.063l-27.812-7.437l6.656-24.875l27.813 7.47l4.842-18.064l-27.812-7.436l19.5-72.813c.562.024 1.12.064 1.688.064c22.212 0 40-17.817 40-40.03c0-22.216-17.788-40-40-40z"/>',"cracked-glass":'<path fill="currentColor" d="M19.188 17.406L74.624 68.72l4.938 2.155L119 88.03l48.844-70.624zm171.406 0L136.5 95.626l38.063 16.53l1.875.813l1.343 1.5l62.157 69.218l25.532 25.968l8-25.53l-.095-.032L303.97 82.72l-19.626-65.314zm113.28 0l17.407 58.063l105.345-21.5l-7.313-36.564H303.875zm134.5 0l8.407 42.032l1.814 9.124l-9.125 1.844l-119.626 24.406l-16.47 54.626l47.72 56.062l142.625-95.938V17.406zM18.907 42.594v168.03l69.03-26.03L68 87.75l-.156.188l-48.938-45.344zm69.72 52.593l18.468 89.626l51.22 19.312l35.624-43.656l-28.72-32l-76.593-33.282zm405.093 36.876L337.53 237.188l-13.717 10.53l169.906 105.845v-221.5zm-396.533 69l-78.28 29.53v166.938l181.5-103.874l47.124-33.344l-37.843-16.968l-.03.094l-57.47-21.657l-4.03-1.155l-2.282-1.22l-48.688-18.343zm242.875 78.78l-5.406 5.782l-44.5 47.625l-4.844 57.313l68.813 92.562L493.72 423v-47.406zm-151.375 42.094l-65.593 37.532L224.28 492.22h113.314l-69.375-93.376l-2.095-2.813l.28-3.53l4.033-47.72l-81.75-22.842zm-81.968 46.875l-87.814 50.25v73.157H200.78L106.72 368.81zm387 74.532L380.25 492.22h113.47v-48.876z"/>',"fuel-tank":'<path fill="currentColor" d="M288 133v18h160v-18zm41 34v16h78v-16zM64 201c-5.75 0-10.406 1.939-15.074 6.023c-4.668 4.085-9.078 10.48-12.701 18.631C28.978 241.96 25 265 25 288s3.978 46.041 11.225 62.346c3.623 8.152 8.033 14.546 12.7 18.63C53.595 373.062 58.25 375 64 375h5.055l2-17.994l.89-8.006h80.11l2.888 26H183V201zm137 0v46h46v-46zm64 0v174h28.055l2-17.994l.89-8.006h80.11l2.888 26H448c5.75 0 10.406-1.94 15.074-6.023c4.668-4.085 9.08-10.48 12.703-18.631c7.247-16.304 11.225-39.343 11.225-62.342c0-23-3.976-46.04-11.223-62.344c-3.623-8.152-8.034-14.55-12.703-18.635c-4.668-4.084-9.326-6.024-15.076-6.025zm-64 64v46h46v-46zm0 64v46h46v-46zM88.057 367l-14 126h75.886l-13.998-126zm224 0l-14 126h75.886l-13.998-126zM183 384v110h18v-37h46v37h18V384h-18v55h-46v-55zm226 9v30h30v-30zm6.803 48c5.844 19.928 16.417 32.884 28.318 40.563C462.214 493.235 482 493 490 493v-18c-8 0-23.214-.235-36.121-8.563c-7.548-4.87-14.772-12.42-19.473-25.437z"/>',"measure-tape":'<path fill="currentColor" d="M442.2 35.42c-19.9 1.56-39 3.76-57.5 6.46l6.5 24.56l-8.7 2.31l-8.7 2.31l-7-26.36c-20.1 3.4-39.4 7.46-58 12.03l8.8 25.71l-17 5.8l-9.2-26.94c-19.6 5.34-38.4 11.23-56.3 17.62l10.7 26.98l-16.8 6.6l-10.8-27.3c-18.3 7.01-35.9 14.49-52.6 22.2l12.5 27.3l-16.4 7.6l-12.4-27c-20.2 9.9-39.2 20.1-57.44 30.5l15.74 24.7l-15.2 9.6l-16.1-25.3c-15.41 9-30.36 18.1-44.64 27c-4.13 9.7-2.57 20 2.4 29.4c4.45 8.4 11.77 15.1 18.18 18.5C165.9 146.1 325.8 96.65 480.5 70.12c-8.6-12.79-22.7-27.12-38.3-34.7M241 185.1c-12.8 0-25.7.2-38.6.5l-.3 18.7l-18-.2l.3-18c-8.7.2-17.3.5-26 .8c-28.4 14-55.2 29.3-79.82 46.1c132.82-22.7 276.22-6.6 388.62 21.3l-.1-.1c.2.1 1.1.2 3.8-2.9c2.8-3.2 5.8-8.8 8-14.8s3.6-12.5 3.8-17.2c.1-2.3-.3-3.9-.5-4.8c-10.3-3.3-20.9-6.2-31.8-8.8c-17.1-4.2-34.8-7.6-53-10.4l-6 19.4l-8.6-2.7l-8.6-2.7l5.1-16.4c-13.6-1.7-27.4-3.2-41.5-4.3l-2.5 19l-17.8-2.4l2.3-17.8c-16.3-1-32.9-1.7-49.7-2l.3 16.6l-18 .4l-.3-17.2c-3.7 0-7.4-.1-11.1-.1m92.4 62.9q-20.1 5.1-39 11.4l10.2 22.4l-16.4 7.4l-10.8-23.8c-17.9 6.6-34.8 14-50.5 22.1l11.5 18.9l-15.4 9.4l-11.9-19.7c-8.6 4.9-16.8 10-24.5 15.3c-8.8 6.1-17 12.5-24.6 19.1l19.4 15.3l-11.2 14.2l-21.5-17c-14 14-25.1 28.8-32.9 44.1c-1.4 2.8-2.7 5.7-3.9 8.6c8.3-1.3 16.1-1.8 23.6-1.7c15 .3 28.4 3.3 40.7 7.9c.1-.3.1-.7.2-1c5.7-20.8 20.2-38.8 43-55.1c40.3-28.7 108.3-53.4 209.5-81.8c-21.4-4.6-43.7-8.7-66.7-12.1l2.6 6.6l-16.8 6.6l-6.3-16c-2.8-.4-5.5-.8-8.3-1.1M135.3 411.5c-9.1-.1-18.9 1-29.8 3.6c-4.4 18.2-4.2 36.9 1.2 56c.5.5 4.8 3.5 13.2 4.7c8.8 1.2 20.3.9 31.3-.5c10.9-1.4 21.4-4 27.7-6.7c1.8-.8 3.1-1.5 4.1-2.2c-6.3-16.4-9.5-31.8-9.2-46.4c-11.6-5.1-24.1-8.3-38.5-8.5"/>',sandwich:'<path fill="currentColor" d="M441.6 47.65c-5.8 0-12.1.65-18.9 1.92c-20.9 3.87-46.1 13.56-73.2 27.53c-5.7 2.93-11.5 6.04-17.3 9.33c11.4 3.5 22.9 7.26 32.7 11.65c8.8 3.82 16.4 8.12 21.9 14.42c5.5 6.4 7.7 16.7 3.5 25.3c-2.8 5.7-7.4 7-11.4 8.1c-4.1 1-8.6 1.5-13.7 1.7c-10.3.5-23.3-.2-37.5-1.6c-23.2-2.2-49.6-6.2-71.3-10.5c-13.6 9.8-27.2 20.1-40.7 30.8c11.3 3.6 21.9 8.3 31.1 13.6c10.4 6 18.9 12.5 24.5 19.9c2.8 3.8 5 7.9 5.5 12.8c.5 5-1.4 10.6-5.1 14.3c-8.1 8.3-19.4 8.6-32.3 8.4c-12.8-.1-27.7-2.1-42.5-4.7c-16.5-3-32.3-6.6-44.7-9.8c-16.3 14.9-31.6 29.9-45.8 44.5c9.6 3.7 20 8.5 29.3 13.6c8 4.4 15.1 8.9 20.4 14c2.7 2.5 5 5.1 6.6 8.7s2 9-.4 13.2v.1c-2.7 4.5-6.5 6.2-10.2 7.6c-3.6 1.4-7.7 2.4-12.3 3.1c-9.2 1.5-20.2 2.2-31.8 2.4c-19.55.3-39.81-.9-53.58-3.1c-3.33 4.4-6.47 8.6-9.37 12.8c-14.01 20.1-22.6 37.6-24.54 48.7c-.97 5.6-.34 9.1.81 11.2c1.14 2.1 2.91 3.7 7.74 5c9.18 2.3 24.81.5 44.11-6.3s42.23-18 67.03-32.5c49.6-29 106.6-70.7 159.1-114.6s100.5-90 132.2-127.6c15.8-18.8 27.6-35.45 33.6-47.93c3-6.25 4.5-11.42 4.8-14.71c.2-2.78-.1-3.68-.7-4.36c-6.5-4.27-14.9-6.64-25.1-6.92h-2.5zM311.1 98.83c-11.2 6.87-22.6 14.27-34.1 22.07c17.1 3 35.8 5.6 52.5 7.2c13.7 1.3 26.1 1.9 34.9 1.5c4.4-.2 7.9-.6 9.8-1.1c.6-.2.5-.2.7-.3c.5-1.5.1-1.9-1.7-3.9c-2.3-2.7-8-6.4-15.6-9.8c-12.6-5.6-30.1-10.7-46.5-15.67m159.3 1.47c-6.8 10.1-15.3 21.2-25.2 32.9c-10.8 12.8-23.3 26.4-37.1 40.6c9.1.4 19.1-.4 29.3-2.9c18.2-4.5 33.5-13.3 43.1-23c9.5-9.8 13-19.7 10.9-28.2c-2-8.2-9.1-15.2-21-19.4m-272.1 80.2c-7 5.8-13.9 11.6-20.7 17.5c-3.1 2.7-6.2 5.4-9.3 8.2c9.8 2.3 20.8 4.7 31.8 6.7c14.2 2.5 28.4 4.3 39.6 4.4c11.1.2 18.8-2.7 19.2-3c-.1-.4-.5-1.7-2-3.7c-3-4.1-10-9.9-19.1-15c-11.1-6.4-25.4-12-39.5-15.1m193.6 9.4c-19.9 19.5-42 39.7-65.2 59.6c5.3.8 10.9 1.3 16.7 1.3c18.8 0 35.7-4.9 47.3-12.1s17.3-16 17.3-24.8c0-8.5-5.3-16.9-16.1-24m87.6.7c-2.5 2.5-5.1 5.1-8 7.5c-60.4 51.1-133.4 117.2-206.9 169.2c-72.4 51.3-145.3 89.7-209.52 84.4c6.98 5.1 14.36 8.2 21.77 10.1c18.94 5 38.55 1.5 49.75-1.7c80.8-23.3 166.8-80.4 233.1-134.6c33.1-27.1 61.3-53.4 81.5-74.3c10.1-10.4 18.2-19.4 23.9-26.4c5.7-6.9 8.9-13.2 8.7-12.3q3.45-11.7 5.7-21.9m-170.1 73.5c-22.9 19.2-46.6 37.9-70.3 55.4c5.4.7 11 1.1 16.8 1.1c20.2 0 38.4-4.7 50.8-11.7s18.3-15.4 18.3-23.2c0-7.2-5-14.9-15.6-21.6M92.8 279.7c-9.06 9.8-17.47 19.3-25.14 28.6c11.51 1.1 26.35 1.8 40.14 1.7c11-.2 21.4-.9 29.1-2.1c3-.5 5.2-1.2 7-1.7c-.1-.2 0-.1-.1-.2c-3.3-3.2-9.5-7.4-16.8-11.4c-10.7-5.9-23.9-11.5-34.2-14.9m120.7 58.2c-22 15.4-43.6 29.4-64.2 41.4c-6.3 3.7-12.4 7.1-18.5 10.4c8.1 1.8 17.1 2.8 26.4 2.8c20.2 0 38.4-4.7 50.8-11.7s18.3-15.4 18.3-23.2c0-6.5-4.2-13.5-12.8-19.7m-109.9 65.4c-8.54 3.9-16.71 7.3-24.48 10c-19.44 6.8-36.52 10.2-51.14 7.4c1 1 2.09 1.9 3.29 2.8c7.44 5.6 18.33 9.3 30.54 9.3s23.1-3.7 30.54-9.3c7.42-5.5 11.25-12.3 11.25-19.5z"/>',horseshoe:'<path fill="currentColor" d="M251.188 28.538c-202.97 2.955-190.282 230.2-126.782 409.47c-14.678 9.41-17.29 6.385-15.75 17.062c1.105 7.65 12.483 23.233 17.563 25.844s9.372 2.85 17.03 2.343s60.337-8.77 49.22-22.625c-48-67.4-126.572-365.46 63.53-374.062c190.102 8.603 111.53 306.66 63.53 374.062c-11.117 13.855 41.562 22.117 49.22 22.625s11.95.267 17.03-2.343s16.46-18.194 17.564-25.844c1.54-10.678-1.072-7.65-15.75-17.063c63.5-179.27 76.187-406.514-126.78-409.469c-1.6-.023-3.19-.005-4.814 0c-1.625-.004-3.214-.023-4.813 0zm-45.625 22.157c6.903 0 12.5 5.596 12.5 12.5s-5.597 12.5-12.5 12.5s-12.5-5.597-12.5-12.5s5.596-12.5 12.5-12.5m100.875 0c6.903 0 12.5 5.596 12.5 12.5s-5.597 12.5-12.5 12.5s-12.5-5.597-12.5-12.5s5.596-12.5 12.5-12.5M135.594 109.32c6.903 0 12.5 5.596 12.5 12.5s-5.597 12.5-12.5 12.5s-12.5-5.597-12.5-12.5s5.596-12.5 12.5-12.5m240.812 0c6.904 0 12.5 5.596 12.5 12.5s-5.596 12.5-12.5 12.5s-12.5-5.597-12.5-12.5s5.597-12.5 12.5-12.5m-266.844 96c6.904 0 12.5 5.596 12.5 12.5s-5.596 12.5-12.5 12.5s-12.5-5.597-12.5-12.5s5.597-12.5 12.5-12.5m292.875 0c6.904 0 12.5 5.596 12.5 12.5s-5.596 12.5-12.5 12.5s-12.5-5.597-12.5-12.5s5.597-12.5 12.5-12.5M118.22 307.82c6.902 0 12.5 5.596 12.5 12.5s-5.598 12.5-12.5 12.5s-12.5-5.597-12.5-12.5s5.595-12.5 12.5-12.5m275.56 0c6.905 0 12.5 5.596 12.5 12.5s-5.595 12.5-12.5 12.5s-12.5-5.597-12.5-12.5s5.598-12.5 12.5-12.5m-254.936 84.062c6.903 0 12.5 5.597 12.5 12.5s-5.597 12.5-12.5 12.5s-12.5-5.596-12.5-12.5s5.596-12.5 12.5-12.5m234.312 0c6.904 0 12.5 5.597 12.5 12.5s-5.596 12.5-12.5 12.5s-12.5-5.596-12.5-12.5s5.597-12.5 12.5-12.5"/>',"swap-bag":'<path fill="currentColor" d="M363.783 23.545c-9.782.057-16.583 3.047-20.744 10.22c-17.51 30.18-38.432 61.645-48.552 97.245c2.836.83 5.635 1.787 8.373 2.853c7.353 2.863 14.38 6.482 20.542 10.858c27.534-25.542 58.165-45.21 87.45-65.462c11.356-7.854 12.273-13.584 10.183-20.83s-9.868-16.365-20.525-23.176c-10.658-6.81-23.87-11.33-34.73-11.68q-1.02-.032-1.997-.027zm-68.998.746c-10.02-.182-17.792 6.393-23.924 20.24c-8.94 20.194-10.212 53.436-1.446 83.185c.156-.008.31-.023.467-.03c1.99-.087 3.99-.072 6 .03c9.436-34.822 27.966-64.72 44.013-91.528c-10.31-8.496-18.874-11.782-25.108-11.896zM197.5 82.5L187 97.97c14.82 10.04 29.056 19.725 39.813 31.374c3.916 4.24 7.37 8.722 10.31 13.607a38.1 38.1 0 0 1 13.69-10.792c.407-.188.82-.355 1.228-.53c-3.423-5.44-7.304-10.418-11.51-14.972C227.765 102.83 212.29 92.52 197.5 82.5m223.77 12.27c-29.255 20.228-58.575 39.152-84.348 62.78c.438.576.848 1.168 1.258 1.76c20.68-6.75 49.486-15.333 73.916-19.41c11.484-1.916 15.66-6.552 17.574-13.228s.447-16.71-5.316-26.983a63 63 0 0 0-3.083-4.92zm-223.938 47.87c-14.95.2-29.732 4.3-43.957 12.766l9.563 16.03c21.657-12.89 42.626-14.133 65.232-4.563q.782-8.387 3.728-15.21c.35-.806.73-1.586 1.123-2.354c-11.87-4.52-23.83-6.827-35.688-6.67zm75.8 3.934c-5.578-.083-10.597.742-14.427 2.526c-4.377 2.038-7.466 4.914-9.648 9.97c-.884 2.047-1.572 4.54-1.985 7.494c.456-.007.91-.03 1.365-.033c16.053-.084 32.587 2.77 49.313 9.19c7.714 2.96 15.062 7.453 22.047 13.184c3.217-2.445 4.99-4.72 5.773-6.535c1.21-2.798 1.095-5.184-.634-8.82c-3.46-7.275-15.207-16.955-28.856-22.27c-6.824-2.658-13.98-4.224-20.523-4.614q-1.228-.075-2.424-.092zm-24.757 38.457c-22.982.075-44.722 7.386-65 19.782c-32.445 19.835-60.565 53.124-80.344 90.032c-19.777 36.908-31.133 77.41-31.186 110.53c-.053 33.06 10.26 57.27 32.812 67.782c.043.02.082.043.125.063h.032c24.872 11.51 65.616 19.337 108.407 20.092c42.79.756 87.79-5.457 121.874-20.187c21.96-9.49 34.545-28.452 40.5-54.156c5.954-25.705 4.518-57.657-2.375-89.314c-6.894-31.657-19.2-63.06-34.095-87.875s-32.614-42.664-48.063-48.593c-14.664-5.627-28.898-8.2-42.687-8.156"/>',"perpendicular-rings":'<path fill="currentColor" d="M331.924 20.385c-36.708.887-82.53 60.972-116.063 147.972h.003c30.564-65.57 71.17-106.39 97.348-99.378c28.058 7.516 37.11 69.42 24.847 148.405c-.895-.32-1.773-.642-2.672-.96c.893.367 1.765.738 2.65 1.106c-2.988 19.215-7.22 39.424-12.767 60.12a597 597 0 0 1-8.936 30.14c-24.996-3.82-52.374-9.537-80.82-17.16c-105.856-28.36-186.115-72.12-179.307-97.53c4.257-15.884 42.167-23.775 95.908-20.29c-74.427-8.7-128.912-2.044-135.035 20.803c-9.038 33.73 89.168 89.372 219.147 124.2c24.436 6.55 48.267 11.897 70.918 16.042c-28.965 75.878-68.293 126.078-96.653 118.48c-21.817-5.85-35.995-45.443-36.316-100.206c-4.79 75.476 9.278 131.945 40.66 140.356c38.836 10.407 91.394-54.998 127.896-152.98c80.12 10.74 138.958 4.278 145.38-19.682c6.384-23.82-41.025-58.44-115.102-89.03c20.713-109.022 8.483-198.5-31.96-209.34a32.1 32.1 0 0 0-9.124-1.07zm40.568 213.086c44.65 22.992 71.146 47.135 67.07 62.348c-4.055 15.13-38.104 20.457-87.333 16.303a684 684 0 0 0 9.63-32.663a677 677 0 0 0 10.632-45.986z"/>',"lightning-branches":'<path fill="currentColor" d="M42.656 14.72C98.922 34.014 131.682 87.8 93.53 124.97c97.99 81.427 90.47 108.772 11.564 218.06c39.676 27.97 76.053 100.33 70.344 147.91H230.5c-32.26-22.573-43.393-49.275-48.563-74.72c29.67-3.367 57.124-.784 80.282 9.126c3.604 25.136 3.95 49.578 1.28 65.594h18.97c2.28-15.12 2.576-33.896.717-53.688c16.71 12.26 29.993 29.893 38.657 53.688h34.062c-30.534-30.354-48.743-63.438-64.562-97.063a274 274 0 0 1-14.813 3.22c-3.77-15.606-8.914-30.76-15.56-44.19c14.544-19.12 21.514-36.89 20.874-54.53c-.274-7.538-1.884-14.82-4.53-22.03c22.188-6.712 41.265-11.494 60.998-13.564c4.242 21.135 9.946 42.103 17.625 62.783l2.063 5.562l5.906.5c22.146 1.85 41.883 4.926 60.875 9.625c3.94 39.93-6.698 78.297-30.092 118.938c14.673 9.527 26.153 19.857 35.375 30.75h24.406c-40.497-24.248-32.673-75.68-8.22-102.375c21.968 11.687 36.194 23.99 47.844 41.5v-36.125c-26.635-3.933-42.61-21.916-51.22-47.657c16.828 5.22 33.48 11.873 51.157 20.283v-20.625c-19.077-8.64-37.455-15.373-56.31-20.532c-4.706-27.01-3.845-59.278.03-91.875c-28.84 7.984-57.094 11.11-83.906 10.157c-4.173-24.797-6.5-49.993-7.75-75.5l-.656-13.156l-12.22 4.97c-54.128 22.015-119.117 16.334-156.156-10.03C153.216 110.84 147.39 63.24 168 14.72zm285.531 167.03c1.283 20.255 3.302 40.46 6.47 60.53c-52.267-5.78-97.91-27.234-130.063-58.186c37.293 11.99 82.246 11.504 123.594-2.344zm-121.53 50.094c13.693 7.486 27.002 14.627 38.374 24.47c11.47 16.32 17.658 29.84 18.126 42.748c.49 13.534-4.895 27.892-20.437 46.875l-3.97 4.875l3 5.532c6.7 12.27 11.89 27.51 15.688 43.594c-98.4 10.34-144.816-53.688-50.782-168.094zm152.78 29.812c12.68-.05 26.115 1.008 41.157 3.375c10.154 19.476 17.11 38.17 21.062 56.408c-15.91-3.556-32.366-6.114-50.062-7.813c-6.03-17.068-10.72-34.386-14.375-51.938c.738-.01 1.474-.028 2.217-.03z"/>',radioactive:'<path fill="currentColor" d="M253.78 17.188c-130.728 0-236.905 106.177-236.905 236.906C16.875 384.824 123.052 491 253.78 491c130.73 0 236.907-106.18 236.907-236.906c0-130.73-106.177-236.906-236.906-236.906zm0 18.687c120.63 0 218.22 97.59 218.22 218.22c0 120.626-97.59 218.218-218.22 218.218c-120.628 0-218.218-97.59-218.218-218.22s97.59-218.218 218.22-218.218zm101.19 46.313l-76.41 132.875c15.916 9.635 25.177 26.33 26.125 43.78h148.407c1.644-70.01-33.49-138.867-98.125-176.656zm-205.126 2.468c-27.1 16.725-50.68 40.147-67.72 69.656c-19.01 32.928-26.926 69.12-26 104.532H196a54.04 54.04 0 0 1 7.188-24.438c5.21-9.024 12.64-16 21.218-20.625zm100.594 141.156a37 37 0 0 0-2.594.094c-11.446.793-22.288 7.084-28.5 17.844c-9.94 17.216-4.09 38.967 13.125 48.906c17.213 9.94 38.935 4.12 48.874-13.094c9.94-17.215 4.12-38.967-13.094-48.906c-5.648-3.26-11.768-4.824-17.813-4.844zm28.218 82.375c-16.127 9.75-36.864 10.846-54.406 1.25l-68.03 117.22c29.454 16.785 61.044 25.177 92.75 26c34.567.898 68.72-7.786 99.124-24.032z"/>',"gold-shell":'<path fill="currentColor" d="M255.902 21.777c-57.656 0-110.49 20.826-151.41 55.34l-.02.018a165.3 165.3 0 0 0-38.114 40.748c-28.625 38.948-45.555 87.01-45.555 138.994c0 60.03 22.573 114.835 59.67 156.406l-.428.428c2.47 2.472 4.99 4.866 7.545 7.2c42.715 43.82 102.358 71.065 168.31 71.065c129.73 0 235.1-105.367 235.1-235.098c0-129.73-105.37-235.1-235.1-235.1zm18.557 19.485c110.923 9.397 197.856 102.235 197.856 215.615c0 93.92-59.656 173.746-143.185 203.725c21.783-10.06 42.125-23.996 59.99-41.86c83.66-83.66 81.477-221.553-4.095-308.117c-27.37-34.46-66.12-59.47-110.566-69.363m-70.942 21.244c50.418 0 94.77 25.548 120.845 64.426c-23.568-22.81-55.268-36.417-87.088-37.588q-2.611-.096-5.222-.08c-26.108.163-51.995 8.817-73.223 27.744c-37.01 33-47.4 93.67-11.256 132.697c24.97 26.964 70.172 34.654 98.377 6.775c9.363-9.253 15.098-21.745 16.107-34.748c1.01-13.002-3.07-26.867-13.68-36.925l-.002-.002c-6.717-6.365-15.495-10.193-24.725-10.723s-19.322 2.714-26.187 10.797a27.22 27.22 0 0 0-6.52 17.382c-.087 6.48 2.615 13.847 8.807 18.47l.01.008l.008.006c3.53 2.623 7.546 3.958 12.13 3.813c4.585-.147 10.325-2.614 13.293-7.69v-.003c1.62-2.77 2.21-5.36 1.828-8.705c-.383-3.344-2.986-8.217-7.56-9.988c-2.477-.96-3.87-1.053-6.464-.467c-.617.14-1.33.36-2.078.7c.265-.494.487-1.06.797-1.427c2.8-3.297 6.35-4.495 10.865-4.236s9.583 2.45 12.94 5.63c6.232 5.91 8.547 13.58 7.9 21.913s-4.617 16.978-10.607 22.9c-19.7 19.47-52.966 13.852-71.52-6.183c-28.257-30.51-19.83-79.463 9.98-106.043c43.082-38.41 110.765-25.763 147.365 17.128c16.63 19.486 26.923 44.188 29.785 69.752l.168-.02c-5.076 75.787-67.978 135.512-145.07 135.512c-80.42 0-145.414-64.99-145.414-145.412c0-29.5 8.753-56.917 23.796-79.818a217.3 217.3 0 0 1 33.9-36.23c24.37-18.436 54.745-29.366 87.718-29.366zm223.74 162.908c13.955 63.703-3.07 131.83-51.354 180.113c-74.77 74.77-197.125 74.596-276.945.438c-33.938-35.717-55.775-83.033-59.03-135.432C57.754 360.206 136.866 427.8 231.775 427.8c108.034 0 195.612-87.576 195.612-195.61c0-2.27-.053-4.526-.13-6.776"/>',"heart-plus":'<path fill="currentColor" d="M372.48 31.215c-77.65 0-116.48 65.73-116.48 65.73s-38.83-65.72-116.48-65.72c-37.14 0-107.77 33.72-107.77 125.13c0 161.24 224.25 324.43 224.25 324.43s224.25-163.19 224.25-324.43c0-91.42-70.63-125.13-107.77-125.14m-145.492 115.02h60.698v79.415h79.238v60.7h-79.238v79.884h-60.698V286.35h-80.064v-60.7h80.064z"/>',"card-pick":'<path fill="currentColor" d="m331.088 488.95l-101.23-47.053c-6.698-3.122-9.62-11.094-6.503-17.815l71.63-154.11c3.117-6.71 11.1-9.624 17.804-6.508l101.23 47.066c6.71 3.115 9.62 11.088 6.51 17.797l-71.64 154.11c-3.12 6.714-11.098 9.618-17.802 6.514zM86.8 472.134L19.596 316.04c-2.927-6.797.218-14.686 7.004-17.607l33.275-14.328l41.578 156.25c3.99 14.937 19.32 23.84 34.267 19.864l33.14-8.823l-64.445 27.752c-6.798 2.92-14.687-.22-17.614-7.017zm28.774-35.535L71.87 272.362c-1.905-7.152 2.362-14.498 9.502-16.398l28.89-7.683l-3.475 25.864c-2.06 15.313 8.68 29.423 24.01 31.488l67.774 9.135l-27.586 92.934c-2.845 9.578-.313 19.486 5.83 26.472L131.968 446.1c-7.146 1.906-14.493-2.35-16.393-9.5zm92.055-4.043l-13.603-4.042c-7.1-2.112-11.14-9.565-9.034-16.664l48.364-162.92c2.112-7.1 9.577-11.14 16.658-9.04l41.667 12.38l.006-.006l.112.035l-.118-.03a27.8 27.8 0 0 0-9.937 11.547L210.1 417.944a27.96 27.96 0 0 0-2.47 14.61zm-4.846-131.957l-70.033-9.44c-7.328-.992-12.48-7.743-11.494-15.078l22.695-168.43c.987-7.33 7.75-12.48 15.06-11.496l110.65 14.912c7.322.99 12.48 7.748 11.488 15.07l-13.96 103.622l-13.02-3.866c-14.828-4.408-30.412 4.066-34.808 18.878l-16.576 55.828zm253.322-8.668l-7.253-15.94l37.418-16.98l7.23 15.95l-37.394 16.97zm-9.353-27.805l-32.792-72.222a93.5 93.5 0 0 0 32.026-14.41l32.726 72.133l-31.96 14.5zm-83.41-88.155c-41.006-16.174-61.152-62.585-44.977-103.603c16.18-40.993 62.603-61.15 103.603-44.977c41.01 16.18 61.15 62.604 44.982 103.62c-16.187 40.995-62.604 61.147-103.61 44.96zm86.378-51.78c12.434-31.488-3.038-67.135-34.55-79.563c-31.493-12.427-67.14 3.045-79.58 34.544c-12.427 31.5 3.05 67.16 34.557 79.58c31.5 12.43 67.146-3.043 79.574-34.56zm-30.106-16.96c1.96-22.547-12.634-42.758-33.676-48.653c3.86-.732 7.9-.956 12.014-.602c24.27 2.1 42.292 23.492 40.197 47.768c-2.078 23.94-22.914 41.79-46.766 40.274c15.366-6.48 26.702-21.03 28.23-38.787z"/>',"mirror-mirror":'<path fill="currentColor" d="M257.688 20.375c-38.528 0-74.835 12.49-107.282 34.813h-54.25V460.5h53.907c32.555 22.454 69.036 35.063 107.625 35.063s75.044-12.61 107.593-35.063h53.908V55.188H364.97c-32.447-22.323-68.754-34.812-107.283-34.812zM123.155 84.28H392.28v347.877H123.157V84.28zm18.688 18.69v108.718l126.844-108.72H141.844zm200.437 0L141.845 274.78v56.626l231.75-198.687v-29.75H342.28zm31.314 140.093L174.53 413.469h46.532l152.532-128.376zm0 66.468l-123.5 103.94h123.5V309.53z"/>',tank:'<path fill="currentColor" d="M130.613 43.002v66.926c-22.925 19.7-38.03 48.177-40.533 80.252h234.51c-2.666-34.175-19.637-64.265-45.133-84.006H149.303V43.002zM472.62 58.738l-41.53 11.127l16.504 61.588l41.525-11.127zm-54.042 36.627l-98.787 26.47a136.6 136.6 0 0 1 13.647 25.15l92.342-24.745zM121.53 206.342l-78.364 37.045l.002 50.3l18.207-7.556H442.11l19.316 6.413c0-51.397-119.076-83.53-183.166-86.2H121.53zm-38.17 97.88v.038c-35.936.645-65.065 30.15-65.065 66.232c0 36.484 29.777 66.26 66.262 66.26c1.286 0 2.563-.046 3.832-.12h106.473c1.27.074 2.545.12 3.832.12s2.563-.046 3.832-.12h107.34c1.27.074 2.545.12 3.832.12s2.562-.046 3.83-.12H423.7c1.268.074 2.544.12 3.83.12c36.486 0 66.263-29.776 66.263-66.26s-29.777-66.262-66.262-66.262c-.276 0-.55.02-.827.022v-.03zm47.2 18.686h22.13a67 67 0 0 0-11.063 14.014a66.7 66.7 0 0 0-11.066-14.014zm114.14 0h22.995a66.8 66.8 0 0 0-11.498 14.766a66.8 66.8 0 0 0-11.498-14.766zm115.003 0h21.824a67 67 0 0 0-10.912 13.748a67 67 0 0 0-10.912-13.748m-275.146.012a47.43 47.43 0 0 1 47.572 47.572a47.41 47.41 0 0 1-44.333 47.45H83.36v.09a47.414 47.414 0 0 1-46.378-47.54a47.434 47.434 0 0 1 47.575-47.572m114.138 0a47.43 47.43 0 0 1 47.573 47.572a47.41 47.41 0 0 1-44.332 47.45h-6.48a47.41 47.41 0 0 1-44.335-47.45a47.434 47.434 0 0 1 47.575-47.572zm115.004 0a47.43 47.43 0 0 1 47.57 47.533v.078a47.41 47.41 0 0 1-44.33 47.413h-6.48a47.41 47.41 0 0 1-44.335-47.45a47.434 47.434 0 0 1 47.574-47.573zm113.83 0a47.43 47.43 0 0 1 47.575 47.572a47.43 47.43 0 0 1-47.574 47.572c-.277 0-.55-.016-.827-.02v-.1h-2.412a47.41 47.41 0 0 1-44.33-47.413v-.078a47.43 47.43 0 0 1 47.57-47.532zm-171.333 80.39a66.8 66.8 0 0 0 11.362 14.633h-22.724a66.7 66.7 0 0 0 11.36-14.632zm-114.572.75a67 67 0 0 0 10.93 13.883h-21.858a66.8 66.8 0 0 0 10.928-13.882zm228.99.266a66.8 66.8 0 0 0 10.776 13.617h-21.55a66.8 66.8 0 0 0 10.775-13.617z"/>',"broken-shield":'<path fill="currentColor" d="M45.906 23.625v9.344c0 102.68 10.49 205.087 41.125 288.155c30.637 83.068 82.364 147.415 163.75 169.78l2.22.626l2.22-.5C344.49 472 396.864 407.39 425.593 323.47c28.728-83.92 35.25-187.777 35.25-290.5v-9.345zM64.72 42.313h377.34c-.413 98.8-7.497 197.342-34.125 275.125c-27.21 79.487-73.39 136.637-154.375 154.78c-73.28-21.03-119.914-78.696-149-157.562c-28.475-77.212-39.206-174.13-39.843-272.344zm18.81 18.75c.807 84.13 12.486 172.823 39.314 244.812c7.825 20.998 16.874 40.495 27.25 58.063l45.844-38.438l-40.75-75.063l-5.47-10.062l10.97-3.344s38.865-11.786 60.406-18.25l20.437-7.25l-94.843-150.468zm160.25 0l45.782 91.5l132.407-43.157c.69-16.205 1.053-32.366 1.155-48.344H243.78zm177.157 68.343L298.031 169.47l24.908 49.78l25.875 48.72l53.28-1.845c10.245-42.834 16.03-89.664 18.844-136.72zM310.908 236.47l-30.75 10.374l67.25 145.187c17.813-23.2 31.737-51.6 42.624-83.686c2.578-7.595 4.966-15.39 7.19-23.344l-53.626 1.844l-5.844.22l-2.75-5.158zm-99.22 4.686c-13.133 3.972-27.346 8.262-34.625 10.47L216 323.28l3.625 6.72l-5.844 4.906l-53.56 44.906c24.67 35.91 55.887 61.828 94.655 73.125c30.34-6.91 55.36-21.496 76.03-42.062L211.69 241.155z"/>',"beer-stein":'<path fill="currentColor" d="M252.094 19.438c-18.092-.063-35.548 9.82-43.125 28.437v9.688l-11.376-2.5c-14.316-3.17-25.792-1.15-33.375 3.843c-7.585 4.994-12.174 12.898-12.345 25.438c-.13 9.54 1.93 15.82 4.813 20s6.673 6.672 11.906 8.062c10.465 2.78 26.67-.357 41.094-8.75l5.968-3.47l5.063 4.658c8.405 7.744 14.51 11.07 20.56 12.25c6.052 1.18 13.046.318 23.44-2.875l9.842-3.032l2.063 10.093c2.695 13.158 14.91 23.407 29.125 23.407c13.237 0 23.67-9.028 27.313-21.468l2.218-7.532l7.783.843c8.855.99 19.41-4.045 25-10.343l6-6.75l6.968 5.782c18.61 15.487 35.46 16.96 47.283 11.468c11.82-5.494 20.18-18.602 19.25-38.782c-.88-18.827-10.97-30.448-25.5-35.812c-14.532-5.364-33.76-3.61-51.282 8.218l-7.436 5.032l-5.344-7.25c-7.038-9.585-17.09-15.485-26.72-17c-9.628-1.516-18.487.928-25.374 8.406l-7.406 8.03l-6.78-8.56c-10.443-13.165-25.214-19.482-39.626-19.532zM65.22 119.968C37.8 203.65 25.784 289.07 28.812 376.19c39.55 17.23 81.422 18.105 123.437 18a957 957 0 0 0 6.594-34.22c-32.102 1.678-64.094 2.52-94.313-9.124c-2.33-66.88 6.917-121.622 28-187.03c27.318 6.5 55.01 8.61 83.25 7.467c-.07-11.715-.387-22.556-1.03-32.31c-37.168-1.726-73.593-8.642-109.53-19zm148 2.97c-6.57 3.29-13.37 5.82-20.19 7.406c3.092 33.456 1.947 78.392-2.186 127.094c-4.777 56.28-13.866 116.5-26.438 166.718H434.25c-9.932-52.565-18.812-111.61-23.594-166.72c-3.87-44.618-5.233-86.115-2.03-119.717c-10.777-1.282-22.047-5.642-32.938-13.22c-7.498 5.988-16.954 10.145-27.25 10.75c-7.46 16.247-23.42 28.125-42.688 28.125c-19.644 0-36.84-11.86-44.344-28.938c-8.26 1.885-15.993 2.507-23.72 1c-8.57-1.67-16.468-6.014-24.467-12.5zm-78.376 319.906L116.22 491.25h358.686l-21.72-48.406h-318.34z"/>',"barrel-leak":'<path fill="currentColor" d="M151 28c-34.4 0-65.6 5.33-87.35 13.49c-10.88 4.08-19.36 8.9-24.62 13.56S32 63.62 32 67s1.77 7.29 7.03 11.95s13.74 9.48 24.62 13.56C85.4 100.7 116.6 106 151 106s65.6-5.3 87.3-13.49c10.9-4.08 19.4-8.9 24.7-13.56c5.2-4.66 7-8.57 7-11.95s-1.8-7.29-7-11.95c-5.3-4.66-13.8-9.48-24.7-13.56C216.6 33.33 185.4 28 151 28m65 28a24 8 0 0 1 24 8a24 8 0 0 1-24 8a24 8 0 0 1-24-8a24 8 0 0 1 24-8M32 96.35V179c0 2 1.23 4.6 6.87 8.2c5.63 3.6 14.88 7.2 26.31 10.1C88.04 203 119.6 206 151 206s63-3 85.8-8.7c11.4-2.9 20.7-6.5 26.3-10.1c5.7-3.6 6.9-6.2 6.9-8.2V96.35c-7 5.05-15.5 9.35-25.3 13.05c-24.6 9.2-57.4 14.6-93.7 14.6s-69.1-5.4-93.67-14.6c-9.84-3.7-18.37-8-25.33-13.05M288 107v244.1l39.8 9.1c-3.4-7.9-5.8-17.1-7.2-27.5c-3.5-26.1-1.5-59.3 6.6-94.7c8-35.4 20.5-66.1 35-88.1c5.8-8.8 11.9-16.1 18.3-21.8zm140.2 77.9c-56 7.6-114.1 108.3-74.4 180.8c.9.5 1.7.8 2.6 1c3.3.8 7.5-.1 13.1-4.2c5.8-4.1 12.4-11.3 18.8-21c12.8-19.4 24.9-48.6 32.5-82.2c6.2-27.3 8.5-53.3 7.4-74.4M32 204v84c0 2 1.23 4.6 6.87 8.2c5.63 3.6 14.88 7.2 26.31 10.1C88.04 312 119.6 315 151 315s63-3 85.8-8.7c11.4-2.9 20.7-6.5 26.3-10.1c5.7-3.6 6.9-6.2 6.9-8.2v-84c-7.9 4.6-17.6 7.9-28.8 10.7C216 221 183.6 224 151 224s-65.04-3-90.18-9.3C49.64 211.9 39.91 208.5 32 204m0 109v58c0 5 2.2 9.3 7.86 14.2c5.66 4.8 14.7 9.5 25.99 13.3C88.42 406 119.8 410 151 410s62.6-4 85.2-11.5c11.2-3.8 20.3-8.5 25.9-13.3c5.7-4.9 7.9-9.2 7.9-14.2v-58c-7.9 4.6-17.6 7.9-28.8 10.7C216 330 183.6 333 151 333s-65.04-3-90.18-9.3C49.64 320.9 39.91 317.5 32 313m378.5 54.9c-.7 0-1.5 0-2.2.1c-19.5 1.5-6.5 45.2-24.3 53.2c-15.3 7-31.5-16.6-48.2-14.5c-27.9 3.5-78.1 15.8-72.3 43.3c8 37.7 76.7 8.1 114.8 14c36 5.6 87.2 50.9 107.4 20.5c25.4-38.2-29.1-117.7-75.2-116.6m-181.9 91.3c-5.1 0-9.4 2.1-12 6.4c-4.7 7.7 6.2 19.1 14.3 23c9.4 4.5 35.6 5.8 31.1-3.6c-7.8-16.4-22.3-26-33.4-25.8"/>',"paper-bag-open":'<path fill="currentColor" d="M224 60.04L113 74.4l25.6 1.78l85.7-4.91l104.2 6.45l10.6-2.89l42.7-1.4zM92.14 81.84L98.8 352.2L271.9 378l-172.48-5.9l-7.35 66.7l201.73 30.7l10.6-95.3l-7-279.51l-74.3-5.08c-.9 37.49-55.9 34.19-55.4-3.29zm317.96 2.48l-49 1.84l2.7 270.94l43.4 68.7l-6.6-65.5zm-65.8 2.84l-24.2 7.53L322 371.9l-11.2 81.8l36.7-96.6zm13 290.34l-34 88l76.5-24.3z"/>',"archery-target":'<path fill="currentColor" d="m226.063 24.22l-9.782 32.624c12.992-2.652 26.423-4.032 40.19-4.032c10.475 0 20.766.82 30.81 2.376l-9.405-30.97h-51.813zm30.406 48.843c-99.627 0-180.19 80.53-180.19 180.156c0 99.624 80.563 180.155 180.19 180.155c99.624 0 180.155-80.53 180.155-180.156S356.094 73.061 256.468 73.061zm0 41.687c76.482 0 138.467 61.985 138.467 138.47c0 76.482-61.985 138.5-138.468 138.5c-76.485 0-138.5-62.018-138.5-138.5c0-76.485 62.015-138.47 138.5-138.47zm-.033 38.938c-54.96 0-99.53 44.54-99.53 99.5s44.57 99.5 99.53 99.5s99.5-44.54 99.5-99.5s-44.54-99.5-99.5-99.5m.032 39.687c33.052 0 59.842 26.79 59.842 59.844c0 33.052-26.79 59.843-59.843 59.843c-33.055 0-59.845-26.79-59.845-59.844s26.79-59.845 59.844-59.845zm0 30.906c-15.993 0-28.97 12.947-28.97 28.94c0 15.99 12.977 28.968 28.97 28.968c15.99 0 28.936-12.977 28.936-28.97c0-15.99-12.945-28.937-28.937-28.937zM114.905 395l-27.844 92.875h46.876l20.28-62.313A201.8 201.8 0 0 1 114.905 395m277.188 5.688a201.3 201.3 0 0 1-39.72 28.468l19.25 58.72h46.907zm-165.03 50.78v36.407h52.092v-35.53a202 202 0 0 1-22.687 1.28c-9.99 0-19.81-.74-29.408-2.156z"/>',"rolling-dices":'<path fill="currentColor" d="M138.798 35.342L28.73 114.268l95.777 29.095l111.305-87.09zm112.986 31.082l-118.047 89.96l51.07 131.102l8.534-7.455l4.23-15.708a18.338 13.102 76.863 0 1-9.08-20.45a18.338 13.102 76.863 0 1 10.997-13.727a18.338 13.102 76.863 0 1 3.62.53a18.338 13.102 76.863 0 1 3.113 1.544l7.94-29.48a9 9 0 0 1 .353-1.04l.058-.128a9 9 0 0 1 .32-.685l.09-.153a9 9 0 0 1 .37-.625a9 9 0 0 1 .534-.723l.066-.074a9 9 0 0 1 .54-.594a9 9 0 0 1 .65-.593l.004-.002a9 9 0 0 1 .46-.342a9 9 0 0 1 .266-.197a9 9 0 0 1 .502-.3a9 9 0 0 1 .27-.157a9 9 0 0 1 .44-.208a9 9 0 0 1 .38-.178a9 9 0 0 1 .437-.152a9 9 0 0 1 .41-.143a9 9 0 0 1 .404-.1a9 9 0 0 1 .47-.114a9 9 0 0 1 .51-.07a9 9 0 0 1 .37-.05h.01l.01-.003l33.624-2.873a18.338 13.102 76.863 0 1 10.326-9.777a18.338 13.102 76.863 0 1 3.622.53a18.338 13.102 76.863 0 1 8.527 7.327l13.043-1.113L251.785 66.42zM137.25 74.03a9.8 19.77 77.916 0 1 12.798 8.734a9.8 19.77 77.916 0 1-21.938 11.998a9.8 19.77 77.916 0 1-16.57-8.602a9.8 19.77 77.916 0 1 21.938-12a9.8 19.77 77.916 0 1 3.77-.13zm100.228 23.517a18.338 13.102 76.863 0 1 .002 0a18.338 13.102 76.863 0 1 3.62.53a18.338 13.102 76.863 0 1 12.112 21.94a18.338 13.102 76.863 0 1-14.617 13.196a18.338 13.102 76.863 0 1-12.114-21.94a18.338 13.102 76.863 0 1 10.998-13.726zM24.22 131.71l46.992 114.124l94.236 40.38l-45.988-125.57l-95.24-28.935zm147.886 17.43a18.338 13.102 76.863 0 1 3.622.528a18.338 13.102 76.863 0 1 12.11 21.94a18.338 13.102 76.863 0 1-14.616 13.197a18.338 13.102 76.863 0 1-12.112-21.94a18.338 13.102 76.863 0 1 10.996-13.726zm-75.123 13.016a19.454 9.134 59.254 0 1 16.955 15.078a19.454 9.134 59.254 0 1-.425 19.485A19.454 9.134 59.254 0 1 95.6 181.78a19.454 9.134 59.254 0 1 .424-19.48a19.454 9.134 59.254 0 1 .96-.144zm263.393 40.21l-112.102 9.577l113.762 79.926l113.598-16.956l-115.258-72.55zM70.82 212.022A19.454 9.134 59.254 0 1 87.777 227.1a19.454 9.134 59.254 0 1-.425 19.484a19.454 9.134 59.254 0 1-17.913-14.938a19.454 9.134 59.254 0 1 .425-19.482a19.454 9.134 59.254 0 1 .96-.14zm157.378 7.813L186.66 374.023l115.616 99.454l47.147-168.47l-121.225-85.17zm126.987 11.168a21.76 8.898 15.267 0 1 19.693 4.783a21.76 8.898 15.267 0 1 7.607 14.244a21.76 8.898 15.267 0 1-28.886-3.182a21.76 8.898 15.267 0 1-7.61-14.244a21.76 8.898 15.267 0 1 9.195-1.6zM487.78 291.3L366.9 309.343l-46.823 167.316l116.297-31.77zm-181.808 10.8a25.834 15.573 84.277 0 1 4.238.943a25.834 15.573 84.277 0 1 12.873 31.72a25.834 15.573 84.277 0 1-18.105 17.893a25.834 15.573 84.277 0 1-12.874-31.72a25.834 15.573 84.277 0 1 13.868-18.836m154.086 11.636a13.237 21.96 28.62 0 1 7.673 4.13a13.237 21.96 28.62 0 1-6.176 28.435a13.237 21.96 28.62 0 1-21.287 3.878a13.237 21.96 28.62 0 1 6.175-28.434a13.237 21.96 28.62 0 1 13.616-8.008zM391.362 324.4a13.237 21.96 28.62 0 1 7.672 4.13a13.237 21.96 28.62 0 1-6.176 28.435a13.237 21.96 28.62 0 1-21.287 3.877a13.237 21.96 28.62 0 1 6.177-28.434a13.237 21.96 28.62 0 1 13.615-8.008zm-173.996 13.305a25.834 15.573 84.277 0 1 4.24.945a25.834 15.573 84.277 0 1 12.872 31.72a25.834 15.573 84.277 0 1-18.106 17.894a25.834 15.573 84.277 0 1-12.873-31.72a25.834 15.573 84.277 0 1 13.866-18.84zm212.278 60.87a13.237 21.96 28.62 0 1 7.67 4.13a13.237 21.96 28.62 0 1-6.174 28.434a13.237 21.96 28.62 0 1-21.287 3.876a13.237 21.96 28.62 0 1 6.175-28.434a13.237 21.96 28.62 0 1 13.616-8.008zm-70.332 19.488a13.237 21.96 28.62 0 1 7.67 4.132a13.237 21.96 28.62 0 1-6.174 28.434a13.237 21.96 28.62 0 1-21.287 3.874a13.237 21.96 28.62 0 1 6.176-28.434a13.237 21.96 28.62 0 1 13.616-8.007z"/>',clover:'<path fill="currentColor" d="M256 16c-24 0-72 24-72 48s48 24 72 96c24-72 72-72 72-96s-48-48-72-48M64 184c-24 0-48 48-48 72s24 72 48 72s24-48 96-72c-72-24-72-72-96-72m384 0c-24 0-24 48-96 72c72 24 72 72 96 72s48-48 48-72s-24-72-48-72m-189.906.03A72 72 0 0 0 184 256a72 72 0 0 0 144 0a72 72 0 0 0-69.906-71.97M256 352c-24 72-72 72-72 96s48 48 72 48s72-24 72-48s-48-24-72-96"/>',"battle-tank":'<path fill="currentColor" d="m213.3 91.24l-67.2 24.26v65.7l67.2-24.2zm250.4 8.7L279.4 154.8h-1.3c0 1 0 3.3 1.2 6.3c1.2 3.4 3.5 7.1 6 9.5c2.1 2.1 3.9 2.8 5.2 3.1L470.7 120zm-232 16.86v53l-48.2 17.4l-11.4 24.7h178.3l-8.1-33.8l-49.6 14.7h-1.4c-7.9 0-14.5-3.9-19.3-8.6s-8.4-10.5-10.6-16.6c-2.3-6-3.5-12.4-1.3-19.1c1.9-6.2 8.6-11.6 15.9-12.5l52.4-15.6l-1-3.6zm-136.33 114l-10.71 38h92.64l-5.4 57.1h168l-5.3-57.1h83.8l-10.6-38zm-46.56 56.9l-25.83 76.2H149.3l7.1-76.2zm306.69 0l7.1 76.2H489l-26-76.2zm-184.3 57.1l3 38.1h162.3l2.9-38.1zM61 382.8l10.79 38h86.31l-3-38zm294.6 0l-2.9 38h86.2l10.7-38z"/>',"crowned-skull":'<path fill="currentColor" d="m92.406 13.02l-.164 156.353c3.064.507 6.208 1.38 9.39 2.627c36.496 14.306 74.214 22.435 111.864 25.473l43.402-60.416l42.317 58.906c36.808-4.127 72.566-12.502 105.967-24.09c3.754-1.302 7.368-2.18 10.818-2.6l1.523-156.252l-75.82 95.552l-34.084-95.55l-53.724 103.74l-53.722-103.74l-35.442 95.55l-72.32-95.55h-.006zm164.492 156.07l-28.636 39.86l28.634 39.86l28.637-39.86zM86.762 187.55c-2.173-.08-3.84.274-5.012.762c-2.345.977-3.173 2.19-3.496 4.196c-.645 4.01 2.825 14.35 23.03 21.36c41.7 14.468 84.262 23.748 126.778 26.833l-17.75-24.704c-38.773-3.285-77.69-11.775-115.5-26.596c-3.197-1.253-5.877-1.77-8.05-1.85zm333.275.19c-2.156.052-5.048.512-8.728 1.79c-33.582 11.65-69.487 20.215-106.523 24.646l-19.264 26.818c40.427-2.602 80.433-11.287 119.22-26.96c15.913-6.43 21.46-17.81 21.36-22.362c-.052-2.276-.278-2.566-1.753-3.274c-.738-.353-2.157-.71-4.313-.658zm-18.117 47.438c-42.5 15.87-86.26 23.856-130.262 25.117l-14.76 20.547l-14.878-20.71c-44.985-1.745-89.98-10.23-133.905-24.306c-12.78 28.51-18.94 61.14-19.603 93.44c37.52 17.497 62.135 39.817 75.556 64.63C177 417.8 179.282 443.62 174.184 467.98c7.72 5.007 16.126 9.144 24.98 12.432l5.557-47.89l18.563 2.154l-5.935 51.156c9.57 2.21 19.443 3.53 29.377 3.982v-54.67h18.69v54.49c9.903-.638 19.705-2.128 29.155-4.484l-5.857-50.474l18.564-2.155l5.436 46.852c8.747-3.422 17.004-7.643 24.506-12.69c-5.758-24.413-3.77-49.666 9.01-72.988c13.28-24.234 37.718-46 74.803-64.29c-.62-33.526-6.687-66.122-19.113-94.23zm-266.733 47.006c34.602.23 68.407 12.236 101.358 36.867c-46.604 33.147-129.794 34.372-108.29-36.755q3.472-.135 6.933-.11zm242.825 0q3.46-.023 6.93.11c21.506 71.128-61.684 69.903-108.288 36.757c32.95-24.63 66.756-36.637 101.358-36.866zM255.164 332.14c11.77 21.725 19.193 43.452 25.367 65.178h-50.737c4.57-21.726 13.77-43.45 25.37-65.18z"/>',shop:'<path fill="currentColor" d="M256.18 21c-23.242 0-46.577 3.01-63.186 8.54c-8.304 2.763-14.868 6.196-18.808 9.558c-3.94 3.36-5.167 5.956-5.186 8.96L168.943 57H41v14h430V57H342.967l.033-9.033c.01-3.002-1.17-5.55-5.057-8.895s-10.407-6.773-18.677-9.535C302.724 24.014 279.42 21 256.18 21M38.277 89l-10.443 94h80.9l20.243-86.36L122.81 183h81.07l17.114-86.68l-3.096 86.68h75.75l-4.634-86.518L307.694 183h81.497l-6.167-86.36L403.266 183h80.9l-10.443-94zM25.834 201l-.51 4.588C39.822 226.445 52.968 235 64 235c11.32 0 24.852-8.89 39.8-30.96l.714-3.04zm95.687 0l-.32 4.498C135.753 226.495 148.935 235 160 235c11.293 0 24.788-8.85 39.693-30.803l.63-3.197zm95.736 0l-.156 4.352C231.69 226.455 244.908 235 256 235c11.08 0 24.28-8.525 38.85-29.576l-.237-4.424h-77.357zm94.324 0l.674 3.12c15 22.192 28.503 31.044 39.773 31.013c11.03-.03 24.212-8.62 38.772-29.637l-.32-4.496zm95.906 0l.713 3.04C423.147 226.11 436.68 235 448 235c11.032 0 24.178-8.555 38.676-29.412l-.51-4.588h-78.68zM112 223.31C97.313 242.11 81.492 253 64 253c-13.972 0-26.884-6.906-39-19.264V487h318V279h114v208h30V233.736C474.884 246.094 461.972 253 448 253c-17.49 0-33.31-10.888-47.996-29.684c-14.664 18.808-30.432 29.77-47.926 29.817c-17.508.048-33.352-10.87-48.092-29.807C289.303 242.116 273.486 253 256 253c-17.492 0-33.313-10.89-48-29.69c-14.687 18.8-30.508 29.69-48 29.69s-33.313-10.89-48-29.69M55 279h258v178H55zm18 18v142h222V297zm288 0v71.064l78 .573V297zM88 312h128c-108.235 8-116.31 24-128 113.11zm273 74.066v13.998l78 .573v-14.002zm0 32V487h78v-68.365z"/>',uncertainty:'<path fill="currentColor" d="M257.78 19.438c-127.92.016-231.75 103.855-231.75 231.78c0 55.734 19.71 106.776 52.532 146.72L57.75 434.094h132.406l-66.312-114.72l-22.375 39c-20.9-30.478-33.064-67.442-33.064-107.155c0-104.523 84.854-189.376 189.375-189.376c104.523 0 189.408 84.853 189.408 189.375c0 39.108-11.68 75.664-32 105.874l-21.875-37.72L327 434.095h132.406l-21.594-37.47c32.225-39.78 51.75-90.253 51.75-145.405c0-127.927-103.827-231.766-231.75-231.782h-.03zm-.655 75.468c-49.528-.047-110.474 29.232-128.406 104.938l60.75 14.312c26.965-76.242 90.87-70.824 113.31-28.625c26.775 50.346-89.687 107.283-84.124 190.407h77.688c6.49-98.144 118.973-123.49 59.562-229.53C337.963 114.38 301 96.572 261.876 95.03V95a125 125 0 0 0-4.75-.094zM258.5 395.97a48.45 48.45 0 0 0-48.594 48.592a48.45 48.45 0 0 0 48.594 48.594a48.45 48.45 0 0 0 48.594-48.594a48.45 48.45 0 0 0-48.594-48.593z"/>',"mechanic-garage":'<path fill="currentColor" d="M426.24 30c-13.635.02-38.617 9.837-47.707 20H68.24c-32 0-32 64 0 64h310.301c9.088 10.16 34.067 19.978 47.7 20c17.123-.025 32.937-13.17 41.5-28h-39.5l-22-24l22-24h39.519c-8.565-14.835-24.39-27.982-41.52-28m-342 36c8.837 0 16 7.163 16 16s-7.163 16-16 16s-16-7.163-16-16s7.164-16 16-16m75.77 117c-8 0-13.83 4.038-20.166 8.813c-6.336 4.774-12.98 10.944-20.041 17.67c-13.752 13.096-29.103 28.29-43.608 38.218l45.407 1.135c11.17-20.948 18.277-40.386 38.408-47.836h71v50.572l18 .45V201h23c11.5 0 30.948 10.484 50.377 26.027c10.483 8.387 21.064 18.01 31.117 27.608l49.611 1.24l49.729-58.018l-13.668-11.714l-59.237 69.109c-13.952-13.825-29.952-29.196-46.306-42.28C313.06 196.517 292.51 183 272.01 183zM47.986 265.004c-4.995.008-11.034 2.78-15.613 7.36C27.787 276.948 25.01 283 25.01 288c0 13 7.276 32.26 16.633 47.23c4.355 6.97 9.123 13.056 13.38 17.313c-.001-.182-.013-.36-.013-.543c0-31.374 25.626-57 57-57s57 25.626 57 57c0 2.37-.163 4.704-.447 7h190.894a57 57 0 0 1-.447-7c0-31.374 25.626-57 57-57s57 25.626 57 57c0 2.37-.163 4.704-.447 7h9.392l5.035-45.326c-.106-12.823-6.276-21.985-14.603-28.647c-8.4-6.72-19.377-10.027-24.377-10.027h-.114zM112.01 313c-21.646 0-39 17.354-39 39s17.354 39 39 39c21.645 0 39-17.354 39-39s-17.355-39-39-39m304 0c-21.646 0-39 17.354-39 39s17.354 39 39 39c21.645 0 39-17.354 39-39s-17.355-39-39-39m-215 64v14h110v-14zm48 32v46h14v-46zm-35.438 64l-7 14h98.875l-7-14z"/>',"daemon-skull":'<path fill="currentColor" d="M142.026 16.89C94.242 38.888 62.71 74.257 62.71 113.927c0 26.11 13.42 50.288 36.22 70.04c-11.664 25.398-18.99 53.91-20.81 84.212c17.194.562 33.53 4.205 48.192 11.7c41.566 21.25 61.083 66.944 57.787 121.093a287 287 0 0 0 23.122 4.58c.894-16.76.83-33.468-.496-50.122l18.63-1.485c1.438 18.035 1.466 36.014.458 53.938c8.022.76 16.14 1.21 24.322 1.382V353.03h18.687v56.13c7.83-.25 15.693-.755 23.565-1.514c-.995-17.845-.96-35.745.47-53.7l18.63 1.485c-1.323 16.597-1.39 33.247-.504 49.95c7.307-1.07 14.6-2.355 21.863-3.843c-3.467-54.395 16.04-100.333 57.748-121.656c14.66-7.497 30.998-11.142 48.19-11.702c-1.843-30.716-9.343-59.594-21.284-85.252c22.08-19.56 35.044-43.346 35.044-69c0-39.67-31.532-75.04-79.316-97.035C386.283 33.46 394.32 53.31 394.32 74.27c0 42.688-31.51 79.614-77.026 97.146l-6.14-14.3c11.148-4.44 21.233-10.197 29.876-16.964c10.1-7.905 18.202-17.087 23.91-27.154c-29.85-25.333-66.642-40.283-106.488-40.283c-40.34 0-77.554 15.314-107.6 41.223c5.674 9.7 13.588 18.555 23.372 26.214c9.67 7.57 21.145 13.877 33.894 18.49l-6.125 14.264c-47.677-16.863-81.06-54.696-81.06-98.636c0-20.96 8.038-40.81 21.093-57.377zm10.286 183.128c.054-.004.1.004.127.037c18.414 23.35 51.93 39.697 91.086 43.162c-5.892 19.698-26.99 34.53-52.67 34.53c-30.21 0-55.148-20.584-55.148-45.517c.002-12.465 6.205-23.997 16.11-32.173c.083.094.33-.027.494-.04zm211.668.002c.053-.003.1.006.138.04c9.907 8.175 16.112 19.707 16.112 32.173c0 24.93-24.937 45.515-55.15 45.515c-25.68 0-46.776-14.83-52.67-34.53c39.156-3.466 72.673-19.813 91.087-43.16c.112.085.322-.03.483-.038M258.4 244.174c5.625 27.42 13.928 54.84 32.91 82.26c-20.274 5.432-44.818 5.627-65.82 0c17.968-27.42 26.834-54.84 32.91-82.26m-76.31 175.54c-2.34 15.4-6.413 31.3-12.25 47.372a169 169 0 0 0 27.663 14.637c3.627-19.225 6.537-38.376 8.33-57.455a309 309 0 0 1-23.744-4.553zm152.802.48a409 409 0 0 1-22.526 3.888c1.777 18.972 4.655 38.015 8.248 57.13a169 169 0 0 0 26.452-14.126c-5.776-15.906-9.824-31.644-12.174-46.893zm-41.094 6.115c-8.335.8-16.668 1.323-24.975 1.58v65.694a158 158 0 0 0 33.973-6.01c-3.898-20.343-7.058-40.766-8.998-61.265zm-69.402.237c-1.953 20.54-5.13 41.002-9.043 61.385a158 158 0 0 0 34.783 5.773v-65.713a349 349 0 0 1-25.74-1.445"/>',"ping-pong-bat":'<path fill="currentColor" d="M323.438 21.28c-1.136-.002-2.276.004-3.407.032c-5.167.13-10.286.566-15.342 1.313c-40.45 5.973-78.013 31.68-108.5 65.5c-30.488 33.82-53.72 75.57-65.688 111.563c-5.985 17.996-9.117 34.56-9.22 47.593c-.1 13.034 2.973 21.942 7.282 26.25L238.438 383.44c4.31 4.31 13.25 7.383 26.282 7.28c11.386-.088 25.464-2.49 40.842-7.093c1.27-18.692 9.452-36.646 22.875-49.906c14.647-14.47 34.892-22.75 55.563-22.75c12.415 0 24.67 3.01 35.656 8.53a289 289 0 0 0 4.188-3.688c33.82-30.487 59.558-68.05 65.53-108.5c5.974-40.45-6.884-84.572-53.5-131.187C396.362 36.61 358.65 21.37 323.438 21.28M135.375 305.814c.336 28.81-13.204 52.198-32.063 71.75c-23.56 24.425-54.908 45.003-80.78 69.843c5.21 17.185 8.287 25.638 12.374 29.78c4.09 4.146 12.346 7.215 29.594 12.283c24.656-25.833 44.44-57.94 68.5-82c12.625-12.627 26.7-23.098 43.594-28.408c8.804-2.766 18.313-3.977 28.5-3.53l-69.72-69.72zM384 328.969c-15.79 0-31.774 6.565-42.906 17.56c-11.132 10.998-17.724 26.717-17.72 42.22c.006 15.497 6.59 31.23 17.72 42.22c11.13 10.988 27.12 17.53 42.906 17.53s31.775-6.542 42.906-17.53c11.13-10.99 17.714-26.723 17.72-42.22c.004-15.503-6.588-31.222-17.72-42.22c-11.132-10.995-27.115-17.56-42.906-17.56"/>',speaker:'<path fill="currentColor" d="m275.5 96l-96 96h-96v128h96l96 96zm51.46 27.668l-4.66 17.387c52.066 13.95 88.2 61.04 88.2 114.945s-36.134 100.994-88.2 114.945l4.66 17.387C386.81 372.295 428.5 317.962 428.5 256c0-61.963-41.69-116.295-101.54-132.332m-12.425 46.365l-4.658 17.387C340.96 195.748 362.5 223.822 362.5 256s-21.54 60.252-52.623 68.58l4.658 17.387C353.402 331.552 380.5 296.237 380.5 256s-27.098-75.552-65.965-85.967m-12.424 46.363l-4.657 17.387C307.55 236.49 314.5 245.547 314.5 256s-6.95 19.51-17.047 22.217l4.658 17.387c17.884-4.792 30.39-21.09 30.39-39.604s-12.506-34.812-30.39-39.604"/>',medal:'<path fill="currentColor" d="M140.5 19.156V192.28l21.813 28.532h15.53V19.156zm56.03 0v201.656h122.064V19.156zm140.75 0v201.656h12.345l22.094-28.53V19.155zM173.94 239.5v18.125h164.09V239.5zm30.78 36.813l8.032 10.53c-25.262 12.014-45.128 33.46-55.094 59.813l65.03 47.47l5.47 3.968l-2.094 6.437l-17.312 53.69l45.656-33.064l5.5-3.97l5.47 3.97l62.468 45.22c24.872-19.957 40.78-50.6 40.78-85.063c0-6.494-.573-12.854-1.655-19.032l-58.845 42.94l-11-15.095L361.688 347c-10.683-28.55-32.932-51.392-61.125-62.78l6.125-7.908h-38.813l-25.5 78l-17.75-5.812l23.594-72.188h-43.5zm-52.374 89.625a110 110 0 0 0-1.72 19.375c0 32.163 13.84 61.008 35.907 80.937l19.69-61.03l-53.876-39.283zm107.562 78.343l-51.53 37.314c15.266 8.124 32.707 12.72 51.25 12.72c18.673-.002 36.218-4.676 51.562-12.908l-51.282-37.125z"/>',token:'<path fill="currentColor" d="M256 117c-65.2 0-124.2 11.6-166.13 29.7c-20.95 9.1-37.57 19.8-48.57 31.1S25 200.4 25 212s5.3 22.9 16.3 34.2s27.62 22 48.57 31.1C131.8 295.4 190.8 307 256 307s124.2-11.6 166.1-29.7c21-9.1 37.6-19.8 48.6-31.1S487 223.6 487 212s-5.3-22.9-16.3-34.2s-27.6-22-48.6-31.1C380.2 128.6 321.2 117 256 117M25 255.1v50.2c0 6.3 5.3 17.6 16.3 28.9s27.62 22 48.57 31.1C131.8 383.4 190.8 395 256 395s124.2-11.6 166.1-29.7c21-9.1 37.6-19.8 48.6-31.1s16.3-22.6 16.3-28.9v-50.2c-1.1 1.3-2.2 2.5-3.4 3.7c-13.3 13.6-31.8 25.3-54.3 35c-45 19.5-106 31.2-173.3 31.2s-128.3-11.7-173.28-31.2c-22.49-9.7-41.01-21.4-54.3-35c-1.19-1.2-2.32-2.5-3.42-3.7"/>',"fire-dash":'<path fill="currentColor" d="M273.857 21.904c-24.193.012-51.198 5.552-81.1 17.467c143.7 12.608 150.35 129.263 84.032 132.814c-85.27 4.565-53.232-57.217-133.34-103.03C200.445 201.48 94.44 190.33 21.054 59.23c12.805 85.755 24.28 116.942 78.26 153.596C261.996 323.294 94.618 347.8 36.82 245.53c14.568 93.454 68.364 132.803 131.707 139.93c-42.753 24.49-99.452 32.49-143.01 25.556c51.025 42.317 131.606 40.94 193.515 8.576c-37.137 36.123-97.446 70.644-116.803 74.728H276.36C517 405.563 530.305 232.45 454.827 124.492c-2.433 26.21-10.08 49.507-25.545 70.23c-18.48-102.394-69.02-172.86-155.426-172.818zm2.82 184.666l141.384 52.155c.286-3.207.86-6.495 1.747-9.807c5.62-20.973 21.605-34.913 35.705-31.135s20.973 23.842 15.353 44.815c-5.62 20.974-21.603 34.914-35.703 31.136a18 18 0 0 1-2.113-.72l-60.58 49.394l70.637 19.584l-140.023 84.71l65.848-68.866l-31.32-7.006l-150.335 122.58l158.06-196.89l-137.39-41.137l137.006 5.654l-68.275-54.467z"/>',"armoured-shell":'<path fill="currentColor" d="m157.78 69.53l-8.905 99.97c-14.96 2.794-28.435 6.714-40.656 12.094l-86-42.156l37.124 79.906c-10.847 13.674-20.203 30.584-28.47 51.5c-34.747 87.928 181.057 154.78 224.19 154.78c42.057 0 266.232-76.327 224.186-154.78c-9.132-17.04-18.732-31.634-29.28-44.063l40.53-87.343l-93.906 46.032c-9.932-4.695-20.66-8.54-32.344-11.657L354.937 69.53l-63.25 94.126c-11.52-.58-23.682-.875-36.625-.875c-12.02 0-23.45.1-34.343.376zm99.47 208.19c79.562 0 125.046 4.568 148.47 13.03c11.71 4.23 17.554 8.966 20.936 14.25s4.72 11.997 4.72 21.406c0 4.654-6.346 14.092-19.938 23.688c-13.593 9.595-32.873 19.247-53.282 27.625s-42 15.545-60.406 20.56c-18.405 5.017-34.218 7.783-40.5 7.783c-7.84 0-24.075-2.773-42.688-7.782c-18.612-5.008-40.024-12.164-60.093-20.53s-38.848-18.025-52.032-27.594c-13.185-9.57-19.344-18.904-19.344-23.75c0-9.457 1.294-16.203 4.594-21.47c3.3-5.264 9.008-9.994 20.624-14.217c23.234-8.447 68.738-13 148.938-13zm-62.656 39.217c-16.83 0-30.5 6.806-30.5 15.22c0 8.412 13.67 15.25 30.5 15.25s30.47-6.835 30.47-15.25s-13.64-15.22-30.47-15.22m120.937 0c-16.83 0-30.5 6.806-30.5 15.22c0 8.412 13.67 15.25 30.5 15.25c16.832 0 30.47-6.835 30.47-15.25s-13.638-15.22-30.47-15.22"/>',turret:'<path fill="currentColor" d="M130.72 61C106 61.11 106 62.875 106 91H76l-15 30v60l15 30h30c0 30 0 30 30 30h120c30 0 30 0 30-30h15l15-30h180v-60H316l-15-30h-15c0-30 0-30-30-30H136c-1.875 0-3.633-.007-5.28 0M166 271a15 15 0 0 0-15 15v45a15 15 0 0 0 15 15h60a15 15 0 0 0 15-15v-45a15 15 0 0 0-15-15zm-15 105c-30 0-45 30-45 30c-15 0-30 0-30 15l-60 15v15h360v-15l-60-15c0-15-15-15-30-15c0 0-15-30-45-30z"/>',"base-dome":'<path fill="currentColor" d="m408.7 31l-15.4 414h45.4L423.3 31zm-51 32l23 23l-23 23h30.1l1.7-46zm84.8 0l1.7 46h30.1l-23-23l23-23zm-56.6 95c-19 27-44.3 42.7-74.3 52.1c-39.7 12.5-87.8 13.2-137.8 11.4c24.6 1.8 45.6 8.4 63 18.3c28.1-1.2 55.2-4.6 80.2-12.5c25.5-8 48.6-21 67.9-40.5zm-252.7 83.1c-30.9 5-53.17 18.7-69.5 36.9h44.8c6.4-13.6 14.6-26.1 24.7-36.9m53.6 0c10.1 10.8 18.3 23.3 24.7 36.9h44.8c-16.3-18.2-38.6-31.9-69.5-36.9m-26.8.1c-12.8 9.7-23.1 22.3-31.1 36.8h62.2c-8-14.5-18.3-27.1-31.1-36.8M50.2 296c-7.2 11.5-12.64 24.1-16.58 37h58.02c2.23-12.8 5.34-25.2 9.46-37zm70.3 0c-4.5 11.6-8 24-10.5 37h100c-2.5-13-6-25.4-10.5-37zm98.4 0c4.1 11.8 7.2 24.2 9.5 37h58c-3.9-12.9-9.4-25.5-16.6-37zM29.06 351c-2.08 10.3-3.31 20.4-3.77 30h61.83c.23-10 .86-20.1 1.97-30zm78.14 0c-1.1 9.8-1.8 19.9-2.1 30h109.8c-.3-10.1-1-20.2-2.1-30zm123.7 0c1.1 9.9 1.7 20 2 30h61.8c-.5-9.6-1.7-19.7-3.8-30zM25 399v46h103v18H25v30h174v-80h66v80h30v-94zm192 32v62h30v-62zm160 32v30h78v-30z"/>',"checked-shield":'<path fill="currentColor" d="M48.906 19.656v10.782c0 103.173 10.53 206.07 41.313 289.53c30.78 83.463 82.763 148.094 164.53 170.563l2.188.626l2.25-.5c89.686-19.12 142.322-84.028 171.187-168.344S465.78 133.657 465.78 30.438v-10.78l-10.655 1.53C323.26 39.954 191.452 40 59.595 21.188l-10.69-1.53zM67.75 41.03c63.242 8.536 126.495 12.792 189.75 12.782v184.532h174.78c-4.905 27.572-11.31 53.747-19.592 77.937c-27.348 79.884-73.757 137.33-155.157 155.564c-.008-.003-.02.003-.03 0v-233.5H86.53c-12.87-60.99-18.277-128.81-18.78-197.313z"/>'};var he=s=>document.querySelector(s),ss=he("#screen"),Wr=he("#hud"),Cs=he("#modal"),Rs=s=>String(s).replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),nn=s=>`<svg class="i" viewBox="0 0 512 512" aria-hidden="true">${Sd[s]||""}</svg>`,wd=(s,t,e,i)=>{s=Math.abs(Math.round(s));let n=s%10,r=s%100;return n===1&&r!==11?t:n>1&&n<5&&(r<12||r>14)?e:i},Z3={scout:"fire-dash",hammer:"base-dome",engineer:"turret",porcupine:"missile-swarm"},bc=s=>Hn[s]?"rr":Vn[s]?"rc":"r"+bi[s].r,je=(s,t)=>s&&(s.onclick=e=>{Re("ui"),t(e)}),js=(s,t,e=ss)=>e.querySelectorAll(s).forEach(i=>i.onclick=()=>t(i.dataset.v,i));function Ei(s,t="",e=!1){let i=document.createElement("div");if(i.className="toast"+(e?" big":""),i.textContent=s,t){let n=document.createElement("small");n.textContent=t,i.append(n)}for(he("#toasts").append(i),setTimeout(()=>i.remove(),2600);he("#toasts").children.length>3;)he("#toasts").firstChild.remove()}var Ks=s=>`<div class="build">${Object.keys(s).filter(t=>Tn(t)).sort((t,e)=>bc(e).localeCompare(bc(t))).map(t=>`<span class="chip ${bc(t)}" title="${Tn(t).n}: ${Tn(t).d}">${nn(Tn(t).i)}${s[t]>1?`<u>${s[t]}</u>`:""}</span>`).join("")}</div>`,yc=(s,t,e="",i=!1)=>`<button class="card ${bc(s)}" data-v="${s}" ${i?"disabled":""}><span class="pic">${nn(Tn(s).i)}</span><b>${Tn(s).n}</b><span class="d">${Tn(s).d}</span><span class="ft"><span>${Hn[s]?"\u0420\u0435\u043B\u0438\u043A\u0432\u0438\u044F":Vn[s]?"\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u0438\u0435":mu[bi[s].r]}${t[s]?` \xB7 \u0435\u0441\u0442\u044C ${t[s]}`:""}</span><span>${e}</span></span></button>`;function Td(s){Wr.hidden=!0;let t=s.save,e=Ii[t.tank],i=s.world,n=!!s.net,r=!s.guest,a=i?.ally,o=n&&s.net.up,l={hp:150,speed:11.5,dps:82},c=(f,d)=>`<span>${f}<i style="--w:${Math.round(d*100)}%"></i></span>`,h=document.activeElement?.id;ss.innerHTML=`<div class="menu"><h1>\u0411\u0430\u0448\u043D\u044E<br><span>\u0441\u043E\u0440\u0432\u0430\u043B\u043E</span></h1>
  <div class="panel">
    <label class="f">\u041F\u043E\u0437\u044B\u0432\u043D\u043E\u0439 <input type="text" id="nm" maxlength="14" autocomplete="off" spellcheck="false" value="${Rs(t.name)}"></label>
    <div class="tanks">${Object.keys(Ii).map(f=>`<button data-v="${f}" aria-pressed="${f===t.tank}">${Ii[f].name}<small>${t.open.includes(f)?Ii[f].abName:Ii[f].cost+" \u0436\u0435\u0442\u043E\u043D\u043E\u0432"}</small></button>`).join("")}</div>
    <div class="tdesc"><p>${e.txt}</p><p><b>${e.abName}.</b> ${e.ab}</p></div>
    <div class="stats">${c("\u041F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u044C",e.hp/l.hp)}${c("\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C",e.speed/l.speed)}${c("\u0423\u0440\u043E\u043D",e.dmg*e.rate*e.pellets*(e.boom?1.25:1)/l.dps)}</div>
  </div>
  <div class="panel">${n?J3(s,r,o,a):`<div class="row"><button class="btn main" id="mk">\u0418\u0433\u0440\u0430\u0442\u044C \u0441 \u043A\u0435\u043D\u0442\u043E\u043C</button><button class="btn" id="solo">\u041E\u0434\u043D\u043E\u043C\u0443</button><button class="btn" id="hang">\u0410\u043D\u0433\u0430\u0440: ${t.tokens} ${wd(t.tokens,"\u0436\u0435\u0442\u043E\u043D","\u0436\u0435\u0442\u043E\u043D\u0430","\u0436\u0435\u0442\u043E\u043D\u043E\u0432")}</button></div>${Ed(s)}`}</div>
  </div>`;let u=he("#nm");u.oninput=()=>{s.setName(u.value)},h==="nm"&&(u.focus(),u.setSelectionRange(99,99)),js(".tanks button",f=>{Re("ui"),s.pickTank(f)}),je(he("#mk"),()=>s.createRoom()),je(he("#solo"),()=>s.solo()),je(he("#hang"),()=>jh(s)),je(he("#hang2"),()=>jh(s)),je(he("#go"),()=>s.start()),je(he("#leave"),()=>s.leave()),je(he("#join"),()=>s.join()),je(he("#cp"),async()=>{try{await navigator.clipboard.writeText(s.link()),he("#cp").textContent="\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D\u043E"}catch{he("#ln").select()}}),ss.querySelectorAll(".heat button").forEach(f=>je(f,()=>s.setHeat(+f.dataset.v)))}function Ed(s){let t=s.save.maxHeat;return`<div class="row heat"><b>\u0416\u0430\u0440\u0430</b>${[0,1,2,3,4,5].map(e=>`<button data-v="${e}" aria-pressed="${s.save.heat===e}" ${e>t?"disabled":""}>${e}</button>`).join("")}<span class="note">${t<5?"\u0412\u044B\u0448\u0435 \u043E\u0442\u043A\u0440\u043E\u0435\u0442\u0441\u044F \u043F\u043E\u0441\u043B\u0435 \u043F\u043E\u0431\u0435\u0434\u044B":"\u0412\u0441\u0451 \u043E\u0442\u043A\u0440\u044B\u0442\u043E"}</span></div>`}function J3(s,t,e,i){if(s.guest&&!s.joined)return'<h3>\u0422\u0435\u0431\u044F \u0437\u043E\u0432\u0443\u0442 \u0432 \u0431\u043E\u0439</h3><p>\u0412\u043F\u0438\u0448\u0438 \u043F\u043E\u0437\u044B\u0432\u043D\u043E\u0439, \u0432\u044B\u0431\u0435\u0440\u0438 \u0442\u0430\u043D\u043A \u0438 \u0437\u0430\u0435\u0437\u0436\u0430\u0439.</p><div class="row"><button class="btn main" id="join">\u0417\u0430\u0435\u0445\u0430\u0442\u044C</button><button class="btn" id="hang2">\u0410\u043D\u0433\u0430\u0440</button></div>';let n={full:"\u0412 \u043A\u043E\u043C\u043D\u0430\u0442\u0435 \u0443\u0436\u0435 \u0434\u0432\u043E\u0435. \u0415\u0441\u043B\u0438 \u044D\u0442\u043E \u0442\u044B \u043F\u0435\u0440\u0435\u0437\u0430\u0448\u0451\u043B, \u043F\u043E\u0434\u043E\u0436\u0434\u0438 \u043F\u0430\u0440\u0443 \u0441\u0435\u043A\u0443\u043D\u0434.",off:"\u0418\u0449\u0443 \u0441\u0432\u044F\u0437\u044C \u0441 \u043A\u043E\u043C\u043D\u0430\u0442\u043E\u0439\u2026"}[s.netState]||(t?"\u0416\u0434\u0443 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0430. \u0421\u043A\u0438\u043D\u044C \u0435\u043C\u0443 \u0441\u0441\u044B\u043B\u043A\u0443.":"\u0421\u0442\u0443\u0447\u0443\u0441\u044C \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0443\u2026");return`${t?`<div class="link"><input type="text" id="ln" readonly value="${Rs(s.link())}" aria-label="\u0421\u0441\u044B\u043B\u043A\u0430 \u043D\u0430 \u043A\u043E\u043C\u043D\u0430\u0442\u0443"><button class="btn" id="cp">\u0421\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u0442\u044C</button></div>`:""}
  <div class="row"><span class="dot" style="--c:${e?Se[1-s.world.me]:"#bbb"}"></span><b>${e?Rs(i.name)+(i.active?" \u043D\u0430 \u043C\u0435\u0441\u0442\u0435":""):n}</b>${e?`<span class="note">${s.net.mode==="p2p"?"\u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E":"\u0447\u0435\u0440\u0435\u0437 \u0440\u0435\u0442\u0440\u0430\u043D\u0441\u043B\u044F\u0442\u043E\u0440"}, ${s.net.ping} \u043C\u0441</span>`:""}</div>
  ${t?Ed(s):`<p class="note">\u0417\u0430\u0431\u0435\u0433 \u0437\u0430\u043F\u0443\u0441\u043A\u0430\u0435\u0442 ${e?Rs(i.name):"\u0445\u043E\u0437\u044F\u0438\u043D \u043A\u043E\u043C\u043D\u0430\u0442\u044B"}. \u0416\u0430\u0440\u0430: ${s.world.heat}</p>`}
  <div class="row">${t?`<button class="btn main" id="go" ${e?"":"disabled"}>\u041F\u043E\u0435\u0445\u0430\u043B\u0438</button>`:""}<button class="btn" id="hang2">\u0410\u043D\u0433\u0430\u0440: ${s.save.tokens}</button><button class="btn" id="leave">\u0412\u044B\u0439\u0442\u0438</button></div>${s.warn?`<p class="note bad">${Rs(s.warn)}</p>`:""}`}function jh(s){let t=s.save;Cs.hidden=!1,Cs.innerHTML=`<div class="panel"><h2>\u0410\u043D\u0433\u0430\u0440</h2><p>\u0416\u0435\u0442\u043E\u043D\u044B \u0434\u0430\u044E\u0442 \u0437\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u0437\u0430\u0431\u0435\u0433, \u0434\u0430\u0436\u0435 \u043F\u0440\u043E\u0438\u0433\u0440\u0430\u043D\u043D\u044B\u0439. \u0421\u0435\u0439\u0447\u0430\u0441 \u0443 \u0442\u0435\u0431\u044F <b>${t.tokens}</b>.</p><div class="perks">${Object.entries(to).map(([e,i])=>{let n=t.perks[e]||0,r=i.cost[n];return`<div class="perk"><span class="chip rr">${nn(i.i)}</span><div><b>${i.n}</b> <span class="pips">${"\u25CF".repeat(n)}${"\u25CB".repeat(i.max-n)}</span><small>${i.d}</small></div><button class="btn sm" data-v="${e}" ${r===void 0||r>t.tokens?"disabled":""}>${r===void 0?"\u0413\u043E\u0442\u043E\u0432\u043E":r}</button></div>`}).join("")}</div><button class="btn main" id="cl">\u0417\u0430\u043A\u0440\u044B\u0442\u044C</button></div>`,js(".perk button",e=>{s.buyPerk(e)&&Re("card"),jh(s)},Cs),je(he("#cl"),()=>{Cs.hidden=!0,s.refresh()}),he("#cl").focus()}function Qh(s,t){Cs.hidden=!1;let e=s.world?.run&&s.world.phase!=="lobby";Cs.innerHTML=`<div class="panel"><h2>${s.net?"\u041C\u0435\u043D\u044E":"\u041F\u0430\u0443\u0437\u0430"}</h2>${s.net&&e?'<p class="note">\u0411\u043E\u0439 \u0438\u0434\u0451\u0442 \u0434\u0430\u043B\u044C\u0448\u0435: \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A \u0432\u0435\u0434\u044C \u043D\u0435 \u043D\u0430 \u043F\u0430\u0443\u0437\u0435.</p>':""}<div class="set"><span>\u0417\u0432\u0443\u043A</span><input type="range" id="v1" min="0" max="1" step=".05" value="${t.sfx}" aria-label="\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u0437\u0432\u0443\u043A\u043E\u0432"><span>\u041C\u0443\u0437\u044B\u043A\u0430</span><input type="range" id="v2" min="0" max="1" step=".05" value="${t.mus}" aria-label="\u0413\u0440\u043E\u043C\u043A\u043E\u0441\u0442\u044C \u043C\u0443\u0437\u044B\u043A\u0438"><span>\u0422\u0440\u044F\u0441\u043A\u0430</span><input type="range" id="v3" min="0" max="1" step=".05" value="${s.save.shake}" aria-label="\u0422\u0440\u044F\u0441\u043A\u0430 \u043A\u0430\u043C\u0435\u0440\u044B"><span>\u041A\u0430\u0440\u0442\u0438\u043D\u043A\u0430</span><div class="row">${["\u041F\u0440\u043E\u0449\u0435","\u0421\u0440\u0435\u0434\u043D\u0435","\u041A\u0440\u0430\u0441\u0438\u0432\u043E"].map((i,n)=>`<button class="btn sm q" data-v="${n}" ${s.save.q===n?"disabled":""}>${i}</button>`).join("")}</div></div>${e&&Object.keys(s.world.my.b).length?`<h3>\u0422\u0432\u043E\u044F \u0441\u0431\u043E\u0440\u043A\u0430</h3>${Ks(s.world.my.b)}`:""}<p class="note">WASD \u0435\u0445\u0430\u0442\u044C, \u043C\u044B\u0448\u044C \u0446\u0435\u043B\u0438\u0442\u044C\u0441\u044F, \u043B\u0435\u0432\u0430\u044F \u043A\u043D\u043E\u043F\u043A\u0430 \u043E\u0433\u043E\u043D\u044C, \u043F\u0440\u0430\u0432\u0430\u044F \u0438\u043B\u0438 E \u0443\u043C\u0435\u043D\u0438\u0435, \u043F\u0440\u043E\u0431\u0435\u043B \u0440\u044B\u0432\u043E\u043A, \u043A\u043E\u043B\u0435\u0441\u043E \u0438\u043B\u0438 Q \u043C\u0435\u0442\u043A\u0430 \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0443.</p><div class="row"><button class="btn main" id="cl">\u041D\u0430\u0437\u0430\u0434 \u0432 \u0438\u0433\u0440\u0443</button>${e?'<button class="btn" id="qt">\u0411\u0440\u043E\u0441\u0438\u0442\u044C \u0437\u0430\u0431\u0435\u0433</button>':""}</div></div>`,he("#v1").oninput=i=>s.setVol("sfx",+i.target.value),he("#v2").oninput=i=>s.setVol("mus",+i.target.value),he("#v3").oninput=i=>s.setShake(+i.target.value),js(".q",i=>{s.setQ(+i),Qh(s,t)},Cs),je(he("#cl"),()=>s.closeMenu()),je(he("#qt"),()=>{s.closeMenu(),s.leave()})}function Ad(s){let t=s.world,e=t.run,i=e.map,n=e.layer>=4?[]:t.options(),r=t.phase==="go",a=h=>8+h*21,o=(h,u)=>i[h].length===1?50:16+u*34,l="";for(let h=0;h<4;h++)i[h].forEach((u,f)=>u.to.forEach(d=>{let g=h<e.layer&&e.path[h]===f&&e.path[h+1]===d||h===e.layer&&f===e.idx;l+=`<line x1="${a(h)}%" y1="${o(h,f)}%" x2="${a(h+1)}%" y2="${o(h+1,d)}%" stroke="${g?"#ffcf3b":"#8c7b70"}" stroke-width="${g?4:2.5}" stroke-dasharray="${g?"":"3 9"}" stroke-linecap="round"/>`}));let c=eo[e.zone%3];if(ss.innerHTML=`<div class="run"><div><h2>${c.n}</h2><p class="sub">${e.zone>2?"\u041A\u0440\u0443\u0433 "+(Math.floor(e.zone/3)+1)+". ":""}${c.sub}. ${t.ally.active?"\u041A\u0430\u0436\u0434\u044B\u0439 \u0433\u043E\u043B\u043E\u0441\u0443\u0435\u0442, \u043A\u0443\u0434\u0430 \u0435\u0445\u0430\u0442\u044C. \u041D\u0435 \u0434\u043E\u0433\u043E\u0432\u043E\u0440\u0438\u0442\u0435\u0441\u044C, \u0440\u0435\u0448\u0438\u0442 \u043C\u043E\u043D\u0435\u0442\u043A\u0430.":"\u0412\u044B\u0431\u0438\u0440\u0430\u0439, \u043A\u0443\u0434\u0430 \u0435\u0445\u0430\u0442\u044C."}</p></div>
  <div class="map"><svg>${l}</svg>${i.map((h,u)=>h.map((f,d)=>{let g=!r&&u===e.layer+1&&n.includes(d),b=xu[f.t];return`<button class="node ${f.t==="boss"?"boss":""} ${g?"can":""} ${u<=e.layer&&e.path[u]===d?"done":""} ${r&&u===e.layer+1&&e.next===d?"win":""}" style="left:${a(u)}%;top:${o(u,d)}%" data-v="${d}" ${g?"":"disabled"} title="${f.mut?Gn[f.mut].n+": "+Gn[f.mut].d:b.d||tr[f.obj]?.d||""}"><span class="c">${nn(b.i)}${u===e.layer+1?`<span class="vt" data-n="${d}"></span>`:""}</span>${f.t==="boss"?oe["boss"+e.zone%3].n:f.t==="fight"?tr[f.obj].n:b.n}${f.mut?`<small>${Gn[f.mut].n}</small>`:""}</button>`}).join("")).join("")}</div>
  <p class="coin" id="coin"></p>${Gr(t)}${Ks(t.my.b)}</div>`,js(".node.can",h=>{Re("ui"),t.vote(+h)}),tu(s),r){let h=he("#coin");e.coin?(Re("coin"),h.textContent="\u041C\u043E\u043D\u0435\u0442\u043A\u0430 \u043A\u0440\u0443\u0442\u0438\u0442\u0441\u044F\u2026",setTimeout(()=>{h.isConnected&&(h.textContent="\u041C\u043E\u043D\u0435\u0442\u043A\u0430 \u0440\u0435\u0448\u0438\u043B\u0430!")},1100)):h.textContent="\u041F\u043E\u0435\u0445\u0430\u043B\u0438!"}}function tu(s){let t=s.world;ss.querySelectorAll(".vt").forEach(e=>e.innerHTML=t.players.filter(i=>i.active&&i.vote===+e.dataset.n).map(i=>`<i style="--c:${Se[i.i]}"></i>`).join(""))}var Gr=s=>{let t=s.my;return`<div class="bar"><span>${nn("checked-shield")} ${Math.ceil(t.hp)} / ${t.st.maxHp}</span><span>${nn("gears")} <span id="sc">${Math.floor(t.scrap)}</span></span></div>`},Mc=s=>s.ally.active?`<div class="who">${s.players.map(t=>`<span><i class="dot" style="--c:${Se[t.i]}"></i>${Rs(t.name)}: ${t.rdy?"\u0433\u043E\u0442\u043E\u0432":"\u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442"}</span>`).join("")}</div>`:"";function eu(s){let t=ss.querySelector(".who");if(t&&(t.outerHTML=Mc(s.world)),s.world.my.rdy){let e=he("#ok");e&&(e.disabled=!0,e.textContent="\u0416\u0434\u0451\u043C \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0430")}}var Ka=(s,t)=>Math.round((Hn[t]?105:[30,50,85][bi[t].r])*(1+.05*s.depth));function Cd(s){let t=s.world,e=t.my.b,i=(t.my.perks.luck||0)+(t.node?.t==="elite"?1:0),n=t.ally.active,r=3+(e.r_four?1:0),a={ph:t.phase,luck:i,n:r,rolls:0};if(t.phase==="loot"&&(a.min=t.node.t==="boss"?1:0,a.cards=os(e,r,{coop:n,luck:i,min:a.min}),t.node.t!=="fight")){let o=t.node.t==="boss"?3:2;a.relics=[];for(let l=0;l<o;l++){let c=io(e,n,a.relics);c&&a.relics.push(c)}a.relics.length||(a.relics=null)}if(t.phase==="shop"){a.cards=os(e,3,{coop:n,luck:i+1});let o=io(e,n);o&&a.cards.push(o),a.sold={}}if(t.phase==="event"){let o=_u.filter(l=>n||!l.coop);a.ev=o[t.node.ev%o.length]}t.phase==="rest"&&(a.up=Object.keys(e).filter(o=>bi[o]&&e[o]<bi[o].max).sort(()=>Math.random()-.5).slice(0,3)),s.S=a,kn(s)}function kn(s){let t=s.world,e=s.S,i=t.my,n=i.b;if(!e||e.ph!==t.phase)return;let r=(c="",h="\u0414\u0430\u043B\u044C\u0448\u0435")=>`<div class="bar">${c}<button class="btn main" id="ok" ${i.rdy?"disabled":""}>${i.rdy?"\u0416\u0434\u0451\u043C \u043D\u0430\u043F\u0430\u0440\u043D\u0438\u043A\u0430":h}</button></div>${Mc(t)}`,a=Math.round(20*(1+.05*t.depth)),o=`<button class="btn" id="fix" ${i.scrap<a||i.hp>=i.st.maxHp||i.rdy?"disabled":""}>\u0420\u0435\u043C\u043E\u043D\u0442 40% \u0437\u0430 ${a}</button>`,l="";if(e.ph==="loot"&&e.relics)l=`<h2>${t.node.t==="boss"?"\u0422\u0440\u043E\u0444\u0435\u0439 \u0441 \u0431\u043E\u0441\u0441\u0430":"\u0422\u0440\u043E\u0444\u0435\u0439 \u0441 \u044D\u043B\u0438\u0442\u044B"}</h2><div class="cards">${e.relics.map(c=>yc(c,n)).join("")}</div>${Gr(t)}`;else if(e.ph==="loot"){let c=!e.took,h=i.rerolls>0?0:10+e.rolls*8;l=`<div><h2>${c?"\u0412\u044B\u0431\u0435\u0440\u0438 \u0434\u0435\u0442\u0430\u043B\u044C":"\u041C\u043E\u0436\u043D\u043E \u0434\u043E\u043A\u0443\u043F\u0438\u0442\u044C \u0435\u0449\u0451"}</h2></div><div class="cards">${e.cards.map(u=>{let f=Math.round(Ka(t,u)*1.15);return u?yc(u,n,c?"":`${nn("gears")} ${f}`,i.rdy||!c&&i.scrap<f):""}).join("")}</div>${Gr(t)}${r(`<button class="btn" id="rr" ${i.scrap<h||i.rdy?"disabled":""}>\u041F\u0435\u0440\u0435\u0431\u0440\u043E\u0441\u0438\u0442\u044C ${h?"\u0437\u0430 "+h:"\u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E ("+i.rerolls+")"}</button>${o}`)}${Ks(n)}`}else if(e.ph==="shop")l=`<div><h2>\u0411\u0430\u0440\u0430\u0445\u043E\u043B\u043A\u0430</h2><p class="sub">\u041A\u0430\u0436\u0434\u043E\u043C\u0443 \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u0441\u0432\u043E\u0439 \u0442\u043E\u0432\u0430\u0440.</p></div><div class="cards">${e.cards.map(c=>e.sold[c]?"":yc(c,n,`${nn("gears")} ${Ka(t,c)}`,i.rdy||i.scrap<Ka(t,c))).join("")||'<p class="sub">\u0412\u0441\u0451 \u0440\u0430\u0441\u043A\u0443\u043F\u0438\u043B, \u043B\u0430\u0432\u043A\u0430 \u043F\u0443\u0441\u0442\u0430\u044F.</p>'}</div>${Gr(t)}${r(`${o}${Object.keys(n).some(c=>Vn[c])?`<button class="btn" id="cln" ${i.scrap<30||i.rdy?"disabled":""}>\u0421\u043D\u044F\u0442\u044C \u043F\u0440\u043E\u043A\u043B\u044F\u0442\u0438\u0435 \u0437\u0430 30</button>`:""}`)}${Ks(n)}`;else if(e.ph==="rest")l=`<div><h2>\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u043A\u0430\u044F</h2><p class="sub">${e.done?e.done:"\u0412\u0440\u0435\u043C\u0435\u043D\u0438 \u0445\u0432\u0430\u0442\u0438\u0442 \u043D\u0430 \u0447\u0442\u043E-\u0442\u043E \u043E\u0434\u043D\u043E."}</p></div>${e.done?"":`<div class="opts"><button class="btn" id="heal">\u0417\u0430\u043B\u0430\u0442\u0430\u0442\u044C \u0431\u0440\u043E\u043D\u044E: +55% \u043F\u0440\u043E\u0447\u043D\u043E\u0441\u0442\u0438</button>${e.up.map(c=>`<button class="btn up" data-v="${c}">${nn(bi[c].i)} \u0423\u0441\u0438\u043B\u0438\u0442\u044C \xAB${bi[c].n}\xBB \u0434\u043E ${n[c]+1}: ${bi[c].d.toLowerCase()}</button>`).join("")}</div>`}${Gr(t)}${e.done?r():Mc(t)}${Ks(n)}`;else if(e.ph==="event"){let c=e.ev;l=`<div><h2>${c.n}</h2><p class="sub">${e.done||c.d}</p></div>${e.done?(e.got||[]).length?`<div class="cards">${e.got.map(h=>yc(h,{},"",!1).replace("<button","<div").replace("</button>","</div>")).join("")}</div>`:"":`<div class="opts">${c.c.map((h,u)=>`<button class="btn ch" data-v="${u}" ${h.need&&i.scrap<h.need||h.needCurse&&!Object.keys(n).some(f=>Vn[f])?"disabled":""}>${h.t}</button>`).join("")}</div>`}${Gr(t)}${e.done?r():Mc(t)}${Ks(n)}`}ss.innerHTML=`<div class="run">${l}</div>`,K3(s)}function K3(s){let t=s.world,e=s.S,i=t.my,n=r=>{i.scrap-=r,Re("pick",{k:"scrap"})};je(he("#ok"),()=>{if(e.ph==="loot"&&!e.took&&!e.warned&&e.cards.length){e.warned=1,he("#ok").textContent="\u0423\u0435\u0445\u0430\u0442\u044C \u0431\u0435\u0437 \u0434\u0435\u0442\u0430\u043B\u0438?";return}t.ready()}),je(he("#fix"),()=>{let r=Math.round(20*(1+.05*t.depth));i.scrap<r||(n(r),t.heal(i,i.st.maxHp*.4),kn(s))}),je(he("#cln"),()=>{if(i.scrap<30)return;n(30);let r=t.cleanse();r&&Ei("\u0421\u043D\u044F\u0442\u043E: "+Vn[r].n),kn(s)}),je(he("#rr"),()=>{let r=i.rerolls>0?0:10+e.rolls*8;r?(n(r),e.rolls++):i.rerolls--,e.cards=os(i.b,e.n,{coop:t.ally.active,luck:e.luck,min:e.min}),kn(s)}),js("button.card",r=>{if(e.relics)return e.relics=null,t.give(r),Re("card"),kn(s);if(e.ph==="loot"){let a=e.took?Math.round(Ka(t,r)*1.15):0;return i.scrap<a?Re("no"):(a&&n(a),e.took=1,e.cards.splice(e.cards.indexOf(r),1),t.give(r),Re("card"),kn(s))}if(e.ph==="shop"){let a=Ka(t,r);if(i.scrap<a)return Re("no");n(a),e.sold[r]=1,t.give(r),Re("card"),kn(s)}}),je(he("#heal"),()=>{t.heal(i,i.st.maxHp*.55),e.done="\u041A\u0430\u043A \u043D\u043E\u0432\u0435\u043D\u044C\u043A\u0438\u0439. \u041D\u0443 \u043F\u043E\u0447\u0442\u0438.",kn(s)}),js(".up",r=>{t.give(r),Re("card"),e.done=`\xAB${bi[r].n}\xBB \u0442\u0435\u043F\u0435\u0440\u044C \u0435\u0449\u0451 \u043B\u0443\u0447\u0448\u0435.`,kn(s)}),js(".ch",r=>{Re("ui");let a=e.ev.c[r];e.got=[],e.done=Rd(s,a.e,e)||(e.got.length?"\u0417\u0430\u0431\u0438\u0440\u0430\u0439, \u0442\u0432\u043E\u0451.":"\u0415\u0434\u0435\u043C \u0434\u0430\u043B\u044C\u0448\u0435."),kn(s)})}function Rd(s,t,e){let i=s.world,n=i.my,r=i.ally.active,a="";t.scrap&&(n.scrap=Math.max(0,n.scrap+t.scrap)),t.hp>0&&i.heal(n,n.st.maxHp*t.hp),t.hp<0&&(n.hp=Math.max(1,n.hp+n.st.maxHp*t.hp),Re("hurt",{}));for(let o of["up","up2"])if(t[o]!==void 0){let l=os(n.b,9,{coop:r,min:t[o]}).find(c=>bi[c].r===t[o])||os(n.b,1,{coop:r,min:t[o]})[0];l&&(i.give(l),e.got.push(l))}if(t.relic){let o=io(n.b,r);o&&(i.give(o),e.got.push(o))}if(t.curse){let o=Object.keys(Vn).filter(l=>!n.b[l]);if(o.length){let l=o[Math.floor(Math.random()*o.length)];i.give(l),e.got.push(l)}}if(t.cleanse){let o=i.cleanse();o&&(a=`\u041F\u0440\u043E\u043A\u043B\u044F\u0442\u0438\u0435 \xAB${Vn[o].n}\xBB \u0441\u043D\u044F\u0442\u043E.`)}if(t.gift&&i.send("gift",t.gift),e.got.length&&Re("card"),t.roll){let o=Math.random()*t.roll.reduce((l,c)=>l+c[0],0);for(let l of t.roll)if(o-=l[0],o<=0)return Rd(s,l[1],e),l[2]}return a}function Id(s,t,e){let i=s.world,n=i.result?.win,r=i.run,a=!s.guest,o=Math.round((i.time-r.t0)/60),l=(c,h)=>`<tr><td>${c}</td>${i.players.filter(u=>u.active||u.dmg).map(u=>`<td>${h(u)}</td>`).join("")}</tr>`;ss.innerHTML=`<div class="run"><div><h2>${n?"\u0426\u0430\u0440\u044C-\u0442\u0430\u043D\u043A \u0440\u0430\u0437\u043E\u0431\u0440\u0430\u043D!":"\u0411\u0430\u0448\u043D\u044E \u0441\u043E\u0440\u0432\u0430\u043B\u043E"}</h2><p class="sub">${n?"\u0417\u0430\u0432\u043E\u0434 \u0432\u0441\u0442\u0430\u043B. \u041C\u043E\u0436\u043D\u043E \u0435\u0445\u0430\u0442\u044C \u0434\u043E\u043C\u043E\u0439 \u0438\u043B\u0438 \u0434\u0430\u043B\u044C\u0448\u0435, \u043F\u043E\u043A\u0430 \u043D\u0435 \u043D\u0430\u0434\u043E\u0435\u0441\u0442.":`\u0414\u043E\u0435\u0445\u0430\u043B\u0438 \u0434\u043E \u0437\u043E\u043D\u044B \xAB${eo[r.zone%3].n}\xBB, \u0442\u043E\u0447\u043A\u0430 ${r.layer+1} \u0438\u0437 5.`} \u0411\u043E\u0451\u0432: ${r.fights}, \u043C\u0438\u043D\u0443\u0442 \u0432 \u043F\u0443\u0442\u0438: ${o}.${e?" \u042D\u0442\u043E \u0432\u0430\u0448 \u0440\u0435\u043A\u043E\u0440\u0434!":""}</p></div>
  <table><tr><th></th>${i.players.filter(c=>c.active||c.dmg).map(c=>`<th><i class="dot" style="--c:${Se[c.i]}"></i> ${Rs(c.name)}</th>`).join("")}</tr>${l("\u041F\u043E\u0434\u0431\u0438\u043B",c=>c.kills)}${l("\u0423\u0440\u043E\u043D",c=>Math.round(c.dmg).toLocaleString("ru"))}${l("\u041F\u0430\u0434\u0430\u043B",c=>c.downs)}</table>
  <div class="bar"><span>${nn("medal")} +${t} ${wd(t,"\u0436\u0435\u0442\u043E\u043D","\u0436\u0435\u0442\u043E\u043D\u0430","\u0436\u0435\u0442\u043E\u043D\u043E\u0432")} \u0432 \u0430\u043D\u0433\u0430\u0440</span></div>${Ks(i.my.b)}
  <div class="row">${a?`${n?'<button class="btn main" id="end">\u0415\u0445\u0430\u0442\u044C \u0434\u0430\u043B\u044C\u0448\u0435</button>':""}<button class="btn ${n?"":"main"}" id="ag">\u041D\u043E\u0432\u044B\u0439 \u0437\u0430\u0431\u0435\u0433</button>`:'<p class="sub">\u0416\u0434\u0451\u043C, \u0447\u0442\u043E \u0440\u0435\u0448\u0438\u0442 \u0445\u043E\u0437\u044F\u0438\u043D \u043A\u043E\u043C\u043D\u0430\u0442\u044B.</p>'}<button class="btn" id="lv">\u0412 \u043C\u0435\u043D\u044E</button></div></div>`,je(he("#end"),()=>i.endless()),je(he("#ag"),()=>s.again()),je(he("#lv"),()=>s.leave())}var se=null;function Pd(s){ss.innerHTML="",Wr.hidden=!1;let t=s.world,e=t.my,i=t.ally,n=Ii[e.tank];Wr.innerHTML=`<div class="plate" id="me" style="--c:${Se[t.me]}"><div class="hp"><i class="g"></i><i class="f"></i><span></span></div><div class="sk"><div><span class="ab" id="ab"><i></i>${nn(Z3[e.tank])}</span><span>${n.abName}<small>\u041F\u041A\u041C</small></span></div><div><span class="ab" id="da"><i></i>${nn("rocket-thruster")}</span><span>\u0420\u044B\u0432\u043E\u043A<small id="dn">\u041F\u0440\u043E\u0431\u0435\u043B</small></span></div></div></div>
  <div class="plate" id="al" style="--c:${Se[i.i]}" ${i.active?"":"hidden"}><span>${Rs(i.name)}</span> <small></small><div class="hp"><i class="f"></i><span></span></div></div>
  <div class="plate" id="ob"><b></b><div class="hp" style="--c:var(--ye)"><i class="f"></i><span></span></div></div>
  <div class="plate" id="rt"><div class="g">${nn("gears")}<span></span></div><small></small></div>
  <div class="plate" id="keys"><span><b>WASD</b>\u0435\u0445\u0430\u0442\u044C</span><span><b>\u041B\u041A\u041C</b>\u043E\u0433\u043E\u043D\u044C</span><span><b>\u041F\u041A\u041C</b>\u0443\u043C\u0435\u043D\u0438\u0435</span><span><b>\u041F\u0440\u043E\u0431\u0435\u043B</b>\u0440\u044B\u0432\u043E\u043A</span><span><b>Q</b>\u043C\u0435\u0442\u043A\u0430</span></div>`;let r=a=>Wr.querySelector(a);se={f:r("#me .f"),g:r("#me .g"),t:r("#me .hp span"),ab:r("#ab"),abi:r("#ab i"),da:r("#da"),dai:r("#da i"),dn:r("#dn"),al:r("#al"),af:r("#al .f"),at:r("#al .hp span"),as:r("#al small"),ob:r("#ob"),on:r("#ob b"),obh:r("#ob .hp"),of:r("#ob .f"),ot:r("#ob .hp span"),sc:r("#rt .g span"),rs:r("#rt small"),keys:r("#keys"),k:0},t.run.fights>1?se.keys.hidden=!0:setTimeout(()=>se?.keys&&(se.keys.style.opacity=0),14e3)}var Yi=(s,t)=>{s.textContent!==t&&(s.textContent=t)},Js=(s,t,e="X")=>{let i=`scale${e}(${Math.max(0,Math.min(1,t)).toFixed(3)})`;s._s!==i&&(s._s=i,s.style.transform=i)};function Ld(s){if(!se||Wr.hidden)return;let t=s.world,e=t.my,i=t.ally,n=e.st;Js(se.f,e.hp/n.maxHp),Js(se.g,e.hp/n.maxHp),Yi(se.t,e.state==="ok"?`${Math.ceil(e.hp)} / ${n.maxHp}`:e.state==="down"?"\u043F\u043E\u0434\u0431\u0438\u0442":"\u0443\u043D\u0438\u0447\u0442\u043E\u0436\u0435\u043D");let r=1-e.abCd/n.abCd;Js(se.abi,r,"Y"),se.ab.classList.toggle("rdy",r>=1),Js(se.dai,e.dashN?1:1-e.dashCd/n.dashCd,"Y"),se.da.classList.toggle("rdy",e.dashN>0),Yi(se.dn,n.dashes>1?`\u041F\u0440\u043E\u0431\u0435\u043B, ${e.dashN} \u0438\u0437 ${n.dashes}`:"\u041F\u0440\u043E\u0431\u0435\u043B"),se.al.hidden=!i.active,i.active&&(Js(se.af,i.hp/i.st.maxHp),Yi(se.at,i.state==="ok"?`${Math.ceil(i.hp)}`:i.state==="down"?"\u043F\u043E\u0434\u0431\u0438\u0442":"\u0443\u043D\u0438\u0447\u0442\u043E\u0436\u0435\u043D"),Yi(se.as,s.net?`${s.net.ping} \u043C\u0441`:"")),Yi(se.sc,String(Math.floor(e.scrap)));let a=t.node;Yi(se.rs,`${eo[t.run.zone%3].n}, ${t.run.layer+1} \u0438\u0437 5${a?.mut?" \xB7 "+Gn[a.mut].n:""}`);let o=t.enemies.find(l=>oe[l.k].boss);if(se.ob.classList.toggle("boss",!!o),o)Yi(se.on,oe[o.k].n),se.obh.style.setProperty("--c",o.inv?"#8fe8ff":"#d8342b"),se.obh.hidden=!1,Js(se.of,o.hp/o.max),Yi(se.ot,o.inv?"\u041D\u0435\u0443\u044F\u0437\u0432\u0438\u043C: \u0432\u0437\u043E\u0440\u0432\u0438\u0442\u0435 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u044B":"");else if(t.phase==="clear")Yi(se.on,"\u0427\u0438\u0441\u0442\u043E!"),se.obh.hidden=!0;else if(a?.obj==="capture")Yi(se.on,"\u0414\u0435\u0440\u0436\u0438\u0442\u0435 \u0442\u043E\u0447\u043A\u0443"),se.obh.hidden=!1,Js(se.of,t.prog/100),Yi(se.ot,Math.floor(t.prog)+"%");else if(a?.obj==="nests")Yi(se.on,`\u0421\u0431\u043E\u0440\u043E\u0447\u043D\u044B\u0435 \u0446\u0435\u0445\u0430: \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C ${t.enemies.filter(l=>l.k==="nest").length}`),se.obh.hidden=!0;else if(a?.obj==="boss")Yi(se.on,oe["boss"+t.run.zone%3].n),se.obh.hidden=!0;else{let l=t.host?t.waves.length:t.waveTotal||0;Yi(se.on,t.waveN?`\u0412\u043E\u043B\u043D\u0430 ${t.waveN} \u0438\u0437 ${l}. \u0412\u0440\u0430\u0433\u043E\u0432: ${t.enemies.length}`:"\u0413\u043E\u0442\u043E\u0432\u044C\u0442\u0435\u0441\u044C"),se.obh.hidden=!0}}var Dd=()=>{Wr.hidden=!0};var Sc=()=>{Cs.hidden=!0};var zd="tanchiki",Ud={name:"",tank:"scout",open:["scout","hammer"],tokens:0,perks:{},heat:0,maxHeat:0,best:0,sfx:.7,mus:.45,q:2,shake:.3},Xt;try{Xt={...Ud,...JSON.parse(localStorage.getItem(zd)||"{}")}}catch{Xt={...Ud}}Ii[Xt.tank]||(Xt.tank="scout");As.sfx=Xt.sfx;As.mus=Xt.mus;var Is=()=>{try{localStorage.setItem(zd,JSON.stringify(Xt))}catch{}},Qe=new dc(document.getElementById("gl"),document.getElementById("ov"));Xt.q!==2&&Qe.setQuality(Xt.q);Qe.shakeK=Xt.shake;var Ai={mx:0,my:0,ax:0,ay:0,fire:!1,ability:!1,dash:!1},Ps=new Set,We={mx:innerWidth/2,my:innerHeight/2,ax:0,ay:0,mouse:!0,menu:!1},qt={save:Xt,view:Qe,net:null,world:null,guest:!1,joined:!1,netState:"",warn:"",S:null,refresh(){(!this.world||this.world.phase==="lobby")&&(Td(this),this.showTanks())},showTanks(){let s=this.world,t=[null,null],e=s?s.me:this.guest?1:0;t[e]=Xt.tank,s&&s.ally.active&&(t[1-e]=s.ally.tank),Qe.showLobby(!0,t)},setName(s){Xt.name=s.trim().slice(0,14),Is(),this.syncMe()},pickTank(s){if(!Xt.open.includes(s)){if(Xt.tokens<Ii[s].cost)return Re("no"),Ei(`\u041D\u0443\u0436\u043D\u043E ${Ii[s].cost} \u0436\u0435\u0442\u043E\u043D\u043E\u0432`,`\u0423 \u0442\u0435\u0431\u044F ${Xt.tokens}. \u0418\u0445 \u0434\u0430\u044E\u0442 \u0437\u0430 \u043A\u0430\u0436\u0434\u044B\u0439 \u0437\u0430\u0431\u0435\u0433.`);Xt.tokens-=Ii[s].cost,Xt.open.push(s),Re("card"),Ei(`${Ii[s].name} \u0442\u0432\u043E\u0439!`)}Xt.tank=s,Is(),this.syncMe(),this.refresh()},setHeat(s){Xt.heat=s,Is(),this.world&&(this.world.heat=s),this.net?.send("heat",s),this.refresh()},buyPerk(s){let t=Xt.perks[s]||0,e=to[s].cost[t];return e===void 0||e>Xt.tokens?!1:(Xt.tokens-=e,Xt.perks[s]=t+1,Is(),this.syncMe(),!0)},syncMe(s=!0){let t=this.world;if(!t)return;let e=t.my;t.phase==="lobby"&&(Object.assign(e,{name:Xt.name||(t.me?"\u041A\u0435\u043D\u0442":"\u041A\u043E\u043C\u0430\u043D\u0434\u0438\u0440"),tank:Xt.tank,perks:Xt.perks}),t.recalc(e),s&&t.sendBuild())},mkWorld(s,t){this.world=new so({me:s,coop:t,send:(e,i)=>this.net?.send(e,i,!1),fx:Q3,ui:tg}),this.world.heat=s?0:Xt.heat,this.syncMe(!1),window.game=this},link(){return location.href.split("#")[0]+"#"+this.code},solo(){vc(),this.mkWorld(0,!1),this.world.startRun(Xt.heat)},createRoom(){vc(),this.code=gc(),this.guest=!1,this.mkWorld(0,!0),this.connect()},join(){vc(),this.joined=!0,this.mkWorld(1,!0),this.connect()},connect(){this.warn="",this.netState="off",this.net=new mc(this.code,!this.guest,{state:s=>{this.netState=s,s==="p2p"&&this.world.phase!=="lobby"&&Ei("\u0421\u0432\u044F\u0437\u044C \u043D\u0430\u043F\u0440\u044F\u043C\u0443\u044E"),this.refresh()},up:()=>{let s=this.world;this.netState="",this.net.send("hello",{v:1,name:s.my.name,tank:s.my.tank,perks:s.my.perks})},down:()=>{let s=this.world;s.ally.active=!1,s.phase!=="lobby"?(Ei("\u0421\u0432\u044F\u0437\u044C \u043F\u0440\u043E\u043F\u0430\u043B\u0430",this.guest?"\u0412\u043E\u0437\u0432\u0440\u0430\u0449\u0430\u044E \u0432 \u043A\u043E\u043C\u043D\u0430\u0442\u0443\u2026":"\u041D\u0430\u043F\u0430\u0440\u043D\u0438\u043A \u0441\u043C\u043E\u0436\u0435\u0442 \u0437\u0430\u0439\u0442\u0438 \u043F\u043E \u0442\u043E\u0439 \u0436\u0435 \u0441\u0441\u044B\u043B\u043A\u0435"),s.host&&(s.checkVotes(),s.checkReady())):this.warn="\u041D\u0430\u043F\u0430\u0440\u043D\u0438\u043A \u0432\u044B\u0448\u0435\u043B.",this.refresh()},msg:(s,t)=>this.msg(s,t)}),this.refresh()},msg(s,t){let e=this.world,i=1-e.me;if(s==="p")return e.unpack(t,i);if(s==="e")return e.unpackEnemies(t);if(s==="hello"){if(t.v!==1)return this.warn="\u0420\u0430\u0437\u043D\u044B\u0435 \u0432\u0435\u0440\u0441\u0438\u0438 \u0438\u0433\u0440\u044B. \u041E\u0431\u043D\u043E\u0432\u0438\u0442\u0435 \u0441\u0442\u0440\u0430\u043D\u0438\u0446\u0443 \u043E\u0431\u0430: Ctrl+F5.",this.refresh();this.warn="";let n=e.ally,r=e.host&&e.run&&e.phase!=="lobby";return n.active=!0,r?n.name=t.name:Object.assign(n,{name:t.name,tank:t.tank,perks:t.perks}),e.recalc(n),e.host&&(this.net.send("heat",e.heat),r&&(n.x=n.tx=5,n.y=n.ty=22,n.state="ok",this.net.send("sync",e.sync()),Ei(`${n.name} \u0432\u0435\u0440\u043D\u0443\u043B\u0441\u044F`),["loot","shop","event","rest"].includes(e.phase)&&(n.rdy=!1),eu(this))),Re("ping"),this.refresh()}if(s==="heat")return e.heat=t,this.refresh();if(s==="lobby")return this.toLobby();if(s==="sync")return e.ally.active=!0,e.applySync(t);e.on(s,t,i)},start(){this.net?.up&&this.world.ally.active&&(this.world.coop=!0,this.world.startRun(Xt.heat))},again(){if(!this.net)return this.solo();this.net.send("lobby",1),this.toLobby()},toLobby(){let s=this.world;s.phase="lobby",s.run=null,s.reset(),this.syncMe(),Vr("menu"),Sc(),We.menu=!1,document.body.classList.remove("play"),this.refresh()},leave(){this.net?.close(),this.net=null,this.world=null,this.guest=this.joined=!1,We.menu=!1,Sc(),document.body.classList.remove("play"),location.hash&&history.replaceState(null,"",location.pathname+location.search),Vr("menu"),this.refresh()},closeMenu(){Sc(),We.menu=!1},setVol(s,t){As[s]=Xt[s]=t,Kh(),Is()},setShake(s){Xt.shake=Qe.shakeK=s,Is()},setQ(s){Xt.q=s,Is(),Qe.setQuality(s)}};function Q3(s,t){let e=qt.world;if(!e)return;if(s==="wave")return Re("wave"),Ei(t[0]===t[1]?"\u041F\u043E\u0441\u043B\u0435\u0434\u043D\u044F\u044F \u0432\u043E\u043B\u043D\u0430":`\u0412\u043E\u043B\u043D\u0430 ${t[0]} \u0438\u0437 ${t[1]}`);if(iu)return;Qe.fx(s,t,e);let i=t.x===void 0?{v:1,pan:0}:{v:Math.max(0,1-Math.hypot(t.x-e.my.x,t.y-e.my.y)/42)**1.3,pan:Math.max(-.8,Math.min(.8,(t.x-e.my.x)/30))};if(Re(s==="die"?"boom":s,s==="die"?{r:t.r*(oe[t.k].boss?3:1.4)}:t,i),s==="down"){let n=e.players[t.i];t.i!==e.me&&Ei(`${n.name} \u043F\u043E\u0434\u0431\u0438\u0442!`,"\u041F\u043E\u0434\u044A\u0435\u0434\u044C \u0432\u043F\u043B\u043E\u0442\u043D\u0443\u044E, \u0447\u0442\u043E\u0431\u044B \u043F\u043E\u0434\u043D\u044F\u0442\u044C")}s==="shieldup"&&Ei("\u0429\u0438\u0442 \u0432\u043A\u043B\u044E\u0447\u0451\u043D","\u0412\u0437\u043E\u0440\u0432\u0438\u0442\u0435 \u043E\u0431\u0430 \u0433\u0435\u043D\u0435\u0440\u0430\u0442\u043E\u0440\u0430")}function tg(s,t){let e=qt.world||this;if(qt.world){if(s==="phase"){let i=t==="fight";if(document.body.classList.toggle("play",i||t==="clear"),i){Qe.build(e),Pd(qt),qt.S=null;let n=e.node,r=e.run.zone%3;Vr(n.obj==="boss"?"boss":"fight",r),n.obj==="boss"?Ei(oe["boss"+r].n,"",!0):Ei(n.t==="elite"?"\u042D\u043B\u0438\u0442\u0430":tr[n.obj].n,(n.mut?`${Gn[n.mut].n}. ${Gn[n.mut].d}. `:"")+tr[n.obj].d),n.obj==="boss"&&Re("roar"),We.ax=e.my.x+8,We.ay=e.my.y,rs.t=rs.n=0}else if(t==="clear")Re("win"),Vr("map",e.run.zone%3);else if(Dd(),Vr(t==="over"?"menu":"map",e.run?e.run.zone%3:0),t==="map"||t==="go")Ad(qt);else if(t==="over"){Re(e.result?.win?"win":"lose");let n=e.run,r=n.zone*5+n.layer+(e.result?.win?1:0),a=n.paid?0:Math.round(2+r*1.6+n.zone*4+(e.result?.win?12:0)+e.heat*2);e.result?.win&&e.my.paid,Xt.tokens+=a,n.paid=!0;let o=r>Xt.best;o&&(Xt.best=r),e.result?.win&&e.heat>=Xt.maxHeat&&Xt.maxHeat<5&&(Xt.maxHeat=e.heat+1,Ei(`\u041E\u0442\u043A\u0440\u044B\u0442\u0430 \u0436\u0430\u0440\u0430 ${Xt.maxHeat}`)),Is(),Id(qt,a,o)}else t==="lobby"?qt.refresh():Cd(qt)}if(s==="vote"&&tu(qt),s==="rdy"&&eu(qt),s==="allygot"){let i=Tn(t);i&&Ei(`${e.ally.name}: ${i.n}`,Hn[t]?i.d:"")}s==="build"&&e.phase==="lobby"&&qt.refresh(),s==="gift"&&Ei(`\u041D\u0430\u043F\u0430\u0440\u043D\u0438\u043A \u0441\u043A\u0438\u043D\u0443\u043B ${t} \u0448\u0435\u0441\u0442\u0435\u0440\u0451\u043D\u043E\u043A`),s==="tape"&&Ei("\u0418\u0437\u043E\u043B\u0435\u043D\u0442\u0430 \u0432\u044B\u0434\u0435\u0440\u0436\u0430\u043B\u0430!")}}var wc={KeyW:"u",ArrowUp:"u",KeyS:"d",ArrowDown:"d",KeyA:"l",ArrowLeft:"l",KeyD:"r",ArrowRight:"r"};addEventListener("keydown",s=>{if(s.target.tagName==="INPUT")return;let t=qt.world,e=t&&(t.phase==="fight"||t.phase==="clear");if(s.code==="Escape"){We.menu?qt.closeMenu():t&&t.phase!=="lobby"&&(We.menu=!0,Ps.clear(),Ai.fire=!1,Qh(qt,As));return}wc[s.code]&&Ps.add(wc[s.code]),e&&(s.code==="Space"&&(Ai.dash=!0,s.preventDefault()),s.code==="KeyE"&&(Ai.ability=!0),s.code==="KeyQ"&&kd(),(s.code.startsWith("Arrow")||s.code==="Tab")&&s.preventDefault())});addEventListener("keyup",s=>{wc[s.code]&&Ps.delete(wc[s.code]),s.code==="KeyE"&&(Ai.ability=!1)});addEventListener("blur",()=>{Ps.clear(),Ai.fire=Ai.ability=!1});addEventListener("pointermove",s=>{We.mx=s.clientX,We.my=s.clientY});var R_=document.getElementById("gl"),nu=()=>qt.world&&(qt.world.phase==="fight"||qt.world.phase==="clear")&&!We.menu;addEventListener("pointerdown",s=>{nu()&&(s.preventDefault(),document.activeElement?.blur?.(),s.button===0&&(Ai.fire=!0),s.button===2&&(Ai.ability=!0),s.button===1&&kd())});addEventListener("mousedown",s=>{s.button===1&&nu()&&s.preventDefault()});addEventListener("pointerup",s=>{s.button===0&&(Ai.fire=!1),s.button===2&&(Ai.ability=!1)});addEventListener("contextmenu",s=>{s.target.tagName!=="INPUT"&&s.preventDefault()});var Fd=0;function kd(){let s=performance.now();s-Fd<700||(Fd=s,qt.world.emit("ping",{i:qt.world.me,x:Math.round(We.ax*10)/10,y:Math.round(We.ay*10)/10}),Re("ping"))}var Tc=performance.now(),Od=0,Bd=0,iu=!1,rs={t:0,n:0};function Hd(s){let t=qt.world;if(!(!t||t.phase==="lobby")&&!(!qt.net&&We.menu)&&(Ai.mx=We.menu?0:(Ps.has("r")?1:0)-(Ps.has("l")?1:0),Ai.my=We.menu?0:(Ps.has("d")?1:0)-(Ps.has("u")?1:0),Ai.ax=We.ax,Ai.ay=We.ay,qt.bot&&qt.bot(t,Ai),t.update(Math.min(s,.3),Ai),Ai.dash=!1,qt.net?.up)){let e=qt.net.mode==="p2p"?1:2;(Od+=s)>.033*e&&(Od=0,qt.net.send("p",t.pack(),!0)),t.host&&t.phase==="fight"&&(Bd+=s)>.05*e&&(Bd=0,qt.net.send("e",t.packEnemies(),!0))}}function Vd(s){requestAnimationFrame(Vd);let t=Math.min(.1,Math.max(1e-4,(s-Tc)/1e3));if(Tc=s,qt.world&&!Qe.inLobby){let n=Qe.aim(We.mx,We.my);n&&(We.ax=n[0],We.ay=n[1])}Hd(t);let i=qt.world;i&&i.phase!=="lobby"&&i.run?.fights&&i.gridV!==void 0&&Qe.L&&!Qe.inLobby?(Qe.frame(i,t,We),Ld(qt)):(Qe.time+=t,!Qe.inLobby&&(!i||i.phase==="lobby")&&qt.showTanks(),Qe.g.clearRect(0,0,Qe.w,Qe.h),Qe.inLobby&&Qe.frameLobby(t)),nu()&&(rs.t+=t,rs.n++,rs.t>5&&(rs.n/rs.t<38&&Xt.q>0&&(qt.setQ(Xt.q-1),Ei("\u0423\u043F\u0440\u043E\u0441\u0442\u0438\u043B \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u043D\u0435 \u0442\u043E\u0440\u043C\u043E\u0437\u0438\u043B\u043E")),rs.t=rs.n=0))}var eg=new Worker(URL.createObjectURL(new Blob(["setInterval(()=>postMessage(0),33)"],{type:"text/javascript"})));eg.onmessage=()=>{if(!document.hidden){iu=!1;return}let s=performance.now(),t=(s-Tc)/1e3;t<.02||(Tc=s,iu=!0,qt.net&&Hd(t))};addEventListener("pagehide",()=>qt.net?.close());addEventListener("beforeunload",s=>{qt.world&&!["lobby","over"].includes(qt.world.phase)&&s.preventDefault()});location.hash.length>6&&(qt.code=location.hash.slice(1).replace(/[^a-z0-9]/g,""),qt.guest=!0,qt.net={up:!1,mode:"",ping:0,send(){},close(){}});qt.refresh();document.fonts?.load("20px 'Dela Gothic One'","\u0411\u0430\u0448\u043D\u044E").then(()=>{});window.game=qt;requestAnimationFrame(Vd);
