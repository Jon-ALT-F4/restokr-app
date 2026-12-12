{
const RECIPES = [{"name":"Rührei","ingredients":[{"name":"Eier","alternatives":["Ei"]},{"name":"Butter"},{"name":"Milch","alternatives":["Vollmilch"]},{"name":"Salz","always_available":true},{"name":"Pfeffer","always_available":true}],"instructions":"Eier mit etwas Milch verquirlen, würzen und in Butter bei mittlerer Hitze stocken lassen."},{"name":"Pasta mit Tomatensauce","ingredients":[{"name":"Pasta","alternatives":["Spaghetti","Penne","Nudeln","Hörnli","Teigwaren","Fusilli","Makkaroni"]},{"name":"Tomatensauce","alternatives":["Passata","Pelati","Tomatenpüree","Sugo"]},{"name":"Zwiebeln","alternatives":["Zwiebel","Schalotten"]},{"name":"Reibkäse","alternatives":["Parmesan","Sbrinz","Gruyère","Grana Padano"]},{"name":"Öl","always_available":true},{"name":"Salz","always_available":true}],"instructions":"Pasta in Salzwasser kochen. Zwiebeln in Öl andünsten, Tomatensauce dazugeben und kurz köcheln. Mit Reibkäse servieren."},{"name":"Gemüsesuppe","ingredients":[{"name":"Karotten","alternatives":["Karotte","Rüebli","Möhren"]},{"name":"Kartoffeln","alternatives":["Kartoffel","Härdöpfel"]},{"name":"Lauch"},{"name":"Zwiebeln","alternatives":["Zwiebel","Schalotten"]},{"name":"Gemüsebouillon","alternatives":["Bouillon","Brühe","Gemüsebrühe"]},{"name":"Wasser","always_available":true},{"name":"Salz","always_available":true}],"instructions":"Gemüse rüsten und klein schneiden, in Bouillon etwa 20 Minuten weich kochen und abschmecken."},{"name":"Pfannkuchen","ingredients":[{"name":"Mehl"},{"name":"Eier","alternatives":["Ei"]},{"name":"Milch","alternatives":["Vollmilch"]},{"name":"Butter"},{"name":"Zucker"},{"name":"Salz","always_available":true}],"instructions":"Mehl, Eier, Milch, Zucker und eine Prise Salz zu einem glatten Teig rühren, 15 Minuten ruhen lassen und in Butter ausbacken."},{"name":"Birchermüesli","ingredients":[{"name":"Haferflocken","alternatives":["Flocken"]},{"name":"Joghurt","alternatives":["Jogurt"]},{"name":"Milch","alternatives":["Vollmilch"]},{"name":"Äpfel","alternatives":["Apfel"]},{"name":"Bananen","alternatives":["Banane"]}],"instructions":"Haferflocken mit Milch und Joghurt mischen, Äpfel reiben und Bananen schneiden, alles verrühren und kurz ziehen lassen."},{"name":"Käse-Schinken-Toast","ingredients":[{"name":"Toastbrot","alternatives":["Toast"]},{"name":"Schinken"},{"name":"Käse","alternatives":["Gruyère","Emmentaler","Appenzeller","Raclette","Gouda","Tilsiter"]},{"name":"Butter"}],"instructions":"Toastbrot dünn mit Butter bestreichen, mit Schinken und Käse belegen und im Ofen bei 200 °C überbacken."},{"name":"Reis mit Gemüse","ingredients":[{"name":"Reis"},{"name":"Peperoni","alternatives":["Paprika"]},{"name":"Zucchetti","alternatives":["Zucchini"]},{"name":"Zwiebeln","alternatives":["Zwiebel","Schalotten"]},{"name":"Sojasauce","alternatives":["Sojasosse"]},{"name":"Öl","always_available":true}],"instructions":"Reis kochen. Gemüse würfeln und in Öl anbraten, mit Sojasauce ablöschen und mit dem Reis mischen."},{"name":"Älplermagronen","ingredients":[{"name":"Hörnli","alternatives":["Pasta","Nudeln","Teigwaren","Makkaroni","Penne"]},{"name":"Kartoffeln","alternatives":["Kartoffel","Härdöpfel"]},{"name":"Rahm","alternatives":["Sahne","Vollrahm","Halbrahm","Kochrahm"]},{"name":"Reibkäse","alternatives":["Parmesan","Sbrinz","Gruyère","Grana Padano"]},{"name":"Zwiebeln","alternatives":["Zwiebel","Schalotten"]},{"name":"Apfelmus"},{"name":"Salz","always_available":true}],"instructions":"Kartoffelwürfel und Hörnli zusammen in Salzwasser kochen, abgiessen, mit Rahm und Käse mischen. Mit gerösteten Zwiebeln und Apfelmus servieren."},{"name":"Omelette mit Pilzen","ingredients":[{"name":"Eier","alternatives":["Ei"]},{"name":"Champignons","alternatives":["Pilze","Champignon"]},{"name":"Käse","alternatives":["Gruyère","Emmentaler","Appenzeller","Raclette","Gouda","Tilsiter"]},{"name":"Butter"},{"name":"Salz","always_available":true}],"instructions":"Champignons in Butter anbraten, verquirlte Eier darübergeben, Käse darüberstreuen und zusammenklappen."},{"name":"Kartoffelstock","ingredients":[{"name":"Kartoffeln","alternatives":["Kartoffel","Härdöpfel"]},{"name":"Milch","alternatives":["Vollmilch"]},{"name":"Butter"},{"name":"Salz","always_available":true}],"instructions":"Kartoffeln schälen und weich kochen, abgiessen, mit warmer Milch und Butter stampfen und würzen."},{"name":"Griechischer Salat","ingredients":[{"name":"Tomaten","alternatives":["Tomate"]},{"name":"Gurken","alternatives":["Gurke"]},{"name":"Feta","alternatives":["Schafskäse"]},{"name":"Oliven"},{"name":"Zwiebeln","alternatives":["Zwiebel","Schalotten"]},{"name":"Olivenöl","alternatives":["Öl"]},{"name":"Salz","always_available":true}],"instructions":"Tomaten, Gurke und Zwiebel schneiden, mit Oliven und zerbröckeltem Feta mischen, mit Olivenöl beträufeln."},{"name":"Spaghetti Carbonara","ingredients":[{"name":"Spaghetti","alternatives":["Pasta","Nudeln","Teigwaren","Linguine"]},{"name":"Speck","alternatives":["Lardons","Bacon","Speckwürfeli"]},{"name":"Eier","alternatives":["Ei"]},{"name":"Reibkäse","alternatives":["Parmesan","Sbrinz","Gruyère","Grana Padano"]},{"name":"Pfeffer","always_available":true},{"name":"Salz","always_available":true}],"instructions":"Spaghetti kochen. Speck knusprig braten, Eier mit Käse verquirlen und unter die heissen Spaghetti ziehen, nicht mehr kochen."},{"name":"Bananen-Smoothie","ingredients":[{"name":"Bananen","alternatives":["Banane"]},{"name":"Milch","alternatives":["Vollmilch"]},{"name":"Joghurt","alternatives":["Jogurt"]},{"name":"Honig"}],"instructions":"Alles im Mixer fein pürieren und sofort trinken."},{"name":"Hackfleisch mit Hörnli","ingredients":[{"name":"Hackfleisch","alternatives":["Hack","Gehacktes"]},{"name":"Hörnli","alternatives":["Pasta","Nudeln","Teigwaren","Makkaroni","Penne"]},{"name":"Zwiebeln","alternatives":["Zwiebel","Schalotten"]},{"name":"Apfelmus"},{"name":"Öl","always_available":true},{"name":"Salz","always_available":true}],"instructions":"Hackfleisch mit Zwiebeln in Öl anbraten und würzen. Hörnli kochen und zusammen mit Apfelmus servieren."},{"name":"Tomaten-Mozzarella","ingredients":[{"name":"Tomaten","alternatives":["Tomate"]},{"name":"Mozzarella","alternatives":["Burrata"]},{"name":"Basilikum"},{"name":"Olivenöl","alternatives":["Öl"]},{"name":"Salz","always_available":true}],"instructions":"Tomaten und Mozzarella in Scheiben schneiden, abwechselnd anrichten, mit Basilikum und Olivenöl garnieren."},{"name":"Apfelkuchen","ingredients":[{"name":"Kuchenteig","alternatives":["Blätterteig","Mürbeteig"]},{"name":"Äpfel","alternatives":["Apfel"]},{"name":"Eier","alternatives":["Ei"]},{"name":"Rahm","alternatives":["Sahne","Vollrahm","Halbrahm","Kochrahm"]},{"name":"Zucker"}],"instructions":"Blech mit Teig auslegen, Apfelschnitze darauf verteilen. Eier, Rahm und Zucker verquirlen, darübergiessen und bei 200 °C etwa 35 Minuten backen."},{"name":"Linsensuppe","ingredients":[{"name":"Linsen","alternatives":["Linse"]},{"name":"Karotten","alternatives":["Karotte","Rüebli","Möhren"]},{"name":"Zwiebeln","alternatives":["Zwiebel","Schalotten"]},{"name":"Gemüsebouillon","alternatives":["Bouillon","Brühe","Gemüsebrühe"]},{"name":"Wasser","always_available":true},{"name":"Salz","always_available":true}],"instructions":"Zwiebeln und Karotten andünsten, Linsen und Bouillon dazugeben und etwa 25 Minuten köcheln lassen."},{"name":"Poulet-Curry","ingredients":[{"name":"Poulet","alternatives":["Pouletbrust","Pouletgeschnetzeltes","Hähnchen","Hühnchen"]},{"name":"Kokosmilch"},{"name":"Currypaste"},{"name":"Reis"},{"name":"Peperoni","alternatives":["Paprika"]},{"name":"Öl","always_available":true}],"instructions":"Poulet würfeln und in Öl anbraten, Currypaste und Peperoni dazugeben, mit Kokosmilch ablöschen und 15 Minuten köcheln. Mit Reis servieren."},{"name":"Fruchtjoghurt","ingredients":[{"name":"Joghurt","alternatives":["Jogurt"]},{"name":"Beeren","alternatives":["Himbeeren","Erdbeeren","Heidelbeeren","Brombeeren"]},{"name":"Honig"}],"instructions":"Joghurt mit Beeren und etwas Honig mischen."},{"name":"Bratkartoffeln mit Spiegelei","ingredients":[{"name":"Kartoffeln","alternatives":["Kartoffel","Härdöpfel"]},{"name":"Eier","alternatives":["Ei"]},{"name":"Zwiebeln","alternatives":["Zwiebel","Schalotten"]},{"name":"Butter"},{"name":"Salz","always_available":true}],"instructions":"Gekochte Kartoffeln in Scheiben schneiden und mit Zwiebeln in Butter goldbraun braten. Spiegeleier dazu braten."}];
const CATS = ["Lebensmittel","Getränke","Hygiene","Haushalt"];
const UNITS = ["Stk","Packung","Liter","dl","ml","kg","g","Flasche","Dose","Tube","Rolle","Becher","Tafel"];
const WARN_DAYS = 3;
const BUILTIN = {
  "7610200017598": {name:"Vollmilch UHT 1 l",category:"Getränke",unit:"Liter"},
  "7613035676374": {name:"Spaghetti",category:"Lebensmittel",unit:"Packung"},
  "4005808262502": {name:"Duschgel",category:"Hygiene",unit:"Flasche"}
};
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const todayStr = () => { const d = new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const dayNum = s => { const [y,m,d] = s.split("-").map(Number); return Date.UTC(y,m-1,d)/864e5; };
const daysLeft = exp => exp ? dayNum(exp) - dayNum(todayStr()) : null;
const fmtQ = n => Number(n).toLocaleString("de-CH",{maximumFractionDigits:2});
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,7);

/* --- Barcode (wie product_lookup.py) --- */
function isValidEan(code){
  if(!/^\d{8}$|^\d{13}$/.test(code)) return false;
  const d = [...code].map(Number), check = d.pop();
  const total = d.reverse().reduce((s,x,i) => s + x*(i%2===0?3:1), 0);
  return (10 - total%10)%10 === check;
}
const normalizeBarcode = raw => { const c = String(raw||"").replace(/\s/g,""); return isValidEan(c) ? c : null; };

/* --- Ablaufstatus (wie ExpiryChecker) --- */
function status(item){
  const d = daysLeft(item.expiry);
  if(d === null) return "ok";
  if(d < 0) return "expired";
  return d <= WARN_DAYS ? "soon" : "ok";
}

/* --- Speicher auf dem Handy --- */
class LocalStore {
  constructor(){ this.key = "restokr-v1"; let raw = null; try{ raw = JSON.parse(localStorage.getItem(this.key)); }catch(e){} this.data = LocalStore.clean(raw); }
  static clean(raw){ const out = {items:{},shop:{},products:{}}; if(!raw || typeof raw !== "object") return out;
    const str = (v,n) => typeof v === "string" ? v.slice(0,n) : "";
    const num = v => typeof v === "number" && isFinite(v) && v >= 0 ? v : null;
    for(const [id,v] of Object.entries(raw.items||{})){ if(!/^[a-z0-9]{1,24}$/.test(id) || !v) continue; const name = str(v.name,100).trim(); if(!name) continue;
      out.items[id] = {name, category: CATS.includes(v.category)?v.category:"Lebensmittel", qty: num(v.qty) ?? 0, unit: str(v.unit,20)||"Stk", expiry: /^\d{4}-\d{2}-\d{2}$/.test(v.expiry)?v.expiry:null, min: num(v.min), barcode: normalizeBarcode(v.barcode), at: num(v.at)||0}; }
    for(const [id,v] of Object.entries(raw.shop||{})){ if(!/^[a-z0-9]{1,24}$/.test(id) || !v) continue; const name = str(v.name,100).trim(); if(name) out.shop[id] = {name, recipe: str(v.recipe,100)||null, at: num(v.at)||0}; }
    for(const [code,v] of Object.entries(raw.products||{})){ if(!normalizeBarcode(code) || !v) continue; const name = str(v.name,100).trim(); if(name) out.products[code] = {name, category: CATS.includes(v.category)?v.category:"Lebensmittel", unit: str(v.unit,20)||"Stk"}; }
    return out; }
  label(){ return "Nur auf diesem Gerät"; }
  subscribe(cb){ this.cb = cb; cb(this.data); }
  save(col,id,obj){ this.data[col][id] = obj; this.flush(); }
  remove(col,id){ delete this.data[col][id]; this.flush(); }
  flush(){ try{ localStorage.setItem(this.key, JSON.stringify(this.data)); }catch(e){} this.cb && this.cb(this.data); }
}

/* --- Rezepte (wie SynonymWordMatcher, ExpiryUrgencyScorer, RecipeSuggestionService) --- */
const terms = ing => [ing.name, ...(ing.alternatives||[])].map(t => t.trim().toLocaleLowerCase("de"));
function matches(ing, item){
  const full = item.name.trim().toLocaleLowerCase("de");
  const words = full.match(/\p{L}+/gu) || [];
  return terms(ing).some(t => full === t || words.includes(t) || (t.length >= 4 && words.some(w => w.endsWith(t))));
}
const score = item => { const d = daysLeft(item.expiry); return d === null ? 1 : Math.max(1, Math.min(10, 10 - d)); };
function suggest(items){
  const stock = items.filter(i => i.qty > 0 && status(i) !== "expired");
  return RECIPES.map(r => {
    const have = [], miss = []; let pts = 0;
    for(const ing of r.ingredients){
      const cands = stock.filter(i => matches(ing, i));
      if(cands.length){ const best = cands.reduce((a,b) => score(b) > score(a) ? b : a); pts += score(best); have.push({ing, item:best, soon: status(best)==="soon"}); }
      else if(ing.always_available) have.push({ing, item:null});
      else miss.push(ing);
    }
    return {r, pts, have, miss};
  }).filter(s => s.pts > 0).sort((a,b) => b.pts - a.pts || a.miss.length - b.miss.length || a.r.name.localeCompare(b.r.name,"de"));
}

/* --- Zustand --- */
let store = null, state = {items:{},shop:{},products:{}}, filter = "Alle", query = "", editId = null, openRecipe = null, sampleLoaded = false;
const items = () => Object.entries(state.items).map(([id,v]) => ({id,...v}));

function render(){ renderStock(); renderShop(); renderRecipes(); }

function renderStock(){
  const all = items();
  const red = all.filter(i => i.qty > 0 && status(i)==="expired").length;
  const org = all.filter(i => i.qty > 0 && status(i)==="soon").length;
  $("#alerts").innerHTML = `<div class="al r"><p class="n">${red}</p><p class="t">abgelaufen</p></div><div class="al o"><p class="n">${org}</p><p class="t">in ${WARN_DAYS} Tagen fällig</p></div>`;
  const b = $("#bStock"); b.hidden = !(red+org); b.textContent = red+org;
  $("#filters").innerHTML = ["Alle","Bald fällig",...CATS].map(c => `<button data-f="${c}" class="${c===filter?"on":""}">${c}</button>`).join("");
  let list = all;
  if(filter === "Bald fällig") list = list.filter(i => status(i) !== "ok");
  else if(filter !== "Alle") list = list.filter(i => i.category === filter);
  if(query) list = list.filter(i => i.name.toLocaleLowerCase("de").includes(query));
  const rank = {expired:0, soon:1, ok:2};
  list.sort((a,b) => (a.qty>0?0:1)-(b.qty>0?0:1) || rank[status(a)]-rank[status(b)] || (a.expiry||"9999").localeCompare(b.expiry||"9999") || a.name.localeCompare(b.name,"de"));
  if(!all.length){
    $("#items").innerHTML = `<div class="empty-state"><p>Noch nichts im Vorrat.</p><button class="btn pri" id="addFirst">Ersten Artikel erfassen</button> <button class="btn ghost" id="loadSample">Beispieldaten laden</button></div>`;
  } else if(!list.length){
    $("#items").innerHTML = `<div class="empty-state"><p class="muted" style="margin:0">Keine Artikel für diesen Filter.</p></div>`;
  } else {
    $("#items").innerHTML = list.map(i => {
      const s = status(i), d = daysLeft(i.expiry);
      const ex = d === null ? "kein Ablaufdatum" : d < 0 ? `abgelaufen seit ${-d} ${-d===1?"Tag":"Tagen"}` : d === 0 ? "läuft heute ab" : d === 1 ? "läuft morgen ab" : `noch ${d} Tage`;
      return `<div class="it ${i.qty>0?s:"empty"} ${s==="expired"?"expired":s==="soon"?"soon":""}" data-id="${esc(i.id)}"><span class="bar"></span><div data-edit="${esc(i.id)}" style="cursor:pointer"><div class="nm">${esc(i.name)}</div><div class="sub">${esc(i.category)} · <span class="ex">${ex}</span></div></div><div class="qty"><button data-dec="${esc(i.id)}" aria-label="Eins weniger">−</button><span>${fmtQ(i.qty)} ${esc(i.unit)}</span><button data-inc="${esc(i.id)}" aria-label="Eins mehr">+</button></div></div>`;
    }).join("");
  }
  $("#sampleNote").hidden = !(sampleLoaded && all.length);
}

function shortfall(){ return items().filter(i => i.min != null && i.qty < i.min).map(i => ({...i, need: i.min - i.qty})).sort((a,b) => a.name.localeCompare(b.name,"de")); }
function renderShop(){
  const auto = shortfall(), man = Object.entries(state.shop).map(([id,v]) => ({id,...v})).sort((a,b) => (a.at||0)-(b.at||0));
  $("#autoList").innerHTML = auto.length ? auto.map(i => `<div class="sh"><button class="chk" data-buy="${esc(i.id)}" aria-label="${esc(i.name)} gekauft"></button><div class="grow"><div class="nm">${esc(i.name)}</div><div class="sub">${fmtQ(i.need)} ${esc(i.unit)} kaufen · noch ${fmtQ(i.qty)} von ${fmtQ(i.min)}</div></div></div>`).join("") : `<p class="muted" style="margin:0;font-size:15px">Alles über der Mindestmenge.</p>`;
  $("#manList").innerHTML = man.length ? man.map(e => `<div class="sh"><button class="chk" data-done="${esc(e.id)}" aria-label="${esc(e.name)} erledigt"></button><div class="grow"><div class="nm">${esc(e.name)}</div>${e.recipe?`<div class="sub">für ${esc(e.recipe)}</div>`:""}</div></div>`).join("") : `<p class="muted" style="margin:0;font-size:15px">Keine Einträge.</p>`;
  const n = auto.length + man.length, b = $("#bShop"); b.hidden = !n; b.textContent = n;
}

function renderRecipes(){
  const sug = suggest(items());
  if(!sug.length){ $("#recipes").innerHTML = `<div class="empty-state"><p class="muted" style="margin:0">Keine passenden Rezepte. Erfasse ein paar Lebensmittel, dann erscheinen hier Vorschläge.</p></div>`; return; }
  $("#recipes").innerHTML = sug.map(s => {
    const soon = s.have.filter(h => h.soon).length;
    const sub = s.miss.length ? `${s.miss.length} ${s.miss.length===1?"Zutat fehlt":"Zutaten fehlen"}` : "alles da";
    return `<div class="rc ${openRecipe===s.r.name?"open":""}"><button data-r="${esc(s.r.name)}" aria-expanded="${openRecipe===s.r.name}"><div class="grow"><h3>${esc(s.r.name)}</h3><div class="sub">${sub}${soon?` · <span style="color:var(--warn)">${soon} bald fällig</span>`:""}</div></div><span class="pts">${s.pts}</span></button><div class="rb"><div class="chips">${s.have.map(h => `<span class="chip ${h.item?(h.soon?"soon":"have"):""}">${esc(h.item?h.item.name:h.ing.name)}</span>`).join("")}${s.miss.map(m => `<span class="chip miss">${esc(m.name)}</span>`).join("")}</div><p class="muted">${esc(s.r.instructions)}</p>${s.miss.length?`<button class="btn pri sm" data-missing="${esc(s.r.name)}">Fehlendes auf Einkaufsliste</button>`:""}</div></div>`;
  }).join("");
}

/* --- Formular --- */
$("#fCat").innerHTML = CATS.map(c => `<option>${c}</option>`).join("");
$("#fUnit").innerHTML = UNITS.map(u => `<option>${u}</option>`).join("");
function openSheet(item){
  editId = item?.id || null;
  $("#fTitle").textContent = editId ? "Artikel bearbeiten" : "Artikel erfassen";
  $("#fName").value = item?.name || ""; $("#fCat").value = item?.category || "Lebensmittel";
  $("#fExp").value = item?.expiry || ""; $("#fQty").value = item?.qty ?? 1; $("#fUnit").value = item?.unit || "Stk";
  $("#fMin").value = item?.min ?? ""; $("#fCode").value = item?.barcode || ""; $("#fErr").textContent = "";
  $("#fDel").hidden = !editId;
  $("#sheetBg").classList.add("on"); $("#sheet").classList.add("on");
  setTimeout(() => (item?.name ? $("#fQty") : $("#fName")).focus(), 230);
}
function closeSheet(){ $("#sheetBg").classList.remove("on"); $("#sheet").classList.remove("on"); }
$("#itemForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#fName").value.trim().slice(0,100), qty = Number($("#fQty").value), minRaw = $("#fMin").value.trim(), codeRaw = $("#fCode").value.trim();
  const err = m => { $("#fErr").textContent = m; };
  if(!store) return err("Speicher lädt noch, bitte kurz warten.");
  if(!name) return err("Bitte einen Namen eingeben.");
  if($("#fQty").value === "" || !(qty >= 0) || qty > 100000) return err("Die Menge muss zwischen 0 und 100 000 liegen.");
  if(!editId && qty === 0) return err("Beim Erfassen muss die Menge grösser als 0 sein.");
  const min = minRaw === "" ? null : Number(minRaw);
  if(min !== null && !(min >= 0 && min <= 100000)) return err("Die Mindestmenge muss 0 oder grösser sein.");
  let barcode = null;
  if(codeRaw){ barcode = normalizeBarcode(codeRaw); if(!barcode) return err("Der Barcode ist ungültig (8 oder 13 Ziffern mit Prüfziffer)."); }
  const old = editId ? state.items[editId] : null;
  const obj = {name, category:$("#fCat").value, qty, unit:$("#fUnit").value, expiry:$("#fExp").value || null, min, barcode, at: old?.at || Date.now()};
  store.save("items", editId || uid(), obj);
  if(barcode) store.save("products", barcode, {name, category:obj.category, unit:obj.unit});
  closeSheet(); toast(editId ? "Gespeichert" : `${name} erfasst`);
});
$("#fCancel").onclick = closeSheet; $("#sheetBg").onclick = closeSheet;
$("#fDel").onclick = () => { const id = editId, old = state.items[id]; store.remove("items", id); closeSheet(); toast(`${old.name} gelöscht`, () => store.save("items", id, old)); };

