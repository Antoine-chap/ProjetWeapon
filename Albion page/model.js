/* =========================
   Albion – Modèle de données
   ========================= */

// ---------------- Constantes globales (config) ----------------
window.SALES_TAX = 0.06;              // 6% taxe à la vente
window.RESOURCE_RETURN_RATE = 0.246;  // 24.6% de retour d'ingrédients (hors rares)

// Villes de référence (on expose aussi sur window pour l'UI)
window.PURCHASE_CITY = 'Brecilien';     // achat ingrédients (marché)
window.SALE_CITY_POTIONS = 'Lymhurst';  // vente des potions

// Villes supportées (ordre alphabétique)
const CITIES = ["Brecilien","Bridgewatch","Caerleon","Fort Sterling","Lymhurst","Martlock","Thetford"];

// ---------------- Noms affichables ----------------
const ITEM_NAMES = {
  // 🌱 Herbs
  "T2_AGARIC":"Agaric","T3_COMFREY":"Comfrey","T4_BURDOCK":"Burdock",
  "T5_TEASEL":"Teasel","T6_FOXGLOVE":"Foxglove","T7_MULLEIN":"Mullein","T8_YARROW":"Yarrow",

  // 🥚/🥛 Animal products (corrigés)
  "T3_EGG":"Goose Egg","T5_EGG":"Chicken Egg",
  "T4_MILK":"Goat’s Milk","T6_MILK":"Sheep's Milk","T8_MILK":"Cow’s Milk",

  // 🧈 Refined (corrigés)
  "T4_BUTTER":"Goat Butter","T6_BUTTER":"Sheep Butter","T8_BUTTER":"Cow Butter",

  // 🍺 Alcohol (corrigés)
  "T6_ALCOHOL":"Potato Schnapps","T7_ALCOHOL":"Corn Hooch","T8_ALCOHOL":"Pumpkin Moonshine",

  // 🌟 Rares alchimie
  "T3_ALCHEMY_RARE_EAGLE":"Eagle Feather","T5_ALCHEMY_RARE_EAGLE":"Falcon Feather","T7_ALCHEMY_RARE_EAGLE":"Owl Feather",
  "T3_ALCHEMY_RARE_PANTHER":"Black Panther Fang","T5_ALCHEMY_RARE_PANTHER":"Snow Leopard Fang","T7_ALCHEMY_RARE_PANTHER":"Dire Tiger Fang",
  "T3_ALCHEMY_RARE_ENT":"Ancient Ent Root","T5_ALCHEMY_RARE_ENT":"Tree Giant Root","T7_ALCHEMY_RARE_ENT":"Colossal Tree Root",
  "T3_ALCHEMY_RARE_DIREBEAR":"Dire Bear Paw","T5_ALCHEMY_RARE_DIREBEAR":"Spirit Bear Paw","T7_ALCHEMY_RARE_DIREBEAR":"Spectral Bear Paw",
  "T3_ALCHEMY_RARE_WEREWOLF":"Werewolf Teeth","T5_ALCHEMY_RARE_WEREWOLF":"Direwolf Teeth","T7_ALCHEMY_RARE_WEREWOLF":"Hellhound Teeth",
  "T3_ALCHEMY_RARE_IMP":"Imp Horn","T5_ALCHEMY_RARE_IMP":"Demon Imp Horn","T7_ALCHEMY_RARE_IMP":"Archdemon Horn",
  "T3_ALCHEMY_RARE_ELEMENTAL":"Elemental Crystal Shard","T5_ALCHEMY_RARE_ELEMENTAL":"Greater Elemental Crystal Shard","T7_ALCHEMY_RARE_ELEMENTAL":"Elder Elemental Crystal Shard",

  // 🧪 Potions (IDs utilisés)
  "T2_POTION_ENERGY":"Minor Energy Potion",
  "T4_POTION_ENERGY":"Energy Potion",
  "T6_POTION_ENERGY":"Major Energy Potion",

  "T2_POTION_HEAL":"Minor Healing Potion",
  "T4_POTION_HEAL":"Healing Potion",
  "T6_POTION_HEAL":"Major Healing Potion",

  "T3_POTION_REVIVE":"Gigantify Potion",
  "T5_POTION_REVIVE":"Greater Gigantify Potion",
  "T7_POTION_REVIVE":"Colossal Gigantify Potion",

  "T3_POTION_STONESKIN":"Resistance Potion",
  "T5_POTION_STONESKIN":"Greater Resistance Potion",
  "T7_POTION_STONESKIN":"Colossal Resistance Potion",

  "T3_POTION_SLOWFIELD":"Sticky Potion",
  "T5_POTION_SLOWFIELD":"Greater Sticky Potion",
  "T7_POTION_SLOWFIELD":"Colossal Sticky Potion",

  "T4_POTION_COOLDOWN":"Cooldown Potion",
  "T6_POTION_COOLDOWN":"Major Cooldown Potion",
  "T8_POTION_COOLDOWN":"Gigantic Cooldown Potion",

  "T4_POTION_TORNADO":"Tornado Potion",
  "T6_POTION_TORNADO":"Greater Tornado Potion",
  "T8_POTION_TORNADO":"Colossal Tornado Potion",

  "T3_POTION_MOB_RESET":"Calming Potion",
  "T5_POTION_MOB_RESET":"Greater Calming Potion",
  "T7_POTION_MOB_RESET":"Colossal Calming Potion",

  "T3_POTION_CLEANSE2":"Cleansing Potion",
  "T5_POTION_CLEANSE2":"Greater Cleansing Potion",
  "T7_POTION_CLEANSE2":"Colossal Cleansing Potion",

  "T3_POTION_ACID":"Acid Potion",
  "T5_POTION_ACID":"Greater Acid Potion",
  "T7_POTION_ACID":"Colossal Acid Potion",

  "T4_POTION_BERSERK":"Berserk Potion",
  "T6_POTION_BERSERK":"Greater Berserk Potion",
  "T8_POTION_BERSERK":"Colossal Berserk Potion",

  "T4_POTION_LAVA":"Hellfire Potion",
  "T6_POTION_LAVA":"Greater Hellfire Potion",
  "T8_POTION_LAVA":"Colossal Hellfire Potion",
  "T4_POTION_LAVA":"Hellfire Potion",
  "T6_POTION_LAVA":"Greater Hellfire Potion",
  "T8_POTION_LAVA":"Colossal Hellfire Potion",

  "T4_POTION_GATHER":"Gatherer’s Potion",
  "T6_POTION_GATHER":"Greater Gatherer’s Potion",
  "T8_POTION_GATHER":"Colossal Gatherer’s Potion",

  "T8_POTION_CLEANSE":"Invisibility Potion"
};

