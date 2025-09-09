// ui.js — rendu de la page index (tuiles par ville)

/* ---------- Helpers ---------- */

// Récupère la liste des villes depuis le modèle
function currentCities() {
  try {
    if (window.model && typeof window.model.getCities === 'function') {
      return window.model.getCities();
    }
  } catch (e) {}
  // fallback
  return ["Brecilien","Bridgewatch","Caerleon","Fort Sterling","Lymhurst","Martlock","Thetford"];
}

// Récupère les groupes (copie)
function currentGroups() {
  try {
    if (window.model && typeof window.model.getGroups === 'function') {
      return window.model.getGroups();
    }
  } catch (e) {}
  return {};
}

// Slugify pour classes CSS
function slug(s){ return String(s).replace(/\s+/g,'-'); }

// Nom affichable (défini dans model.js)
function displayNameOf(id){
  return (typeof getItemName === 'function') ? getItemName(id) : id;
}

const ICON_FALLBACKS = {
  "T4_POTION_HELLFIRE":"T4_POTION_LAVA",
  "T6_POTION_HELLFIRE":"T6_POTION_LAVA",
  "T8_POTION_HELLFIRE":"T8_POTION_LAVA",
};
function iconUrl(id){ return `https://render.albiononline.com/v1/item/${id}.png?quality=1`; }
function iconImgHTML(id, cls, style){
  const alt = (typeof getItemName==='function' ? getItemName(id) : id);
  const fb = ICON_FALLBACKS[id];
  const onerr = fb ? `this.onerror=null; this.src='${iconUrl(fb)}';` : `this.onerror=null;`;
  return `<img class="${cls||''}" src="${iconUrl(id)}" alt="${alt}" title="${alt}" onerror="${onerr}" style="${style||''}">`;
}


/* ---------- État UI (filtres) ---------- */

let selectedCities = null;   // null = toutes
let selectedGroups = null;   // null = tous

function isCityVisible(city){
  if (!selectedCities) return true;
  return selectedCities.includes(city);
}
function isGroupVisible(group){
  if (!selectedGroups) return true;
  return selectedGroups.includes(group);
}

/* ---------- Rendu filtres ---------- */

function renderCityFilters(){
  const wrap = document.getElementById('cityFilterButtons');
  if (!wrap) return;
  wrap.innerHTML = '';

  const cities = currentCities();
  if (!selectedCities) selectedCities = [...cities];

  cities.sort().forEach(city => {
    const btn = document.createElement('button');
    btn.textContent = city;
    btn.className = `filter-btn ${isCityVisible(city) ? 'active' : ''}`;
    btn.addEventListener('click', () => {
      const on = isCityVisible(city);
      if (on) {
        selectedCities = selectedCities.filter(c => c !== city);
        btn.classList.remove('active');
      } else {
        selectedCities.push(city);
        btn.classList.add('active');
      }
      updateVisibility();
    });
    wrap.appendChild(btn);
  });
}

function renderGroupFilters(){
  const wrap = document.getElementById('groupFilterButtons');
  if (!wrap) return;
  wrap.innerHTML = '';

  const groupsObj = currentGroups();
  const groups = Object.keys(groupsObj);
  if (!selectedGroups) selectedGroups = []; // démarrage: aucun groupe sélectionné

  groups.forEach(group => {
    const btn = document.createElement('button');
    btn.textContent = group;
    btn.className = `filter-btn ${isGroupVisible(group) ? 'active' : ''}`;
    btn.addEventListener('click', () => {
      const on = isGroupVisible(group);
      if (on) {
        selectedGroups = selectedGroups.filter(g => g !== group);
        btn.classList.remove('active');
      } else {
        selectedGroups.push(group);
        btn.classList.add('active');
      }
      updateVisibility();
    });
    wrap.appendChild(btn);
  });
}

/* ---------- Masquage dynamique (CSS classes) ---------- */