/* --- Toast mit Rückgängig --- */
let tTimer;
function toast(msg, undo){
  $("#tMsg").textContent = msg; const u = $("#tUndo"); u.hidden = !undo;
  u.onclick = () => { undo(); $("#toast").classList.remove("on"); };
  $("#toast").classList.add("on"); clearTimeout(tTimer); tTimer = setTimeout(() => $("#toast").classList.remove("on"), undo ? 5000 : 2200);
}

/* --- Ereignisse --- */
document.querySelectorAll("nav button").forEach(b => b.onclick = () => {
  document.querySelectorAll("nav button").forEach(x => x.classList.toggle("on", x === b));
  document.querySelectorAll(".view").forEach(v => v.classList.toggle("on", v.id === "v-"+b.dataset.v));
  scrollTo(0,0); stopCam();
});
$("#add").onclick = () => openSheet(null);
$("#search").oninput = e => { query = e.target.value.trim().toLocaleLowerCase("de"); renderStock(); };
$("#filters").onclick = e => { const f = e.target.dataset.f; if(f){ filter = f; renderStock(); } };
$("#items").onclick = e => {
  const t = e.target.closest("[data-edit],[data-dec],[data-inc],#addFirst,#loadSample"); if(!t || !store) return;
  if(t.id === "addFirst") return openSheet(null);
  if(t.id === "loadSample") return loadSample();
  if(t.dataset.edit) return openSheet({id:t.dataset.edit, ...state.items[t.dataset.edit]});
  const id = t.dataset.dec || t.dataset.inc, it = state.items[id];
  const qty = Math.max(0, +(it.qty + (t.dataset.inc ? 1 : -1)).toFixed(2));
  if(qty !== it.qty) store.save("items", id, {...it, qty});
};
$("#autoList").onclick = e => { const id = e.target.closest("[data-buy]")?.dataset.buy; if(!id) return; const it = state.items[id]; store.save("items", id, {...it, qty: it.min}); toast(`${it.name} aufgefüllt`, () => store.save("items", id, it)); };
$("#manList").onclick = e => { const id = e.target.closest("[data-done]")?.dataset.done; if(!id) return; const old = state.shop[id]; store.remove("shop", id); toast(`${old.name} erledigt`, () => store.save("shop", id, old)); };
$("#manForm").onsubmit = e => { e.preventDefault(); const v = $("#manInput").value.trim(); if(!v || !store) return; addShop(v, null); $("#manInput").value = ""; };
function addShop(name, recipe){
  const key = name.toLocaleLowerCase("de");
  if(Object.values(state.shop).some(x => x.name.toLocaleLowerCase("de") === key)) return false;
  store.save("shop", uid(), {name, recipe, at: Date.now()}); return true;
}
$("#copyList").onclick = async () => {
  const lines = [...shortfall().map(i => `${i.name}: ${fmtQ(i.need)} ${i.unit}`), ...Object.values(state.shop).map(e => e.name)];
  try{ await navigator.clipboard.writeText(lines.join("\n") || "Einkaufsliste ist leer"); toast("Liste kopiert"); }catch(err){ toast("Kopieren nicht möglich"); }
};
$("#recipes").onclick = e => {
  const m = e.target.closest("[data-missing]");
  if(m){ const s = suggest(items()).find(x => x.r.name === m.dataset.missing); if(!s) return; const added = s.miss.filter(i => addShop(i.name, s.r.name)).length; toast(added ? `${added} auf der Einkaufsliste` : "Steht schon auf der Liste"); return; }
  const r = e.target.closest("[data-r]"); if(r){ openRecipe = openRecipe === r.dataset.r ? null : r.dataset.r; renderRecipes(); }
};