function getItemName(id){ return ITEM_NAMES[id] || id; }
function isRareAlchemyId(id){ return /_ALCHEMY_RARE_/.test(id); }

// ---------------- Groupes d'items (pour index) ----------------
const ITEM_GROUPS = {
  "Plantes": ["T2_AGARIC","T3_COMFREY","T4_BURDOCK","T5_TEASEL","T6_FOXGLOVE","T7_MULLEIN","T8_YARROW"],
  "Production animaux": ["T3_EGG","T4_MILK","T5_EGG","T6_MILK","T8_MILK"],
  "Composants alchimie": ["T4_BUTTER","T6_BUTTER","T8_BUTTER","T6_ALCOHOL","T7_ALCOHOL","T8_ALCOHOL"],
  // Potions (affichage surtout via profit/snapshot)
  "Tornado": ["T4_POTION_TORNADO","T6_POTION_TORNADO","T8_POTION_TORNADO"],
  "Calming": ["T3_POTION_MOB_RESET","T5_POTION_MOB_RESET","T7_POTION_MOB_RESET"],
  "Cleansing": ["T3_POTION_CLEANSE2","T5_POTION_CLEANSE2","T7_POTION_CLEANSE2"],
  "Acid": ["T3_POTION_ACID","T5_POTION_ACID","T7_POTION_ACID"],
  "Berserk": ["T4_POTION_BERSERK","T6_POTION_BERSERK","T8_POTION_BERSERK"],
  "Hellfire": ["T4_POTION_LAVA","T6_POTION_LAVA","T8_POTION_LAVA"],
  "Gathering": ["T4_POTION_GATHER","T6_POTION_GATHER","T8_POTION_GATHER"],
  "Energy": ["T2_POTION_ENERGY","T4_POTION_ENERGY","T6_POTION_ENERGY"],
  "Heal": ["T2_POTION_HEAL","T4_POTION_HEAL","T6_POTION_HEAL"],
  "Gigantify": ["T3_POTION_REVIVE","T5_POTION_REVIVE","T7_POTION_REVIVE"],
  "Resistance": ["T3_POTION_STONESKIN","T5_POTION_STONESKIN","T7_POTION_STONESKIN"],
  "Sticky": ["T3_POTION_SLOWFIELD","T5_POTION_SLOWFIELD","T7_POTION_SLOWFIELD"],
  "Cooldown": ["T4_POTION_COOLDOWN","T6_POTION_COOLDOWN","T8_POTION_COOLDOWN"],
  "Invisibility": ["T8_POTION_CLEANSE"]
};

