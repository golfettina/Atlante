const $=id=>document.getElementById(id);
const search=$('search'), primary=$('primary'), secondary=$('secondary'), equipment=$('equipment'), cards=[...document.querySelectorAll('.card')], count=$('count'), empty=$('empty');
let target=10, mode='manual', notice='';
const paidCards=cards.filter(c=>c.dataset.paid);
const selected=()=>paidCards.filter(c=>c.querySelector('.pick').checked);
const selectedPaid=()=>selected().filter(c=>c.dataset.paid);
const choose=(card,checked=true)=>{card.querySelector('.pick').checked=Boolean(checked&&card.dataset.paid)}
const visible=()=>cards.filter(c=>!c.hidden&&!$('cards').hidden);
function match(value,list){return !value||list.split('|').includes(value)}
function setMode(value){mode=value;document.querySelectorAll('.mode').forEach(button=>{const active=button.dataset.mode===value;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});['manual','muscle','equipment','random'].forEach(name=>$(name+'-panel').hidden=name!==value);notice='';selection();}
function update(){const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');const q=normalize(search.value.trim());let n=0;for(const c of cards){const yes=normalize(c.dataset.search).includes(q)&&match(primary.value,c.dataset.primary)&&match(secondary.value,c.dataset.secondary)&&match(equipment.value,c.dataset.equipment);c.hidden=!yes;if(!yes)c.querySelector('video').pause();else n++;}count.textContent=t(`${n} exercise${n===1?'':'s'}`,n===1?'1 esercizio':`${n} esercizi`,`${n} ejercicio${n===1?'':'s'}`);empty.hidden=n!==0;const filters=[search.value.trim(),primary.value,secondary.value,equipment.value].filter(Boolean).length;$('filter-feedback').hidden=!filters||n===0;$('filter-count').textContent=t(filters===1?'1 filter active':filters+' filters active',filters===1?'1 filtro attivo':filters+' filtri attivi',filters===1?'1 filtro activo':filters+' filtros activos');if(typeof window.renderAtlantePreview==='function')window.renderAtlantePreview();selection();}
search.addEventListener('input',update); [primary,secondary,equipment].forEach(e=>e.addEventListener('change',update));
function resetFilters(){search.value='';primary.value='';secondary.value='';equipment.value='';update();search.focus();}
$('reset-filters').addEventListener('click',resetFilters);$('reset-empty').addEventListener('click',resetFilters);
for(const v of document.querySelectorAll('video'))v.addEventListener('play',()=>{for(const other of document.querySelectorAll('video'))if(other!==v)other.pause()});
const muscleChoices=()=>[...document.querySelectorAll('.muscle-pick:checked')].map(e=>e.value);
function muscleMatches(){const groups=muscleChoices(),role=$('muscle-role').value;if(!groups.length)return [];return cards.filter(c=>groups.some(g=>(role!=='secondary'&&match(g,c.dataset.primary))||(role!=='primary'&&match(g,c.dataset.secondary))));}
const equipmentChoices=()=>[...document.querySelectorAll('.equipment-pick:checked')].map(e=>e.value);
function equipmentMatches(){const groups=equipmentChoices();return groups.length?cards.filter(c=>groups.some(g=>match(g,c.dataset.equipment))):[];}
function intersect(a,b){const keys=new Set(b);return a.filter(c=>keys.has(c));}
function combinedMatches(){return intersect(muscleMatches(),equipmentMatches());}
function muscleSelection(){return $('restrict-equipment').checked?combinedMatches():muscleMatches();}
function equipmentSelection(){return $('restrict-muscles').checked?combinedMatches():equipmentMatches();}
function randomPool(){switch($('random-scope').value){case 'visible':return visible().filter(c=>c.dataset.paid);case 'muscles':return muscleMatches().filter(c=>c.dataset.paid);case 'equipment':return equipmentMatches().filter(c=>c.dataset.paid);case 'combined':return combinedMatches().filter(c=>c.dataset.paid);default:return paidCards;}}
function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function add(items,label){let added=0;for(const c of items.filter(c=>c.dataset.paid)){if(!c.querySelector('.pick').checked){choose(c);added++;}}notice=added?t(`${added} exercise${added===1?'':'s'} added from ${label}.`,`${added} esercizi aggiunti da ${label}.`,`${added} ejercicios añadidos de ${label}.`):t('No new matching exercises to add.','Nessun nuovo esercizio da aggiungere.','No hay ejercicios nuevos para añadir.');selection();}
const cartPanel=$('cart-panel'),cartToggle=$('cart-toggle'),cartLayout=$('catalog-layout');
const smallScreen=()=>matchMedia('(max-width: 760px)').matches;
let lastCartCount=0;
function setCartOpen(open,focus=false){
 cartPanel.hidden=!open;cartLayout.classList.toggle('cart-open',open);
 cartToggle.setAttribute('aria-expanded',String(open));
 $('cart-backdrop').hidden=!open||!smallScreen();document.body.classList.toggle('cart-mobile-open',open&&smallScreen());
 if(focus){if(open)$('cart-close').focus();else cartToggle.focus();}
 updateDock();
}
cartToggle.addEventListener('click',()=>setCartOpen(cartPanel.hidden,true));
$('cart-close').addEventListener('click',()=>setCartOpen(false,true));
$('cart-backdrop').addEventListener('click',()=>setCartOpen(false,true));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!cartPanel.hidden)setCartOpen(false,true);if(e.key==='Tab'&&!cartPanel.hidden&&smallScreen()){const nodes=[...cartPanel.querySelectorAll('button:not(:disabled),a[href]:not([aria-disabled=true])')];if(!nodes.length)return;const first=nodes[0],last=nodes.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
const bulkTools=$('bulk-tools'),bulkSummary=bulkTools.querySelector('summary');
function closeBulk(focus=false){bulkTools.open=false;if(focus)bulkSummary.focus();}
$('bulk-close').addEventListener('click',()=>closeBulk(true));
document.addEventListener('pointerdown',e=>{if(bulkTools.open&&!bulkTools.contains(e.target)&&!e.target.closest('#choose-pack'))closeBulk()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&bulkTools.open){e.stopPropagation();closeBulk(true)}});
$('choose-pack').addEventListener('click',()=>{bulkTools.open=true;setMode('manual')});
for(const id of ['add-visible','add-muscles','add-equipment','random','fill-random'])$(id).addEventListener('click',()=>{closeBulk()});
let noticeTimer;