/* --- Scannen --- */
const msg = (t, err) => { const m = $("#scanMsg"); m.textContent = t; m.className = err ? "err" : ""; };
/* Open Food Facts: wie OpenFoodFactsLookup, höchstens 15 Abfragen pro Minute */
const OFF = "https://world.openfoodfacts.org";
const offFetch = url => fetch(url, {credentials:"omit", referrerPolicy:"no-referrer", cache:"no-store", signal: AbortSignal.timeout ? AbortSignal.timeout(8000) : undefined});
let reqTimes = [];
function rateOk(max){ const now = Date.now(); reqTimes = reqTimes.filter(x => now - x < 60000); if(reqTimes.length >= max) return false; reqTimes.push(now); return true; }
const offName = p => { const name = (p.product_name || p.product_name_de || "").trim(); if(!name) return null; const brand = (p.brands||"").split(",")[0].trim(); return [brand, name, (p.quantity||"").trim()].filter(Boolean).join(" ").replace(/[\u0000-\u001f]/g,"").slice(0,100); };
async function offLookup(code){
  if(!rateOk(15)) throw new Error("Zu viele Abfragen, bitte eine Minute warten.");
  const r = await offFetch(`${OFF}/api/v2/product/${code}.json?fields=product_name,product_name_de,brands,quantity`);
  if(r.status === 404) return null;
  if(!r.ok) throw new Error("Open Food Facts antwortet nicht.");
  const d = await r.json();
  if(d.status !== 1) return null;
  const name = offName(d.product || {});
  return name ? {name, category:"Lebensmittel", unit:"Stk"} : null;
}
let busy = false;
async function handleCode(raw){
  const code = normalizeBarcode(raw);
  if(!code) return msg(`«${raw}» ist kein gültiger EAN-8- oder EAN-13-Code.`, true);
  const existing = items().find(i => i.barcode === code);
  if(existing){ msg(`${existing.name} ist schon im Vorrat.`); return openSheet(existing); }
  let p = state.products[code] || BUILTIN[code], note = p ? `Gefunden: ${p.name}` : "";
  if(!p){
    if(busy) return; busy = true; msg("Suche bei Open Food Facts…");
    try{ p = await offLookup(code); note = p ? `Gefunden: ${p.name}` : `Nicht bei Open Food Facts (${code}) – bitte Namen eintragen.`; if(p) store.save("products", code, p); }
    catch(e){ note = (e.message.startsWith("Zu viele") ? e.message : "Keine Verbindung zu Open Food Facts.") + " Bitte Namen von Hand eintragen."; }
    finally{ busy = false; }
  }
  msg(note, !p);
  openSheet({name: p?.name || "", category: p?.category, unit: p?.unit, barcode: code, qty: 1});
}
$("#codeForm").onsubmit = e => { e.preventDefault(); const v = $("#codeInput").value.trim(); if(v){ handleCode(v); $("#codeInput").value = ""; } };

