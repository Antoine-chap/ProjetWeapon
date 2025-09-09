function initProfitUI(model){
  const container = document.getElementById('profitContainer');

  // Villes (avec fallback vers valeurs par défaut si non définies sur window)
  const SALE_CITY = window.SALE_CITY_POTIONS || 'Lymhurst';
  const BUY_CITY  = window.PURCHASE_CITY     || 'Brecilien';
  
  // Taux de retour quand on utilise les points de Focus (43,5%)
	window.FOCUS_RETURN_RATE = 0.435;


  // Formatter ENTIER: aucune décimale (arrondi)
  const eur = n => (
    n == null
      ? '-'
      : Number.isFinite(+n)
        ? new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(Math.round(+n))
        : '-'
  );
  
  const ICON_FALLBACKS = {
	  "T4_POTION_HELLFIRE":"T4_POTION_LAVA",
	  "T6_POTION_HELLFIRE":"T6_POTION_LAVA",
	  "T8_POTION_HELLFIRE":"T8_POTION_LAVA",
	  // Invisibility : pas d'ID alternatif connu → on testera quality=0
	};

	function iconUrl(id, quality=1){
	  return `https://render.albiononline.com/v1/item/${id}.png?quality=${quality}`;
	}

	/**
	 * Rend une <img> avec :
	 * - data-id conservé (pour le breakdown)
	 * - fallback en 3 étapes : ALT ID (si présent) → quality=0 → placeholder transparent
	 */
	function iconImgHTML(id, cls, style, dataId){
	  const altName = (typeof getItemName==='function' ? getItemName(id) : id);
	  const fb = ICON_FALLBACKS[id] || null;
	  // minuscule image transparente base64
	  const PLACEHOLDER = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR4nGMAAQAABQABDQot6QAAAABJRU5ErkJggg==';

	  // onerror script:
	  //  - si fb existe: swap vers ALT (quality=1)
	  //  - sinon, si pas encore en q=0 : passer à q=0
	  //  - sinon: placeholder
	  const onerr = `
		if (!this.dataset.step) { this.dataset.step='1'; ${fb ? `this.src='${iconUrl(fb,1)}';` : `this.src='${iconUrl(id,0)}';`} }
		else if (this.dataset.step==='1') { this.dataset.step='2'; ${fb ? `this.src='${iconUrl(fb,0)}';` : `this.src='${PLACEHOLDER}';`} }
		else { this.onerror=null; this.src='${PLACEHOLDER}'; }
	  `.replace(/\n\s+/g, ' ');

	  return `<img class="${cls||''}" data-id="${dataId || id}" src="${iconUrl(id,1)}"
				   alt="${altName}" title="${altName}" onerror="${onerr}"
				   style="${style||''}">`;
	}


  // --------- Styles & modal ----------
  (function ensureModalStyle(){
    if (document.getElementById('profit-modal-style')) return;
    const css = `
      .profit-backdrop { position: fixed; inset: 0; background: rgba(0,0,0,0.6); display: none; z-index: 9998; }
      .profit-modal { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
        max-width: 960px; width: calc(100% - 40px); max-height: calc(100% - 40px);
        background: #202226; color: #f5f5f5; border: 1px solid #444; border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0,0,0,.6); display: none; z-index: 9999; overflow: hidden; }
      .profit-modal header { display:flex; align-items:center; justify-content:space-between;
        padding:12px 16px; border-bottom:1px solid #333; background:#1a1b1e; font-weight:700; }
      .profit-modal header .title { display:flex; align-items:center; gap:10px; }
      .profit-modal header .title img { width:40px; height:40px; }
      .profit-modal .close-btn { background:#fff; color:#333; border:1px solid #555; border-radius:6px; padding:6px 10px; cursor:pointer; font-weight:700; }
      .profit-modal .content { padding:14px 16px; overflow:auto; max-height: calc(100% - 56px); }
      .profit-modal table { width:100%; border-collapse:collapse; }
      .profit-modal th, .profit-modal td { padding:6px 8px; }
      .profit-modal thead th { border-bottom:1px solid #333; }
      .profit-modal tfoot td { border-top:1px solid #333; }
      .potion-trigger { cursor:pointer; }
    `;
    const style = document.createElement('style');
    style.id = 'profit-modal-style';
    style.textContent = css;
    document.head.appendChild(style);
  })();

  function ensureModalElements(){
    let backdrop = document.getElementById('profit-backdrop');
    let modal = document.getElementById('profit-modal');
    if (!backdrop){
      backdrop = document.createElement('div');
      backdrop.id = 'profit-backdrop';
      backdrop.className = 'profit-backdrop';
      document.body.appendChild(backdrop);
    }
    if (!modal){
      modal = document.createElement('div');
      modal.id = 'profit-modal';
      modal.className = 'profit-modal';
      modal.innerHTML = `
        <header>
          <div class="title"><img id="profit-modal-icon" alt=""><span id="profit-modal-title"></span></div>
          <button class="close-btn" id="profit-modal-close">Fermer</button>
        </header>
        <div class="content" id="profit-modal-content">Chargement…</div>
      `;
      document.body.appendChild(modal);
    }
    document.getElementById('profit-modal-close').onclick = closeDetail;
    backdrop.onclick = closeDetail;
    document.addEventListener('keydown', (e)=>{ if (e.key === 'Escape') closeDetail(); });
  }

  function openDetail(potionId){
    ensureModalElements();
    const backdrop = document.getElementById('profit-backdrop');
    const modal = document.getElementById('profit-modal');
    const icon = document.getElementById('profit-modal-icon');
    const title = document.getElementById('profit-modal-title');
    const content = document.getElementById('profit-modal-content');

	const iconHtml = iconImgHTML(potionId, '', 'width:40px; height:40px;', potionId);
	const tmp = document.createElement('div'); tmp.innerHTML = iconHtml;
	const newImg = tmp.firstChild; newImg.id = 'profit-modal-icon';
	icon.replaceWith(newImg);

    title.textContent = (typeof getItemName==='function'?getItemName(potionId):potionId);

    content.innerHTML = buildDetailHtml(potionId);
	
	// Wiring des contrôles du multiplicateur
	(function attachRecipeMultiplier(){
	  const input = document.getElementById('rx-mult-input');
	  const dec   = document.getElementById('rx-mult-dec');
	  const inc   = document.getElementById('rx-mult-inc');
	  const list  = document.getElementById('rx-list');
	  if (!input || !dec || !inc || !list) return;

	  const clamp = v => Math.max(1, Math.min(999, Math.floor(+v || 1)));

	  function refresh(){
		const m = clamp(input.value);
		input.value = m;
		// re-render liste
		const rec = (typeof getRecipeByItemId==='function') ? getRecipeByItemId(potionId) : null;
		if (!rec) return;
		const fmt = n => (Number.isFinite(+n)
		  ? new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(Math.round(+n))
		  : '-');
		list.innerHTML = `
		  <ul style="margin:0 0 10px 18px; padding:0; line-height:1.5;">
			${rec.ingredients.map(ing => `
			  <li>${fmt((ing.qty||0) * m)} × ${renderNameWithIcon(ing.id)}</li>
			`).join('')}
		  </ul>
		`;
	  }

	  input.addEventListener('change', refresh);
	  input.addEventListener('input',  () => { /* UX live */ });
	  dec.addEventListener('click', () => { input.value = clamp((+input.value||1) - 1); refresh(); });
	  inc.addEventListener('click', () => { input.value = clamp((+input.value||1) + 1); refresh(); });

	  // Première synchro (au cas où)
	  refresh();
	})();


    backdrop.style.display = 'block';
    modal.style.display = 'block';
  }
  function closeDetail(){
    const backdrop = document.getElementById('profit-backdrop');
    const modal = document.getElementById('profit-modal');
    if (backdrop) backdrop.style.display = 'none';
    if (modal) modal.style.display = 'none';
  }

  // ----- Helpers UI -----
  function renderNameWithIcon(id){
    const name = (typeof getItemName === 'function') ? getItemName(id) : id;
    return `
      <span class="item-with-icon" style="display:inline-flex; align-items:baseline; gap:.35em;">
        <span>${name}</span>
        ${iconImgHTML(id, '', 'height:1em; width:auto; vertical-align:text-bottom;', id)}
      </span>
    `;
  }
  function isPlantId(id){ return !!window.PLANT_SEEDS?.[id]; }
  const ANIMAL_SET = new Set(["T3_EGG","T5_EGG","T4_MILK","T6_MILK","T8_MILK"]);
  function isAnimalId(id){ return ANIMAL_SET.has(id); }
  function prodCostUnit(id){
    const it=window.model?._index?.[id];
    return (it && Number.isFinite(it.costPerUnit)) ? it.costPerUnit : 0;
  }

  // Prix avec fallback (même logique que le modèle)
  function getPriceWithCity(id, preferredCity){
  const aliases = (window.PRICE_ALIASES && window.PRICE_ALIASES[id]) ? window.PRICE_ALIASES[id] : [];
  const idsToTry = [id, ...aliases];
  const order = [preferredCity, ...window.model.getCities().filter(c => c !== preferredCity)];

  // 24h d'abord
  for (const pid of idsToTry){
    const rec = window.model?._index?.[pid];
    const map = rec?.cities || {};
    for (const c of order){
      const v = (map[c]?.avg24h) || 0;
      if (v > 0) return { price: v, city: c, basis: '24h', idUsed: pid };
    }
  }
  // puis 7j
  for (const pid of idsToTry){
    const rec = window.model?._index?.[pid];
    const map = rec?.cities || {};
    for (const c of order){
      const v7 = (map[c]?.avg7d) || 0;
      if (v7 > 0) return { price: v7, city: c, basis: '7d', idUsed: pid };
    }
  }
  return { price: 0, city: null, basis: null, idUsed: id };
}


  // --------- Breakdown ---------
  function buildDetailHtml(potionId){
    if (typeof getRecipeByItemId !== 'function') return `<div style="color:#f66">Recette indisponible.</div>`;
    const recipe = getRecipeByItemId(potionId);
    if (!recipe || !Array.isArray(recipe.ingredients) || !recipe.ingredients.length) return `<div>Aucune recette enregistrée pour ${potionId}.</div>`;

    const SALES_TAX = (typeof window.SALES_TAX === 'number') ? window.SALES_TAX : 0.06;
    const RRR = (typeof window.RESOURCE_RETURN_RATE === 'number') ? window.RESOURCE_RETURN_RATE : 0.246;

    const fmt = n => (Number.isFinite(+n)
      ? new Intl.NumberFormat('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(Math.round(+n))
      : '-');

    // --- CONTRÔLES + LISTE RECETTE (avec multiplicateur) ---
	const recipeControls = `
	  <div style="display:flex; align-items:center; gap:10px; margin:6px 0 6px;">
		<b>Recette</b>
		<div style="margin-left:auto; display:flex; align-items:center; gap:6px;">
		  <button id="rx-mult-dec" type="button"
				  style="background:#333;color:#fff;border:1px solid #555;border-radius:6px;padding:2px 8px;cursor:pointer;">−</button>
		  <input id="rx-mult-input" type="number" min="1" max="999" step="1" value="1"
				 style="width:72px; text-align:center; background:#202226; color:#fff; border:1px solid #555; border-radius:6px; padding:4px 6px;">
		  <button id="rx-mult-inc" type="button"
				  style="background:#333;color:#fff;border:1px solid #555;border-radius:6px;padding:2px 8px;cursor:pointer;">+</button>
		</div>
	  </div>
	`;

	function renderRecipeList(mult){
	  const m = Math.max(1, Math.min(999, Math.floor(+mult || 1)));
	  return `
		<ul style="margin:0 0 10px 18px; padding:0; line-height:1.5;">
		  ${recipe.ingredients.map(ing => `
			<li>${fmt((ing.qty||0) * m)} × ${renderNameWithIcon(ing.id)}</li>
		  `).join('')}
		</ul>
	  `;
	}

	const recipeHtml = `
	  ${recipeControls}
	  <div id="rx-list">${renderRecipeList(1)}</div>
	`;

    const contextHtml = `
      <div style="margin:4px 0 10px; font-size:0.92em; opacity:.85;">
        <b>Contexte :</b> vente potion à <b>${SALE_CITY}</b> • vente directe ingrédients “maison” à <b>${BUY_CITY}</b>
      </div>
    `;

    // Vente directe (maison)
    const rowsIncluded = [];
    let grossIncluded = 0, costIncluded = 0;

    for (const ing of recipe.ingredients){
      const id = ing.id;
      const qty = ing.qty || 0;
      if (!(isPlantId(id) || isAnimalId(id))) continue;

      const { price: p, city: pc } = getPriceWithCity(id, BUY_CITY);
      const u = prodCostUnit(id);
      const lineGross = p * qty;
      const lineCost  = u * qty;

      rowsIncluded.push({ id, qty, p, pc, unitCost:u, gross:lineGross, prodCost:lineCost });
      grossIncluded += lineGross;
      costIncluded  += lineCost;
    }

    const netIncluded = grossIncluded * (1 - SALES_TAX);
    const benefitSell = netIncluded - costIncluded;

    const tableSell = `
      <div style="margin:6px 0 8px;"><b>Éléments pris en compte (maison) — Vente directe (${BUY_CITY})</b></div>
      <table style="width:100%; border-collapse:collapse; font-size:0.92em;">
        <thead>
          <tr>
            <th style="text-align:left; border-bottom:1px solid #333; padding:4px;">Item</th>
            <th style="text-align:right; border-bottom:1px solid #333; padding:4px;">Qté</th>
            <th style="text-align:right; border-bottom:1px solid #333; padding:4px;">Prix</th>
            <th style="text-align:right; border-bottom:1px solid #333; padding:4px;">Revenu brut</th>
            <th style="text-align:right; border-bottom:1px solid #333; padding:4px;">Coût unit.</th>
            <th style="text-align:right; border-bottom:1px solid #333; padding:4px;">Coût prod</th>
          </tr>
        </thead>
        <tbody>
          ${rowsIncluded.map(r => `
            <tr>
              <td style="padding:4px;">${renderNameWithIcon(r.id)}</td>
              <td style="padding:4px; text-align:right;">${fmt(r.qty)}</td>
              <td style="padding:4px; text-align:right;">
                ${fmt(r.p)}${(r.pc && r.pc !== BUY_CITY) ? ` <small style="opacity:.7;">@${r.pc}</small>` : ''}
              </td>
              <td style="padding:4px; text-align:right;">${fmt(r.gross)}</td>
              <td style="padding:4px; text-align:right;">${fmt(r.unitCost)}</td>
              <td style="padding:4px; text-align:right;">${fmt(r.prodCost)}</td>
            </tr>
          `).join('')}
        </tbody>
        <tfoot>
          <tr>
            <td colspan="3" style="padding:4px; text-align:right; font-weight:700;">Totaux (pris en compte) :</td>
            <td style="padding:4px; text-align:right; font-weight:700;">${fmt(grossIncluded)}</td>
            <td></td>
            <td style="padding:4px; text-align:right; font-weight:700;">${fmt(costIncluded)}</td>
          </tr>
          <tr>
            <td colspan="3" style="padding:4px; text-align:right;">Net taxe 6% :</td>
            <td style="padding:4px; text-align:right;">${fmt(netIncluded)}</td>
            <td></td><td></td>
          </tr>
          <tr>
            <td colspan="5" style="padding:4px; text-align:right; font-weight:700;">Bénéfice (net - coût prod) :</td>
            <td style="padding:4px; text-align:right; font-weight:700; color:${benefitSell>=0?'#51df3e':'#e84a3e'};">${fmt(benefitSell)}</td>
          </tr>
        </tfoot>
      </table>
    `;

    // Profit batch (craft)
    const rowsBatch = [];
    let totalBatchCost = 0;

    for (const ing of recipe.ingredients){
      const id = ing.id;
      const qty = ing.qty || 0;
      const rare = /_ALCHEMY_RARE_/.test(id);

      let unit = 0, uc = null;
      if (isPlantId(id) || isAnimalId(id)) {
        unit = prodCostUnit(id);
      } else {
        const r = getPriceWithCity(id, BUY_CITY); // achat au marché (Brecilien → fallback)
        unit = r.price; uc = r.city;
      }

      const effectiveQty = rare ? qty : qty * (1 - RRR);
      const lineCost = unit * effectiveQty;

      rowsBatch.push({ id, qty, eff: effectiveQty, unit, uc, cost: lineCost, rare });
      totalBatchCost += lineCost;
    }

    const { price: potionUnitPrice, city: sc } = getPriceWithCity(potionId, SALE_CITY);
    const makes = Number.isFinite(recipe.makes) ? recipe.makes : 1;
    const grossCraft = potionUnitPrice * makes;
    const netCraft   = grossCraft * (1 - SALES_TAX);
    const profitBatch = netCraft - totalBatchCost;
	
	// ====== Variante "avec Focus" (RRR focus = 43.5%) ======
	const RRR_FOCUS = (typeof window.FOCUS_RETURN_RATE === 'number') ? window.FOCUS_RETURN_RATE : 0.435;

	let totalBatchCostFocus = 0;
	for (const ing of recipe.ingredients){
	  const id = ing.id;
	  const qty = ing.qty || 0;
	  const rare = /_ALCHEMY_RARE_/.test(id);

	  // coût unitaire : prod pour plantes/animaux, marché (BUY_CITY + fallback) sinon
	  let unit = 0;
	  if (isPlantId(id) || isAnimalId(id)) {
		unit = prodCostUnit(id);
	  } else {
		const r = getPriceWithCity(id, BUY_CITY);
		unit = r.price;
	  }

	  const effFocus = rare ? qty : qty * (1 - RRR_FOCUS);
	  totalBatchCostFocus += unit * effFocus;
	}

	const profitBatchFocus = netCraft - totalBatchCostFocus;
	const gainVsNoFocus = profitBatchFocus - profitBatch;


    const tableBatch = `
      <div style="margin:16px 0 8px;"><b>Détail profit d'un batch (craft)</b></div>
      <div style="margin:0 0 6px; opacity:.85;">
        RRR appliqué aux non-rares: ${(RRR*100).toFixed(1).replace('.0','')}% • Taxe vente: ${(SALES_TAX*100).toFixed(0)}%
      </div>
      <table style="width:100%; border-collapse:collapse; font-size:0.92em;">
        <thead>
          <tr>
            <th style="text-align:left; border-bottom:1px solid #333; padding:4px;">Item</th>
            <th style="text-align:right; border-bottom:1px solid #333; padding:4px;">Qté</th>
            <th style="text-align:right; border-bottom:1px solid #333; padding:4px;">Qté effective</th>
            <th style="text-align:right; border-bottom:1px solid #333; padding:4px;">Coût unit.</th>
            <th style="text-align:right; border-bottom:1px solid #333; padding:4px;">Coût ligne</th>
          </tr>
        </thead>
        <tbody>
          ${rowsBatch.map(r => `
            <tr>
              <td style="padding:4px;">${renderNameWithIcon(r.id)}${r.rare ? ' <small style="opacity:.7;">(rare)</small>' : ''}</td>
              <td style="padding:4px; text-align:right;">${fmt(r.qty)}</td>
              <td style="padding:4px; text-align:right;">${fmt(r.eff)}</td>
              <td style="padding:4px; text-align:right;">
                ${fmt(r.unit)}${(r.uc && r.uc !== BUY_CITY) ? ` <small style="opacity:.7;">@${r.uc}</small>` : ''}
              </td>
              <td style="padding:4px; text-align:right;">${fmt(r.cost)}</td>
            </tr>
          `).join('')}
        </tbody>
        <tfoot>
          <tr>
            <td colspan="4" style="padding:4px; text-align:right; font-weight:700;">Coût batch (après RRR) :</td>
            <td style="padding:4px; text-align:right; font-weight:700;">${fmt(totalBatchCost)}</td>
          </tr>
          <tr>
            <td colspan="4" style="padding:4px; text-align:right;">Revenu craft brut (${fmt(makes)} × prix ${renderNameWithIcon(potionId)} à ${sc || SALE_CITY}) :</td>
            <td style="padding:4px; text-align:right;">${fmt(grossCraft)}</td>
          </tr>
          <tr>
            <td colspan="4" style="padding:4px; text-align:right;">Revenu craft net (− taxe 6%) :</td>
            <td style="padding:4px; text-align:right;">${fmt(netCraft)}</td>
          </tr>
          <tr>
            <td colspan="4" style="padding:4px; text-align:right; font-weight:700;">Profit d'un batch (net − coût) :</td>
            <td style="padding:4px; text-align:right; font-weight:700; color:${profitBatch>=0?'#51df3e':'#e84a3e'};">${fmt(profitBatch)}</td>
          </tr>
        </tfoot>
      </table>
    `;
	
	const tableFocus = `
	  <div style="margin:16px 0 8px;"><b>Variante avec Focus (RRR ${Math.round(RRR_FOCUS*100)}%)</b></div>
	  <table style="width:100%; border-collapse:collapse; font-size:0.92em;">
		<tbody>
		  <tr>
			<td style="padding:4px; text-align:right; font-weight:700;">Coût batch (après RRR Focus) :</td>
			<td style="padding:4px; text-align:right; font-weight:700;">${fmt(totalBatchCostFocus)}</td>
		  </tr>
		  <tr>
			<td style="padding:4px; text-align:right;">Revenu craft net (identique) :</td>
			<td style="padding:4px; text-align:right;">${fmt(netCraft)}</td>
		  </tr>
		  <tr>
			<td style="padding:4px; text-align:right; font-weight:700;">Profit d'un batch (net − coût, avec Focus) :</td>
			<td style="padding:4px; text-align:right; font-weight:700; color:${profitBatchFocus>=0?'#51df3e':'#e84a3e'};">${fmt(profitBatchFocus)}</td>
		  </tr>
		  <tr>
			<td style="padding:4px; text-align:right;">Gain vs sans Focus :</td>
			<td style="padding:4px; text-align:right; font-weight:700; color:${gainVsNoFocus>=0?'#51df3e':'#e84a3e'};">${fmt(gainVsNoFocus)}</td>
		  </tr>
		</tbody>
	  </table>
	`;


    return recipeHtml + contextHtml + tableSell + tableBatch + tableFocus;
  }

  // --------- Liste des tuiles ---------
  function buildList(){
    const data = model.getData();
    const list = [];
    for (const arr of Object.values(data)){
      for (const it of arr){
        if (!it.id || it.id.indexOf('_POTION_') === -1) continue;

        const profitBatch = (it.profitCraft ?? null);
        const benefitSell = (it.benefitSellIngredientsBatch ?? null);
        const diffPB = (profitBatch != null && benefitSell != null)
          ? (profitBatch - benefitSell)
          : null;

        list.push({ id: it.id, profitBatch, benefitSell, diffPB });
      }
    }
    list.sort((a,b)=> (b.diffPB ?? -Infinity) - (a.diffPB ?? -Infinity));
    return list;
  }

  function render(){
    const list = buildList();

    if (!list.length){
      container.innerHTML = `
        <div class="tile" style="text-align:left;">
          <div style="font-weight:700; margin-bottom:6px;">Aucune potion trouvée</div>
          <div style="opacity:.85; line-height:1.5;">
            Assure-toi que le <b>snapshot.json</b> contient des IDs <code>T*_POTION_*</code>.
          </div>
        </div>`;
      return;
    }

    container.innerHTML = `
      <div class="tiles" style="display:grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap:12px;">
        ${list.map(p => `
          <div class="tile" style="text-align:left;">
            <div style="display:flex; align-items:center; gap:10px;">
              ${iconImgHTML(p.id, 'item-icon potion-trigger', '', p.id)}
              <div style="font-weight:700; flex:1;">${(typeof getItemName==='function'?getItemName(p.id):p.id)}</div>
            </div>
            <div style="margin-top:8px; line-height:1.6;">
              <div><small>Profit d'un batch (vente: ${SALE_CITY})</small> :
                <b style="color:${p.profitBatch==null?'#a0a0a0':(p.profitBatch>=0?'#51df3e':'#e84a3e')};">
                  ${eur(p.profitBatch)}
                </b>
              </div>
              <div><small>Bénéfice vente ingrédients (vente: ${BUY_CITY})</small> :
                <b style="color:${p.benefitSell==null?'#a0a0a0':(p.benefitSell>=0?'#51df3e':'#e84a3e')};">
                  ${eur(p.benefitSell)}
                </b>
              </div>
              <div><small>Différence (profit batch − bénéfice vente)</small> :
                <b style="color:${p.diffPB==null?'#a0a0a0':(p.diffPB>=0?'#51df3e':'#e84a3e')};">
                  ${eur(p.diffPB)}
                </b>
              </div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    container.querySelectorAll('.potion-trigger').forEach(img=>{
      img.addEventListener('click', () => openDetail(img.getAttribute('data-id')));
    });
  }

  window.addEventListener('albion:model:loaded', render);
}
