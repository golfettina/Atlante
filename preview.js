/* Website-only metadata index; SDK catalog and checkout remain media-only. */
(() => {
 const byId=id=>document.getElementById(id);
 const availableCards=[...document.querySelectorAll('#cards .card')];
 const tools=[byId('search'),byId('primary'),byId('secondary'),byId('equipment')];
 const grid=byId('cards'), pagination=byId('preview-pagination');
 const reviewedIds=new Set(availableCards.map(c=>c.dataset.id));
 const norm=s=>(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const tabs=[...document.querySelectorAll('[data-availability]')];
 const pageSize=36; let limit=pageSize, mode='all', data=null, previousQuery='';
 const plural=(n)=>t(n===1?'1 exercise':n+' exercises',n===1?'1 esercizio':n+' esercizi',n===1?'1 ejercicio':n+' ejercicios');
 const match=(value,list)=>!value||list.includes(value);
 const label=(key,kind)=>data?.labels?.[kind]?.[key]||key;
 const make=(tag,cls,content)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(content!==undefined)el.textContent=content;return el};
 // The registry uses exactly the reviewed-card hierarchy and CSS. Media ingest
 // changes only availability and never introduces a second card layout.
 function buildCard(record) {
   const ready=Boolean(record.media_available&&record.video);
   const card=make('article','card registry-card');card.dataset.id=String(record.id);card.dataset.mediaAvailable=String(ready);
   const media=make('div','card-media');
   if(ready){
     const video=make('video','');video.preload='none';video.playsInline=true;video.poster=record.thumbnail;video.setAttribute('aria-label',record.name);
     const source=make('source','');source.src=record.video;source.type='video/mp4';video.append(source);
     const badge=make('span','video-free',t('FREE MP4','MP4 GRATIS','MP4 GRATIS'));
     const play=make('button','play-video','▶');play.type='button';play.setAttribute('aria-label',t('Play video','Riproduci video','Reproducir vídeo'));
     media.append(video,badge,play);window.bindAtlanteVideo?.(play);
   }else{
     media.classList.add('pending-media');
     const badge=make('span','video-free',t('VIDEO PENDING','VIDEO IN PREPARAZIONE','VÍDEO EN PREPARACIÓN'));
     const state=make('div','pending-media-state');state.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/></svg>';
     state.append(make('span','',t('Interactive 3D model','Modello 3D interattivo','Modelo 3D interactivo')));media.append(badge,state);
   }
   const body=make('div','card-body'),head=make('div','card-head');
   const duration=ready&&Number.isFinite(record.duration_seconds)?' · '+new Intl.NumberFormat(locale,{maximumFractionDigits:1}).format(record.duration_seconds)+'s':'';
   head.append(make('div','meta','#'+record.id+duration));body.append(head,make('h3','',record.name));
   const addTags=(parent,title,values,kind)=>{parent.append(make('div','label',title));const tags=make('div','tags'+(kind==='equipment'?' equipment':''));for(const value of values)tags.append(make('span',kind+'-tag',value));if(!values.length)tags.append(make('small','meta',t('Not specified yet','Non ancora specificati','Aún sin especificar')));parent.append(tags)};
   addTags(body,t('Primary muscles','Muscoli principali','Músculos principales'),record.localized.primary_muscles,'primary');
   const actions=make('div','card-actions');if(ready){const download=make('a','download',t('Download free MP4','Scarica MP4 gratuito','Descarga MP4 gratuito'));download.append(make('span','',' ↓'));download.href=record.video;download.download='atlante-'+record.slug+'.mp4';actions.append(download)}body.append(actions);
   const detail=make('details','exercise-more');detail.append(make('summary','',t('Exercise details','Dettagli esercizio','Detalles del ejercicio')),make('p','exercise-description',record.description));
   addTags(detail,t('Secondary muscles','Muscoli secondari','Músculos secundarios'),record.localized.secondary_muscles,'secondary');addTags(detail,t('Equipment','Attrezzatura','Material'),record.localized.equipment,'equipment');
   detail.append(make('p','meta',record.movement_type),make('p','meta',t('General movement summary; the full tutorial is in preparation.','Descrizione generale; il tutorial completo è in preparazione.','Descripción general; el tutorial completo está en preparación.')));
   if(ready&&record.metadata_file){const metadata=make('a','source-link',t('Exercise metadata JSON ↓','Metadati esercizio JSON ↓','Metadatos del ejercicio JSON ↓'));metadata.href=record.metadata_file;metadata.download='atlante-'+record.slug+'.json';detail.append(metadata)}body.append(detail);card.append(media,body);return card;
 }
 function syncTabs(counts) {
   for(const [id,n] of Object.entries(counts)){const node=byId(id);if(node)node.textContent=n;}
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
   const filtered=data?data.exercises.filter(x=>!reviewedIds.has(String(x.id))&&match(primary,x.primary_muscles)&&match(secondary,x.secondary_muscles)&&match(equipment,x.equipment_taxonomy)&&norm([x.name,x.description,x.movement_type,...x.localized.primary_muscles,...x.localized.secondary_muscles,...x.localized.equipment,...x.primary_muscles,...x.secondary_muscles,...x.equipment_taxonomy].join(' ')).includes(norm(q))):[];
   const n=availableCards.filter(c=>!c.hidden).length;
   const videoCount=filtered.filter(x=>x.media_available).length;

   const dynamic=filtered.filter(x=>mode==='available'?x.media_available:true).sort((a,b)=>Number(b.media_available)-Number(a.media_available));
   const shown=mode==='available'?n+videoCount:n+filtered.length;
   const activeFilters=[q,primary,secondary,equipment].filter(Boolean).length;
   byId('count').textContent=plural(shown);
   syncTabs({'all-count':n+filtered.length,'available-count':n+videoCount});
   grid.hidden=shown===0;
   pagination.hidden=shown===0||!data;
   byId('filter-feedback').hidden=!activeFilters||shown===0;
   byId('empty').hidden=shown!==0;
   // Keep reviewed cards in place to preserve cart selections. Append only the
   // current page of the disjoint registry to the same grid, never a second library.
   const items=dynamic.slice(0,Math.max(0,limit-n));
   const old=[...grid.querySelectorAll('.registry-card')];
   const keep=old.length<=items.length&&old.every((card,i)=>card.dataset.id===String(items[i].id));
   if(!keep)for(const card of old){card.querySelector('video')?.pause();card.remove();}
   grid.append(...items.slice(keep?old.length:0).map(buildCard));
   byId('preview-more').hidden=items.length>=dynamic.length;
   byId('preview-shown').textContent=t(`${n+items.length} of ${shown} exercises`,`${n+items.length} di ${shown} esercizi`,`${n+items.length} de ${shown} ejercicios`);
 }
 for(const button of tabs)button.addEventListener('click',()=>{
   mode=button.dataset.availability;
   limit=pageSize;
   update();
 });
 byId('preview-more').addEventListener('click',()=>{
   const oldLength=grid.querySelectorAll('.registry-card').length;limit+=pageSize;render();
   // If the final batch was shown, move focus to its first new card.
   const firstNew=grid.querySelectorAll('.registry-card')[oldLength];if(firstNew){firstNew.tabIndex=-1;firstNew.focus({preventScroll:true});}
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
 }).catch(()=>{byId('preview-error').hidden=false;data=null;render();});
 render();
})();