/* Produktsuche nach Name */
let found = [];
$("#offForm").onsubmit = async e => {
  e.preventDefault(); const q = $("#offInput").value.trim(); if(!q) return;
  const box = $("#results");
  if(!rateOk(10)){ box.innerHTML = `<p class="muted">Zu viele Abfragen, bitte eine Minute warten.</p>`; return; }
  box.innerHTML = `<p class="muted">Suche «${esc(q)}»…</p>`;
  try{
    const r = await offFetch(`${OFF}/cgi/search.pl?search_terms=${encodeURIComponent(q)}&search_simple=1&action=process&json=1&page_size=15&fields=code,product_name,product_name_de,brands,quantity`);
    if(!r.ok) throw 0;
    const d = await r.json();
    found = (d.products||[]).map(p => ({code: normalizeBarcode(p.code), name: offName(p)})).filter(p => p.name);
    box.innerHTML = found.length ? found.map((p,i) => `<button class="res" data-i="${i}"><div><div class="nm">${esc(p.name)}</div><div class="sub">${p.code ? esc(p.code) : "ohne Barcode"}</div></div></button>`).join("") : `<p class="muted">Nichts gefunden.</p>`;
  }catch(err){ box.innerHTML = `<p class="muted">Keine Verbindung zu Open Food Facts.</p>`; }
};
$("#results").onclick = e => {
  const b = e.target.closest("[data-i]"); if(!b) return; const p = found[+b.dataset.i];
  if(p.code) store.save("products", p.code, {name:p.name, category:"Lebensmittel", unit:"Stk"});
  openSheet({name:p.name, category:"Lebensmittel", unit:"Stk", barcode:p.code, qty:1});
};

