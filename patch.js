// оставляем только типовые пакеты; настройки фуршета по умолчанию
window.RIZZW_SEED.packages = window.RIZZW_SEED.packages.filter(p => p.kind === "package");
window.RIZZW_SEED.rev = "2026-11-25-fur-original-portions-v2";
// 22.10: цены пакетов по решению Люды: Гриль 5 300, Дорадо 6 400, Лосось 7 700 (19.10 временно были 4 800 / 5 980 / 7 200)
(function () {
  var P = { p1: 5300, p2: 6400, p3: 7700 };
  window.RIZZW_SEED.packages.forEach(function (p) { if (P[p.id]) p.price = P[p.id]; });
  var G = window.RIZZW_SEED.groupPrice || {};
  G["Банкет 1300"] = 5300; G["Банкет 1500"] = 6400; G["Банкет 1700"] = 7700;
  window.RIZZW_SEED.groupPrice = G;
  // один раз сбрасываем ручные цены пакетов из браузера, чтобы они не перебили новые
  try {
    if (!localStorage.getItem("rizzw-prices-reset-1022")) {
      var ov0 = JSON.parse(localStorage.getItem("rizzw-price-overrides") || "null");
      if (ov0) { delete ov0.p1; delete ov0.p2; delete ov0.p3; localStorage.setItem("rizzw-price-overrides", JSON.stringify(ov0)); }
      localStorage.setItem("rizzw-prices-reset-1022", "1");
    }
  } catch (e) {}
})();
// себестоимость фуршетных позиций по свежей выгрузке Айко от 17.10 (вечер)
(function () {
  var f = { d68: 47.86, d69: 29.94, d70: 133.37, d71: 136.52, d72: 13.51, d73: 134.31, d74: 58.32, d75: 46.51, d76: 26.83, d77: 17.92, d78: 15.00, d79: 29.41, d80: 19.08, d81: 17.51, d82: 155.27, d83: 30.31, d84: 98.82, d85: 66.41, d86: 89.98, d87: 54.25, d88: 30.14, d89: 133.11, d90: 36.36, d91: 21.43, d92: 28.22, d93: 10.07 };
  window.RIZZW_SEED.dishes.forEach(function (d) { if (f[d.id] !== undefined) d.cost = f[d.id]; });
})();
// себестоимость хлеба и напитков по техкарте «Меню Гриль 4800» из Айко (19.10): багет 220 ₽/кг (в Айко со *), дарницкий 86,75 ₽/кг,
// булочки = хлеб дарницкий 86,75 ₽/кг, морс «Ягодный» = вишня + брусника (17,07 + 30,13 за 0,4 л) = 118 ₽/л, вода 0,5 л = 31,28 ₽ (62,56 ₽/л)
(function () {
  var c = { d94: [220, true], d95: [86.75, false], d96: [86.75, false], d97: [118, false], d98: [62.56, false] };
  window.RIZZW_SEED.dishes.forEach(function (d) { var x = c[d.id]; if (x) { d.cost = x[0]; d.star = x[1]; if (d.group === "Нет в выгрузке Айко") d.group = "Хлеб и напитки (техкарта Айко)"; } });
})();
// Подтверждённые цены за порцию 200 мл: чай 2 ₽, кофе 22 ₽. Справочник хранит ставки за литр.
// Молоко, лимон и сахар: 3 + 9 + 1 ₽ за 55 г. Справочник хранит ставку за кг.
(function () {
  var drinks = { d99: 10, d100: 110, d101: 13 * 1000 / 55 };
  window.RIZZW_SEED.dishes.forEach(function (d) {
    if (drinks[d.id] === undefined) return;
    d.cost = drinks[d.id];
    d.group = "Напитки (подтверждённые цены)";
  });
})();
Object.assign(window.RIZZW_SEED.settings, { furTarget: 16, furFloor: 17, furMin: 0 });
// Люкс: пять горячих блюд на выбор (Рибай, ягнёнок, лосось, тунец, утка): каждый гость выбирает ОДНО; три гарнира: каждый гость выбирает ОДИН.
// Гости делятся по блюдам (например 10 рибаев, 10 лососей, 10 уток). В цене пакета заложены самые дорогие варианты (Рибай и спаржа).
(function () {
  var p = window.RIZZW_SEED.packages.find(function (x) { return x.id === "p6"; });
  if (!p) return;
  var hot = [
    { dish: "d61", title: "Стейк «Рибай»" },
    { dish: "d66", title: "Филе ягнёнка на мангале" },
    { dish: "d62", title: "Стейк лосося в сливочно-икорном соусе" },
    { dish: "d63", title: "Стейк тунца с кунжутом" },
    { dish: "d65", title: "Утиное филе «Магре» с ягодным соусом" } ];
  var side = [
    { dish: "d53", title: "Молодая спаржа с цветной капустой, томатами черри и болгарским перцем" },
    { dish: "d55", title: "Рис «Жасмин» с овощным миксом" },
    { dish: "d51", title: "Картофель «По-далматински» со шпинатом и специями" } ];
  var salad = [
    { dish: "d58", title: "Салат с ростбифом, нектарином и грецким орехом" },
    { dish: "d57", title: "Салат с креветками и карамелизированной грушей" },
    { dish: "d56", title: "Салат из хрустящих баклажанов и спелых томатов" } ];
  var out = [];
  p.lines.forEach(function (l) {
    if (l.sec === "Салаты") { if (l.dish === "d58") { l.title = "Салат на выбор гостя"; l.g = 150; l.grp = { id: "salad", label: "Салат на выбор гостя (один на гостя)", opts: salad }; out.push(l); } return; }
    if (l.sec === "Основное блюдо") { if (l.dish === "d61") { l.title = "Горячее на выбор гостя"; l.check = false; l.grp = { id: "hot", label: "Горячее на выбор гостя (одно блюдо на гостя)", opts: hot }; out.push(l); } return; }
    if (l.sec === "Гарнир") { if (l.dish === "d53") { l.title = "Гарнир на выбор гостя"; l.grp = { id: "side", label: "Гарнир на выбор гостя (один на гостя)", opts: side }; out.push(l); } return; }
    out.push(l);
  });
  p.lines = out;
  p.note = "Меню 1650 г заявлено. Каждый гость выбирает одно горячее из пяти (Рибай, ягнёнок, лосось, тунец, утка) и один гарнир из трёх. Салат тоже на выбор: один из трёх на гостя (порция 150 г, уточняется: 150 или 200). Во вкладке «Банкет» укажите, сколько порций чего. В цене пакета заложены самые дорогие варианты (Рибай, салат с ростбифом, спаржа). Граммовку порций проверьте. Цена пока не задана.";
})();
Object.assign(window.RIZZW_SEED.settings, { furTarget: 16, furFloor: 17, furMin: 0 });
// 13.11.2026: «Фуршет ноябрь», состав и порции с фото Люды.
// Уточнение Люды: себестоимость только из первого числового столбца фото.
// Брускетта с ростбифом: уточнено в чате 46,60 руб. за штуку.
(function () {
  var S = window.RIZZW_SEED;
  var menu = [
  {
    "dish": "d79",
    "title": "Канапе блин-ролл с лососем",
    "sec": "Закуски",
    "pcs": 1,
    "g": 0,
    "photo": 31.14
  },
  {
    "dish": "d81",
    "title": "Канапе тортилья с курицей",
    "sec": "Закуски",
    "pcs": 1,
    "g": 0,
    "photo": 18.14
  },
  {
    "dish": "fn-camembert-grape",
    "title": "Канапе камамбер с виноградом",
    "sec": "Закуски",
    "pcs": 1,
    "g": 0,
    "photo": 42.15,
    "newDish": true
  },
  {
    "dish": "d71",
    "title": "Брускетта с ростбифом",
    "sec": "Закуски",
    "pcs": 2,
    "g": 0,
    "photo": 46.6
  },
  {
    "dish": "d72",
    "title": "Брускетта с чатни помодорро",
    "sec": "Закуски",
    "pcs": 2,
    "g": 0,
    "photo": 11.89
  },
  {
    "dish": "d75",
    "title": "Канапе мини капрезе",
    "sec": "Закуски",
    "pcs": 1,
    "g": 0,
    "photo": 37.26
  },
  {
    "dish": "d5",
    "title": "Маслины / оливки",
    "sec": "Закуски",
    "g": 30,
    "photo": 43.74
  },
  {
    "dish": "d17",
    "title": "Фруктовая ваза",
    "sec": "Фрукты",
    "g": 100,
    "photo": 40.1
  },
  {
    "dish": "d18",
    "title": "Шашлык куриный",
    "sec": "Основное блюдо",
    "g": 100,
    "photo": 41.5
  },
  {
    "dish": "fn-turkey-sausages",
    "title": "Колбаски из индейки",
    "sec": "Основное блюдо",
    "g": 100,
    "photo": 48,
    "newDish": true
  },
  {
    "dish": "d38",
    "title": "Овощи на гриле",
    "sec": "Гарнир",
    "g": 75,
    "photo": 25.35
  },
  {
    "dish": "d2",
    "title": "Картофель мини пряный",
    "sec": "Гарнир",
    "g": 75,
    "photo": 5.5
  },
  {
    "dish": "d29",
    "title": "Салат Цезарь с курицей",
    "sec": "Салаты",
    "g": 50,
    "photo": 26
  },
  {
    "dish": "d9",
    "title": "Салат Греческий",
    "sec": "Салаты",
    "g": 50,
    "photo": 33.17
  }
];
  menu.push({dish:"fn-shrimp-canape",title:"Канапе с креветкой",sec:"Закуски",pcs:1,g:0,photo:18,newDish:true});
  menu.forEach(function (l) {
    var d = S.dishes.find(function (x) { return x.id === l.dish; });
    var unitCost = l.pcs ? l.photo : l.photo * 1000 / l.g;
    if (!d) {
      d = { id: l.dish, name: l.title, group: "Легкие закуски/фуршет", unit: l.pcs ? "шт" : "кг", cost: unitCost };
      S.dishes.push(d);
    } else {
      d.cost = unitCost;
      delete d.star;
      if (l.pcs) delete d.unitGuess;
    }
  });
  // Напитки: стоимость одной порции из сообщения; объём не указан.
  [
    ["fn-lemon", "Лимон", 9], ["fn-coffee", "Кофе", 22],
    ["fn-tea", "Чай", 2], ["fn-water", "Вода газ / без газа", 50]
  ].forEach(function (x) {
    S.dishes.push({ id: x[0], name: x[1] + " (порция)", group: "Напитки — Фуршет ноябрь", unit: "шт", cost: x[2] });
    menu.push({ dish: x[0], title: x[1], sec: "Напитки", g: 0, pcs: 1 });
  });
  S.dishes.push({ id: "fn-milk", name: "Молоко", group: "Напитки — Фуршет ноябрь", unit: "л", cost: 100 });
  menu.push({ dish: "fn-milk", title: "Молоко", sec: "Напитки", g: 30 });
  // Соусы: по 30 мл; себестоимость порции 8 и 12 рублей по сообщению Люды.
  [["fn-ketchup", "Кетчуп", "Дополнительно", 8], ["fn-cheese-sauce", "Соус сырный", "Дополнительно", 12]].forEach(function (x) {
    S.dishes.push({ id: x[0], name: x[1], group: "Фуршет ноябрь", unit: "л", cost: x[3] * 1000 / 30 });
    menu.push({ dish: x[0], title: x[1], sec: x[2], g: 30 });
  });
  S.packages.push({
    id: "p-furshet-november", name: "Фуршет ноябрь", price: 0, kind: "package", buffet: true,
    note: "Порции на одного гостя. Брускетты с ростбифом и с чатни — по 2 штуки. Напитки — по одной порции на гостя. Молоко и каждый соус — по 30 мл. Цена договорная.",
    lines: menu.map(function (l) { var row = { sec: l.sec, title: l.title, dish: l.dish, g: l.g }; if (l.pcs) row.pcs = l.pcs; return row; })
  });
})();
// 17.11: сверка Люкса с «Меню люкс.docx». Новые стоимости не подменяем нулём.
(function () {
  var S = window.RIZZW_SEED, p = S.packages.find(function (x) { return x.id === "p6"; });
  if (!p) return;
  // Люда: жюльен 89 руб. за порцию 100 г; пунш 422 руб/л; морс 86 руб/л.
  S.dishes.push({id:"lux-julienne-shrimp",name:"Жюльен с креветками и грибами",group:"Банкет LUX 1650",unit:"кг",cost:890});
  S.dishes.push({id:"lux-cherry-mors",name:"Морс вишнёвый",group:"Банкет LUX 1650",unit:"л",cost:86});
  S.dishes.find(function(d){return d.id === "d54";}).cost = 422;
  // Сверка фото iiko 17.11: повышаем только подорожавшие позиции.
  // Единицы LX ниже приведены к граммам меню и порционным ценам по решению Люды.
  var luxPhoto = {d47:423.64,d48:29.21,d49:63.69,d50:1492.06,d51:269.76,
    d52:1743.47,d53:549.60,d54:421.96,d55:303.76,d56:507.18,d57:1232.80,
    d58:1439.53,d60:612.15,d61:1871.26,d62:1325.26,d63:1013.29,
    d64:1100.01,d65:2008.93,d66:1000.12,d67:866.67};
  S.dishes.forEach(function(d){
    if (luxPhoto[d.id] !== undefined && luxPhoto[d.id] > d.cost) d.cost = luxPhoto[d.id];
  });
  // Люда подтвердила: цены LX относятся к порции, несмотря на «кг» в iiko.
  // Баклажаны 50 г = 30,67 руб. (не снижаем до 29,21), ролл 60 г = 63,69 руб.
  // Нормируем цену к кг только для расчёта; меню и выгрузки остаются в граммах.
  var luxPortionGrams = {d48:50,d49:60};
  ["d48", "d49"].forEach(function(id){
    var d = S.dishes.find(function(x){return x.id === id;});
    d.cost = d.cost * 1000 / luxPortionGrams[id];
    d.unit = "кг";
    delete d.unitGuess;
  });
  var grams = {d47:130,d64:130,d50:60,d49:60,d48:50,d52:40,d67:200};
  p.lines = p.lines.filter(function(l){return l.dish !== "d59";});
  p.lines.forEach(function(l){
    if (grams[l.dish] !== undefined) l.g = grams[l.dish];
    if (l.dish === "d48" || l.dish === "d49") { delete l.pcs; delete l.check; }
    if (l.grp) l.g = l.grp.id === "salad" ? 220 : 120;
    // Самое дорогое горячее по действующему справочнику — утка, не рибай.
    if (l.grp && l.grp.id === "hot") l.dish = "d65";
    if (l.dish === "d54") { l.title = "Пунш «Лесные ягоды»"; l.g = 400; }
  });
  p.lines.splice(1,0,{sec:"Закуски",title:"Жюльен с креветками и грибами",dish:"lux-julienne-shrimp",g:100});
  p.lines.push({sec:"Напитки",title:"Морс вишнёвый",dish:"lux-cherry-mors",g:400});
  p.lines.push({sec:"Напитки",title:"Чай",dish:"fn-tea",g:0,pcs:1});
  p.lines.push({sec:"Напитки",title:"Кофе",dish:"fn-coffee",g:0,pcs:1});
  p.name = "Люкс";
  p.price = 10000;
  p.note = "Каждый гость выбирает один салат (220 г), одно горячее (120 г) и один гарнир (120 г). Морс и пунш — по 400 мл каждого на гостя. Чай и кофе — по одной порции. Для базовой себестоимости выбраны самые дорогие варианты по справочнику: салат с ростбифом, утка, спаржа.";
})();
// 25.11, исправление: исходные нормы пакета не меняем. Добавляем только 5 отсутствовавших блюд.
// Порции новых блюд рассчитаны по техкарте дозаказа на 70 человек.
(function () {
  var S=window.RIZZW_SEED,p=S.packages.find(function(x){return x.id==="p-furshet-november";});
  if(!p)return;
  var original=JSON.parse(JSON.stringify(p.lines)),lineMap={},oldBad={};
  var additions=[
    {id:"fn-nov25-pork",title:"Колбаски свиные на гриле",kg:10,cost:5758.20,sec:"Основное блюдо"},
    {id:"fn-nov25-wings",title:"Куриные крылья",kg:10,cost:2857.40,sec:"Основное блюдо"},
    {id:"fn-nov25-meatballs",title:"Фрикадельки из индейки",kg:10,cost:6000,sec:"Основное блюдо",sourceEstimated:true},
    {id:"fn-nov25-cheese",title:"Сырное плато",kg:6,cost:6479.34,sec:"Закуски"},
    {id:"fn-nov25-bbq",title:"Соус Барбекю",kg:.5,cost:243.94,sec:"Дополнительно"}
  ];
  var archive=[
    {old:"d17",id:"fn-nov25-fruits",kg:11,cost:4411.44},
    {old:"d2",id:"fn-nov25-potatoes",kg:5,cost:561},
    {old:"d38",id:"fn-nov25-vegetables",kg:6,cost:2533.44}
  ];
  original.forEach(function(l){
    lineMap[l.dish]=l;
    oldBad[l.dish]={g:(l.g||0)*150/220,pcs:typeof l.pcs==="number"?l.pcs*150/220:undefined};
  });
  archive.forEach(function(a){
    var l=lineMap[a.old],d=S.dishes.find(function(x){return x.id===a.old;}),kg=l.g/1000*150+a.kg;
    // Старые ошибочные IDs сохраняются только для ранее сохранённых исторических записей.
    S.dishes.push({id:a.id,name:d.name,group:"Архив расчёта 150 + 70",unit:"кг",cost:(l.g/1000*150*d.cost+a.cost)/kg});
    lineMap[a.id]=l;oldBad[a.id]={g:kg*1000/220};
  });
  additions.forEach(function(a){
    S.dishes.push({id:a.id,name:a.title,group:"Фуршет ноябрь — дозаказ",unit:"кг",cost:a.cost/a.kg,sourceEstimated:!!a.sourceEstimated});
    var l={sec:a.sec,title:a.title,dish:a.id,g:a.kg*1000/70};
    p.lines.push(l);lineMap[a.id]=l;oldBad[a.id]={g:a.kg*1000/220};
  });
  p.supplementBasis={guests:70,addedFoodCost:21338.88};
  p.note="Исходные порции сохранены: канапе по 1 шт., брускетты по 2 шт. Добавлены пять блюд из техкарты дозаказа на 70 человек. Фрукты, картофель и овощи не дублировались и их прежние граммовки не менялись.";
  try{
    var flag="rizzw-fur-restore-portions-20261125";
    function near(a,b){return a==null&&b==null||Number.isFinite(Number(a))&&Number.isFinite(Number(b))&&Math.abs(Number(a)-Number(b))<1e-7;}
    if(!localStorage.getItem(flag)){
      var state=JSON.parse(localStorage.getItem("rizzw-banquet-calc-v1")||"null");
      if(state&&state.cur&&state.cur.pkg===p.id&&Array.isArray(state.cur.rows)){
        state.cur.rows.forEach(function(r){
          var l=lineMap[r.dish],bad=oldBad[r.dish];if(!l)return;
          var untouched=r.base&&r.dish===r.base.dish&&near(r.g,r.base.g)&&near(r.pcs,r.base.pcs);
          if(untouched||bad&&near(r.g,bad.g)&&near(r.pcs,bad.pcs)){
            r.dish=l.dish;r.g=l.g;r.pcs=l.pcs;r.base={dish:l.dish,g:l.g,pcs:l.pcs};
          }else if(r.dish!==l.dish){r.dish=l.dish;if(r.base&&lineMap[r.base.dish])r.base.dish=l.dish;}
        });
        additions.forEach(function(a){if(state.cur.rows.some(function(r){return r.dish===a.id;}))return;var l=lineMap[a.id];state.cur.rows.push({sec:l.sec,title:l.title,dish:l.dish,g:l.g,base:{dish:l.dish,g:l.g},removed:false});});
        localStorage.setItem("rizzw-banquet-calc-v1",JSON.stringify(state));
      }
      var fur=JSON.parse(localStorage.getItem("rizzw-banquet-calc-v1-fur")||"null");
      if(fur&&fur.packageId===p.id&&Array.isArray(fur.rows)){
        fur.rows.forEach(function(r){var l=lineMap[r.dish],bad=oldBad[r.dish];if(!l)return;var d=S.dishes.find(function(x){return x.id===r.dish;}),q=d.unit==="шт"?l.pcs:l.g,badQ=d.unit==="шт"?bad.pcs:bad.g;if(near(r.qty,badQ)||near(r.qty,q))r.qty=q;r.dish=l.dish;});
        additions.forEach(function(a){if(fur.rows.some(function(r){return r.dish===a.id;}))return;var l=lineMap[a.id];fur.rows.push({dish:l.dish,title:l.title,qty:l.g});});
        localStorage.setItem("rizzw-banquet-calc-v1-fur",JSON.stringify(fur));
      }
      localStorage.setItem(flag,"1");
    }
  }catch(e){}
})();
// 25.11: две независимые партии приготовления, единая цена за гостя.
(function(){
 var S=window.RIZZW_SEED,p=S.packages.find(x=>x.id==="p-furshet-november");if(!p)return;
 S.rev="2026-11-25-fur-two-orders-v3";
 var main=p.lines.slice(0,22).map(l=>Object.assign({},l,{batch:"main",batchLabel:"Основной фуршет",servings:150}));
 main.find(l=>/тортилья/i.test(l.title)).pcs=2;
 main.find(l=>/ростбиф/i.test(l.title)).pcs=1;
 var add=[
 ["fruits","Фруктовая ваза",11,4411.44,"Фрукты"],
 ["pork","Колбаски свиные на гриле",10,5758.20,"Основное блюдо"],
 ["wings","Куриные крылья",10,2857.40,"Основное блюдо"],
 ["meatballs","Фрикадельки из индейки",10,6000,"Основное блюдо"],
 ["potatoes","Картофель мини пряный",5,561,"Гарнир"],
 ["vegetables","Овощи на гриле",6,2533.44,"Гарнир"],
 ["cheese","Сырное плато",6,6479.34,"Закуски"],
 ["bbq","Соус Барбекю",.5,243.94,"Дополнительно"]];
 var extra=add.map(a=>{var id="fn-order70-"+a[0];S.dishes.push({id:id,name:a[1],group:"Дозаказ на 70 гостей",unit:"кг",cost:a[3]/a[2]});return {dish:id,title:a[1],sec:a[4],g:a[2]*1000/70,batch:"extra",batchLabel:"Дополнительное меню",servings:70};});
 p.lines=main.concat(extra);p.price=3700;p.orderGuests=220;p.batchPlan=true;
 p.note="Цена 3 700 ₽ за каждого гостя. Основной фуршет готовится на 150, дополнительное меню — на 70. Общее число гостей меняет выручку; объёмы приготовления задаются отдельно в двух блоках.";
 delete p.supplementBasis;
 try{
  var key="rizzw-banquet-calc-v1",state=JSON.parse(localStorage.getItem(key)||"null"),flag="rizzw-two-orders-20261125";
  function rows(old,fur){return p.lines.map(l=>{var r=l.batch==="main"?(old||[]).find(x=>x.dish===l.dish):null;var x=Object.assign({},r||{},l);if(fur){x.qty=r?r.qty:(S.dishes.find(d=>d.id===l.dish).unit==="шт"?l.pcs:l.g);if(/тортилья/i.test(l.title))x.qty=2;if(/ростбиф/i.test(l.title))x.qty=1;}else{x.base={dish:l.dish,g:l.g,pcs:l.pcs};x.removed=!!(r&&r.removed);}return x;});}
  if(state&&state.db&&state.db.rev!==S.rev){var i=state.db.packages.findIndex(x=>x.id===p.id);if(i>=0)state.db.packages[i]=JSON.parse(JSON.stringify(p));else state.db.packages.push(p);S.dishes.filter(d=>d.id.startsWith("fn-order70-")).forEach(d=>{if(!state.db.dishes.some(x=>x.id===d.id))state.db.dishes.push(d);});state.db.rev=S.rev;}
  if(!localStorage.getItem(flag)){
   if(state&&state.cur&&state.cur.pkg===p.id){state.cur.rows=rows(state.cur.rows,false);state.cur.guests=220;state.cur.manual=0;}
   var fur=JSON.parse(localStorage.getItem(key+"-fur")||"null");if(fur&&fur.packageId===p.id){fur.rows=rows(fur.rows,true);fur.guests=220;fur.price=3700;localStorage.setItem(key+"-fur",JSON.stringify(fur));}
   var ov=JSON.parse(localStorage.getItem("rizzw-price-overrides")||"{}");ov[p.id]=3700;localStorage.setItem("rizzw-price-overrides",JSON.stringify(ov));localStorage.setItem(flag,"1");
  }
  if(state)localStorage.setItem(key,JSON.stringify(state));
 }catch(e){}
})();
// Добавляем новую позицию в открытый расчёт этого пакета, сохраняя остальные правки.
// Сохранённые исторические банкеты не меняем. После ручного удаления повторно не добавляем.
try {
  var shrimpFlag = "rizzw-shrimp-added-20261113";
  if (!localStorage.getItem(shrimpFlag)) {
    var shrimpState = JSON.parse(localStorage.getItem("rizzw-banquet-calc-v1") || "null");
    if (shrimpState && shrimpState.cur && shrimpState.cur.pkg === "p-furshet-november" && Array.isArray(shrimpState.cur.rows) && !shrimpState.cur.rows.some(function(r){return r.dish === "fn-shrimp-canape";})) {
      shrimpState.cur.rows.push({sec:"Закуски",title:"Канапе с креветкой",dish:"fn-shrimp-canape",g:0,pcs:1,base:{dish:"fn-shrimp-canape",g:0,pcs:1},removed:false});
      localStorage.setItem("rizzw-banquet-calc-v1",JSON.stringify(shrimpState));
    }
    var shrimpFur = JSON.parse(localStorage.getItem("rizzw-banquet-calc-v1-fur") || "null");
    if (shrimpFur && shrimpFur.packageId === "p-furshet-november" && Array.isArray(shrimpFur.rows) && !shrimpFur.rows.some(function(r){return r.dish === "fn-shrimp-canape";})) {
      shrimpFur.rows.push({dish:"fn-shrimp-canape",title:"Канапе с креветкой",qty:1});
      localStorage.setItem("rizzw-banquet-calc-v1-fur",JSON.stringify(shrimpFur));
    }
    localStorage.setItem(shrimpFlag,"1");
  }
} catch (e) {}
// 13.11: аренда мармитов — внутренний расход 13 000 руб. на открытое мероприятие.
try {
  if (!localStorage.getItem("rizzw-marmite-added-20261113")) {
    var rentalState=JSON.parse(localStorage.getItem("rizzw-banquet-calc-v1")||"null");
    if(rentalState && rentalState.cur && rentalState.cur.pkg==="p-furshet-november" && rentalState.cur.marmiteRent==null){rentalState.cur.marmiteRent=13000;rentalState.cur.suppliesOn=true;localStorage.setItem("rizzw-banquet-calc-v1",JSON.stringify(rentalState));}
    var rentalFur=JSON.parse(localStorage.getItem("rizzw-banquet-calc-v1-fur")||"null");
    if(rentalFur && rentalFur.packageId==="p-furshet-november" && rentalFur.marmiteRent==null){rentalFur.marmiteRent=13000;rentalFur.suppliesOn=true;localStorage.setItem("rizzw-banquet-calc-v1-fur",JSON.stringify(rentalFur));}
    localStorage.setItem("rizzw-marmite-added-20261113","1");
  }
} catch(e) {}
// 16.12. Один пакет на любое число гостей. Старые записи сохраняют свои строки.
(function(){
 const seed=window.RIZZW_SEED, p=seed.packages.find(x=>x.id==="p-furshet-november");
 const original=p.lines;
 const duplicate={"fn-order70-fruits":"d17","fn-order70-potatoes":"d2","fn-order70-vegetables":"d38"};
 const canonical=id=>duplicate[id]||id;
 function plain(r){
   const {batch,batchLabel,servings,...values}=r;
   return values;
 }
 // Нормы единого фуршета на гостя. Порядок одинаков в редакторах и документах.
 const menu=[
   ["Закуски",["d79","d81","fn-camembert-grape","d71","d72","d75","fn-shrimp-canape","d5","fn-order70-cheese"]],
   ["Салаты",["d29","d9"]],
   ["Основное блюдо",["d18","fn-turkey-sausages","fn-order70-pork","fn-order70-wings","fn-order70-meatballs"]],
   ["Гарнир",["d38","d2"]],
   ["Фрукты",["d17"]],
   ["Напитки",["fn-lemon","fn-coffee","fn-tea","fn-water","fn-milk"]],
   ["Дополнительно",["fn-ketchup","fn-cheese-sauce","fn-order70-bbq"]]
 ];
 const grams={d5:30,"fn-order70-cheese":30,d29:50,d9:50,d38:60,d2:60,d17:100,
   "fn-milk":30,"fn-ketchup":30,"fn-cheese-sauce":30,"fn-order70-bbq":10};
 p.lines=menu.flatMap(([sec,ids])=>ids.map(id=>{
   const l=plain(original.find(x=>x.dish===id));
   l.sec=sec;
   if(!l.pcs)l.g=sec==="Основное блюдо"?100:grams[id];
   return l;
 }));
 const previous={d5:20,"fn-order70-cheese":25,d29:35,d9:35,d2:55,
   "fn-milk":20,"fn-ketchup":20,"fn-cheese-sauce":20,"fn-order70-bbq":2};
 function organize(rows,fur,update){
   if(!rows||rows.some(r=>r.batch))return;
   for(const r of rows){
     const id=r.base?.dish||r.dish,line=p.lines.find(l=>l.dish===id);
     if(!line||(!fur&&r.base===null))continue;
     r.sec=line.sec;
     if(!update||!previous[id])continue;
     if(fur){if(r.qty===previous[id])r.qty=line.g;}
     else if(r.base){
       if(r.base.g===previous[id]){
         if(r.dish===id&&r.g===r.base.g)r.g=line.g;
         r.base.g=line.g;
       }
     }else if(r.g===previous[id])r.g=line.g;
   }
   const rank=r=>{const i=menu.findIndex(([sec])=>sec===r.sec);return i<0?menu.length:i;};
   const order=r=>{const i=p.lines.findIndex(l=>l.dish===(r.base?.dish||r.dish));return i<0?p.lines.length:i;};
   rows.sort((a,b)=>rank(a)-rank(b)||order(a)-order(b));
 }
 delete p.batchPlan;delete p.orderGuests;
 p.name="Фуршет";
 p.note="Порции указаны на одного гостя. Количество гостей определяет объём заказа и стоимость меню.";
 const key="rizzw-banquet-calc-v1",flag="rizzw-unified-20261216";
 function migrate(draft,fur){
   if(!draft||(!fur&&draft.id&&draft.date&&draft.date<"2026-12-16")||(fur?draft.packageId:draft.pkg)!==p.id||!draft.rows?.some(r=>r.batch))return;
   const rows=[],seen=new Set();
   for(const r of draft.rows){
     if(!r.batch){rows.push(r);continue;}
     const id=canonical(r.dish);
     if(seen.has(id))continue;
     seen.add(id);
     const group=draft.rows.filter(x=>x.batch&&canonical(x.dish)===id);
     const line=p.lines.find(x=>x.dish===id);
     if(!line){rows.push(plain(r));continue;}
     const field=fur?"qty":line.pcs?"pcs":"g";
     const active=group.filter(x=>!x.removed&&Number(x[field])>0);
     const edited=active.find(x=>{
       const old=original.find(l=>l.dish===x.dish);
       return old&&Math.abs(x[field]-(old.pcs||old.g))>.005;
     });
     const row=plain(edited||active[0]||r);
     row.dish=id;
     row[field]=edited?edited[field]:line.pcs||line.g;
     if(!fur){
       row.base={dish:id,g:line.g,pcs:line.pcs};
       row.removed=!active.length;
     }else if(!active.length)continue;
     rows.push(row);
   }
   draft.rows=rows;
   if(!fur&&draft.manual==null)draft.manual=0;
 }
 try{
   const state=JSON.parse(localStorage.getItem(key)||"null");
   const saved=state?.db?.packages?.find(x=>x.id===p.id);
   if(saved?.batchPlan){
     Object.assign(saved,p,{price:saved.price||p.price});
     delete saved.batchPlan;delete saved.orderGuests;
   }
   // Обновляем стандартные порции, не трогая ручные правки и сохранённые банкеты.
   if(saved&&!saved.hot100){
     const hot=p.lines.filter(l=>l.sec==="Основное блюдо");
     for(const line of hot){
       const old=saved.lines.find(l=>l.dish===line.dish);
       if(!old||![45,70].includes(old.g))continue;
       const draft=state.cur;
       if(draft?.pkg===p.id&&!draft.id){
         const r=draft.rows.find(r=>r.base?.dish===line.dish&&!r.batch);
         if(r&&r.base.g===old.g){
           if(r.dish===line.dish&&r.g===old.g)r.g=100;
           r.base.g=100;
         }
       }
       old.g=100;
     }
     saved.hot100=true;
   }
   if(!localStorage.getItem(flag)){
     const fur=JSON.parse(localStorage.getItem(key+"-fur")||"null");
     if(state?.cur?.pkg===p.id||fur?.packageId===p.id)
       localStorage.setItem(flag+"-backup",JSON.stringify({cur:state?.cur,fur}));
     migrate(state?.cur,false);migrate(fur,true);
     if(fur)localStorage.setItem(key+"-fur",JSON.stringify(fur));
   }
   const grouped="rizzw-grouped-20261216",update=!localStorage.getItem(grouped);
   organize(saved?.lines,false,update);
   if(state?.cur?.pkg===p.id)organize(state.cur.rows,false,update&&!state.cur.id);
   const buffet=JSON.parse(localStorage.getItem(key+"-fur")||"null");
   if(buffet?.packageId===p.id){
     organize(buffet.rows,true,update);
     localStorage.setItem(key+"-fur",JSON.stringify(buffet));
   }
   if(state)localStorage.setItem(key,JSON.stringify(state));
   localStorage.setItem(grouped,"1");
   localStorage.setItem(flag,"1");
 }catch(e){console.warn("Фуршет: не удалось обновить черновик",e);}
})();
// цены пакетов, которые вы задали сами (вкладка «Пакеты»), не пропадают при обновлении калькулятора
try {
  var _ov = JSON.parse(localStorage.getItem("rizzw-price-overrides") || "null");
  var decemberPriceFlag = "rizzw-december-24-price-reset-20261202";
  if (!localStorage.getItem(decemberPriceFlag)) {
    if (_ov) {
      delete _ov["p-december-04"];
      localStorage.setItem("rizzw-price-overrides", JSON.stringify(_ov));
    }
    localStorage.setItem(decemberPriceFlag, "1");
  }
  if (_ov) window.RIZZW_SEED.packages.forEach(function (p) {
    if (typeof _ov[p.id] === "number" && isFinite(_ov[p.id]) && _ov[p.id] >= 0) {
      p.price = _ov[p.id];
      if (p.price > 0) { p.name = p.name.replace(/\s*\(цена не задана\)/, ""); p.note = (p.note || "").replace(/\s*Цена пока не задана\./, ""); }
    }
  });
} catch (e) {}
// при смене версии данных не теряем сохранённые банкеты из этого браузера
try {
  var _s = JSON.parse(localStorage.getItem("rizzw-banquet-calc-v1") || "null");
  if (_s && _s.db && _s.db.rev !== window.RIZZW_SEED.rev && Array.isArray(_s.db.banquets) && _s.db.banquets.length) window.RIZZW_SEED.banquets = _s.db.banquets;
} catch (e) {}
// собранные в конструкторе меню (индивидуальные пакеты) тоже не теряем при смене версии данных
try {
  var _s2 = JSON.parse(localStorage.getItem("rizzw-banquet-calc-v1") || "null");
  if (_s2 && _s2.db && _s2.db.rev !== window.RIZZW_SEED.rev && Array.isArray(_s2.db.packages)) {
    var _keep = _s2.db.packages.filter(function (p) { return p && p.kind === "custom"; });
    if (_keep.length) window.RIZZW_SEED.packages = window.RIZZW_SEED.packages.concat(_keep);
  }
} catch (e) {}
// выбор блюда в строке меню подключается после основных скриптов
document.addEventListener("DOMContentLoaded", function () {
  ["choice.js", "group.js", "ref.js", "kitchen.js", "ct.js?v=20261214-olivier", "tk.js?v=20261202-turnkey-exports"].forEach(function (f) { var s = document.createElement("script"); s.src = f; s.async = false; document.body.appendChild(s); });
});