function updateVisibility(){
  // Villes
  const cities = currentCities();
  cities.forEach(city => {
    const show = isCityVisible(city);
    document.querySelectorAll(`.city-${slug(city)}`).forEach(el => {
      el.classList.toggle('hidden', !show);
    });
  });

  // Groupes
  const allGroups = Object.keys(currentGroups());
  allGroups.forEach(group => {
    const show = isGroupVisible(group);
    document.querySelectorAll(`.group-${slug(group)}`).forEach(el => {
      el.classList.toggle('hidden', !show);
    });
  });
}

/* ---------- Rendu des groupes/items ---------- */

async function renderGroup(groupName, itemsList) {
  const container = document.getElementById("itemsContainer");
  const cities = window.model.getCities();

  let groupHTML = `<div class="group-container group-${groupName.replace(/\s+/g,'-')}">`;
  groupHTML += `<div class="city-headers" style="grid-template-columns: repeat(${cities.length}, minmax(140px, 1fr));">`;
  groupHTML += cities.map(city => `<div class="city-header city-${city.replace(/\s+/g,'-')}">${city}</div>`).join("");
  groupHTML += `</div>`;


 for (const id of itemsList) {
   const dataMap = await window.model.fetchAvgData(id, cities);

    const prices = cities.map(city => dataMap[city] ? dataMap[city].avg24h : 0);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);

    let itemBlock = `<div class="item-block">`;
  // avec fallback d'icône si tu l’as ajouté ; sinon mets l’img simple :
  itemBlock += (typeof iconImgHTML === 'function')
    ? iconImgHTML(id, 'item-icon', '')
     : `<img class="item-icon" src="https://render.albiononline.com/v1/item/${id}.png?quality=1" alt="${id}">`;

    itemBlock += `<div class="tiles" style="grid-template-columns: repeat(${cities.length}, minmax(140px, 1fr));">`;

    cities.forEach(city => {
      const cityData = dataMap[city];
      const price24h = cityData ? cityData.avg24h.toFixed(2) : "-";
      const vol24 = cityData ? cityData.vol24 : "-";
      const avg7d = cityData ? cityData.avg7d.toFixed(2) : "-";
      const color = cityData ? AlbionModel.colorFor(cityData.avg24h, minPrice, maxPrice) : "#eed202";
      itemBlock += `
        <div class="tile city-${city.replace(/\s+/g,'-')}">
          <p style="color:${color}">${price24h} <span class="vol24">(${vol24})</span></p>
          <small>${avg7d}</small>
        </div>
      `;
    });

    itemBlock += `</div></div>`;
    groupHTML += itemBlock;
  }

  groupHTML += `</div>`;
  container.innerHTML += groupHTML;
}


/* ---------- Rendu global ---------- */

async function renderAll(){
  const container = document.getElementById("itemsContainer");
  if (!container) return;
  container.innerHTML = '';

  const groupsObj = currentGroups();
  for (const [group, items] of Object.entries(groupsObj)) {
    await renderGroup(group, items);
  }

  // Applique l'état des filtres (masque les colonnes / groupes décochés)
  updateVisibility();
}

/* ---------- Initialisation UI (appelée depuis index.html) ---------- */

if (!window.__INDEX_UI_INITIALIZED__) {
  window.__INDEX_UI_INITIALIZED__ = false;
}

function initIndexUI(model){
  if (window.__INDEX_UI_INITIALIZED__) {
    console.debug('[index-ui] init ignoré (déjà initialisé)');
    return;
  }
  window.__INDEX_UI_INITIALIZED__ = true;
  console.debug('[index-ui] init ok');

  // Filtres
  renderCityFilters();
  renderGroupFilters();

  // Bouton "Charger"
  const loadBtn = document.getElementById('loadBtn');
  if (loadBtn) loadBtn.addEventListener('click', () => model.load());

  // 👉 Renderer UNIQUEMENT au "loaded"
  window.addEventListener('albion:model:loaded', renderAll);

  // ❌ on n'écoute plus 'updated' sinon ça rerend plusieurs fois
  // window.addEventListener('albion:model:updated', renderAll);
}

window.initIndexUI = initIndexUI; // export global
// Alias rétro-compat si ta page appelait encore initUI
window.initUI = initIndexUI;