/* Live-Kamera: BarcodeDetector (Android), sonst ZXing (iPhone) */
let zxingP = null, stream = null, loop = null, zReader = null;
const loadZxing = () => zxingP ||= new Promise((ok, no) => { const s = document.createElement("script"); s.src = "vendor/zxing.min.js"; s.onload = () => ok(window.ZXing); s.onerror = () => { zxingP = null; no(new Error("load")); }; document.head.appendChild(s); });
function stopCam(){
  clearInterval(loop); loop = null;
  try{ zReader?.reset(); }catch(e){} zReader = null;
  stream?.getTracks().forEach(tr => tr.stop()); stream = null;
  $("#cam").classList.remove("on");
}
function gotCode(text){ if(navigator.vibrate) navigator.vibrate(60); stopCam(); handleCode(text); }
$("#camClose").onclick = stopCam;
document.addEventListener("visibilitychange", () => { if(document.hidden) stopCam(); });
$("#camBtn").onclick = async () => {
  const v = $("#video");
  $("#cam").classList.add("on");
  try{
    let native = false;
    if("BarcodeDetector" in window){ try{ native = (await BarcodeDetector.getSupportedFormats()).includes("ean_13"); }catch(e){} }
    if(native){
      stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment", width:{ideal:1280}}, audio:false});
      v.srcObject = stream; await v.play();
      const bd = new BarcodeDetector({formats:["ean_13","ean_8"]});
      loop = setInterval(async () => { try{ const r = await bd.detect(v); if(r[0]) gotCode(r[0].rawValue); }catch(e){} }, 250);
    } else {
      const Z = await loadZxing();
      const hints = new Map([[Z.DecodeHintType.POSSIBLE_FORMATS, [Z.BarcodeFormat.EAN_13, Z.BarcodeFormat.EAN_8]]]);
      zReader = new Z.BrowserMultiFormatReader(hints);
      await zReader.decodeFromConstraints({video:{facingMode:"environment"}}, v, (res) => { if(res) gotCode(res.getText()); });
    }
  }catch(err){
    stopCam();
    msg(err?.name === "NotAllowedError" ? "Kamerazugriff verweigert. Erlaube die Kamera in den Browser-Einstellungen." : "Kamera nicht verfügbar. Tippe die Nummer ein.", true);
  }
};