// ---------------- Coûts de production (plantes + animal) ----------------
/** Plantes : seedCost & seedReturnRate ; coût unitaire ≈ (seedCost*(1-returnRate))/10 */
const PLANT_SEEDS = {
  "T2_AGARIC":  { seedCost: 3468,  returnRate: 0.3333 },
  "T3_COMFREY": { seedCost: 5780,  returnRate: 0.60   },
  "T4_BURDOCK": { seedCost: 8670,  returnRate: 0.7333 },
  "T5_TEASEL":  { seedCost: 11560, returnRate: 0.80   },
  "T6_FOXGLOVE":{ seedCost: 17340, returnRate: 0.8667 },
  "T7_MULLEIN": { seedCost: 26010, returnRate: 0.9111 },
  "T8_YARROW":  { seedCost: 34680, returnRate: 0.9333 }
};

// Produits animaux : 8 ressources à 500 chacune → 4000 par lot ; rendement moyen 18
const ANIMAL_FEED_PER_BATCH = 8;
const ANIMAL_FEED_UNIT_COST = 500;
const ANIMAL_YIELD_AVG = 18;
const ANIMAL_UNIT_COST = (ANIMAL_FEED_PER_BATCH * ANIMAL_FEED_UNIT_COST) / ANIMAL_YIELD_AVG; // ≈222.22

const ANIMAL_PRODUCTS = new Set(["T3_EGG","T5_EGG","T4_MILK","T6_MILK","T8_MILK"]);

