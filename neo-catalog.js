(() => {
 const host=document.querySelector('#neo-grid');if(!host)return;
 const items=window.NEO_CATALOG||[], root=document.querySelector('script[src$="data/catalog.js"]').getAttribute('src').replace('data/catalog.js','');
 const brands=[...new Set(items.map(p=>p.brand))], marks={'Lada':'L','Toyota':'T','Mitsubishi':'M','Volkswagen / Škoda':'VW'};
 const groups={silver:'Серебристые',dark:'Тёмные',green:'Зелёные',sand:'Бежевые',white:'Белые'};
 const escape=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 let brand='',group='',q='';const input=document.querySelector('#neo-search'),buttons=document.querySelector('[data-neo-brands]'),groupButtons=document.querySelector('[data-neo-groups]');
 const params=new URLSearchParams(location.search);brand=brands.includes(params.get('brand'))?params.get('brand'):'';
 function render(){
 buttons.innerHTML=['',...brands].map(b=>`<button data-brand="${escape(b)}" aria-pressed="${brand===b}">${b?`<span aria-hidden="true">${marks[b]||''}</span>`:''}${escape(b||'Все марки')}</button>`).join('');
 groupButtons.hidden=brand!=='Lada';groupButtons.innerHTML=[['','Все группы'],...Object.entries(groups).filter(([id])=>items.some(p=>p.brand==='Lada'&&p.group===id))].map(([id,name])=>`<button data-group="${id}" aria-pressed="${group===id}">${name}</button>`).join('');
 const norm=s=>s.toLowerCase().replace(/ё/g,'е');const results=items.filter(p=>(!brand||p.brand===brand)&&(!group||p.group===group)&&norm(p.name+' '+p.code+' '+p.brand).includes(norm(q.trim())));
 host.innerHTML=results.map(p=>`<a class="shade-card" href="${root}colors/${encodeURIComponent(p.id)}/index.html"><div class="shade-surface" style="--shade:${/^#[0-9a-f]{6}$/i.test(p.hex)?p.hex:'#ccc'}" role="img" aria-label="Условный цвет ${escape(p.name)}"></div><div class="shade-caption"><strong>${escape(p.name)}</strong><span>${escape(p.code)}</span></div><p class="neo-swatch-caption">${escape(p.brand)} · условный цвет</p></a>`).join('');
 document.querySelector('#neo-count').textContent='Найдено оттенков: '+results.length;document.querySelector('#neo-empty').hidden=results.length>0;
 }
 buttons.addEventListener('click',e=>{const b=e.target.closest('[data-brand]');if(!b)return;brand=b.dataset.brand;group='';render();buttons.querySelector(`[data-brand="${CSS.escape(brand)}"]`)?.focus();});
 groupButtons.addEventListener('click',e=>{const b=e.target.closest('[data-group]');if(!b)return;group=b.dataset.group;render();groupButtons.querySelector(`[data-group="${CSS.escape(group)}"]`)?.focus();});
 input.addEventListener('input',()=>{q=input.value;render();});document.querySelector('#neo-reset').addEventListener('click',()=>{brand='';group='';q='';input.value='';render();input.focus();});render();
})();