/* Kassenzettel: Texterkennung auf dem Handy (Tesseract), dann Prüfliste */
let tessP = null, rcItems = [], rcRaw = "";
const loadTess = () => tessP ||= new Promise((ok, no) => { const s = document.createElement("script"); s.src = "vendor/tesseract.min.js"; s.onload = () => ok(window.Tesseract); s.onerror = () => { tessP = null; no(new Error("load")); }; document.head.appendChild(s); });
const rcParser = new window.RestokrReceipt.ReceiptParser();
const rcEst = new window.RestokrReceipt.ExpiryEstimator();
function rcOpen(sub){ $("#rcSub").textContent = sub; $("#rc").classList.add("on"); }
function rcClose(){ $("#rc").classList.remove("on"); rcItems = []; $("#rcBody").textContent = ""; $("#rcAdd").disabled = true; }
$("#rcCancel").onclick = rcClose;

// Foto verkleinern und in Graustufen umwandeln, das hilft der Erkennung
async function prepImage(file){
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas"); c.width = Math.round(bmp.width*scale); c.height = Math.round(bmp.height*scale);
  const g = c.getContext("2d", {willReadFrequently:true}); g.drawImage(bmp, 0, 0, c.width, c.height); bmp.close?.();
  const img = g.getImageData(0, 0, c.width, c.height), d = img.data;
  for(let i = 0; i < d.length; i += 4){ let y = 0.299*d[i] + 0.587*d[i+1] + 0.114*d[i+2]; y = Math.max(0, Math.min(255, (y - 128) * 1.4 + 140)); d[i] = d[i+1] = d[i+2] = y; }
  g.putImageData(img, 0, 0); return c;
}