// ---------------- Recettes potions (makes = rendement par batch) ----------------
/* Rappels rendements:
   heal x5, energy x5, gigantify x5, resistance x5, sticky x5,
   calming x10, cleansing x10, acid x10, berserk x10, hellfire x10,
   gathering x10, tornado x10, invisibility x5, cooldown x10
*/
const RECIPES = {
  // Tornado
  "T4_POTION_TORNADO": { makes: 10, ingredients: [
    {id:"T4_BURDOCK",qty:16},{id:"T3_ALCHEMY_RARE_EAGLE",qty:1}
  ]},
  "T6_POTION_TORNADO": { makes: 10, ingredients: [
    {id:"T6_FOXGLOVE",qty:48},{id:"T5_TEASEL",qty:24},{id:"T3_EGG",qty:12},{id:"T5_ALCHEMY_RARE_EAGLE",qty:1}
  ]},
  "T8_POTION_TORNADO": { makes: 10, ingredients: [
    {id:"T8_YARROW",qty:144},{id:"T7_MULLEIN",qty:72},{id:"T7_ALCOHOL",qty:72},
    {id:"T5_EGG",qty:36},{id:"T8_ALCOHOL",qty:36},{id:"T7_ALCHEMY_RARE_EAGLE",qty:1}
  ]},

  // Calming
  "T3_POTION_MOB_RESET": { makes: 10, ingredients: [
    {id:"T3_COMFREY",qty:16},{id:"T3_ALCHEMY_RARE_PANTHER",qty:1}
  ]},
  "T5_POTION_MOB_RESET": { makes: 10, ingredients: [
    {id:"T5_TEASEL",qty:48},{id:"T4_BURDOCK",qty:24},{id:"T2_AGARIC",qty:12},{id:"T5_ALCHEMY_RARE_PANTHER",qty:1}
  ]},
  "T7_POTION_MOB_RESET": { makes: 10, ingredients: [
    {id:"T7_MULLEIN",qty:144},{id:"T6_FOXGLOVE",qty:72},{id:"T3_COMFREY",qty:72},{id:"T2_AGARIC",qty:36},{id:"T7_ALCOHOL",qty:36},{id:"T7_ALCHEMY_RARE_PANTHER",qty:1}
  ]},

  // Cleansing
  "T3_POTION_CLEANSE2": { makes: 10, ingredients: [
    {id:"T3_COMFREY",qty:16},{id:"T3_ALCHEMY_RARE_ENT",qty:1}
  ]},
  "T5_POTION_CLEANSE2": { makes: 10, ingredients: [
    {id:"T5_TEASEL",qty:48},{id:"T3_COMFREY",qty:24},{id:"T4_BUTTER",qty:12},{id:"T5_ALCHEMY_RARE_ENT",qty:1}
  ]},
  "T7_POTION_CLEANSE2": { makes: 10, ingredients: [
    {id:"T7_MULLEIN",qty:144},{id:"T4_BURDOCK",qty:72},{id:"T3_COMFREY",qty:72},{id:"T6_BUTTER",qty:36},{id:"T7_ALCOHOL",qty:36},{id:"T7_ALCHEMY_RARE_ENT",qty:1}
  ]},

  // Acid
  "T3_POTION_ACID": { makes: 10, ingredients: [
    {id:"T3_COMFREY",qty:16},{id:"T3_ALCHEMY_RARE_DIREBEAR",qty:1}
  ]},
  "T5_POTION_ACID": { makes: 10, ingredients: [
    {id:"T5_TEASEL",qty:48},{id:"T4_BURDOCK",qty:24},{id:"T4_MILK",qty:12},{id:"T5_ALCHEMY_RARE_DIREBEAR",qty:1}
  ]},
  "T7_POTION_ACID": { makes: 10, ingredients: [
    {id:"T7_MULLEIN",qty:144},{id:"T6_FOXGLOVE",qty:72},{id:"T7_ALCOHOL",qty:72},{id:"T6_MILK",qty:36},{id:"T6_ALCOHOL",qty:36},{id:"T7_ALCHEMY_RARE_DIREBEAR",qty:1}
  ]},

  // Berserk
  "T4_POTION_BERSERK": { makes: 10, ingredients: [
    {id:"T4_BURDOCK",qty:16},{id:"T3_ALCHEMY_RARE_WEREWOLF",qty:1}
  ]},
  "T6_POTION_BERSERK": { makes: 10, ingredients: [
    {id:"T6_FOXGLOVE",qty:48},{id:"T2_AGARIC",qty:24},{id:"T6_ALCOHOL",qty:12},{id:"T5_ALCHEMY_RARE_WEREWOLF",qty:1}
  ]},
  "T8_POTION_BERSERK": { makes: 10, ingredients: [
    {id:"T8_YARROW",qty:144},{id:"T3_COMFREY",qty:72},{id:"T6_ALCOHOL",qty:72},{id:"T7_ALCOHOL",qty:36},{id:"T8_ALCOHOL",qty:36},{id:"T7_ALCHEMY_RARE_WEREWOLF",qty:1}
  ]},

  // Hellfire (variante IDs)
  "T4_POTION_LAVA": { makes: 10, ingredients: [
    {id:"T4_MILK",qty:16},{id:"T3_ALCHEMY_RARE_IMP",qty:1}
  ]},
  "T6_POTION_LAVA": { makes: 10, ingredients: [
    {id:"T6_MILK",qty:48},{id:"T6_FOXGLOVE",qty:24},{id:"T3_EGG",qty:12},{id:"T5_ALCHEMY_RARE_IMP",qty:1}
  ]},
  "T8_POTION_LAVA": { makes: 10, ingredients: [
    {id:"T8_MILK",qty:144},{id:"T8_YARROW",qty:72},{id:"T7_MULLEIN",qty:72},{id:"T5_EGG",qty:36},{id:"T8_ALCOHOL",qty:36},{id:"T7_ALCHEMY_RARE_IMP",qty:1}
  ]},
  "T4_POTION_LAVA":     { makes: 10, ingredients: [{id:"T4_MILK",qty:16},{id:"T3_ALCHEMY_RARE_IMP",qty:1}]},
  "T6_POTION_LAVA":     { makes: 10, ingredients: [{id:"T6_MILK",qty:48},{id:"T6_FOXGLOVE",qty:24},{id:"T3_EGG",qty:12},{id:"T5_ALCHEMY_RARE_IMP",qty:1}]},
  "T8_POTION_LAVA":     { makes: 10, ingredients: [{id:"T8_MILK",qty:144},{id:"T8_YARROW",qty:72},{id:"T7_MULLEIN",qty:72},{id:"T5_EGG",qty:36},{id:"T8_ALCOHOL",qty:36},{id:"T7_ALCHEMY_RARE_IMP",qty:1}]},

  // Gathering
  "T4_POTION_GATHER": { makes: 10, ingredients: [
    {id:"T4_BUTTER",qty:16},{id:"T3_ALCHEMY_RARE_ELEMENTAL",qty:1}
  ]},
  "T6_POTION_GATHER": { makes: 10, ingredients: [
    {id:"T6_BUTTER",qty:48},{id:"T6_FOXGLOVE",qty:24},{id:"T5_TEASEL",qty:12},{id:"T5_ALCHEMY_RARE_ELEMENTAL",qty:1}
  ]},
  "T8_POTION_GATHER": { makes: 10, ingredients: [
    {id:"T8_BUTTER",qty:144},{id:"T8_YARROW",qty:72},{id:"T7_MULLEIN",qty:72},{id:"T6_FOXGLOVE",qty:36},{id:"T8_ALCOHOL",qty:36},{id:"T7_ALCHEMY_RARE_ELEMENTAL",qty:1}
  ]},

  // Invisibility
  "T8_POTION_CLEANSE": { makes: 5, ingredients: [
    {id:"T8_YARROW",qty:72},{id:"T7_MULLEIN",qty:36},{id:"T5_TEASEL",qty:36},{id:"T8_BUTTER",qty:18},{id:"T8_ALCOHOL",qty:18}
  ]},

  // Energy / Heal / Gigantify / Resistance / Sticky / Cooldown
  "T2_POTION_ENERGY": { makes: 5, ingredients:[{id:"T2_AGARIC",qty:8}] },
  "T4_POTION_ENERGY": { makes: 5, ingredients:[{id:"T4_BURDOCK",qty:24},{id:"T4_MILK",qty:6}] },
  "T6_POTION_ENERGY": { makes: 5, ingredients:[{id:"T6_FOXGLOVE",qty:72},{id:"T5_EGG",qty:18},{id:"T6_ALCOHOL",qty:18}] },

  "T2_POTION_HEAL": { makes: 5, ingredients:[{id:"T2_AGARIC",qty:8}] },
  "T4_POTION_HEAL": { makes: 5, ingredients:[{id:"T4_BURDOCK",qty:24},{id:"T3_EGG",qty:6}] },
  "T6_POTION_HEAL": { makes: 5, ingredients:[{id:"T6_FOXGLOVE",qty:72},{id:"T6_MILK",qty:18},{id:"T6_ALCOHOL",qty:18}] },

  "T3_POTION_REVIVE": { makes: 5, ingredients:[{id:"T3_COMFREY",qty:8}] },
  "T5_POTION_REVIVE": { makes: 5, ingredients:[{id:"T5_TEASEL",qty:24},{id:"T4_BURDOCK",qty:12},{id:"T5_EGG",qty:6}] },
  "T7_POTION_REVIVE": { makes: 5, ingredients:[{id:"T7_MULLEIN",qty:72},{id:"T6_FOXGLOVE",qty:36},{id:"T5_EGG",qty:18},{id:"T7_ALCOHOL",qty:18}] },

  "T3_POTION_STONESKIN": { makes: 5, ingredients:[{id:"T3_COMFREY",qty:8}] },
  "T5_POTION_STONESKIN": { makes: 5, ingredients:[{id:"T5_TEASEL",qty:24},{id:"T4_BURDOCK",qty:12},{id:"T4_MILK",qty:6}] },
  "T7_POTION_STONESKIN": { makes: 5, ingredients:[{id:"T7_MULLEIN",qty:72},{id:"T6_FOXGLOVE",qty:36},{id:"T4_BURDOCK",qty:36},{id:"T6_MILK",qty:18},{id:"T7_ALCOHOL",qty:18}] },

  "T3_POTION_SLOWFIELD": { makes: 5, ingredients:[{id:"T3_COMFREY",qty:8}] },
  "T5_POTION_SLOWFIELD": { makes: 5, ingredients:[{id:"T5_TEASEL",qty:24},{id:"T4_BURDOCK",qty:12},{id:"T5_EGG",qty:6}] },
  "T7_POTION_SLOWFIELD": { makes: 5, ingredients:[{id:"T7_MULLEIN",qty:72},{id:"T6_FOXGLOVE",qty:36},{id:"T4_BURDOCK",qty:36},{id:"T5_EGG",qty:18},{id:"T7_ALCOHOL",qty:18}] },

  "T4_POTION_COOLDOWN": { makes: 10, ingredients:[{id:"T4_BURDOCK",qty:8},{id:"T3_COMFREY",qty:4}] },
  "T6_POTION_COOLDOWN": { makes: 10, ingredients:[{id:"T6_FOXGLOVE",qty:24},{id:"T5_TEASEL",qty:12},{id:"T3_COMFREY",qty:12},{id:"T6_MILK",qty:6}] },
  "T8_POTION_COOLDOWN": { makes: 10, ingredients:[{id:"T8_YARROW",qty:72},{id:"T7_MULLEIN",qty:36},{id:"T5_TEASEL",qty:36},{id:"T8_MILK",qty:18},{id:"T8_ALCOHOL",qty:18}] }
};

