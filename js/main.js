let lang = 'es';
let currentWeapons = weapons5.slice();
let showing8 = false;

const T = {
  es: {
    title: 'Meta Warzone — Armamento de MirosDevora',
    subtitle: 'Loadouts optimizados • Móvil y PC • 5/8 accesorios',
    searchPlaceholder: 'Buscar arma...',
    showing: 'Mostrando',
    armas: 'armas',
    order: 'Orden:',
    popular: 'Popular',
    alpha: 'A-Z',
    viewTTK: 'Ver TTK',
    copy: 'Copiar',
    share: 'Compartir',
    options: 'Opciones',
    copyAll: 'Copiar loadout',
    shareBtn: 'Compartir',
    tip: 'Tip: Haz click en un arma para ver su TTK.',
    close: 'Cerrar',
    useLoadout: 'Usar loadout',
    footer: 'Creado por @DericKesv — Basado en los loadouts de MirosDevora.',
    accesorios: 'accesorios',
    popularidad: 'Popularidad'
  },
  en: {
    title: 'Meta Warzone — MirosDevora loadouts',
    subtitle: 'Optimized loadouts • Mobile & PC • 5/8 attachments',
    searchPlaceholder: 'Search weapon...',
    showing: 'Showing',
    armas: 'weapons',
    order: 'Order:',
    popular: 'Popular',
    alpha: 'A-Z',
    viewTTK: 'View TTK',
    copy: 'Copy',
    share: 'Share',
    options: 'Options',
    copyAll: 'Copy loadout',
    shareBtn: 'Share',
    tip: 'Tip: Click a weapon to view its TTK.',
    close: 'Close',
    useLoadout: 'Use loadout',
    footer: 'Created by @DericKesv — Based on MirosDevora loadouts.',
    accesorios: 'attachments',
    popularidad: 'Popularity'
  }
};

const weaponsList = document.getElementById('weaponsList');
const countEl = document.getElementById('count');
const langSelect = document.getElementById('lang');
const toggleVariants = document.getElementById('toggleVariants');
const searchInput = document.getElementById('search');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');
const applyLoadout = document.getElementById('applyLoadout');

function applyTranslations() {
  document.getElementById('title').textContent = T[lang].title;
  document.getElementById('subtitle').textContent = T[lang].subtitle;
  searchInput.placeholder = T[lang].searchPlaceholder;
  document.getElementById('countLabel').childNodes[0].nodeValue = T[lang].showing + ' ';
  // labels
  document.getElementById('optionsLabel').textContent = T[lang].options;
  document.getElementById('copyAll').textContent = T[lang].copyAll;
  document.getElementById('shareBtn').textContent = T[lang].shareBtn;
  document.getElementById('tipText').textContent = T[lang].tip;
  document.getElementById('footer').textContent = T[lang].footer;
  // modal buttons
  document.getElementById('closeModal').textContent = T[lang].close;
  document.getElementById('applyLoadout').textContent = T[lang].useLoadout;
  // toggle label
  toggleVariants.textContent = showing8 ? (showing8 ? (lang==='es'?'8 accesorios':'8 attachments') : '') : (lang==='es'?'5 accesorios':'5 attachments');
}

// render
function renderList(list){
  weaponsList.classList.add('hide');
  setTimeout(()=>{
    weaponsList.innerHTML = '';
    list.forEach(w => {
      const card = document.createElement('article');
      card.className='weapon-card';
      card.innerHTML = `
        <div class="weapon-thumb">
          <img src="${w.img}" alt="${w.name[lang]}" />
        </div>
        <div class="weapon-body">
          <div class="weapon-title">
            <h3>${w.name[lang]}</h3>
            <div style="text-align:right">
              <div class="meta">${w.role}</div>
              <div class="meta">TTK: ${w.ttk}</div>
            </div>
          </div>
          <div class="meta">${w.attachments.length} ${T[lang].accesorios} • ${T[lang].popularidad}: ${w.popularity}</div>
          <div class="attachments">${w.attachments.map(a => `<span class="att small">${a[lang]}</span>`).join('')}</div>
          <div style="margin-top:10px;display:flex;gap:8px">
            <button class="muted-btn" data-open="${w.id}">${T[lang].viewTTK}</button>
            <button class="muted-btn" data-copy="${w.id}">${T[lang].copy}</button>
            <button class="btn" data-share="${w.id}">${T[lang].share}</button>
          </div>
        </div>
      `;
      weaponsList.appendChild(card);
    });
    countEl.textContent = list.length;
    weaponsList.classList.remove('hide');
  },160);
}

function openModal(weapon){
  modalContent.innerHTML = `
    <h3>${weapon.name[lang]}</h3>
    <div class="meta">TTK: <strong>${weapon.ttk}</strong></div>
    <div style="margin-top:10px">${T[lang].accesorios} (${weapon.attachments.length}):</div>
    <ul>${weapon.attachments.map(a=>`<li>${a[lang]}</li>`).join('')}</ul>
  `;
  modal.classList.add('show');
}

document.addEventListener('click', (e)=>{
  const openId = e.target.dataset.open;
  if(openId){
    const w = currentWeapons.find(x=>x.id===openId);
    openModal(w);
    return;
  }
  const copyId = e.target.dataset.copy;
  if(copyId){
    const w = currentWeapons.find(x=>x.id===copyId);
    const text = `${w.name[lang]} — ${w.attachments.map(a=>a[lang]).join(', ')}`;
    navigator.clipboard?.writeText(text).then(()=> alert(lang==='es'?'Loadout copiado':'Loadout copied'));
    return;
  }
  const shareId = e.target.dataset.share;
  if(shareId){
    const w = currentWeapons.find(x=>x.id===shareId);
    alert(lang==='es'?`Compartir: ${w.name[lang]}`:`Share: ${w.name[lang]}`);
  }
});

langSelect.addEventListener('change', (e)=>{
  lang = e.target.value;
  applyTranslations();
  renderList(filterWeapons());
});

toggleVariants.addEventListener('click', ()=>{
  showing8 = !showing8;
  currentWeapons = showing8 ? weapons8.slice() : weapons5.slice();
  toggleVariants.textContent = showing8 ? (lang==='es'?'8 accesorios':'8 attachments') : (lang==='es'?'5 accesorios':'5 attachments');
  renderList(filterWeapons());
});

function filterWeapons(){
  const q = searchInput.value.trim().toLowerCase();
  if(!q) return currentWeapons.slice();
  return currentWeapons.filter(w=> w.name.es.toLowerCase().includes(q) || w.name.en.toLowerCase().includes(q));
}

searchInput.addEventListener('input', ()=> renderList(filterWeapons()));
document.getElementById('sort').addEventListener('change',(e)=>{
  const val = e.target.value;
  if(val==='pop') currentWeapons.sort((a,b)=>b.popularity - a.popularity);
  else currentWeapons.sort((a,b)=>a.name[lang].localeCompare(b.name[lang]));
  renderList(filterWeapons());
});

closeModal.addEventListener('click', ()=> modal.classList.remove('show'));
applyLoadout.addEventListener('click', ()=>{
  alert(lang==='es'?'Loadout aplicado (simulado)':'Loadout applied (simulated)');
  modal.classList.remove('show');
});
document.addEventListener('keydown', e=>{ if(e.key==='Escape') modal.classList.remove('show') });

// initialize
applyTranslations();
renderList(currentWeapons);
