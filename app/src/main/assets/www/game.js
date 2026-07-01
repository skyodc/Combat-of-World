// Compass Wars v4 - Browser playable prototype with AI wars
// Uses CDN map data: world-atlas TopoJSON.

const COUNTRIES = {
  // Europe
  "008": "Arnavutluk", "020": "Andorra", "040": "Avusturya", "112": "Belarus", "056": "Belçika",
  "070": "Bosna-Hersek", "100": "Bulgaristan", "191": "Hırvatistan", "196": "Kıbrıs", "203": "Çekya",
  "208": "Danimarka", "233": "Estonya", "246": "Finlandiya", "250": "Fransa", "276": "Almanya",
  "300": "Yunanistan", "348": "Macaristan", "352": "İzlanda", "372": "İrlanda", "380": "İtalya",
  "428": "Letonya", "438": "Lihtenştayn", "440": "Litvanya", "442": "Lüksemburg", "470": "Malta",
  "498": "Moldova", "492": "Monako", "499": "Karadağ", "528": "Hollanda", "807": "Kuzey Makedonya",
  "578": "Norveç", "616": "Polonya", "620": "Portekiz", "642": "Romanya", "643": "Rusya",
  "674": "San Marino", "688": "Sırbistan", "703": "Slovakya", "705": "Slovenya", "724": "İspanya",
  "752": "İsveç", "756": "İsviçre", "792": "Türkiye", "804": "Ukrayna", "826": "Birleşik Krallık",
  "336": "Vatikan",
  // Caucasus / Middle East
  "051": "Ermenistan", "031": "Azerbaycan", "268": "Gürcistan", "760": "Suriye", "368": "Irak",
  "364": "İran", "422": "Lübnan", "376": "İsrail", "275": "Filistin", "400": "Ürdün",
  // Arabian Peninsula
  "682": "Suudi Arabistan", "414": "Kuveyt", "048": "Bahreyn", "634": "Katar", "784": "BAE",
  "512": "Umman", "887": "Yemen",
  // North Africa
  "504": "Fas", "012": "Cezayir", "788": "Tunus", "434": "Libya", "818": "Mısır", "729": "Sudan",
  "004": "Afganistan", "024": "Angola", "032": "Arjantin", "036": "Avustralya", "044": "Bahamalar", "050": "Bangladeş", "052": "Barbados", "084": "Belize", "204": "Benin", "064": "Butan", "068": "Bolivya", "072": "Botsvana", "076": "Brezilya", "096": "Brunei", "854": "Burkina Faso", "108": "Burundi", "132": "Yeşil Burun", "116": "Kamboçya", "120": "Kamerun", "124": "Kanada", "140": "Orta Afrika Cumhuriyeti", "148": "Çad", "152": "Şili", "156": "Çin", "170": "Kolombiya", "174": "Komorlar", "178": "Kongo", "180": "Kongo DC", "188": "Kosta Rika", "384": "Fildişi Sahili", "192": "Küba", "262": "Cibuti", "212": "Dominika", "214": "Dominik Cumhuriyeti", "218": "Ekvador", "222": "El Salvador", "226": "Ekvator Ginesi", "232": "Eritre", "231": "Etiyopya", "242": "Fiji", "266": "Gabon", "270": "Gambiya", "288": "Gana", "320": "Guatemala", "324": "Gine", "624": "Gine-Bissau", "328": "Guyana", "332": "Haiti", "340": "Honduras", "356": "Hindistan", "360": "Endonezya", "388": "Jamaika", "392": "Japonya", "398": "Kazakistan", "404": "Kenya", "296": "Kiribati", "408": "Kuzey Kore", "410": "Güney Kore", "417": "Kırgızistan", "418": "Laos", "426": "Lesotho", "430": "Liberya", "450": "Madagaskar", "454": "Malavi", "458": "Malezya", "462": "Maldivler", "466": "Mali", "478": "Moritanya", "480": "Mauritius", "484": "Meksika", "496": "Moğolistan", "104": "Myanmar", "516": "Namibya", "524": "Nepal", "554": "Yeni Zelanda", "558": "Nikaragua", "562": "Nijer", "566": "Nijerya", "586": "Pakistan", "591": "Panama", "598": "Papua Yeni Gine", "600": "Paraguay", "604": "Peru", "608": "Filipinler", "646": "Ruanda", "659": "Saint Kitts ve Nevis", "662": "Saint Lucia", "670": "Saint Vincent", "882": "Samoa", "678": "Sao Tome ve Principe", "686": "Senegal", "690": "Seyşeller", "694": "Sierra Leone", "702": "Singapur", "090": "Solomon Adaları", "706": "Somali", "710": "Güney Afrika", "728": "Güney Sudan", "144": "Sri Lanka", "740": "Surinam", "748": "Esvatini", "762": "Tacikistan", "834": "Tanzanya", "764": "Tayland", "626": "Doğu Timor", "768": "Togo", "776": "Tonga", "780": "Trinidad ve Tobago", "795": "Türkmenistan", "798": "Tuvalu", "800": "Uganda", "858": "Uruguay", "860": "Özbekistan", "548": "Vanuatu", "862": "Venezuela", "704": "Vietnam", "894": "Zambiya", "716": "Zimbabve", "840": "ABD",
  "XKX": "Kosova", "ESH": "Batı Sahra"
};

const LAND_NEIGHBORS = {
  "008": ["499","688","807","300"], "020": ["250","724"], "040": ["276","203","703","348","705","380","756","438"],
  "112": ["428","440","616","804","643"], "056": ["250","442","276","528"], "070": ["191","688","499"],
  "100": ["642","688","807","300","792"], "191": ["705","348","688","070","499"], "196": [],
  "203": ["276","616","703","040"], "208": ["276","752"], "233": ["428","643"], "246": ["752","578","643"],
  "250": ["056","442","276","756","380","724","020","492"], "276": ["208","616","203","040","756","250","442","056","528"],
  "300": ["008","807","100","792"], "348": ["040","703","804","642","688","191","705"], "352": [], "372": ["826"],
  "380": ["250","756","040","705","674","336"], "428": ["233","643","112","440"], "438": ["756","040"],
  "440": ["428","112","616","643"], "442": ["056","276","250"], "470": [], "498": ["642","804"], "492": ["250"],
  "499": ["191","070","688","008"], "528": ["056","276"], "807": ["688","100","300","008"], "578": ["752","246","643"],
  "616": ["276","203","703","804","112","440","643"], "620": ["724"], "642": ["804","498","348","688","100"],
  "643": ["578","246","233","428","440","616","112","804","268","031","364"], "674": ["380"],
  "688": ["348","642","100","807","008","499","070","191"], "703": ["616","804","348","040","203"], "705": ["380","040","348","191"],
  "724": ["620","250","020"], "752": ["578","246","208"], "756": ["250","276","040","380","438"], "792": ["100","300","268","051","031","760","368","364"],
  "804": ["616","112","643","703","348","642","498"], "826": ["372","250"], "336": ["380"], "051": ["792","268","031","364"],
  "031": ["643","268","051","792","364"], "268": ["643","031","051","792"], "760": ["792","368","400","376","422"],
  "368": ["792","760","400","682","414","364"], "364": ["792","051","031","643","368"], "422": ["760","376"],
  "376": ["422","760","400","275","818"], "275": ["376","400","818"], "400": ["760","368","682","376","275"],
  "682": ["400","368","414","634","784","512","887"], "414": ["368","682"], "048": [], "634": ["682"], "784": ["682","512"],
  "512": ["784","682","887"], "887": ["682","512"], "504": ["012"], "012": ["504","788","434","729"],
  "788": ["012","434"], "434": ["788","012","818","729"], "818": ["434","729","376","275"], "729": ["818","434","012"]
};


Object.assign(LAND_NEIGHBORS, {
  "840":["124","484"], "124":["840"], "484":["840","084","320"], "084":["484","320"], "320":["484","084","222","340"],
  "222":["320","340"], "340":["320","222","558"], "558":["340","188"], "188":["558","591"], "591":["188","170"],
  "170":["591","862","076","604","218"], "862":["170","076","328"], "328":["862","076","740"], "740":["328","076"],
  "076":["862","170","604","068","600","032","858","328","740"], "218":["170","604"], "604":["218","170","076","068","152"],
  "068":["604","076","600","032","152"], "600":["068","076","032"], "858":["076","032"], "032":["152","068","600","076","858"],
  "152":["604","068","032"],

  "156":["408","410","496","643","398","417","762","004","586","356","524","064","104","418","704"], 
  "356":["586","156","524","064","050","104","144"], "586":["004","364","156","356"], "004":["364","795","860","762","156","586"],
  "398":["643","156","417","860","795"], "860":["398","417","762","004","795"], "417":["398","156","762","860"],
  "762":["417","156","004","860"], "795":["398","860","004","364"], "496":["643","156"], "408":["156","410","643"],
  "410":["408"], "392":[], "524":["156","356"], "064":["156","356"], "050":["356","104"], "104":["356","050","156","418","764"],
  "418":["104","156","704","764","116"], "704":["156","418","116"], "764":["104","418","116","458"], "116":["764","418","704"],
  "458":["764","360","096"], "360":["458","598","626"], "608":[], "702":["458"], "096":["458"], "626":["360"],
  "036":[], "554":[], "598":["360"],

  "818":["434","729","376","275"], "729":["818","434","012","728","148","140","231"], "728":["729","231","404","800","180","140"],
  "231":["729","728","404","706","262","232"], "232":["729","231","262"], "262":["232","231","706"], "706":["262","231","404"],
  "404":["231","706","728","800","834"], "800":["728","404","834","646","180"], "646":["800","834","108","180"],
  "108":["646","834","180"], "834":["404","800","646","108","454","508","894"], "454":["834","508","894"],
  "508":["834","454","894","716","748","710"], "894":["180","834","454","508","716","024"], "716":["894","508","710","072"],
  "710":["516","072","716","508","748","426"], "516":["024","894","072","710"], "072":["516","716","710"], "024":["516","894","180","178"],
  "180":["728","800","646","108","834","894","024","178","140"], "178":["180","024","266","120","140"], "266":["178","120","226"],
  "120":["566","148","140","178","266","226"], "226":["120","266"], "566":["204","562","148","120"], "204":["768","854","562","566"],
  "768":["288","854","204"], "288":["384","854","768"], "384":["430","324","466","854","288"], "430":["694","324","384"],
  "694":["324","430"], "324":["624","686","466","384","430","694"], "624":["686","324"], "686":["478","466","324","624","270"],
  "270":["686"], "478":["732","012","466","686"], "466":["012","562","854","384","324","686","478"], "854":["466","562","204","768","288","384"],
  "562":["012","434","148","566","204","854","466"], "148":["434","729","140","120","566","562"], "140":["148","729","728","180","178","120"],
  "732":["504","012","478"],

  "036":[], "554":[], "242":[], "090":[], "548":[], "776":[], "882":[], "798":[], "296":[]
});


// v14b komşulukları
Object.assign(LAND_NEIGHBORS, {
  "XKX": ["688","499","807","008"],
  "688": Array.from(new Set([...(LAND_NEIGHBORS["688"] || []), "XKX"])),
  "499": Array.from(new Set([...(LAND_NEIGHBORS["499"] || []), "XKX"])),
  "807": Array.from(new Set([...(LAND_NEIGHBORS["807"] || []), "XKX"])),
  "008": Array.from(new Set([...(LAND_NEIGHBORS["008"] || []), "XKX"])),

  "ESH": ["504","478","012"],
  "504": Array.from(new Set([...(LAND_NEIGHBORS["504"] || []), "ESH"])),
  "478": Array.from(new Set([...(LAND_NEIGHBORS["478"] || []), "ESH"])),
  "012": Array.from(new Set([...(LAND_NEIGHBORS["012"] || []), "ESH"]))
});