// Pour certaines potions, le marché utilise un ID alternatif
const PRICE_ALIASES = {
  "T4_POTION_LAVA": ["T4_POTION_LAVA"],
  "T6_POTION_LAVA": ["T6_POTION_LAVA"],
  "T8_POTION_LAVA": ["T8_POTION_LAVA"],
  // ajoute d'autres alias si tu en découvres
};
window.PRICE_ALIASES = PRICE_ALIASES; // exposé pour l'UI

function getRecipeByItemId(id){ return RECIPES[id] || null; }

// ----------------- Helpers marchés / coûts -----------------
function priceAtCityOrFallback(index, itemId, preferredCity){
  const idsToTry = [itemId, ...(PRICE_ALIASES[itemId] || [])];
  const orderCities = [preferredCity, ...CITIES.filter(c => c !== preferredCity)];

  // 1) avg24h d'abord, en testant l'ID et ses alias
  for (const id of idsToTry){
    const byCity = index[id]?.cities || {};
    for (const c of orderCities){
      const p = byCity[c]?.avg24h || 0;
      if (p > 0) return { price: p, city: c, basis: '24h', idUsed: id };
    }
  }
  // 2) sinon avg7d
  for (const id of idsToTry){
    const byCity = index[id]?.cities || {};
    for (const c of orderCities){
      const p7 = byCity[c]?.avg7d || 0;
      if (p7 > 0) return { price: p7, city: c, basis: '7d', idUsed: id };
    }
  }
  return { price: 0, city: null, basis: null, idUsed: itemId };
}

