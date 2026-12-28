/* Website-only metadata index; SDK catalog and checkout remain media-only. */
(() => {
 const byId=id=>document.getElementById(id);
 const availableCards=[...document.querySelectorAll('#cards .card')];
 const tools=[byId('search'),byId('primary'),byId('secondary'),byId('equipment')];
 const grid=byId('preview-grid'), section=byId('preview-section');
 const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const tabs=[...document.querySelectorAll('[data-availability]')];
 const pageSize=36; let limit=pageSize, mode='all', data=null, previousQuery='';
 const plural=(n)=>t(n===1?'1 exercise':n+' exercises',n===1?'1 esercizio':n+' esercizi',n===1?'1 ejercicio':n+' ejercicios');
 const match=(value,list)=>!value||list.includes(value);
 const label=(key,kind)=>data?.labels?.[kind]?.[key]||key;
 const make=(tag,cls,content)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(content!==undefined)el.textContent=content;return el};
 function buildCard(record) {
   const card=make('article','preview-card');card.dataset.id=String(record.id);
   const meta=make('div','preview-card-meta');
   meta.append(make('span','preview-status',t('Video pending','Video in preparazione','Vídeo en preparación')));
   card.append(meta,make('h4','preview-name',record.name));
   const dl=make('dl','preview-fields');
   for(const [title,values] of [
     [t('Primary muscles','Muscoli principali','Músculos principales'),record.localized.primary_muscles],
     [t('Secondary muscles','Muscoli secondari','Músculos secundarios'),record.localized.secondary_muscles],
     [t('Equipment','Attrezzatura','Material'),record.localized.equipment]
   ]){
     const dt=make('dt','',title),dd=make('dd','',values.length?values.join(' · '):t('Not specified yet','Non ancora specificati','Aún sin especificar'));
     dl.append(dt,dd);
   }
   card.append(dl);
   const detail=make('details','preview-detail');detail.append(make('summary','',t('Exercise description','Descrizione esercizio','Descripción del ejercicio')),make('p','preview-movement',record.movement_type),make('p','',record.description),make('small','',t('General movement summary; the full tutorial is in preparation.','Descrizione generale; il tutorial completo è in preparazione.','Descripción general; el tutorial completo está en preparación.')));card.append(detail);
   return card;
 }
 function syncTabs(counts) {
   for(const [id,n] of Object.entries(counts))byId(id).textContent=n;
   for(const btn of tabs) {const active=btn.dataset.availability===mode;btn.classList.toggle('active',active);btn.setAttribute('aria-pressed',String(active));}
 }
 function augmentSelect(select,values,kind){
   const existing=new Set([...select.options].map(o=>o.value));
   for(const k of values.sort((a,b)=>label(a,kind).localeCompare(label(b,kind),locale))){
     if(existing.has(k))continue;
     const o=make('option','',label(k,kind));o.value=k;select.append(o);
   }
 }
 function render(){
   const [q,primary,secondary,equipment]=tools.map(x=>x.value.trim());
   const key=JSON.stringify([q,primary,secondary,equipment,mode]);
   if(key!==previousQuery){limit=pageSize;previousQuery=key;}
   const filtered=data?data.exercises.filter(x=>match(primary,x.primary_muscles)&&match(secondary,x.secondary_muscles)&&match(equipment,x.equipment_taxonomy)&&norm([x.name,x.description,x.movement_type,...x.localized.primary_muscles,...x.localized.secondary_muscles,...x.localized.equipment,...x.primary_muscles,...x.secondary_muscles,...x.equipment_taxonomy].join(' ')).includes(norm(q))):[];
   const n=availableCards.filter(c=>!c.hidden).length;
   const pendingCount=filtered.length;
   const shown=mode==='available'?n:mode==='preview'?pendingCount:n+pendingCount;
   const activeFilters=[q,primary,secondary,equipment].filter(Boolean).length;
   byId('count').textContent=plural(shown);
   syncTabs({'all-count':n+pendingCount,'available-count':n,'preview-count':pendingCount});
   byId('cards').hidden=mode==='preview'||n===0;
   byId('available-heading').hidden=!(mode==='all'&&n>0&&pendingCount>0);
   section.hidden=mode==='available'||pendingCount===0;
   byId('filter-feedback').hidden=!activeFilters||shown===0;
   byId('empty').hidden=shown!==0;
   // Avoid building hundreds of nodes at once; every row is searchable.
   if(!section.hidden){
     const items=filtered.slice(0,limit);
     grid.replaceChildren(...items.map(buildCard));
     byId('preview-more').hidden=items.length>=pendingCount;
     byId('preview-shown').textContent=t(`${items.length} of ${pendingCount} in preparation`,`${items.length} di ${pendingCount} in preparazione`,`${items.length} de ${pendingCount} en preparación`);
   } else grid.replaceChildren();
 }
 for(const button of tabs)button.addEventListener('click',()=>{
   mode=button.dataset.availability;
   byId('cards').hidden=mode==='preview';limit=pageSize;
   update();
 });
 byId('preview-more').addEventListener('click',()=>{
   const oldLength=grid.children.length;limit+=pageSize;render();
   // If the final batch was shown, move focus to its first new card.
   const firstNew=grid.children[oldLength];if(firstNew){firstNew.tabIndex=-1;firstNew.focus({preventScroll:true});}
 });
 window.renderAtlantePreview=render;
 fetch('preview/'+locale+'.json',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('preview');return r.json()}).then(index=>{
   if(!Array.isArray(index.exercises))throw Error('preview format');
   data=index;byId('preview-data').href='preview/'+locale+'.json';byId('preview-data').download='atlante-exercise-index-'+locale+'.json';
   augmentSelect(byId('primary'),[...new Set(data.exercises.flatMap(x=>x.primary_muscles))],'muscles');
   augmentSelect(byId('secondary'),[...new Set(data.exercises.flatMap(x=>x.secondary_muscles))],'muscles');
   augmentSelect(byId('equipment'),[...new Set(data.exercises.flatMap(x=>x.equipment_taxonomy))],'equipment');
   // The purchase builder keeps the original paid-source filters and media-only entries.
   update();
 }).catch(()=>{byId('preview-error').hidden=false;byId('preview-count').textContent='—';tabs.find(x=>x.dataset.availability==='preview').disabled=true;data=null;render();});
 render();
})();