const SEA_LANES = {
  "826": { E:"528", SE:"056", S:"250", SW:"372", N:"578" }, "372": { E:"826", SE:"250" }, "352": { SE:"826", E:"578" },
  "578": { S:"208", SE:"752", SW:"826", W:"352" }, "752": { SW:"208", E:"246", W:"578" }, "208": { N:"578", NE:"752", S:"276", SW:"826" },
  "620": { S:"504", E:"724", NE:"250" }, "724": { S:"504", SE:"012", E:"380", NE:"250" }, "250": { S:"012", SE:"380", NW:"826", W:"724" },
  "380": { S:"788", SE:"434", E:"300", SW:"012", W:"724" }, "470": { N:"380", W:"788", E:"434" },
  "300": { S:"818", SE:"196", E:"792", SW:"434", W:"380" }, "196": { N:"792", S:"818", E:"760", SE:"376", W:"300" },
  "792": { S:"196", SW:"818", W:"300", SE:"760", NE:"643" }, "504": { N:"620", NE:"724", E:"012" },
  "012": { N:"724", NE:"250", E:"788", NW:"620" }, "788": { N:"380", E:"434", W:"012", NE:"470" },
  "434": { N:"380", NE:"300", E:"818", W:"788" }, "818": { N:"300", NE:"376", NW:"196", E:"682", W:"434" },
  "376": { W:"818", NW:"196", S:"682" }, "422": { W:"196", S:"376", N:"792" }, "760": { W:"196", N:"792", S:"400" },
  "682": { W:"818", E:"784", SE:"887", NE:"414", S:"729" }, "887": { N:"682", E:"512", SW:"729" },
  "512": { W:"887", NW:"682", N:"784", NE:"364" }, "784": { W:"682", E:"512", N:"364", NW:"634" },
  "634": { W:"682", E:"784", N:"364" }, "048": { W:"682", E:"634", N:"364" }, "414": { S:"682", N:"368", E:"364" },
  "364": { S:"784", SW:"634", W:"414", NW:"368", N:"643" }, "268": { W:"792", N:"643", S:"031" },
  "031": { W:"792", N:"643", S:"364" }, "643": { SW:"792", S:"364", W:"804", NW:"246" }
};


Object.assign(SEA_LANES, {
  "840": { E:"826", W:"392", S:"484" },
  "124": { E:"826", W:"643", S:"840" },
  "484": { N:"840", SE:"591", E:"192" },
  "076": { E:"024", NE:"686", N:"840" },
  "032": { E:"710", NE:"076" },
  "710": { W:"032", E:"036", N:"024" },
  "024": { W:"076", S:"710", N:"178" },
  "356": { SE:"360", SW:"682", E:"104" },
  "156": { E:"392", SE:"704", S:"356", N:"643" },
  "392": { W:"156", E:"840", SW:"410" },
  "036": { W:"710", N:"360", E:"554" },
  "360": { S:"036", N:"458", E:"598" },
  "608": { W:"704", S:"360", N:"392" }
});


// v14b deniz rotaları
Object.assign(SEA_LANES, {
  "ESH": { N:"504", S:"478", W:"620" },
  "620": Object.assign({}, SEA_LANES["620"] || {}, { S:"ESH" }),
  "504": Object.assign({}, SEA_LANES["504"] || {}, { S:"ESH" }),
  "478": Object.assign({}, SEA_LANES["478"] || {}, { N:"ESH" })
});


const directions = ["N","NE","E","SE","S","SW","W","NW"];
const directionNames = { N:"Kuzey", NE:"Kuzeydoğu", E:"Doğu", SE:"Güneydoğu", S:"Güney", SW:"Güneybatı", W:"Batı", NW:"Kuzeybatı" };
const needleAngles = { N:0, NE:45, E:90, SE:135, S:180, SW:225, W:270, NW:315 };

const countryColors = {};
const COLOR_PALETTE = [
  "#64748b", "#0ea5e9", "#22c55e", "#f59e0b", "#8b5cf6", "#14b8a6",
  "#84cc16", "#06b6d4", "#a855f7", "#f97316", "#10b981", "#3b82f6",
  "#eab308", "#6366f1", "#0891b2", "#65a30d", "#9333ea", "#0284c7"
];
Object.keys(COUNTRIES).forEach((id, index) => {
  countryColors[id] = COLOR_PALETTE[index % COLOR_PALETTE.length];
});

// Oyun dengesi için 2026 açık kaynak askeri güç verilerinden esinlenen yaklaşık değerler.
// Değerler birebir envanter iddiası değil; combat simülasyonu için normalize edilmiştir.
const MILITARY_BASE = {
  "XKX": { soldiers: 5000, aircraft: 0, tanks: 0, submarines: 0 },
  "ESH": { soldiers: 12000, aircraft: 0, tanks: 10, submarines: 0 },
  "643": { soldiers: 1320000, aircraft: 4200, tanks: 5750, submarines: 63 },
  "792": { soldiers: 355000, aircraft: 1050, tanks: 2238, submarines: 12 },
  "250": { soldiers: 205000, aircraft: 970, tanks: 220, submarines: 10 },
  "826": { soldiers: 150000, aircraft: 660, tanks: 220, submarines: 10 },
  "276": { soldiers: 181000, aircraft: 620, tanks: 300, submarines: 6 },
  "380": { soldiers: 165000, aircraft: 850, tanks: 200, submarines: 8 },
  "724": { soldiers: 120000, aircraft: 510, tanks: 327, submarines: 2 },
  "616": { soldiers: 202000, aircraft: 470, tanks: 1050, submarines: 1 },
  "804": { soldiers: 900000, aircraft: 320, tanks: 1800, submarines: 0 },
  "300": { soldiers: 142000, aircraft: 630, tanks: 1240, submarines: 11 },
  "752": { soldiers: 24000, aircraft: 260, tanks: 120, submarines: 5 },
  "578": { soldiers: 26000, aircraft: 170, tanks: 52, submarines: 6 },
  "246": { soldiers: 24000, aircraft: 190, tanks: 200, submarines: 0 },
  "208": { soldiers: 17000, aircraft: 120, tanks: 44, submarines: 0 },
  "528": { soldiers: 41000, aircraft: 170, tanks: 18, submarines: 4 },
  "056": { soldiers: 26000, aircraft: 120, tanks: 0, submarines: 0 },
  "756": { soldiers: 21000, aircraft: 150, tanks: 134, submarines: 0 },
  "040": { soldiers: 23000, aircraft: 110, tanks: 56, submarines: 0 },
  "203": { soldiers: 28000, aircraft: 95, tanks: 116, submarines: 0 },
  "642": { soldiers: 71000, aircraft: 150, tanks: 400, submarines: 0 },
  "348": { soldiers: 37000, aircraft: 60, tanks: 176, submarines: 0 },
  "100": { soldiers: 37000, aircraft: 65, tanks: 90, submarines: 0 },
  "688": { soldiers: 28000, aircraft: 120, tanks: 220, submarines: 0 },
  "191": { soldiers: 15000, aircraft: 80, tanks: 75, submarines: 0 },
  "705": { soldiers: 7000, aircraft: 40, tanks: 44, submarines: 0 },
  "703": { soldiers: 14000, aircraft: 50, tanks: 30, submarines: 0 },
  "112": { soldiers: 48000, aircraft: 200, tanks: 500, submarines: 0 },
  "440": { soldiers: 23000, aircraft: 20, tanks: 0, submarines: 0 },
  "428": { soldiers: 7000, aircraft: 10, tanks: 0, submarines: 0 },
  "233": { soldiers: 7700, aircraft: 10, tanks: 0, submarines: 0 },
  "620": { soldiers: 27000, aircraft: 90, tanks: 37, submarines: 2 },
  "372": { soldiers: 8000, aircraft: 20, tanks: 0, submarines: 0 },
  "352": { soldiers: 0, aircraft: 0, tanks: 0, submarines: 0 },
  "008": { soldiers: 8000, aircraft: 20, tanks: 0, submarines: 0 },
  "070": { soldiers: 9000, aircraft: 30, tanks: 45, submarines: 0 },
  "499": { soldiers: 2000, aircraft: 10, tanks: 0, submarines: 0 },
  "807": { soldiers: 8000, aircraft: 20, tanks: 30, submarines: 0 },
  "196": { soldiers: 12000, aircraft: 10, tanks: 80, submarines: 0 },

  "364": { soldiers: 610000, aircraft: 550, tanks: 1713, submarines: 19 },
  "818": { soldiers: 440000, aircraft: 1100, tanks: 3620, submarines: 8 },
  "682": { soldiers: 257000, aircraft: 890, tanks: 1062, submarines: 0 },
  "012": { soldiers: 130000, aircraft: 550, tanks: 1700, submarines: 6 },
  "504": { soldiers: 200000, aircraft: 250, tanks: 1200, submarines: 0 },
  "368": { soldiers: 200000, aircraft: 360, tanks: 400, submarines: 0 },
  "760": { soldiers: 170000, aircraft: 450, tanks: 2000, submarines: 0 },
  "376": { soldiers: 170000, aircraft: 600, tanks: 1370, submarines: 5 },
  "400": { soldiers: 100000, aircraft: 260, tanks: 1400, submarines: 0 },
  "784": { soldiers: 65000, aircraft: 550, tanks: 350, submarines: 0 },
  "414": { soldiers: 17000, aircraft: 120, tanks: 350, submarines: 0 },
  "634": { soldiers: 12000, aircraft: 100, tanks: 90, submarines: 0 },
  "048": { soldiers: 8200, aircraft: 110, tanks: 180, submarines: 0 },
  "512": { soldiers: 42000, aircraft: 130, tanks: 120, submarines: 0 },
  "887": { soldiers: 45000, aircraft: 180, tanks: 600, submarines: 0 },
  "788": { soldiers: 36000, aircraft: 150, tanks: 180, submarines: 0 },
  "434": { soldiers: 30000, aircraft: 120, tanks: 500, submarines: 0 },
  "729": { soldiers: 104000, aircraft: 190, tanks: 400, submarines: 0 },
  "268": { soldiers: 37000, aircraft: 70, tanks: 140, submarines: 0 },
  "031": { soldiers: 126000, aircraft: 150, tanks: 900, submarines: 0 },
  "051": { soldiers: 45000, aircraft: 60, tanks: 120, submarines: 0 },
  "422": { soldiers: 80000, aircraft: 70, tanks: 300, submarines: 0 },
  "275": { soldiers: 5000, aircraft: 0, tanks: 0, submarines: 0 }
};

function defaultMilitaryStats(id) {
  // Mikro devletler ve verisi sınırlı ülkeler için küçük savunma gücü.
  if (["020","438","442","470","492","674","336"].includes(id)) {
    return { soldiers: 1500, aircraft: 0, tanks: 0, submarines: 0 };
  }
  return { soldiers: 12000, aircraft: 25, tanks: 20, submarines: 0 };
}

function baseStats(id) {
  return MILITARY_BASE[id] || defaultMilitaryStats(id);
}

function addStats(a, b) {
  return {
    soldiers: a.soldiers + b.soldiers,
    aircraft: a.aircraft + b.aircraft,
    tanks: a.tanks + b.tanks,
    submarines: a.submarines + b.submarines
  };
}



// Ekonomi / zenginlik değerleri oyun dengesi için normalize edilmiştir.
// 2026 başlangıcı: GDP / sanayi kapasitesi / finansal güç esinli 1-100 arası skor.
const WEALTH_BASE = {
  "XKX": 22, "ESH": 18,
  "276": 96, "826": 92, "250": 90, "380": 82, "643": 78, "724": 76, "792": 68, "528": 84,
  "756": 88, "056": 75, "752": 74, "578": 79, "208": 70, "040": 69, "616": 67, "804": 45,
  "300": 52, "620": 57, "203": 61, "642": 49, "348": 48, "246": 63, "372": 71, "012": 47,
  "504": 50, "818": 55, "682": 81, "784": 83, "634": 86, "414": 72, "364": 58, "376": 73,
  "368": 46, "400": 44, "512": 58, "048": 62, "887": 25, "760": 20, "434": 30, "788": 38,
  "729": 18, "031": 39, "268": 32, "051": 30
};