$("#rcptFile").onchange = async e => {
  const f = e.target.files[0]; e.target.value = ""; if(!f) return;
  if(f.size > 25e6){ msg("Das Foto ist zu gross.", true); return; }
  rcOpen("Text wird erkannt. Das Foto bleibt auf dem Handy.");
  $("#rcBody").innerHTML = `<div class="prog"><i id="rcBar"></i></div><p class="muted" id="rcStep">Texterkennung wird geladen…</p>`;
  let worker = null;
  try{
    const T = await loadTess();
    const canvas = await prepImage(f);
    worker = await T.createWorker("deu", 1, {
      workerPath: "vendor/worker.min.js", corePath: "vendor/", langPath: "vendor/", workerBlobURL: false,
      logger: m => { const bar = $("#rcBar"); if(!bar) return; if(m.status === "recognizing text"){ bar.style.width = Math.round(m.progress*100) + "%"; $("#rcStep").textContent = `Text wird erkannt… ${Math.round(m.progress*100)} %`; } else if(m.status) $("#rcStep").textContent = "Wird vorbereitet…"; }
    });
    await worker.setParameters({tessedit_pageseg_mode: "6", preserve_interword_spaces: "1"});
    const { data } = await worker.recognize(canvas);
    if(!$("#rc").classList.contains("on")) return;
    rcItems = rcParser.parse(data.text).slice(0, 150).map(it => ({...it, on: true, orig: it.name, expiry: rcEst.dateFrom(it.days)}));
    rcRender(data.text);
  }catch(err){
    $("#rcBody").innerHTML = `<p>Der Kassenzettel konnte nicht gelesen werden.</p><p class="muted">Leg ihn flach hin, sorge für gutes Licht und fotografiere ihn möglichst gerade von oben.</p>`;
  }finally{ try{ await worker?.terminate(); }catch(e){} }
};