function priceAtCityOrFallback(index, itemId, preferredCity){
  const byCity = index[itemId]?.cities || {};
  const order = [preferredCity, ...CITIES.filter(c => c !== preferredCity)];
  for (const c of order){
    const p = byCity[c]?.avg24h || 0;
    if (p > 0) return { price: p, city: c };
  }
  return { price: 0, city: null };
}
function unitProdCost(index, id){
  if (PLANT_SEEDS[id]) {
    const { seedCost, returnRate } = PLANT_SEEDS[id];
    return (seedCost * (1 - returnRate)) / 10;
  }
  if (ANIMAL_PRODUCTS.has(id)) return ANIMAL_UNIT_COST;
  return 0;
}
function isPlantId(id){ return !!PLANT_SEEDS[id]; }
function isAnimalProduct(id){ return ANIMAL_PRODUCTS.has(id); }

// ----------------- API Albion Online Data -----------------
async function fetchHistoryFor(itemId, locationsCsv){
  const url = `https://europe.albion-online-data.com/api/v2/stats/history/${itemId}.json?locations=${locationsCsv}&qualities=1&time-scale=24`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${itemId}`);
  return res.json();
}

// ----------------- Modèle -----------------
class AlbionModel {
  constructor(opts={}){
    this.opts = opts;
    this.useSnapshot = !!opts.useSnapshot;
    this.cities = [...CITIES];
    this.groups = JSON.parse(JSON.stringify(ITEM_GROUPS));
    this._index = {};     // id -> { id, name, cities:{[city]:{avg24h,vol24,avg7d,vol7d}}, ...calc }
    this._listeners = {};
    this._seedIndex();
  }

  // --- Événements ---
  on(evt, cb){ (this._listeners[evt] ||= []).push(cb); }
  _emit(evt, payload){ (this._listeners[evt]||[]).forEach(cb => { try{ cb(payload); }catch(e){} }); window.dispatchEvent(new Event(`albion:model:${evt}`)); }

  // --- Accès ---
  getCities(){ return [...this.cities]; }
  getGroups(){ return JSON.parse(JSON.stringify(this.groups)); }
  getData(){
    const out = {};
    for (const [g, ids] of Object.entries(this.groups)) {
      out[g] = ids.map(id => this._index[id] || { id, cities:{} });
    }
    return out;
  }

  // Couleur dynamique (utilisée par l'UI index)
  static colorFor(price, min, max){
    if (max === min) return "#eed202";
    const r = (price - min) / (max - min);
    if (r <= 0.30) return "#e84a3e";
    if (r <= 0.75) return "#eed202";
    return "#51df3e";
  }

  // --- Public: fetch pour l'UI index (tuiles) ---
  async fetchAvgData(itemId, citiesArray){
    const citiesCsv = (Array.isArray(citiesArray) && citiesArray.length ? citiesArray : this.cities).join(',');
    const data = await fetchHistoryFor(itemId, citiesCsv);
    const map = {};
    data.forEach(entry => {
      const series = Array.isArray(entry.data) ? entry.data : [];
      const last = series.length ? series[series.length - 1] : null;
      const last7 = series.slice(-7);
      const avg24h = last ? (last.avg_price || 0) : 0;
      const vol24  = last ? (last.item_count || 0) : 0;
      const avg7d  = last7.length ? (last7.reduce((s,d)=> s + (d.avg_price || 0), 0) / last7.length) : 0;
      const vol7d  = last7.length ? last7.reduce((s,d)=> s + (d.item_count || 0), 0) : 0;
      map[entry.location] = { avg24h, vol24, avg7d, vol7d };
    });
    return map;
  }

  // --- Chargement ---
  async load(){
    if (this.useSnapshot) {
      await this._loadFromSnapshot();
      this._computePotionsProfit();
      this._emit('loaded');
      return;
    }
    this._emit('loaded');
  }

  async _loadFromSnapshot(){
    let obj = null;
    if (window.SNAPSHOT_URL){
      try {
        const res = await fetch(window.SNAPSHOT_URL);
        if (res.ok) obj = await res.json();
      } catch(e) {
        console.warn('External snapshot fetch failed:', e);
      }
    }
    if (!obj){
      const tag = document.getElementById('snapshot-inline');
      if (tag) try { obj = JSON.parse(tag.textContent.trim()); } catch(e){}
    }
    if (!obj) throw new Error('No snapshot available (file and inline both missing).');

    const items = obj.items || {};
    for (const [id, byCity] of Object.entries(items)) {
      const rec = this._ensureIndexRecord(id);
      rec.cities = rec.cities || {};
      for (const [city, payload] of Object.entries(byCity || {})) {
        rec.cities[city] = {
          avg24h: +payload.avg24h || 0,
          vol24 : +payload.vol24  || 0,
          avg7d : +payload.avg7d || 0,
          vol7d : +payload.vol7d || 0
        };
      }
    }
  }

  // --- Coûts/profits potions à partir de l'index (snapshot) ---
  _computePotionsProfit(){
    for (const [id, recipe] of Object.entries(RECIPES)) {
      const rec = this._ensureIndexRecord(id);
      const makes = Number.isFinite(recipe.makes) ? recipe.makes : 1;

      const costBatch = computeBatchCost(this._index, recipe);                  // achat Brecilien (fallback)
      const revenueCraft = computeRevenueBatchCraft(this._index, id, makes);    // vente Lymhurst (fallback)
      const profitCraft = revenueCraft - costBatch;

      const benefitSell = computeSellIngredientsBatchProfit(this._index, id);   // vente directe maison @Brecilien (fallback)

      rec.costPerBatch = costBatch;
      rec.revenueBatchCraft = revenueCraft;
      rec.profitCraft = profitCraft;
      rec.benefitSellIngredientsBatch = benefitSell;
      rec.diffCraftMinusSell = (benefitSell!=null) ? (profitCraft - benefitSell) : null;
    }
  }

  // --- utilitaires internes ---
  _seedIndex(){
    const ids = new Set();
    Object.values(ITEM_GROUPS).forEach(arr => arr.forEach(id => ids.add(id)));
    Object.keys(RECIPES).forEach(id => ids.add(id));
    Object.values(RECIPES).forEach(r => r.ingredients.forEach(i => ids.add(i.id)));
    ids.forEach(id => this._ensureIndexRecord(id));

    // coûts unitaires plantes/animaux
    for (const id of Object.keys(PLANT_SEEDS)) {
      const rec = this._ensureIndexRecord(id);
      rec.costPerUnit = unitProdCost(this._index, id);
    }
    for (const id of ANIMAL_PRODUCTS) {
      const rec = this._ensureIndexRecord(id);
      rec.costPerUnit = unitProdCost(this._index, id);
    }
  }

  _ensureIndexRecord(id){
    if (!this._index[id]) this._index[id] = { id, name: getItemName(id), cities: {} };
    return this._index[id];
  }
}

// ----------------- Fonctions de coût / revenu (batch) -----------------
function computeBatchCost(index, recipe){
  if (!recipe || !Array.isArray(recipe.ingredients)) return 0;
  const RRR = (typeof window.RESOURCE_RETURN_RATE === 'number') ? window.RESOURCE_RETURN_RATE : 0.246;

  let total = 0;
  for (const ing of recipe.ingredients){
    const id = ing.id;
    const qty = ing.qty || 0;

    const plant = isPlantId(id);
    const animal = isAnimalProduct(id);
    const rare = isRareAlchemyId(id);

    const unit =
      (plant || animal)
        ? unitProdCost(index, id)                                  // coût de prod (plantes/œuf/lait)
        : priceAtCityOrFallback(index, id, window.PURCHASE_CITY).price; // achat marché (fallback depuis Brecilien)

    const effectiveQty = rare ? qty : qty * (1 - RRR);
    total += unit * effectiveQty;
  }
  return total;
}

function computeRevenueBatchCraft(index, potionId, makes){
  const { price } = priceAtCityOrFallback(index, potionId, window.SALE_CITY_POTIONS); // vente à Lymhurst (fallback)
  const gross = price * (Number.isFinite(makes) ? makes : 1);
  return gross * (1 - window.SALES_TAX);
}

// Bénéfice si VENTE DIRECTE des ingrédients “maison” (plantes + œufs/laits) uniquement
function computeSellIngredientsBatchProfit(index, itemId){
  const recipe = getRecipeByItemId(itemId);
  if (!recipe || !Array.isArray(recipe.ingredients)) return null;

  let revenueGross = 0;
  let costProd = 0;

  for (const ing of recipe.ingredients){
    const id = ing.id;
    const qty = ing.qty || 0;
    if (!(isPlantId(id) || isAnimalProduct(id))) continue; // uniquement produits "maison"

    const { price: p } = priceAtCityOrFallback(index, id, window.PURCHASE_CITY); // vente à Brecilien (fallback)
    revenueGross += p * qty;

    const u = unitProdCost(index, id);
    costProd += u * qty;
  }

  const revenueNet = revenueGross * (1 - window.SALES_TAX);
  return revenueNet - costProd;
}

// ----------------- Exports utiles à l'UI -----------------
window.AlbionModel = AlbionModel;
window.ITEM_NAMES = ITEM_NAMES;
window.getItemName = getItemName;
window.PLANT_SEEDS = PLANT_SEEDS;
window.ANIMAL_PRODUCTS = ANIMAL_PRODUCTS;
AlbionModel.colorFor = AlbionModel.colorFor;
window.getRecipeByItemId = getRecipeByItemId;
// === Exports supplémentaires pour l'export snapshot ===
window.getAllRecipeIds = function(){
  return Object.keys(RECIPES);
};
window.getAllRecipeIngredientIds = function(){
  const set = new Set();
  Object.values(RECIPES).forEach(r => r.ingredients.forEach(i => set.add(i.id)));
  return Array.from(set);
};