const TECH_BASE = {
  "XKX": 0.86, "ESH": 0.72,
  "826": 1.18, "250": 1.17, "276": 1.16, "756": 1.15, "752": 1.14, "528": 1.13, "380": 1.12,
  "724": 1.08, "792": 1.05, "643": 1.03, "376": 1.16, "784": 1.10, "682": 1.08, "634": 1.10,
  "804": 1.02, "616": 1.06, "300": 1.04, "364": 0.98, "818": 0.99, "012": 0.96, "504": 0.97
};

function baseWealth(id) { return WEALTH_BASE[id] || 32; }
function baseTech(id) { return TECH_BASE[id] || 0.92; }

function addStatsScaled(a, b, scale=1) {
  return {
    soldiers: a.soldiers + b.soldiers * scale,
    aircraft: a.aircraft + b.aircraft * scale,
    tanks: a.tanks + b.tanks * scale,
    submarines: a.submarines + b.submarines * scale
  };
}

function cloneStats(s) {
  return { soldiers:s.soldiers || 0, aircraft:s.aircraft || 0, tanks:s.tanks || 0, submarines:s.submarines || 0 };
}

function statsMul(s, m) {
  return {
    soldiers: Math.round((s.soldiers || 0) * m),
    aircraft: Math.round((s.aircraft || 0) * m),
    tanks: Math.round((s.tanks || 0) * m),
    submarines: Math.round((s.submarines || 0) * m)
  };
}

function computeBaseEmpireStats(id) {
  return cloneStats(baseStats(id));
}

function computeBaseEconomy(id) {
  return baseWealth(id);
}

function currentYear() {
  return 2026 + Math.floor((state.turn - 1) / 3);
}

function currentYearProgress() {
  return Math.floor((state.turn - 1) / 3);
}

function getEmpire(empireId) {
  return state.empires[empireId];
}

function empireStats(empireId) {
  return originalEmpireStats(empireId);
}

function empireCombatPower(empireId, routeType) {
  const s = empireStats(empireId);
  const e = getEmpire(empireId) || {};
  const sea = routeType === "sea";
  const wealthFactor = 1 + Math.min(0.45, (e.wealth || 30) / 260);
  const techFactor = e.tech || 1;
  const historicFactor = e.historic || 1;
  const base = (
    s.soldiers * 0.0048 +
    s.aircraft * (sea ? 23 : 17) +
    s.tanks * (sea ? 2.4 : 5.8) +
    s.submarines * (sea ? 130 : 45)
  );
  return base * wealthFactor * techFactor * historicFactor;
}

function combatChance(attackerEmpire, defenderEmpire, routeType) {
  const a = empireCombatPower(attackerEmpire, routeType);
  const d = empireCombatPower(defenderEmpire, routeType);
  let chance = Math.pow(a, 1.18) / Math.max(1, Math.pow(a, 1.18) + Math.pow(d, 1.18));
  if (routeType === "sea") chance *= 0.94;
  return Math.max(0.05, Math.min(0.95, chance));
}

function growEmpires() {
  const years = currentYearProgress();
  Object.values(state.empires).forEach(e => {
    if (!e.alive) return;
    const wealthGrowth = 1 + (0.004 + Math.min(0.006, (e.wealth || 30) / 18000));
    const techGrowth = 1 + (0.006 + Math.min(0.006, (e.wealth || 30) / 15000));
    e.wealth = Math.min(160, e.wealth * wealthGrowth);
    e.tech = Math.min(1.95, e.tech * techGrowth);
    // teknoloji ile modernizasyon: her tur küçük üretim
    e.stats.aircraft = Math.round(e.stats.aircraft * (1 + 0.0015 * e.tech));
    e.stats.tanks = Math.round(e.stats.tanks * (1 + 0.0012 * e.tech));
    e.stats.submarines = Math.round(e.stats.submarines * (1 + 0.0008 * e.tech));
    e.stats.soldiers = Math.round(e.stats.soldiers * 1.0008);
  });
}

function applyRelationIncome() {
  state.relations.forEach(r => {
    const master = getEmpire(r.master);
    const subject = getEmpire(r.subject);
    if (!master || !subject || !master.alive || !subject.alive) return;
    const rate = r.type === "puppet" ? 0.14 : 0.05;
    master.stats = addStatsScaled(master.stats, subject.stats, rate);
    master.wealth += (subject.wealth || 20) * rate * 0.02;
  });
}

function maybeRebellions() {
  const candidates = state.relations.filter(r => Math.random() < (r.type === "puppet" ? 0.015 : 0.025));
  candidates.forEach(r => {
    const subject = getEmpire(r.subject);
    const master = getEmpire(r.master);
    if (!subject || !master || !master.alive) return;
    // Kukla/vergi bağlı ülke isyan edip bağımsız olabilir.
    subject.alive = true;
    subject.master = null;
    subject.type = "independent";
    subject.color = countryColors[subject.id];
    subject.stats = statsMul(computeBaseEmpireStats(subject.id), 0.5);
    subject.wealth = computeBaseEconomy(subject.id) * 0.5;
    subject.tech = Math.max(0.65, baseTech(subject.id) * 0.8);
    state.relations = state.relations.filter(x => x !== r);
    addLog(`İSYAN: ${subject.name} bağımsızlığını geri aldı. İlk combat değerlerinin yarısıyla başladı.`);
  });
}

function formatNumber(n) {
  return new Intl.NumberFormat("tr-TR").format(Math.max(0, Math.round(n || 0)));
}

function formatPercent(n) {
  return `${Math.round(n * 100)}%`;
}

function empireCountries(empireId) {
  return Object.keys(state.owners).filter(id => ownerOf(id) === empireId);
}

let features = [];
let centroids = {};

let state = {
  turn: 1,
  playerEmpire: "792",
  selected: null,
  target: null,
  direction: null,
  route: null,
  busy: false,
  pendingConquest: null,
  owners: {},
  empires: {},
  relations: [],
  diplomacy: {},
  allies: {},
  domestic: {},
  gameMode: "war",
  bordersOnly: false,
  selectedTarget: null,
  attackPlan: null,
  playerConquests: 0,
  renameUnlocked: false,
  mapMode: "world"
};

const svg = d3.select("#map");
const width = 1100;
const height = 760;

const projection = d3.geoMercator()
  .center([28, 38])
  .scale(470)
  .translate([width / 2, height / 2 + 65]);

const path = d3.geoPath(projection);

// All visible map layers live under one zoomable root.
const gMapRoot = svg.append("g").attr("class", "map-root");
const gSea = gMapRoot.append("g").attr("class", "seas");
const gRoutes = gMapRoot.append("g").attr("class", "routes");
const gCountries = gMapRoot.append("g").attr("class", "countries-layer");
const gLabels = gMapRoot.append("g").attr("class", "labels-layer");

let currentTransform = d3.zoomIdentity;
const zoom = d3.zoom()
  .scaleExtent([0.75, 9])
  .on("zoom", (event) => {
    currentTransform = event.transform;
    gMapRoot.attr("transform", currentTransform);
  });
svg.call(zoom);


// v14b: Kosova ve Batı Sahra ana harita geometrisine dokunmadan marker ülke olarak çizilir.
const V14_MARKER_REGIONS = [
  { id:"XKX", name:"Kosova", lon:20.90, lat:42.60, r:7 },
  { id:"ESH", name:"Batı Sahra", lon:-13.20, lat:24.20, r:8 }
];

function addV14MarkerCentroids() {
  V14_MARKER_REGIONS.forEach(r => {
    if (!centroids[r.id]) centroids[r.id] = projection([r.lon, r.lat]);
  });
}

function drawV14MarkerRegions() {
  const markers = V14_MARKER_REGIONS.filter(r => COUNTRIES[r.id]);
  const sel = gCountries.selectAll(".v14-marker-region")
    .data(markers, d => d.id);

  sel.enter()
    .append("circle")
    .attr("id", d => `country-${d.id}`)
    .attr("class", "country v14-marker-region")
    .attr("cx", d => projection([d.lon, d.lat])[0])
    .attr("cy", d => projection([d.lon, d.lat])[1])
    .attr("r", d => d.r)
    .on("click", (event, d) => selectTargetCountry(d.id))
    .on("mouseenter", (event, d) => showTooltip(event, d.id))
    .on("mousemove", moveTooltip)
    .on("mouseleave", hideTooltip)
    .append("title")
    .text(d => countryName(d.id));
}


const turnInfo = document.querySelector("#turnInfo");
const yearInfo = document.querySelector("#yearInfo");
const ownedCount = document.querySelector("#ownedCount");
const wealthInfo = document.querySelector("#wealthInfo");
const techInfo = document.querySelector("#techInfo");
const directionText = document.querySelector("#directionText");
const routeType = document.querySelector("#routeType");
const selectedCountry = document.querySelector("#selectedCountry");
const eventText = document.querySelector("#eventText");
const fightBtn = document.querySelector("#fightBtn");
const passBtn = document.querySelector("#passBtn");
const nextTurnBtn = document.querySelector("#nextTurnBtn");
const mapModeBtn = document.querySelector("#mapModeBtn");
const zoomInBtn = document.querySelector("#zoomInBtn");
const zoomOutBtn = document.querySelector("#zoomOutBtn");
const centerMapBtn = document.querySelector("#centerMapBtn");
const bordersBtn = document.querySelector("#bordersBtn");
const attackInfoBox = document.querySelector("#attackInfoBox");
const renameCountryBtn = document.querySelector("#renameCountryBtn");
const renamePanel = document.querySelector("#renamePanel");
const renameInput = document.querySelector("#renameInput");
const applyRenameBtn = document.querySelector("#applyRenameBtn");
const renameHint = document.querySelector("#renameHint");
const warModeBtn = document.querySelector("#warModeBtn");
const domesticModeBtn = document.querySelector("#domesticModeBtn");
const diplomacyModeBtn = document.querySelector("#diplomacyModeBtn");
const modePanel = document.querySelector("#modePanel");
const domesticActions = document.querySelector("#domesticActions");
const diplomacyCountrySelect = document.querySelector("#diplomacyCountrySelect");
const diplomacyInfo = document.querySelector("#diplomacyInfo");
const requestAllianceBtn = document.querySelector("#requestAllianceBtn");
const alliesList = document.querySelector("#alliesList");
const askAidBtn = document.querySelector("#askAidBtn");
const tooltip = document.querySelector("#countryTooltip");
const newGameBtn = document.querySelector("#newGameBtn");
const logList = document.querySelector("#logList");
const compass = document.querySelector("#compass");
const needle = document.querySelector(".needle");
const startCountrySelect = document.querySelector("#startCountrySelect");
const conquestPanel = document.querySelector("#conquestPanel");
const annexBtn = document.querySelector("#annexBtn");
const puppetBtn = document.querySelector("#puppetBtn");
const tributeBtn = document.querySelector("#tributeBtn");

const attackerName = document.querySelector("#attackerName");
const defenderName = document.querySelector("#defenderName");
const attackerSoldiers = document.querySelector("#attackerSoldiers");
const attackerAircraft = document.querySelector("#attackerAircraft");
const attackerTanks = document.querySelector("#attackerTanks");
const attackerSubs = document.querySelector("#attackerSubs");
const defenderSoldiers = document.querySelector("#defenderSoldiers");
const defenderAircraft = document.querySelector("#defenderAircraft");
const defenderTanks = document.querySelector("#defenderTanks");
const defenderSubs = document.querySelector("#defenderSubs");
const chanceFill = document.querySelector("#chanceFill");
const chanceText = document.querySelector("#chanceText");
const combatStatus = document.querySelector("#combatStatus");