function rcRender(raw){
  const opt = (list, v) => list.map(x => `<option${x===v?" selected":""}>${esc(x)}</option>`).join("");
  const found = rcItems.filter(x => !x.manual).length;
  $("#rcSub").textContent = found ? `${found} Produkte erkannt. Prüfe Namen, Menge und Datum.` : "Keine Produkte erkannt.";
  $("#rcBody").innerHTML = rcItems.map((it, i) => `<div class="rr${it.on?"":" off"}" data-i="${i}">
<div class="l1"><input type="checkbox" data-k="on" ${it.on?"checked":""} aria-label="Übernehmen"><input type="text" data-k="name" maxlength="100" value="${esc(it.name)}" aria-label="Name"></div>
<div class="l2"><input type="number" data-k="qty" inputmode="decimal" min="0" max="100000" step="any" value="${it.qty}" aria-label="Menge"><select data-k="unit" aria-label="Einheit">${opt(UNITS, it.unit)}</select><select data-k="category" aria-label="Kategorie">${opt(CATS, it.category)}</select></div>
<div class="l3"><input type="date" data-k="expiry" value="${it.expiry||""}" aria-label="Ablaufdatum"><span class="est${it.known?"":" guess"}">${it.manual && !it.name ? "wird nach dem Namen geschätzt" : it.expiry ? (it.known ? `geschätzt, ${it.days} Tage` : "grob geschätzt") : "läuft nicht ab"}</span></div></div>`).join("")
    + `<button class="btn ghost" id="rcMore" style="width:100%;margin-top:4px">+ Produkt hinzufügen</button>`
    + `<details style="margin-top:12px"><summary class="muted" style="font-size:14px;min-height:36px">Erkannter Text</summary><div id="rcRaw"></div></details>`;
  rcRaw = raw; $("#rcRaw").textContent = raw;
  rcCount();
}
function rcCount(){ const n = rcItems.filter(x => x.on && x.name.trim()).length; const b = $("#rcAdd"); b.disabled = !n; b.textContent = n ? `${n} hinzufügen` : "Hinzufügen"; }
$("#rcBody").addEventListener("input", e => {
  const row = e.target.closest("[data-i]"), k = e.target.dataset.k; if(!row || !k) return;
  const it = rcItems[+row.dataset.i];
  if(k === "on"){ it.on = e.target.checked; row.classList.toggle("off", !it.on); }
  else if(k === "qty") it.qty = Number(e.target.value);
  if(k === "expiry" || k === "unit" || k === "category") it.touched = true;
  else if(k === "expiry"){ it.expiry = e.target.value || null; const s = row.querySelector(".est"); s.textContent = it.expiry ? "von dir gesetzt" : "kein Datum"; s.className = "est"; }
  else it[k] = e.target.value.slice(0, 100);
  rcCount();
});
$("#rcBody").addEventListener("click", e => {
  if(e.target.id !== "rcMore") return;
  rcItems.push({manual: true, name: "", orig: "", qty: 1, unit: "Stk", category: "Lebensmittel", days: null, known: true, on: true, expiry: null});
  rcRender(rcRaw);
  const inputs = $("#rcBody").querySelectorAll('input[data-k="name"]'); inputs[inputs.length - 1]?.focus();
});
// Beim Tippen eines Namens Kategorie, Einheit und Datum neu schätzen, solange nichts von Hand gesetzt ist
$("#rcBody").addEventListener("focusout", e => {
  if(e.target.dataset.k !== "name") return;
  const row = e.target.closest("[data-i]"), it = rcItems[+row.dataset.i];
  if(it.touched || !it.name.trim() || it.name === it.orig) return;
  it.orig = it.name;
  const est = rcEst.estimate(it.name);
  Object.assign(it, {category: est.category, unit: est.unit, days: est.days, known: est.known, expiry: rcEst.dateFrom(est.days)});
  rcRender(rcRaw);
});
$("#rcBody").addEventListener("change", e => { if(e.target.dataset.k === "on") rcCount(); });

// Vorhandener Artikel (gleicher Name und Einheit): Menge erhöhen, sonst neu anlegen
$("#rcAdd").onclick = () => {
  if(!store) return;
  let added = 0, merged = 0;
  for(const it of rcItems){
    const name = it.name.trim().slice(0, 100);
    if(!it.on || !name) continue;
    const qty = Number.isFinite(it.qty) && it.qty > 0 && it.qty <= 100000 ? it.qty : 1;
    const unit = UNITS.includes(it.unit) ? it.unit : "Stk", category = CATS.includes(it.category) ? it.category : "Lebensmittel";
    const expiry = /^\d{4}-\d{2}-\d{2}$/.test(it.expiry || "") ? it.expiry : null;
    const hit = Object.entries(state.items).find(([, v]) => v.name.toLocaleLowerCase("de") === name.toLocaleLowerCase("de") && v.unit === unit);
    if(hit){
      const [id, v] = hit;
      // Das frühere Ablaufdatum bleibt, damit nichts unbemerkt abläuft
      const keep = v.qty > 0 && v.expiry && (!expiry || v.expiry < expiry) ? v.expiry : (expiry || v.expiry);
      store.save("items", id, {...v, qty: Math.round((v.qty + qty) * 1000) / 1000, expiry: keep}); merged++;
    } else { store.save("items", uid(), {name, category, qty, unit, expiry, min: null, barcode: null, at: Date.now()}); added++; }
  }
  rcClose();
  toast(`${added} neu, ${merged} aufgestockt`);
  document.querySelector('nav button[data-v="stock"]').click();
};

/* --- Beispieldaten (nur auf Knopfdruck) --- */
function loadSample(){
  const t = new Date(), iso = n => { const d = new Date(t); d.setDate(d.getDate()+n); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
  const rows = [
    ["Vollmilch","Getränke",1,"Liter",1,2,"7610200017598"],["Joghurt nature","Lebensmittel",2,"Becher",-1,null],["Eier","Lebensmittel",6,"Stk",5,6],
    ["Spaghetti","Lebensmittel",2,"Packung",200,1,"7613035676374"],["Passata","Lebensmittel",1,"Flasche",120,1],["Zwiebeln","Lebensmittel",3,"Stk",14,null],
    ["Reibkäse","Lebensmittel",1,"Packung",3,null],["Butter","Lebensmittel",1,"Stk",9,1],["Rüebli","Lebensmittel",5,"Stk",2,null],
    ["Duschgel","Hygiene",0,"Flasche",null,1,"4005808262502"],["Toilettenpapier","Haushalt",4,"Rolle",null,6],["Mineralwasser","Getränke",3,"Flasche",null,6]
  ];
  for(const [name,category,qty,unit,d,min,barcode] of rows) store.save("items", uid(), {name,category,qty,unit,expiry:d===null?null:iso(d),min,barcode:barcode||null,at:Date.now()});
  sampleLoaded = true;
}

/* --- Start --- */
function start(){
  store = new LocalStore();
  $("#sync").textContent = navigator.onLine ? "Auf diesem Handy gespeichert" : "Offline";
  store.subscribe(d => { state = d; render(); });
  try{ navigator.storage?.persist?.(); }catch(e){}
  if("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
}
addEventListener("online", () => $("#sync").textContent = "Auf diesem Handy gespeichert");
addEventListener("offline", () => $("#sync").textContent = "Offline");
start();
}