for(const id of ['dock-count','dock-review'])$(id).addEventListener('click',e=>{e.preventDefault();setCartOpen(true,true)});
window.addEventListener('resize',()=>setCartOpen(!cartPanel.hidden));
function updateDock(){const rect=$('source-selection').getBoundingClientRect();const checkoutVisible=!cartPanel.hidden&&rect.top>=0&&rect.bottom<=window.innerHeight-16;$('cart-dock').hidden=!selectedPaid().length||checkoutVisible||(!cartPanel.hidden&&smallScreen());}
window.addEventListener('scroll',updateDock,{passive:true});
// Shared by reviewed and dynamically loaded exercise cards.
window.bindAtlanteVideo=button=>{
 const v=button.closest('.card-media')?.querySelector('video');if(!v)return;
 button.addEventListener('click',()=>{v.controls=true;button.hidden=true;v.play().catch(()=>{button.hidden=false;v.controls=true});});
 v.addEventListener('ended',()=>{button.hidden=false;v.controls=false;});
 v.addEventListener('pause',()=>{if(v.currentTime===0){button.hidden=false;v.controls=false;}});
 v.addEventListener('play',()=>{for(const other of document.querySelectorAll('video'))if(other!==v)other.pause()});
};
for(const button of document.querySelectorAll('.play-video'))window.bindAtlanteVideo(button);
let couponCopied=false,couponCopyFailed=false,couponFeedbackTimer=null;
function resetCouponButton(){clearTimeout(couponFeedbackTimer);couponFeedbackTimer=null;const button=$('coupon-copy');button.classList.remove('copied');button.textContent=t('Copy code','Copia codice','Copiar c\u00f3digo');}
function couponFeedback(ok){$('coupon-status').textContent=ok?t('Copied! Paste it into the coupon field at checkout.','Copiato! Incollalo nel campo coupon al pagamento.','¡Copiado! Pégalo en el campo cupón al pagar.'):t('Copy ATLANTE10 manually before continuing.','Copia manualmente ATLANTE10 prima di continuare.','Copia ATLANTE10 manualmente antes de continuar.');couponCopied=ok;resetCouponButton();if(ok){const button=$('coupon-copy');button.classList.add('copied');button.textContent=t('\u2713 Copied','\u2713 Copiato','\u2713 Copiado');couponFeedbackTimer=setTimeout(resetCouponButton,2600);}}
async function copyCoupon(){let ok=false;try{await navigator.clipboard.writeText('ATLANTE10');ok=true}catch(_){const el=document.createElement('textarea');el.value='ATLANTE10';el.style.position='fixed';el.style.opacity='0';document.body.appendChild(el);el.select();try{ok=document.execCommand('copy')}catch(_){}el.remove()}couponFeedback(ok);return ok;}
function selection(){
 const chosen=selected(),paid=selectedPaid(),n=paid.length,discount=n>=10,total=n*(discount?1:3),hiddenChosen=chosen.filter(c=>c.hidden).length;
 $('nav-cart-count').textContent=n; $('cart-title').textContent=t(`${n} Blender file${n===1?'':'s'}`,`${n} sorgenti`,`${n} archivos Blender`);if(n>lastCartCount&&!smallScreen()&&cartPanel.hidden)setCartOpen(true);lastCartCount=n;
 $('selected-count').textContent=t(`${n} Blender file${n===1?'':'s'} in cart`,`${n} file Blender nel carrello`,`${n} archivos Blender en la cesta`)+(hiddenChosen?t(` · ${hiddenChosen} outside filters`,` · ${hiddenChosen} fuori dai filtri`,` · ${hiddenChosen} fuera de los filtros`):'');
 $('pack-progress').value=Math.min(n,10);$('pack-progress-text').textContent=discount?t('Bundle discount unlocked: €1 per source.','Sconto pacchetto sbloccato: €1 a sorgente.','Descuento desbloqueado: 1 € por archivo.'):t(`Add ${10-n} more to pay €1 each.`,`Aggiungi altri ${10-n} per pagare €1 a sorgente.`,`Añade ${10-n} más para pagar 1 € por archivo.`);
 $('cart-total').textContent='€'+total;$('cart-savings').hidden=!discount;$('cart-savings').textContent=t(`Save €${2*n} with ATLANTE10`,`Risparmi €${2*n} con ATLANTE10`,`Ahorras ${2*n} € con ATLANTE10`);
 $('export').disabled=!n;$('clear').disabled=!n;
 const links=$('selected-links');links.replaceChildren(...chosen.map(c=>{const shell=document.createElement('span');shell.className='selected-chip';const name=c.querySelector('h3').textContent;const label=document.createElement('span');label.textContent=name;const price=document.createElement('b');price.textContent=discount?'€1':'€3';const remove=document.createElement('button');remove.type='button';remove.textContent='×';remove.setAttribute('aria-label',t('Remove ','Rimuovi ','Eliminar ')+name);remove.addEventListener('click',()=>{choose(c,false);notice=name+t(' removed.',' rimosso.',' eliminado.');selection();});const thumb=document.createElement('img');thumb.src=c.querySelector('video').poster;thumb.alt='';thumb.loading='lazy';shell.append(thumb,label,price,remove);return shell;}));
 const status=$('selection-summary');status.textContent=notice;status.hidden=!notice;clearTimeout(noticeTimer);if(notice)noticeTimer=setTimeout(()=>{notice='';status.textContent='';status.hidden=true},4500);
 const url=new URL('https://payhip.com/buy');paid.forEach(c=>url.searchParams.append('cart_links[]',new URL(c.dataset.paid).pathname.split('/').pop()));
 $('source-selection').href=n?url.href:'#selection';$('source-selection').setAttribute('aria-disabled',String(!n));
 $('coupon-notice').hidden=!discount;
 $('coupon-kicker').textContent=t('Your discount: €1 per Blender file','Il tuo sconto: €1 per file Blender','Tu descuento: 1 € por archivo Blender');
 if(!couponFeedbackTimer)resetCouponButton();
 $('coupon-instructions').textContent=t('IMPORTANT: paste this code into the coupon field on Payhip and press Apply before paying.','IMPORTANTE: incolla questo codice nel campo coupon su Payhip e premi Applica prima di pagare.','IMPORTANTE: pega este código en el campo cupón de Payhip y pulsa Aplicar antes de pagar.');
 $('source-selection').textContent=discount?t('Copy coupon & go to checkout ↗','Copia coupon e vai al pagamento ↗','Copiar cupón e ir al pago ↗'):t('Checkout on Payhip ↗','Vai al pagamento su Payhip ↗','Pagar en Payhip ↗');
 if(!discount){couponCopied=false;couponCopyFailed=false;resetCouponButton();$('coupon-status').textContent='';}
 $('coupon').textContent=!n?t('Add Blender files to continue.','Aggiungi file Blender per proseguire.','Añade archivos Blender para continuar.'):discount?t('Enter ATLANTE10 at Payhip checkout for this subtotal. Buy all selected files together. Taxes may apply.','Inserisci ATLANTE10 al checkout Payhip per ottenere questo subtotale. Acquista tutti i file insieme. Eventuali imposte escluse.','Introduce ATLANTE10 al pagar en Payhip para obtener este subtotal. Compra todos los archivos juntos. Impuestos no incluidos.'):t('€3 per file. Taxes may apply.','€3 a file. Eventuali imposte escluse.','3 € por archivo. Impuestos no incluidos.');
 $('dock-count').textContent=t(`${n} Blender file${n===1?'':'s'} in cart`,`${n} file Blender nel carrello`,`${n} archivos Blender en la cesta`);$('dock-total').textContent='€'+total;
 $('dock-detail').textContent=discount?t('With ATLANTE10 at checkout','Con ATLANTE10 al checkout','Con ATLANTE10 al pagar'):t(`${10-n} more for the bundle discount`,`Altri ${10-n} per lo sconto pacchetto`,`${10-n} más para el descuento`);
 for(const c of paidCards){const checked=c.querySelector('.pick').checked;c.classList.toggle('in-cart',checked);c.querySelector('.pick-text').textContent=checked?t('✓ Added','✓ Aggiunto','✓ Añadido')+' · '+(discount?'€1':'€3'):t('＋ Blender','＋ Blender','＋ Blender')+' · '+(discount?'€1':'€3');c.querySelector('.pick').setAttribute('aria-label',(checked?t('Remove from cart: ','Rimuovi dal carrello: ','Quitar de la cesta: '):t('Add Blender source: ','Aggiungi sorgente Blender: ','Añadir archivo Blender: '))+c.querySelector('h3').textContent);}
 updateDock();
 const shown=visible().filter(c=>c.dataset.paid),groups=muscleSelection().filter(c=>c.dataset.paid),gear=equipmentSelection().filter(c=>c.dataset.paid),scope=randomPool(),left=Math.max(0,target-paid.length),remaining=scope.filter(c=>!c.querySelector('.pick').checked).length;$('visible-count').textContent=t(`${shown.length} matching · ${shown.filter(c=>!c.querySelector('.pick').checked).length} new`,`${shown.length} corrispondenti · ${shown.filter(c=>!c.querySelector('.pick').checked).length} nuovi`,`${shown.length} coincidentes · ${shown.filter(c=>!c.querySelector('.pick').checked).length} nuevos`);$('add-visible').disabled=!shown.some(c=>!c.querySelector('.pick').checked);$('muscle-count').textContent=muscleChoices().length?t(`${groups.length} matching exercise${groups.length===1?'':'s'} · ${groups.filter(c=>!c.querySelector('.pick').checked).length} new`,`${groups.length} esercizi corrispondenti · ${groups.filter(c=>!c.querySelector('.pick').checked).length} nuovi`,`${groups.length} ejercicios coincidentes · ${groups.filter(c=>!c.querySelector('.pick').checked).length} nuevos`):t('Choose muscle groups to see available exercises.','Scegli gruppi muscolari per vedere gli esercizi disponibili.','Elige grupos musculares para ver los ejercicios disponibles.');$('add-muscles').disabled=!groups.some(c=>!c.querySelector('.pick').checked);
 $('equipment-count').textContent=equipmentChoices().length?t(`${gear.length} matching exercise${gear.length===1?'':'s'} · ${gear.filter(c=>!c.querySelector('.pick').checked).length} new`,`${gear.length} esercizi corrispondenti · ${gear.filter(c=>!c.querySelector('.pick').checked).length} nuovi`,`${gear.length} ejercicios coincidentes · ${gear.filter(c=>!c.querySelector('.pick').checked).length} nuevos`):t('Choose equipment types to see available exercises.','Scegli attrezzature per vedere gli esercizi disponibili.','Elige material para ver los ejercicios disponibles.');$('add-equipment').disabled=!gear.some(c=>!c.querySelector('.pick').checked);
 if($('restrict-equipment').checked&&!equipmentChoices().length)$('muscle-count').textContent=t('Choose equipment in By equipment to combine filters.','Scegli gli attrezzi in Per attrezzatura per combinare i filtri.','Elige material en Por material para combinar filtros.');
 if($('restrict-muscles').checked&&!muscleChoices().length)$('equipment-count').textContent=t('Choose muscle groups in By muscle to combine filters.','Scegli i gruppi in Per muscolo per combinare i filtri.','Elige los grupos en Por músculo para combinar filtros.');
 $('random-availability').textContent=scope.length<target?t(`Only ${scope.length} eligible paid source${scope.length===1?' is':'s are'} available in this scope. Choose another scope or add exercises manually.`,`Solo ${scope.length} sorgenti a pagamento disponibili qui. Cambia ambito o aggiungi esercizi manualmente.`,`Solo hay ${scope.length} archivos fuente de pago disponibles aquí. Cambia el ámbito o añade ejercicios manualmente.`):t(`${scope.length} eligible paid sources available. Random selects ${target} distinct sources.`,`${scope.length} sorgenti a pagamento disponibili. L’estrazione sceglie ${target} sorgenti distinti.`,`${scope.length} archivos fuente de pago disponibles. El sorteo elige ${target} archivos distintos.`);$('random').disabled=scope.length<target;$('random').textContent=(paid.length===target?t('Shuffle ','Riestrai ','Volver a sortear '):t('Random ','Casuali ','Aleatorios '))+target;$('fill-random').disabled=!left||remaining<left;$('fill-random').textContent=t(`Fill to ${target} sources`,`Completa fino a ${target} sorgenti`,`Completar hasta ${target} archivos`);
}
$('coupon-copy').addEventListener('click',()=>copyCoupon());
$('source-selection').addEventListener('click',async e=>{const n=selectedPaid().length;if(!n){e.preventDefault();return}if(n<10)return;if(e.ctrlKey||e.metaKey||e.shiftKey){void copyCoupon();return}e.preventDefault();const url=e.currentTarget.href;if(couponCopyFailed||await copyCoupon()){window.location.assign(url);}else{couponCopyFailed=true;$('source-selection').textContent=t('Continue to checkout ↗','Continua al pagamento ↗','Continuar al pago ↗');}});
cards.forEach(c=>c.querySelector('.pick').addEventListener('change',()=>{notice='';selection()}));
document.querySelectorAll('.mode').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));
$('add-visible').addEventListener('click',()=>add(visible(),t('current filters','filtri attuali','filtros actuales')));
$('add-muscles').addEventListener('click',()=>add(muscleSelection(),t('chosen muscles','muscoli scelti','músculos elegidos')));
$('add-equipment').addEventListener('click',()=>add(equipmentSelection(),t('chosen equipment','attrezzatura scelta','material elegido')));
document.querySelectorAll('.equipment-pick').forEach(e=>e.addEventListener('change',()=>{notice='';selection()}));$('restrict-muscles').addEventListener('change',selection);$('restrict-equipment').addEventListener('change',selection);
$('clear-equipment').addEventListener('click',()=>{document.querySelectorAll('.equipment-pick').forEach(e=>e.checked=false);selection()});
document.querySelectorAll('.muscle-pick').forEach(e=>e.addEventListener('change',()=>{notice='';selection()}));$('muscle-role').addEventListener('change',selection);$('random-scope').addEventListener('change',selection);
$('clear-muscles').addEventListener('click',()=>{document.querySelectorAll('.muscle-pick').forEach(e=>e.checked=false);selection()});
$('clear').addEventListener('click',()=>{cards.forEach(c=>choose(c,false));notice=t('Cart cleared.','Carrello svuotato.','Cesta vaciada.');selection()});
$('random').addEventListener('click',()=>{const pool=randomPool();if(pool.length<target)return;const picks=new Set(shuffle(pool).slice(0,target));cards.forEach(c=>choose(c,picks.has(c)));notice=t(`${target} distinct paid sources randomly selected. All corresponding MP4s are free.`,`${target} sorgenti a pagamento distinti estratti. Tutti gli MP4 corrispondenti sono gratuiti.`,`${target} archivos fuente de pago distintos elegidos al azar. Todos los MP4 correspondientes son gratuitos.`);selection()});
$('fill-random').addEventListener('click',()=>{const left=target-selectedPaid().length,pool=randomPool().filter(c=>!c.querySelector('.pick').checked);if(left<=0||pool.length<left)return;add(shuffle(pool).slice(0,left),t('random selection','selezione casuale','selección aleatoria'))});
document.querySelectorAll('.pack-option').forEach(b=>b.addEventListener('click',()=>{if(b.disabled)return;target=Number(b.dataset.size);document.querySelectorAll('.pack-option').forEach(a=>{const active=a===b;a.classList.toggle('active',active);a.setAttribute('aria-pressed',String(active));});selection();}));
$('export').addEventListener('click',async()=>{const button=$('export');button.disabled=true;try{const data=await fetch(catalogPath).then(r=>{if(!r.ok)throw Error('Catalog unavailable');return r.json()});const ids=new Set(selected().map(c=>Number(c.dataset.id)));data.exercises=data.exercises.filter(x=>ids.has(x.id));for(const e of data.exercises){e.video=new URL(e.video,new URL(catalogPath,location.href)).href;e.thumbnail=new URL(e.thumbnail,new URL(catalogPath,location.href)).href;e.metadata_file=new URL(e.metadata_file,new URL(catalogPath,location.href)).href;}const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='atlante-selection-'+locale+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}catch(e){$('selection-summary').hidden=false;$('selection-summary').textContent=t('Could not export. Try again.','Impossibile esportare. Riprova.','No se pudo exportar. Inténtalo de nuevo.');}finally{button.disabled=!selected().length;}});
update();