function normalizeId(id) { return String(id).padStart(3, "0"); }
function randomItem(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function countryName(id) { return COUNTRIES[id] || id; }
function ownerOf(countryId) { return state.owners[countryId]; }
function playerOwnedCountries() { return Object.keys(state.owners).filter(id => ownerOf(id) === state.playerEmpire); }
function aliveEmpires() { return Object.keys(state.empires).filter(eid => state.empires[eid].alive); }

function addLog(text) {
  const li = document.createElement("li");
  li.textContent = text;
  logList.prepend(li);
}

function populateStartSelect() {
  if (!startCountrySelect) return;
  startCountrySelect.innerHTML = "";
  Object.keys(COUNTRIES)
    .sort((a,b) => countryName(a).localeCompare(countryName(b), "tr"))
    .forEach(id => {
      const option = document.createElement("option");
      option.value = id;
      option.textContent = countryName(id);
      if (id === "792") option.selected = true;
      startCountrySelect.appendChild(option);
    });
}

function drawSeaLabels() {
  const seas = [
    { name:"ATLANTİK", lon:-12, lat:34 }, { name:"KUZEY DENİZİ", lon:2, lat:56 }, { name:"AKDENİZ", lon:16, lat:35 },
    { name:"KARADENİZ", lon:34, lat:43.5 }, { name:"KIZILDENİZ", lon:38, lat:21 }, { name:"BASRA KÖRFEZİ", lon:51, lat:27 }
  ];
  gSea.selectAll("text")
    .data(seas)
    .join("text")
    .attr("class", "sea-label")
    .attr("x", d => projection([d.lon, d.lat])[0])
    .attr("y", d => projection([d.lon, d.lat])[1])
    .text(d => d.name);
}

function angleToDirection(dx, dy) {
  const angle = (Math.atan2(dx, -dy) * 180 / Math.PI + 360) % 360;
  const index = Math.round(angle / 45) % 8;
  return directions[index];
}

function landNeighborInDirection(countryId, direction, attackerEmpire) {
  const origin = centroids[countryId];
  const neighbors = LAND_NEIGHBORS[countryId] || [];
  if (!origin) return null;
  const candidates = neighbors
    .filter(id => centroids[id] && ownerOf(id) !== attackerEmpire && state.empires[ownerOf(id)]?.alive)
    .map(id => {
      const target = centroids[id];
      const dx = target[0] - origin[0];
      const dy = target[1] - origin[1];
      return { id, dir: angleToDirection(dx, dy), distance: Math.hypot(dx, dy) };
    })
    .filter(x => x.dir === direction)
    .sort((a,b) => a.distance - b.distance);
  return candidates.length ? candidates[0].id : null;
}

function seaNeighborInDirection(countryId, direction, attackerEmpire) {
  const target = SEA_LANES[countryId]?.[direction];
  if (!target || !centroids[target] || ownerOf(target) === attackerEmpire || !state.empires[ownerOf(target)]?.alive) return null;
  return target;
}

function findActionTarget(countryId, direction, attackerEmpire) {
  const land = landNeighborInDirection(countryId, direction, attackerEmpire);
  if (land) return { target: land, type: "land" };
  const sea = seaNeighborInDirection(countryId, direction, attackerEmpire);
  if (sea) return { target: sea, type: "sea" };
  return { target: null, type: "none" };
}

function getAllTargetsForCountry(countryId, attackerEmpire) {
  const targets = [];
  directions.forEach(dir => {
    const found = findActionTarget(countryId, dir, attackerEmpire);
    if (found.target) targets.push({ from: countryId, direction: dir, ...found });
  });
  return targets;
}

function routePath(fromId, toId) {
  const a = centroids[fromId];
  const b = centroids[toId];
  if (!a || !b) return "";
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2 - 55;
  return `M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}`;
}

function clearEffects() {
  gCountries.selectAll(".country").classed("selected", false).classed("target", false).classed("conquer", false).classed("lost", false).classed("revolt", false);
  gRoutes.selectAll("*").remove();
}

function averageCentroid(countryIds) {
  const pts = countryIds.map(id => centroids[id]).filter(Boolean);
  if (!pts.length) return [width/2, height/2];
  return [
    pts.reduce((sum,p) => sum + p[0], 0) / pts.length,
    pts.reduce((sum,p) => sum + p[1], 0) / pts.length
  ];
}

function renderLabels() {
  const alive = aliveEmpires();
  const visible = visibleCountryIds();
  const labelData = alive.map(eid => {
    const e = state.empires[eid];
    const ids = empireCountries(eid).filter(id => visible.has(id));
    if (!ids.length) return null;
    const c = averageCentroid(ids);
    return { id:eid, name:e.name, count:ids.length, x:c[0], y:c[1], relation:e.type || "independent" };
  }).filter(Boolean);

  gLabels.selectAll(".country-label")
    .data(labelData.filter(d => d.count === 1 && !["020","438","442","470","492","674","336","048","634"].includes(d.id)), d => d.id)
    .join(
      enter => enter.append("text").attr("class", "country-label").attr("x", d => d.x).attr("y", d => d.y).text(d => d.name),
      update => update.attr("x", d => d.x).attr("y", d => d.y).text(d => d.name),
      exit => exit.remove()
    );

  gLabels.selectAll(".empire-label")
    .data(labelData.filter(d => d.count > 1 || d.relation === "puppet" || d.relation === "tribute"), d => d.id)
    .join(
      enter => enter.append("text").attr("class", d => d.relation === "puppet" ? "empire-label puppet-label" : "empire-label").attr("x", d => d.x).attr("y", d => d.y).text(d => d.name.toUpperCase()),
      update => update.attr("class", d => d.relation === "puppet" ? "empire-label puppet-label" : "empire-label").attr("x", d => d.x).attr("y", d => d.y).text(d => d.name.toUpperCase()),
      exit => exit.remove()
    );
}



const DOMESTIC_ACTIONS = {
  education: { name:"Eğitim Seferberliği", cost:32, desc:"Asker niteliği ve organizasyonu artırır." },
  technology: { name:"Teknoloji Gelişimi", cost:44, desc:"Uçak, tank, denizaltı ve genel teknoloji katsayısını artırır." },
  economy: { name:"Ekonomik Seferberlik", cost:38, desc:"Zenginliği ve üretim kapasitesini artırır." },
  industry: { name:"Savunma Sanayii Hamlesi", cost:42, desc:"Tank/uçak üretimini hızlandırır." }
};

const NATO_CORE = ["840","826","250","276","380","724","792","616","528","056","208","578","752","246","040","203","642","300","620","124"];
const WEST_PARTNERS = ["392","410","036","554","376","804","268"];
const RUSSIA_AXIS = ["643","112","364","156","408","760"];
const CHINA_PARTNERS = ["156","586","408","364","643"];
const REGIONAL_RIVALS = {
  "792":["760","364"], "643":["804","616","840","826"], "364":["376","682","840"], "376":["364","760"],
  "356":["586","156"], "586":["356"], "156":["840","392","356","608"], "840":["643","156","364"], "682":["364","887"]
};

function sameGroup(a, group) { return group.includes(a); }

function initialRelation(a,b) {
  if (a === b) return "Dost";
  const rivals = REGIONAL_RIVALS[a] || [];
  if (rivals.includes(b)) return "Düşman";
  if ((sameGroup(a,NATO_CORE) && sameGroup(b,NATO_CORE)) || (sameGroup(a,WEST_PARTNERS) && sameGroup(b,NATO_CORE)) || (sameGroup(b,WEST_PARTNERS) && sameGroup(a,NATO_CORE))) return "Dost";
  if ((sameGroup(a,RUSSIA_AXIS) && sameGroup(b,RUSSIA_AXIS)) || (sameGroup(a,CHINA_PARTNERS) && sameGroup(b,CHINA_PARTNERS))) return "Dost";
  if ((sameGroup(a,NATO_CORE) && sameGroup(b,RUSSIA_AXIS)) || (sameGroup(b,NATO_CORE) && sameGroup(a,RUSSIA_AXIS))) return "Düşman";
  if ((a === "156" && sameGroup(b,NATO_CORE)) || (b === "156" && sameGroup(a,NATO_CORE))) return "Nötr";
  return "Nötr";
}

function setupDiplomacy() {
  state.diplomacy = {};
  Object.keys(COUNTRIES).forEach(a => {
    state.diplomacy[a] = {};
    Object.keys(COUNTRIES).forEach(b => state.diplomacy[a][b] = initialRelation(a,b));
  });
  state.allies = {};
}

function getRelation(a,b) {
  return state.diplomacy?.[a]?.[b] || "Nötr";
}

function setRelation(a,b,val) {
  if (!state.diplomacy[a]) state.diplomacy[a] = {};
  if (!state.diplomacy[b]) state.diplomacy[b] = {};
  state.diplomacy[a][b] = val;
  state.diplomacy[b][a] = val;
}

function initDomestic() {
  state.domestic = {};
  Object.keys(DOMESTIC_ACTIONS).forEach(k => {
    state.domestic[k] = { level:0, active:false, startedYear:null, lastAdvanceYear:null };
  });
}

function domesticMultiplier() {
  if (!state.domestic) return 1;
  const totalLevel = Object.values(state.domestic).reduce((sum,a) => sum + (a.level || 0), 0);
  return 1 + totalLevel * 0.10;
}

function applyDomesticToPlayerStats(stats) {
  if (!state || !state.playerEmpire) return stats;
  const multiplier = domesticMultiplier();
  return {
    soldiers: Math.round(stats.soldiers * multiplier),
    aircraft: Math.round(stats.aircraft * multiplier),
    tanks: Math.round(stats.tanks * multiplier),
    submarines: Math.round(stats.submarines * multiplier)
  };
}

function originalEmpireStats(empireId) {
  const e = getEmpire(empireId);
  if (!e) return { soldiers:0, aircraft:0, tanks:0, submarines:0 };
  const techBoost = e.tech || 1;
  const economyBoost = 1 + Math.min(0.35, (e.wealth || 30) / 500);
  const puppetBonus = state.relations
    .filter(r => r.type === "puppet" && r.master === empireId && getEmpire(r.subject))
    .reduce((sum, r) => addStatsScaled(sum, getEmpire(r.subject).stats, 0.14), {soldiers:0, aircraft:0, tanks:0, submarines:0});
  const tributeBonus = state.relations
    .filter(r => r.type === "tribute" && r.master === empireId && getEmpire(r.subject))
    .reduce((sum, r) => addStatsScaled(sum, getEmpire(r.subject).stats, 0.05), {soldiers:0, aircraft:0, tanks:0, submarines:0});
  const combined = addStatsScaled(addStatsScaled(cloneStats(e.stats), puppetBonus, 1), tributeBonus, 1);
  const out = {
    soldiers: Math.round(combined.soldiers * techBoost * economyBoost),
    aircraft: Math.round(combined.aircraft * techBoost * economyBoost),
    tanks: Math.round(combined.tanks * techBoost * economyBoost),
    submarines: Math.round(combined.submarines * techBoost * economyBoost)
  };
  return empireId === state.playerEmpire ? applyDomesticToPlayerStats(out) : out;
}

function updateDomesticProgress() {
  if (!state.domestic) return;
  const year = currentYear();
  Object.entries(state.domestic).forEach(([key, a]) => {
    if (!a.active || a.level >= 10) return;
    if (a.lastAdvanceYear == null) a.lastAdvanceYear = a.startedYear || year;
    if (year - a.lastAdvanceYear >= 5) {
      a.level += 1;
      a.lastAdvanceYear = year;
      const p = getEmpire(state.playerEmpire);
      if (key === "technology") p.tech = Math.min(2.4, p.tech * 1.10);
      if (key === "economy") p.wealth = Math.min(220, p.wealth * 1.10);
      if (key === "industry") {
        p.stats.aircraft = Math.round(p.stats.aircraft * 1.08);
        p.stats.tanks = Math.round(p.stats.tanks * 1.10);
      }
      if (key === "education") p.stats.soldiers = Math.round(p.stats.soldiers * 1.10);
      addLog(`İç İşleri: ${DOMESTIC_ACTIONS[key].name} seviye ${a.level}/10 oldu. Combat etkisi +%10.`);
    }
  });
}

function renderDomesticActions() {
  if (!domesticActions) return;
  domesticActions.innerHTML = "";
  const p = getEmpire(state.playerEmpire);
  Object.entries(DOMESTIC_ACTIONS).forEach(([key, cfg]) => {
    const a = state.domestic[key];
    const div = document.createElement("div");
    div.className = "domestic-action";
    div.innerHTML = `<strong>${cfg.name}</strong><span>${cfg.desc}</span><b>Seviye: ${a.level}/10 ${a.active ? "• Aktif" : ""}</b><small>Maliyet: ${cfg.cost} zenginlik | Her 5 yılda +1 seviye | Her seviye toplam combat +%10</small>`;
    const btn = document.createElement("button");
    btn.textContent = a.active ? "Devam Ediyor" : "Başlat";
    btn.disabled = a.active || a.level >= 10 || !p || p.wealth < cfg.cost;
    btn.addEventListener("click", () => {
      p.wealth -= cfg.cost;
      a.active = true;
      a.startedYear = currentYear();
      a.lastAdvanceYear = currentYear();
      addLog(`İç İşleri: ${cfg.name} başlatıldı. İlk aşama 5 yıl sonra ilerler.`);
      render();
      renderModePanel();
    });
    div.appendChild(btn);
    domesticActions.appendChild(div);
  });
}

function populateDiplomacySelect() {
  if (!diplomacyCountrySelect) return;
  diplomacyCountrySelect.innerHTML = "";
  Object.keys(COUNTRIES)
    .filter(id => id !== state.playerEmpire)
    .sort((a,b) => countryName(a).localeCompare(countryName(b), "tr"))
    .forEach(id => {
      const opt = document.createElement("option");
      opt.value = id;
      opt.textContent = `${countryName(id)} (${getRelation(state.playerEmpire,id)})`;
      diplomacyCountrySelect.appendChild(opt);
    });
}

function allianceDemand(targetId) {
  const rel = getRelation(state.playerEmpire, targetId);
  const t = empireStats(targetId);
  const p = empireStats(state.playerEmpire);
  let demand = {
    soldiers: Math.round(t.soldiers * 0.03),
    aircraft: Math.round(t.aircraft * 0.04),
    tanks: Math.round(t.tanks * 0.04),
    submarines: Math.round(t.submarines * 0.03)
  };
  if (rel === "Dost") Object.keys(demand).forEach(k => demand[k] = Math.round(demand[k] * 0.6));
  if (rel === "Düşman") Object.keys(demand).forEach(k => demand[k] = Math.round(demand[k] * 1.8));
  return demand;
}

function canPayDemand(demand) {
  const p = getEmpire(state.playerEmpire);
  return p.stats.soldiers >= demand.soldiers && p.stats.aircraft >= demand.aircraft && p.stats.tanks >= demand.tanks && p.stats.submarines >= demand.submarines;
}

function payDemand(demand) {
  const p = getEmpire(state.playerEmpire);
  p.stats.soldiers -= demand.soldiers;
  p.stats.aircraft -= demand.aircraft;
  p.stats.tanks -= demand.tanks;
  p.stats.submarines -= demand.submarines;
}

function updateDiplomacyInfo() {
  if (!diplomacyCountrySelect || !diplomacyInfo) return;
  const id = diplomacyCountrySelect.value;
  if (!id) return;
  const demand = allianceDemand(id);
  const rel = getRelation(state.playerEmpire, id);
  const allied = !!state.allies[id];
  diplomacyInfo.innerHTML = `<strong>${countryName(id)}</strong><span>İlişki: ${rel}${allied ? " • Müttefik" : ""}</span><small>İttifak talebi: ${formatNumber(demand.soldiers)} asker, ${formatNumber(demand.aircraft)} uçak, ${formatNumber(demand.tanks)} tank, ${formatNumber(demand.submarines)} denizaltı.</small>`;
  if (requestAllianceBtn) requestAllianceBtn.disabled = allied || !canPayDemand(demand);
}

function requestAlliance() {
  const id = diplomacyCountrySelect.value;
  if (!id || state.allies[id]) return;
  const rel = getRelation(state.playerEmpire, id);
  const demand = allianceDemand(id);
  const acceptance = rel === "Dost" ? 0.88 : rel === "Nötr" ? 0.55 : 0.18;
  if (!canPayDemand(demand)) {
    addLog(`Diplomasi: ${countryName(id)} talepleri karşılanamadı.`);
    return;
  }
  payDemand(demand);
  if (Math.random() < acceptance) {
    state.allies[id] = { id, missedAid:0, aidUsedThisDefense:false };
    setRelation(state.playerEmpire, id, "Müttefik");
    addLog(`Diplomasi: ${countryName(id)} ile müttefik oldun.`);
  } else {
    setRelation(state.playerEmpire, id, rel === "Düşman" ? "Düşman" : "Nötr");
    addLog(`Diplomasi: ${countryName(id)} ittifakı reddetti; talepler diplomasi masrafları olarak harcandı.`);
  }
  render();
  renderModePanel();
}

function renderAllies() {
  if (!alliesList) return;
  alliesList.innerHTML = "";
  const ids = Object.keys(state.allies || {});
  if (!ids.length) {
    alliesList.innerHTML = "<li>Müttefik yok.</li>";
    return;
  }
  ids.forEach(id => {
    const li = document.createElement("li");
    li.textContent = `${countryName(id)} • Yardıma gitmeme: ${state.allies[id].missedAid}/3`;
    alliesList.appendChild(li);
  });
}

function requestAllyAid() {
  const ids = Object.keys(state.allies || {}).slice(0,3);
  if (!ids.length) {
    addLog("Diplomasi: Yardım isteyebileceğin müttefik yok.");
    return;
  }
  const p = getEmpire(state.playerEmpire);
  ids.forEach(id => {
    const ally = getEmpire(id);
    if (!ally || !ally.alive) return;
    p.stats = addStatsScaled(p.stats, empireStats(id), 0.5);
    addLog(`Diplomasi: ${countryName(id)} yardım gönderdi. Combat değerlerine %50 müttefik katkısı eklendi.`);
  });
  render();
}

function maybeAllyRequests() {
  Object.keys(state.allies || {}).forEach(id => {
    if (Math.random() < 0.03) {
      const go = confirm(`${countryName(id)} saldırıya uğradı. Yardıma gitmek ister misin?`);
      if (go) {
        const p = getEmpire(state.playerEmpire);
        p.stats = statsMul(p.stats, 0.97);
        state.allies[id].missedAid = 0;
        addLog(`Diplomasi: ${countryName(id)} için yardıma gittin. Lojistik maliyet nedeniyle combat %3 azaldı.`);
      } else {
        state.allies[id].missedAid += 1;
        addLog(`Diplomasi: ${countryName(id)} yardım istedi, gitmedin. (${state.allies[id].missedAid}/3)`);
        if (state.allies[id].missedAid >= 3) {
          delete state.allies[id];
          setRelation(state.playerEmpire, id, "Nötr");
          addLog(`Diplomasi: ${countryName(id)} ile müttefiklik bozuldu.`);
        }
      }
    }
  });
}

function setGameMode(mode) {
  state.gameMode = mode;
  [warModeBtn, domesticModeBtn, diplomacyModeBtn].forEach(btn => btn && btn.classList.remove("active-mode"));
  if (mode === "war" && warModeBtn) warModeBtn.classList.add("active-mode");
  if (mode === "domestic" && domesticModeBtn) domesticModeBtn.classList.add("active-mode");
  if (mode === "diplomacy" && diplomacyModeBtn) diplomacyModeBtn.classList.add("active-mode");
  renderModePanel();
}

function renderModePanel() {
  if (!modePanel) return;
  if (state.gameMode === "war") {
    modePanel.querySelector("h3").textContent = "Savaş Modu";
    modePanel.querySelector(".mode-desc").textContent = "Haritadan hedef seç, saldırı planını gör, komşu/uzak hedefe göre savaş aç. Fetih, kukla, vergi ve isyan mekanikleri bu modda çalışır.";
    domesticActions.classList.add("hidden");
    document.querySelector("#diplomacyBox").classList.add("hidden");
    if (askAidBtn) askAidBtn.disabled = Object.keys(state.allies || {}).length === 0;
  }
  if (state.gameMode === "domestic") {
    modePanel.querySelector("h3").textContent = "İç İşleri Modu";
    modePanel.querySelector(".mode-desc").textContent = "Zenginliğe bağlı reformlar başlat. Her biri 10 aşamadır; aktif reform her 5 yılda +1 seviye alır.";
    domesticActions.classList.remove("hidden");
    document.querySelector("#diplomacyBox").classList.add("hidden");
    renderDomesticActions();
  }
  if (state.gameMode === "diplomacy") {
    modePanel.querySelector("h3").textContent = "Diplomasi Modu";
    modePanel.querySelector(".mode-desc").textContent = "Ülkelerle Müttefik, Dost, Nötr ve Düşman ilişkileri kur. En fazla 3 müttefikten savaş yardımı isteyebilirsin.";
    domesticActions.classList.add("hidden");
    document.querySelector("#diplomacyBox").classList.remove("hidden");
    populateDiplomacySelect();
    updateDiplomacyInfo();
    renderAllies();
  }
}

function conqueredNamesForEmpire(empireId) {
  return empireCountries(empireId).filter(id => id !== empireId).map(countryName);
}

function showTooltip(event, countryId) {
  if (!tooltip) return;
  const owner = ownerOf(countryId);
  const empire = getEmpire(owner);
  const conquered = conqueredNamesForEmpire(owner);
  tooltip.innerHTML = `<strong>${countryName(countryId)}</strong><span>Kontrol: ${empire?.name || "-"}</span><small>Fethedilenler: ${conquered.length ? conquered.join(", ") : "Yok"}</small>`;
  tooltip.style.left = `${event.pageX + 14}px`;
  tooltip.style.top = `${event.pageY + 14}px`;
  tooltip.classList.remove("hidden");
}

function moveTooltip(event) {
  if (!tooltip || tooltip.classList.contains("hidden")) return;
  tooltip.style.left = `${event.pageX + 14}px`;
  tooltip.style.top = `${event.pageY + 14}px`;
}

function hideTooltip() {
  if (tooltip) tooltip.classList.add("hidden");
}

function empireAlliedIds(empireId) {
  if (empireId === state.playerEmpire) return Object.keys(state.allies || {});
  return Object.keys(state.diplomacy?.[empireId] || {}).filter(id => getRelation(empireId, id) === "Müttefik");
}

function removeBrokenAlliances() {
  Object.keys(state.allies || {}).forEach(id => {
    if (ownerOf(id) !== id || !getEmpire(id)?.alive) {
      delete state.allies[id];
      setRelation(state.playerEmpire, id, "Nötr");
      addLog(`Diplomasi: ${countryName(id)} fethedildiği için müttefiklik sona erdi.`);
    }
  });
}

function centroidDistance(a,b) {
  if (!centroids[a] || !centroids[b]) return 9999;
  return Math.hypot(centroids[a][0]-centroids[b][0], centroids[a][1]-centroids[b][1]);
}

function nearestOwnedCountryTo(targetId) {
  const owned = playerOwnedCountries();
  if (!owned.length) return null;
  return owned.map(id => ({ id, distance: centroidDistance(id, targetId) })).sort((a,b)=>a.distance-b.distance)[0];
}

function isDirectTarget(fromId, targetId) {
  if (!fromId || !targetId) return false;
  return (LAND_NEIGHBORS[fromId] || []).includes(targetId) || Object.values(SEA_LANES[fromId] || {}).includes(targetId);
}

function inferRoute(fromId, targetId) {
  if ((LAND_NEIGHBORS[fromId] || []).includes(targetId)) return "land";
  if (Object.values(SEA_LANES[fromId] || {}).includes(targetId)) return "sea";
  return "long";
}

function distancePenalty(distance) {
  if (distance <= 180) return 1;
  if (distance <= 320) return 0.82;
  if (distance <= 520) return 0.65;
  if (distance <= 760) return 0.48;
  return 0.35;
}

function defenderAllianceTech(defenderEmpire) {
  const ids = [defenderEmpire, ...empireAlliedIds(defenderEmpire)];
  return Math.max(...ids.map(id => getEmpire(id)?.tech || 0.8));
}

function canLongRangeStrike(attackerEmpire, defenderEmpire) {
  const attackerTech = getEmpire(attackerEmpire)?.tech || 1;
  return attackerTech > defenderAllianceTech(defenderEmpire) * 1.08;
}

function combatChanceWithPenalty(attackerEmpire, defenderEmpire, routeType, penalty=1) {
  const a = empireCombatPower(attackerEmpire, routeType) * penalty;
  const d = empireCombatPower(defenderEmpire, routeType);
  let chance = Math.pow(a, 1.18) / Math.max(1, Math.pow(a, 1.18) + Math.pow(d, 1.18));
  if (routeType === "sea") chance *= 0.94;
  if (routeType === "long") chance *= 0.86;
  return Math.max(0.05, Math.min(0.95, chance));
}

function showActionMessage(title, message) {
  eventText.innerHTML = `<strong>${title}</strong><br>${message}`;
  addLog(`${title}: ${message.replace(/<[^>]*>/g, "")}`);
}

function buildAttackPlan(targetId) {
  if (!targetId || ownerOf(targetId) === state.playerEmpire) return null;
  const nearest = nearestOwnedCountryTo(targetId);
  if (!nearest) return null;
  const fromId = nearest.id;
  const defenderOwner = ownerOf(targetId);
  const route = inferRoute(fromId, targetId);
  const direct = isDirectTarget(fromId, targetId);
  const penalty = direct ? 1 : distancePenalty(nearest.distance);
  const longAllowed = direct || canLongRangeStrike(state.playerEmpire, defenderOwner);
  return {
    fromId, targetId, defenderOwner, route, direct, distance: nearest.distance,
    penalty, longAllowed,
    chance: longAllowed ? combatChanceWithPenalty(state.playerEmpire, defenderOwner, route, penalty) : 0
  };
}

function selectTargetCountry(targetId) {
  if (state.gameMode !== "war") return;
  if (!targetId || ownerOf(targetId) === state.playerEmpire) {
    showActionMessage("Hedef seçilemedi", "Kendi toprağına saldırı yapamazsın. Rakip bir ülke seç.");
    return;
  }
  const plan = buildAttackPlan(targetId);
  if (!plan) return;

  state.selected = plan.fromId;
  state.target = plan.targetId;
  state.route = plan.route;
  state.attackPlan = plan;
  state.selectedTarget = targetId;

  clearEffects();
  animateRoute(plan.fromId, plan.targetId, plan.route === "long" ? "sea" : plan.route);
  showCombat(state.playerEmpire, plan.defenderOwner, plan.route, plan.longAllowed ? "Haritadan hedef seçildi." : "Teknoloji yetersiz: uzak saldırı yapılamaz.");
  render();
  focusOnCountries([plan.fromId, plan.targetId]);

  const relation = getRelation(state.playerEmpire, plan.defenderOwner);
  const distanceText = plan.direct ? "doğrudan komşu/rota" : `uzak hedef, combat etkinliği %${Math.round(plan.penalty*100)}`;
  const techText = plan.longAllowed ? "" : " Teknolojin, hedef ve müttefiklerine göre yeterince üstün olmadığı için uzaktan vuramazsın.";
  selectedCountry.textContent = `${countryName(plan.fromId)} → ${countryName(plan.targetId)}`;
  routeType.textContent = plan.route === "long" ? "Uzak saldırı" : (plan.route === "sea" ? "Deniz aşırı" : "Kara");
  showActionMessage("Saldırı Planı", `${countryName(plan.targetId)} seçildi. Rakip: ${getEmpire(plan.defenderOwner).name}. İlişki: ${relation}. ${distanceText}. Kazanma ihtimali: %${Math.round(plan.chance*100)}.${techText}`);
  setButtons({ fight: plan.longAllowed, pass: true, next: false });
}


function totalPlayerConquestScore() {
  const annexed = Math.max(0, playerOwnedCountries().length - 1);
  const subjects = state.relations.filter(r => r.master === state.playerEmpire).length;
  return Math.max(state.playerConquests || 0, annexed + subjects);
}

function refreshRenameUI() {
  const score = totalPlayerConquestScore();
  if (score >= 3) state.renameUnlocked = true;
  if (renameCountryBtn) {
    renameCountryBtn.disabled = false;
    renameCountryBtn.textContent = state.renameUnlocked ? "Ülke Adını Değiştir" : `İsim İçin Fetih ${score}/3`;
  }
  if (renamePanel) renamePanel.classList.toggle("hidden", !state.renameUnlocked);
  if (renameHint) renameHint.textContent = state.renameUnlocked ? "Yeni ülke adını yazıp uygula." : `Ülke adını değiştirmek için 3 fetih gerekir. Mevcut: ${score}/3`;
  if (renameInput && state.renameUnlocked && !renameInput.value) renameInput.value = getEmpire(state.playerEmpire)?.name || countryName(state.playerEmpire);
}

function maybeUnlockRename(masterEmpire) {
  if (masterEmpire !== state.playerEmpire) return;
  state.playerConquests = (state.playerConquests || 0) + 1;
  const score = totalPlayerConquestScore();
  if (!state.renameUnlocked && score >= 3) {
    state.renameUnlocked = true;
    addLog("Ülke adı değiştirme hakkı açıldı. 3 fetih yaptın.");
    showActionMessage("Yeni Hak Açıldı", "3 fetih yaptığın için ülkenin adını değiştirebilirsin. Üstteki butonu veya isim kutusunu kullan.");
  }
  refreshRenameUI();
}

function applyPlayerRename(newName) {
  const score = totalPlayerConquestScore();
  if (score < 3) {
    showActionMessage("İsim değişikliği kapalı", `Ülke adını değiştirmek için 3 fetih yapmalısın. Mevcut fetih: ${score}/3.`);
    refreshRenameUI();
    return;
  }
  state.renameUnlocked = true;
  const clean = (newName || "").trim().slice(0, 32);
  if (!clean) {
    showActionMessage("İsim boş", "Lütfen yeni ülke adını yaz.");
    return;
  }
  getEmpire(state.playerEmpire).name = clean;
  addLog(`Ülke adı değişti: ${clean}`);
  if (renameInput) renameInput.value = clean;
  refreshRenameUI();
  render();
}

function renamePlayerCountry() {
  const score = totalPlayerConquestScore();
  if (score < 3) {
    showActionMessage("İsim değişikliği kapalı", `Ülke adını değiştirmek için 3 fetih yapmalısın. Mevcut fetih: ${score}/3.`);
    refreshRenameUI();
    return;
  }
  state.renameUnlocked = true;
  refreshRenameUI();
  if (renameInput) {
    renameInput.focus();
    showActionMessage("İsim Değiştir", "Yeni adı kutuya yazıp Uygula butonuna bas.");
    return;
  }
  const current = getEmpire(state.playerEmpire)?.name || countryName(state.playerEmpire);
  const name = prompt("Yeni ülke / imparatorluk adını yaz:", current);
  if (name) applyPlayerRename(name);
}

function toggleBordersOnly() {
  state.bordersOnly = !state.bordersOnly;
  if (bordersBtn) bordersBtn.textContent = state.bordersOnly ? "Normal Harita" : "Kendi Sınırlarımı Göster";
  render();
}

function focusOnCountries(countryIds, scale = null) {
  const pts = countryIds.map(id => centroids[id]).filter(Boolean);
  if (!pts.length) return;
  const minX = Math.min(...pts.map(p => p[0]));
  const maxX = Math.max(...pts.map(p => p[0]));
  const minY = Math.min(...pts.map(p => p[1]));
  const maxY = Math.max(...pts.map(p => p[1]));
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const spanX = Math.max(80, maxX - minX);
  const spanY = Math.max(80, maxY - minY);
  const autoScale = Math.min(7.5, Math.max(1.25, 680 / Math.max(spanX, spanY)));
  const k = scale || (state.mapMode === "world" ? 1 : autoScale);
  const tx = width / 2 - cx * k;
  const ty = height / 2 - cy * k;
  const t = d3.zoomIdentity.translate(tx, ty).scale(k);
  svg.transition().duration(650).call(zoom.transform, t);
}

function focusLocalMap() {
  if (state.mapMode === "world") return;
  const visible = [...visibleCountryIds()];
  focusOnCountries(visible, null);
}

function resetWorldMap() {
  const t = d3.zoomIdentity.translate(0, 0).scale(1);
  svg.transition().duration(550).call(zoom.transform, t);
}

function zoomBy(factor) {
  svg.transition().duration(250).call(zoom.scaleBy, factor);
}

function visibleCountryIds() {
  return new Set(Object.keys(COUNTRIES));
}

function render() {
  const visible = visibleCountryIds();

  gCountries.selectAll(".country")
    .attr("display", d => visible.has(normalizeId(d.id)) ? null : "none")
    .attr("fill", d => {
      const id = normalizeId(d.id);
      const owner = ownerOf(id);
      const empire = state.empires[owner];
      if (state.bordersOnly && owner !== state.playerEmpire) return "#94a3b8";
      return empire?.color || countryColors[id];
    })
    .classed("owned", d => ownerOf(normalizeId(d.id)) === state.playerEmpire)
    .classed("internal", d => empireCountries(ownerOf(normalizeId(d.id))).length > 1)
    .classed("puppet-country", d => state.empires[ownerOf(normalizeId(d.id))]?.type === "puppet")
    .classed("tribute-country", d => state.empires[ownerOf(normalizeId(d.id))]?.type === "tribute")
    .classed("selected", d => normalizeId(d.id) === state.selected)
    .classed("target", d => normalizeId(d.id) === state.target)
    .classed("borders-highlight", d => state.bordersOnly && ownerOf(normalizeId(d.id)) === state.playerEmpire)
    .classed("borders-muted", d => state.bordersOnly && ownerOf(normalizeId(d.id)) !== state.playerEmpire);

  turnInfo.textContent = `Tur: ${state.turn}`;
  if (yearInfo) yearInfo.textContent = `Yıl: ${currentYear()} | Fetih: ${state.playerConquests || 0}/3`;
  ownedCount.textContent = playerOwnedCountries().length;
  const p = getEmpire(state.playerEmpire);
  if (wealthInfo) wealthInfo.textContent = p ? Math.round(p.wealth) : "-";
  if (techInfo) techInfo.textContent = p ? `${p.tech.toFixed(2)}x` : "-";
  renderLabels();
  refreshRenameUI();
}

function setButtons({ fight=false, pass=false, next=true } = {}) {
  fightBtn.disabled = !fight;
  passBtn.disabled = !pass;
  nextTurnBtn.disabled = !next;
}

function animateRoute(fromId, toId, type) {
  gRoutes.selectAll("*").remove();
  if (type !== "sea") return;
  gRoutes.append("path").attr("class", "sea-route").attr("d", routePath(fromId, toId));
}

function showCombat(attackerEmpire, defenderEmpire, routeType, statusText) {
  const a = empireStats(attackerEmpire);
  const d = empireStats(defenderEmpire);
  const chance = combatChance(attackerEmpire, defenderEmpire, routeType);
  attackerName.textContent = getEmpire(attackerEmpire)?.name || "Saldıran";
  defenderName.textContent = getEmpire(defenderEmpire)?.name || "Savunan";
  attackerSoldiers.textContent = formatNumber(a.soldiers);
  attackerAircraft.textContent = formatNumber(a.aircraft);
  attackerTanks.textContent = formatNumber(a.tanks);
  attackerSubs.textContent = formatNumber(a.submarines);
  defenderSoldiers.textContent = formatNumber(d.soldiers);
  defenderAircraft.textContent = formatNumber(d.aircraft);
  defenderTanks.textContent = formatNumber(d.tanks);
  defenderSubs.textContent = formatNumber(d.submarines);
  chanceFill.style.width = `${Math.round(chance * 100)}%`;
  chanceText.textContent = `Saldıranın kazanma ihtimali: ${formatPercent(chance)} | Güç farkı daha net etki eder; 5%-95% aralığı korunur.`;
  combatStatus.textContent = statusText || "Savaş hazır.";
}

function clearCombat() {
  attackerName.textContent = "Saldıran";
  defenderName.textContent = "Savunan";
  [attackerSoldiers, attackerAircraft, attackerTanks, attackerSubs, defenderSoldiers, defenderAircraft, defenderTanks, defenderSubs].forEach(x => x.textContent = "-");
  chanceFill.style.width = "0%";
  chanceText.textContent = "Kazanma ihtimali: -";
  combatStatus.textContent = "Henüz savaş yok.";
}

function setConquestPanel(show, conqueredName="") {
  conquestPanel.classList.toggle("hidden", !show);
  if (show) {
    conquestPanel.querySelector("p").textContent = `${conqueredName} için yönetim biçimini seç.`;
    setButtons({fight:false, pass:false, next:false});
  }
}

function annexCountry(masterEmpire, conqueredCountry) {
  const loserEmpire = ownerOf(conqueredCountry);
  const master = getEmpire(masterEmpire);
  const loser = getEmpire(loserEmpire);
  master.stats = addStatsScaled(master.stats, baseStats(conqueredCountry), 1);
  master.wealth += baseWealth(conqueredCountry) * 0.45;
  master.tech = Math.max(master.tech, baseTech(conqueredCountry) * 0.97);
  state.owners[conqueredCountry] = masterEmpire;
  removeBrokenAlliances();
  if (loser && empireCountries(loserEmpire).length === 0 && loserEmpire !== masterEmpire) loser.alive = false;
  addLog(`${master.name}, ${countryName(conqueredCountry)} ülkesini doğrudan ülkesine kattı. Tüm combat değerleri eklendi.`);
  maybeUnlockRename(masterEmpire);
}

function makePuppet(masterEmpire, conqueredCountry) {
  const oldOwner = ownerOf(conqueredCountry);
  const master = getEmpire(masterEmpire);
  const puppetId = conqueredCountry;
  const accept = Math.random() < 0.72;
  if (!accept) {
    addLog(`${countryName(conqueredCountry)} kukla olmayı reddetti; doğrudan ülkeye katıldı.`);
    annexCountry(masterEmpire, conqueredCountry);
    return;
  }
  state.owners[conqueredCountry] = puppetId;
  removeBrokenAlliances();
  state.empires[puppetId] = {
    id: puppetId,
    name: countryName(conqueredCountry),
    color: master.color,
    stats: statsMul(computeBaseEmpireStats(conqueredCountry), 0.72),
    wealth: computeBaseEconomy(conqueredCountry) * 0.75,
    tech: Math.max(0.7, baseTech(conqueredCountry) * 0.9),
    historic: 0.88,
    alive: true,
    master: masterEmpire,
    type: "puppet"
  };
  state.relations = state.relations.filter(r => r.subject !== puppetId);
  state.relations.push({ master: masterEmpire, subject: puppetId, type: "puppet" });
  const old = getEmpire(oldOwner);
  if (old && oldOwner !== puppetId && empireCountries(oldOwner).length === 0) old.alive = false;
  addLog(`${master.name}, ${countryName(conqueredCountry)} ülkesini kukla yaptı. İsmi kaldı, rengi efendi ülkeye döndü; her tur %14 combat katkısı verir.`);
  maybeUnlockRename(masterEmpire);
}

function makeTribute(masterEmpire, conqueredCountry) {
  const oldOwner = ownerOf(conqueredCountry);
  const master = getEmpire(masterEmpire);
  const tributeId = conqueredCountry;
  state.owners[conqueredCountry] = tributeId;
  removeBrokenAlliances();
  state.empires[tributeId] = {
    id: tributeId,
    name: countryName(conqueredCountry),
    color: countryColors[conqueredCountry],
    stats: statsMul(computeBaseEmpireStats(conqueredCountry), 0.82),
    wealth: computeBaseEconomy(conqueredCountry) * 0.82,
    tech: Math.max(0.72, baseTech(conqueredCountry) * 0.92),
    historic: 0.9,
    alive: true,
    master: masterEmpire,
    type: "tribute"
  };
  state.relations = state.relations.filter(r => r.subject !== tributeId);
  state.relations.push({ master: masterEmpire, subject: tributeId, type: "tribute" });
  const old = getEmpire(oldOwner);
  if (old && oldOwner !== tributeId && empireCountries(oldOwner).length === 0) old.alive = false;
  addLog(`${master.name}, ${countryName(conqueredCountry)} ülkesini vergiye bağladı. Her tur combat değerlerinin %5'ini verir.`);
  maybeUnlockRename(masterEmpire);
}

function resolveConquest(choice) {
  if (!state.pendingConquest) return;
  const { masterEmpire, conqueredCountry } = state.pendingConquest;
  if (choice === "annex") annexCountry(masterEmpire, conqueredCountry);
  if (choice === "puppet") makePuppet(masterEmpire, conqueredCountry);
  if (choice === "tribute") makeTribute(masterEmpire, conqueredCountry);
  state.pendingConquest = null;
  if (renameCountryBtn) renameCountryBtn.disabled = false;
  if (renameInput) renameInput.value = "";
  if (bordersBtn) bordersBtn.textContent = "Kendi Sınırlarımı Göster";
  setConquestPanel(false);
  afterPlayerAction();
}

function startTurn() {
  if (state.gameMode !== "war") {
    eventText.textContent = "Tur başlatmak için Savaş Modu'na geç.";
    return;
  }
  if (state.busy || !features.length || state.pendingConquest) return;
  const owned = playerOwnedCountries();
  if (!owned.length) {
    selectedCountry.textContent = "Oyun Bitti";
    eventText.textContent = `${getEmpire(state.playerEmpire)?.name || "Oyuncu"} yıkıldı. Yeni oyun başlatabilirsin.`;
    setButtons({ fight:false, pass:false, next:false });
    return;
  }

  state.selected = null;
  state.target = null;
  state.route = null;
  state.attackPlan = null;
  clearEffects();
  clearCombat();

  selectedCountry.textContent = "Hedef seç";
  routeType.textContent = "Manuel hedef";
  directionText.textContent = "Haritadan";
  showActionMessage("Savaş Modu", "Saldırmak istediğin ülkeyi haritadan seç. Komşu hedeflerde tam güç kullanılır; uzak hedeflerde combat mesafeye göre düşer. Uzak saldırı için teknolojinin hedef ve müttefiklerinden üstün olması gerekir.");
  setButtons({ fight:false, pass:true, next:false });
  render();
  focusLocalMap();
}

function fight() {
  if (!state.target || state.busy) return;
  state.busy = true;
  const plan = state.attackPlan || buildAttackPlan(state.target);
  if (!plan || !plan.longAllowed) {
    showActionMessage("Saldırı yapılamadı", "Hedef için teknoloji veya rota koşulları uygun değil.");
    state.busy = false;
    return;
  }
  const attacker = plan.fromId;
  const defender = plan.targetId;
  const defenderOwner = plan.defenderOwner;
  const chance = combatChanceWithPenalty(state.playerEmpire, defenderOwner, plan.route, plan.penalty);
  const win = Math.random() < chance;

  setButtons({ fight:false, pass:false, next:false });

  if (win) {
    eventText.textContent = `Kazandın! ${countryName(defender)} için yönetim biçimi seç.`;
    addLog(`Tur ${state.turn} / ${currentYear()}: ${getEmpire(state.playerEmpire).name}, ${countryName(defender)} ülkesini yendi.`);
    gCountries.selectAll(".country").filter(d => normalizeId(d.id) === defender).classed("conquer", true);
    state.pendingConquest = { masterEmpire: state.playerEmpire, conqueredCountry: defender };
    setTimeout(() => setConquestPanel(true, countryName(defender)), 450);
  } else {
    getEmpire(state.playerEmpire).stats = statsMul(getEmpire(state.playerEmpire).stats, 0.80);
    eventText.textContent = `Kaybettin! Toprak kaybı yok; fakat ${getEmpire(state.playerEmpire).name} combat değerleri %20 düştü.`;
    addLog(`Tur ${state.turn} / ${currentYear()}: ${getEmpire(state.playerEmpire).name} saldırıyı kaybetti. Toprak kaybı yok, combat %20 azaldı.`);
    gCountries.selectAll(".country").filter(d => normalizeId(d.id) === attacker).classed("lost", true);
    setTimeout(afterPlayerAction, 1050);
  }
}

function passTurn() {
  if (state.busy) return;
  state.busy = true;
  addLog(`Tur ${state.turn} / ${currentYear()}: Oyuncu pas geçti.`);
  eventText.textContent = "Pas geçtin. Şimdi diğer ülkeler kendi aralarında savaşıyor.";
  setButtons({ fight:false, pass:false, next:false });
  setTimeout(afterPlayerAction, 450);
}

function aiConquestDecision(masterEmpire, conqueredCountry) {
  const master = getEmpire(masterEmpire);
  const roll = Math.random();
  if ((master.wealth || 30) > 70 && roll < 0.45) return makePuppet(masterEmpire, conqueredCountry);
  if (roll < 0.62) return annexCountry(masterEmpire, conqueredCountry);
  return makeTribute(masterEmpire, conqueredCountry);
}

function runAIWars() {
  const aiEmpires = aliveEmpires().filter(eid => eid !== state.playerEmpire && !getEmpire(eid).master);
  const maxWars = Math.min(8, Math.max(2, Math.ceil(aiEmpires.length / 10)));
  const warsThisTurn = Math.floor(Math.random() * maxWars) + 1;
  let completed = 0;

  for (const empireId of aiEmpires.sort(() => Math.random() - 0.5)) {
    if (completed >= warsThisTurn) break;
    const lands = empireCountries(empireId);
    if (!lands.length) continue;
    const possible = lands.flatMap(id => getAllTargetsForCountry(id, empireId));
    if (!possible.length) continue;
    const action = randomItem(possible);
    const defenderOwner = ownerOf(action.target);
    if (!defenderOwner || defenderOwner === empireId) continue;

    const chance = combatChance(empireId, defenderOwner, action.type);
    const win = Math.random() < chance;

    if (win) {
      if (defenderOwner === state.playerEmpire) {
        showCombat(empireId, defenderOwner, action.type, "AI sana saldırıyor! Müttefiklerden yardım isteyebilirsin.");
        if (askAidBtn) askAidBtn.disabled = Object.keys(state.allies || {}).length === 0;
      }
      aiConquestDecision(empireId, action.target);
      addLog(`AI: ${getEmpire(empireId).name}, ${countryName(action.target)} bölgesini aldı${action.type === "sea" ? " (deniz aşırı)" : ""}.`);
      gCountries.selectAll(".country").filter(d => normalizeId(d.id) === action.target).classed("conquer", true);
    } else {
      getEmpire(empireId).stats = statsMul(getEmpire(empireId).stats, 0.80);
      addLog(`AI: ${getEmpire(empireId).name} saldırısı başarısız. Toprak kaybetmedi ama combat değerleri %20 düştü.`);
      gCountries.selectAll(".country").filter(d => normalizeId(d.id) === action.from).classed("lost", true);
    }
    completed += 1;
  }
  if (completed === 0) addLog("AI: Bu tur diğer ülkeler uygun savaş hedefi bulamadı.");
}

function afterPlayerAction() {
  clearEffects();
  applyRelationIncome();
  growEmpires();
  maybeRebellions();
  removeBrokenAlliances();
  updateDomesticProgress();
  maybeAllyRequests();
  render();
  runAIWars();

  state.turn += 1;
  state.selected = null;
  state.target = null;
  state.route = null;
  state.attackPlan = null;
  state.selectedTarget = null;
  state.busy = false;
  setButtons({ fight:false, pass:false, next:true });
  routeType.textContent = "Tur tamamlandı";
  render();

  if (playerOwnedCountries().length === 0) {
    selectedCountry.textContent = "Oyun Bitti";
    eventText.textContent = `${getEmpire(state.playerEmpire)?.name || "Oyuncu"} yıkıldı. Yeni oyun başlatabilirsin.`;
    setButtons({ fight:false, pass:false, next:false });
  } else {
    selectedCountry.textContent = "Tur tamamlandı";
    eventText.textContent = `AI savaşları, vergi/kukla katkıları, teknoloji ve isyan kontrolleri tamamlandı. Yıl: ${currentYear()}.`;
  }
}


function toggleMapMode() {
  state.mapMode = state.mapMode === "local" ? "world" : "local";
  if (mapModeBtn) mapModeBtn.textContent = state.mapMode === "world" ? "Yerel Haritaya Dön" : "Dünya Haritası Göster";
  render();
  if (state.mapMode === "world") resetWorldMap();
  else setTimeout(focusLocalMap, 80);
}

function newGame() {
  const startId = startCountrySelect?.value || "792";
  const owners = {};
  const empires = {};
  Object.keys(COUNTRIES).forEach(id => {
    owners[id] = id;
    empires[id] = {
      id,
      name: countryName(id),
      color: id === startId ? "#e11d48" : countryColors[id],
      stats: computeBaseEmpireStats(id),
      wealth: computeBaseEconomy(id),
      tech: baseTech(id),
      historic: ["643","250","826","276","792","380","724","376"].includes(id) ? 1.06 : 1,
      alive: true,
      master: null,
      type: "independent"
    };
  });

  state = {
    turn: 1,
    playerEmpire: startId,
    selected: null,
    target: null,
    direction: null,
    route: null,
    busy: false,
    pendingConquest: null,
    owners,
    empires,
    relations: [],
    diplomacy: {},
    allies: {},
    domestic: {},
    gameMode: "war",
    bordersOnly: false,
    selectedTarget: null,
    attackPlan: null,
    playerConquests: 0,
    renameUnlocked: false,
    mapMode: "world"
  };

  logList.innerHTML = "";
  directionText.textContent = "-";
  routeType.textContent = "Beklemede";
  selectedCountry.textContent = "Hazır";
  eventText.textContent = `${countryName(startId)} ile 2026 yılında başlıyorsun. Her 3 turda bir yıl atlar.`;
  needle.style.transform = "rotate(0deg)";
  setupDiplomacy();
  initDomestic();
  setGameMode("war");
  setConquestPanel(false);
  clearCombat();
  clearEffects();
  setButtons({ fight:false, pass:false, next:true });
  render();
  setTimeout(focusLocalMap, 120);
}

async function loadMap() {
  try {
    selectedCountry.textContent = "Harita yükleniyor...";
    eventText.textContent = "Ülkeler internetten alınıyor. İlk açılışta bağlantı gerekir.";

    const world = await d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json");
    const all = topojson.feature(world, world.objects.countries).features;

    features = all
      .map(f => ({ ...f, id: normalizeId(f.id) }))
      .filter(f => COUNTRIES[f.id]);

    features.forEach(f => { centroids[f.id] = path.centroid(f); });
    addV14MarkerCentroids();

    drawSeaLabels();

    gCountries.selectAll("path")
      .data(features, d => normalizeId(d.id))
      .join("path")
      .attr("id", d => `country-${normalizeId(d.id)}`)
      .attr("class", "country")
      .attr("d", path)
      .attr("fill", d => countryColors[normalizeId(d.id)])
      .on("click", (event, d) => selectTargetCountry(normalizeId(d.id)))
      .on("mouseenter", (event, d) => showTooltip(event, normalizeId(d.id)))
      .on("mousemove", moveTooltip)
      .on("mouseleave", hideTooltip)
      .append("title")
      .text(d => countryName(normalizeId(d.id)));

    drawV14MarkerRegions();
    populateStartSelect();
    newGame();
  } catch (err) {
    selectedCountry.textContent = "Harita yüklenemedi";
    eventText.textContent = "İnternet bağlantısını kontrol et. Harita CDN üzerinden yükleniyor.";
    console.error(err);
  }
}

fightBtn.addEventListener("click", fight);
passBtn.addEventListener("click", passTurn);
nextTurnBtn.addEventListener("click", startTurn);
newGameBtn.addEventListener("click", newGame);
if (zoomInBtn) zoomInBtn.addEventListener("click", () => zoomBy(1.35));
if (zoomOutBtn) zoomOutBtn.addEventListener("click", () => zoomBy(0.75));
if (centerMapBtn) centerMapBtn.addEventListener("click", () => state.mapMode === "world" ? resetWorldMap() : focusLocalMap());
if (bordersBtn) bordersBtn.addEventListener("click", toggleBordersOnly);
if (renameCountryBtn) renameCountryBtn.addEventListener("click", renamePlayerCountry);
if (applyRenameBtn) applyRenameBtn.addEventListener("click", () => applyPlayerRename(renameInput ? renameInput.value : ""));
if (renameInput) renameInput.addEventListener("keydown", (e) => { if (e.key === "Enter") applyPlayerRename(renameInput.value); });
if (warModeBtn) warModeBtn.addEventListener("click", () => setGameMode("war"));
if (domesticModeBtn) domesticModeBtn.addEventListener("click", () => setGameMode("domestic"));
if (diplomacyModeBtn) diplomacyModeBtn.addEventListener("click", () => setGameMode("diplomacy"));
if (diplomacyCountrySelect) diplomacyCountrySelect.addEventListener("change", updateDiplomacyInfo);
if (requestAllianceBtn) requestAllianceBtn.addEventListener("click", requestAlliance);
if (askAidBtn) askAidBtn.addEventListener("click", requestAllyAid);
annexBtn.addEventListener("click", () => resolveConquest("annex"));
puppetBtn.addEventListener("click", () => resolveConquest("puppet"));
tributeBtn.addEventListener("click", () => resolveConquest("tribute"));

loadMap();


/* Play Ready Layer: menu, autosave, settings, stats */
const PLAY_SAVE_KEY = "compassWarsSave_v14b";
const PLAY_SETTINGS_KEY = "compassWarsSettings_v1";

const play = {
  stats: { gamesStarted: 0, conquests: 0, maxTerritory: 1, renamed: false },
  settings: { animations: true, autoSave: true, zoomSpeed: 3 }
};

function safeCloneState() {
  try {
    return JSON.stringify({ state, playStats: play.stats, savedAt: Date.now() });
  } catch (e) {
    console.warn("Save failed", e);
    return null;
  }
}

function saveGame() {
  if (!play.settings.autoSave) return;
  const data = safeCloneState();
  if (data) localStorage.setItem(PLAY_SAVE_KEY, data);
}

function loadGame() {
  const raw = localStorage.getItem(PLAY_SAVE_KEY);
  if (!raw) {
    eventText.textContent = "Kayıt bulunamadı. Yeni oyun başlatabilirsin.";
    return false;
  }
  try {
    const data = JSON.parse(raw);
    if (!data.state || !data.state.owners || !data.state.empires) throw new Error("Invalid save");
    state = data.state;
    play.stats = data.playStats || play.stats;
    if (dom && dom.conquest) dom.conquest.classList.add("hidden");
    render();
    addLog("Kayıt yüklendi.");
    hideMainMenu();
    return true;
  } catch (e) {
    eventText.textContent = "Kayıt okunamadı.";
    return false;
  }
}

function saveSettings() {
  localStorage.setItem(PLAY_SETTINGS_KEY, JSON.stringify(play.settings));
  document.body.classList.toggle("animations-off", !play.settings.animations);
}

function loadSettings() {
  try {
    const s = JSON.parse(localStorage.getItem(PLAY_SETTINGS_KEY) || "{}");
    play.settings = Object.assign(play.settings, s);
  } catch {}
  document.body.classList.toggle("animations-off", !play.settings.animations);
}

function showMainMenu() {
  const m = document.getElementById("mainMenu");
  if (m) m.classList.remove("hidden");
}

function hideMainMenu() {
  const m = document.getElementById("mainMenu");
  if (m) m.classList.add("hidden");
}

function showSettingsPanel() {
  const p = document.getElementById("settingsPanel");
  if (!p) return;
  document.getElementById("settingAnimations").checked = play.settings.animations;
  document.getElementById("settingAutoSave").checked = play.settings.autoSave;
  document.getElementById("settingZoomSpeed").value = play.settings.zoomSpeed;
  p.classList.remove("hidden");
}

function hideSettingsPanel() {
  const p = document.getElementById("settingsPanel");
  if (p) p.classList.add("hidden");
}

function showStatsPanel() {
  const p = document.getElementById("statsPanel");
  const c = document.getElementById("statsContent");
  if (!p || !c) return;
  const territories = typeof playerOwnedCountries === "function" ? playerOwnedCountries().length : 1;
  const achievements = [];
  if ((state.playerConquests || 0) >= 1) achievements.push("İlk Fetih");
  if ((state.playerConquests || 0) >= 3) achievements.push("Yeni İsim Hakkı");
  if (territories >= 10) achievements.push("Bölgesel Güç");
  if (territories >= 25) achievements.push("Süper Güç");
  c.innerHTML = `
    <b>Oyun Sayısı:</b> ${play.stats.gamesStarted || 0}<br>
    <b>Fetih:</b> ${state.playerConquests || 0}<br>
    <b>Toprak:</b> ${territories}<br>
    <b>Başarımlar:</b> ${achievements.length ? achievements.join(", ") : "Henüz yok"}
  `;
  p.classList.remove("hidden");
}

function hideStatsPanel() {
  const p = document.getElementById("statsPanel");
  if (p) p.classList.add("hidden");
}

// Wrap important existing functions for autosave/stat tracking.
(function installPlayReadyHooks(){
  const originalNewGame = window.newGame || newGame;
  window.newGame = function(){
    originalNewGame();
    play.stats.gamesStarted = (play.stats.gamesStarted || 0) + 1;
    saveGame();
  };

  const originalRender = window.render || render;
  window.render = function(){
    originalRender();
    const territories = playerOwnedCountries().length;
    play.stats.maxTerritory = Math.max(play.stats.maxTerritory || 1, territories);
    saveGame();
  };

  const originalApplyRename = window.applyPlayerRename || applyPlayerRename;
  window.applyPlayerRename = function(name){
    originalApplyRename(name);
    play.stats.renamed = true;
    saveGame();
  };
})();

loadSettings();

window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("menuNewGame")?.addEventListener("click", () => {
    newGame();
    hideMainMenu();
  });
  document.getElementById("menuContinue")?.addEventListener("click", loadGame);
  document.getElementById("menuSettings")?.addEventListener("click", showSettingsPanel);
  document.getElementById("menuStats")?.addEventListener("click", showStatsPanel);
  document.getElementById("menuClose")?.addEventListener("click", hideMainMenu);

  document.getElementById("settingsClose")?.addEventListener("click", hideSettingsPanel);
  document.getElementById("statsClose")?.addEventListener("click", hideStatsPanel);

  document.getElementById("settingAnimations")?.addEventListener("change", e => {
    play.settings.animations = e.target.checked;
    saveSettings();
  });
  document.getElementById("settingAutoSave")?.addEventListener("change", e => {
    play.settings.autoSave = e.target.checked;
    saveSettings();
  });
  document.getElementById("settingZoomSpeed")?.addEventListener("input", e => {
    play.settings.zoomSpeed = Number(e.target.value || 3);
    saveSettings();
  });

  showMainMenu();
});
