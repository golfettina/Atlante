const language = () => document.documentElement.lang || "en";
const tr = (en,it,es) => language()==="it"?it:language()==="es"?es:en;
const svg = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/><path d="M2 12a10 10 0 0 1 1.6-5.3M22 12a10 10 0 0 1-1.6 5.3"/></svg>';
let manifest, current=null, generation=0, launcher=null, scrubbing=false, resumeAfterScrub=false, downloadModel=null;
const create=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const dialog=create("dialog","atlante-3d-dialog");dialog.setAttribute("aria-labelledby","atlante-3d-title");
dialog.innerHTML='<header class="atlante-3d-head"><div><div class="atlante-3d-kicker"></div><h2 id="atlante-3d-title"></h2></div><button class="atlante-3d-close" type="button" aria-label="Close">×</button></header><div class="atlante-3d-stage"><div class="atlante-3d-state" role="status" aria-live="polite"></div><div class="atlante-3d-hint" hidden></div></div><div class="atlante-3d-controls"><button type="button" class="atlante-3d-play" disabled></button><button type="button" class="atlante-3d-reset" disabled></button><select class="atlante-3d-speed" disabled aria-label="Playback speed"><option value="0.5">0.5×</option><option value="1" selected>1×</option><option value="1.5">1.5×</option><option value="2">2×</option></select><div class="atlante-3d-time"><input type="range" min="0" max="1" step="any" value="0" disabled aria-label="Playback position"><output>0:00 / 0:00</output></div></div><div class="atlante-glb-actions"><div class="atlante-glb-links"><button class="atlante-glb-download" type="button"></button><a class="atlante-glb-direct" target="_blank" rel="noopener noreferrer"></a><a class="atlante-glb-guide"></a></div><p class="atlante-glb-meta" aria-live="polite"></p></div><p class="atlante-3d-note"></p>';
document.body.append(dialog);
const el=s=>dialog.querySelector(s), stage=el(".atlante-3d-stage"), state=el(".atlante-3d-state"), hint=el(".atlante-3d-hint"), play=el(".atlante-3d-play"), reset=el(".atlante-3d-reset"), speed=el(".atlante-3d-speed"), seek=el('input[type="range"]'), timeOut=el("output"), glbDownload=el(".atlante-glb-download"), glbDirect=el(".atlante-glb-direct"), glbGuide=el(".atlante-glb-guide"), glbMeta=el(".atlante-glb-meta");
const timeText=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
const playIcon='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M8 5.5v13l10-6.5z"/></svg>';
const pauseIcon='<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="7" y="5" width="4" height="14" rx="1" fill="currentColor"/><rect x="13" y="5" width="4" height="14" rx="1" fill="currentColor"/></svg>';
function setPlay(playing){const label=playing?tr("Pause","Pausa","Pausa"):tr("Play","Riproduci","Reproducir");play.innerHTML=playing?pauseIcon:playIcon;play.setAttribute("aria-label",label);play.title=label;}
function setControls(enabled){for(const x of [play,reset,speed,seek])x.disabled=!enabled}
function status(title,message){state.replaceChildren(create("strong","",title),create("span","",message));state.hidden=false}
function cleanup(){generation++;downloadModel=null;scrubbing=false;resumeAfterScrub=false;if(current){current.dispose();current=null}stage.querySelectorAll("canvas").forEach(n=>n.remove());setControls(false);hint.hidden=true}
function close(){if(dialog.open)dialog.close();else cleanup()}
dialog.addEventListener("close",()=>{cleanup();document.body.classList.remove("atlante-3d-open");launcher?.focus({preventScroll:true});launcher=null});
dialog.addEventListener("click",e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)close()}});
el(".atlante-3d-close").addEventListener("click",close);
play.addEventListener("click",()=>{if(current)setPlay(current.toggle())});
reset.addEventListener("click",()=>current?.resetView());
speed.addEventListener("change",()=>current?.setSpeed(Number(speed.value)));
seek.addEventListener("pointerdown",()=>{if(!current||seek.disabled)return;scrubbing=true;resumeAfterScrub=current.playing;current.setPlaying(false)});
function finishScrub(){if(!scrubbing)return;scrubbing=false;if(current&&resumeAfterScrub){current.setPlaying(true);setPlay(true)}resumeAfterScrub=false}
window.addEventListener("pointerup",finishScrub);window.addEventListener("pointercancel",finishScrub);seek.addEventListener("blur",finishScrub);
seek.addEventListener("input",()=>current?.seek(Number(seek.value)));
el(".atlante-3d-close").setAttribute("aria-label",tr("Close 3D viewer","Chiudi visore 3D","Cerrar visor 3D"));
el(".atlante-3d-kicker").textContent=tr("INTERACTIVE MODEL","MODELLO INTERATTIVO","MODELO INTERACTIVO");
reset.textContent=tr("Reset view","Ripristina vista","Restablecer vista");
speed.setAttribute("aria-label",tr("Playback speed","Velocità di riproduzione","Velocidad de reproducción"));
seek.setAttribute("aria-label",tr("Playback position","Posizione nella riproduzione","Posición de reproducción"));
hint.textContent=tr("Drag to rotate • Pinch or scroll to zoom","Trascina per ruotare • Pizzica o scorri per zoomare","Arrastra para girar • Pellizca o desplaza para ampliar");
el(".atlante-3d-note").textContent=tr("The exercise keeps playing as you rotate. The 3D model is an optimized illustration; the original video is separate.","L'esercizio continua mentre ruoti. Il modello 3D è un'illustrazione ottimizzata; il video originale rimane separato.","El ejercicio continúa mientras giras. El modelo 3D es una ilustración optimizada; el vídeo original sigue por separado.");
const label=tr("Explore in 3D","Esplora in 3D","Explorar en 3D");
const glbGuideUrl=()=> "developers/"+(language()==="en"?"":language()+"/")+"#glb";
const glbDownloadLabel=()=>tr("Download GLB ↓","Scarica GLB ↓","Descargar GLB ↓");
glbGuide.href=glbGuideUrl();glbGuide.textContent=tr("3D integration guide ↗","Guida all’integrazione 3D ↗","Guía de integración 3D ↗");
glbDirect.textContent=tr("Direct file ↗","File diretto ↗","Archivo directo ↗");
const modelDetails=m=> "ID "+m.id+" · "+new Intl.NumberFormat(language(),{maximumFractionDigits:2}).format(m.bytes/1000000)+" MB";
glbDownload.addEventListener("click",async()=>{const m=downloadModel;if(!m)return;glbDownload.disabled=true;glbDownload.textContent=tr("Downloading…","Download in corso…","Descargando…");try{const r=await fetch(m.url);if(!r.ok)throw Error("HTTP "+r.status);const data=await r.arrayBuffer();if(m.bytes&&data.byteLength!==m.bytes)throw Error("GLB size mismatch");if(m.sha256&&globalThis.crypto?.subtle){const h=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",data)),x=>x.toString(16).padStart(2,"0")).join("");if(h!==m.sha256)throw Error("GLB checksum mismatch")}const objectURL=URL.createObjectURL(new Blob([data],{type:"model/gltf-binary"})),a=create("a","");a.href=objectURL;a.download=m.id+".glb";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(objectURL),60000);if(downloadModel===m)glbMeta.textContent=modelDetails(m)+" · "+tr("Download started","Download avviato","Descarga iniciada")}catch(e){if(downloadModel===m)glbMeta.textContent=tr("Download failed. Use the direct file link.","Download non riuscito. Usa il collegamento al file diretto.","Error de descarga. Usa el enlace al archivo directo.");console.warn("Atlante GLB download",e?.message)}finally{if(downloadModel===m){glbDownload.disabled=false;glbDownload.textContent=glbDownloadLabel()}}});
function showGlbDirectory(){if(document.getElementById("atlante-glb-directory"))return;const title=document.querySelector("#gallery")?.closest(".section-title");if(!title)return;const row=create("div","atlante-glb-directory");row.id="atlante-glb-directory";const info=create("span","",tr("Interactive GLB models: open any 3D viewer to download the animated file.","Modelli GLB interattivi: apri il visore 3D di un esercizio per scaricare il file animato.","Modelos GLB interactivos: abre el visor 3D de un ejercicio para descargar el archivo animado."));const links=create("div","atlante-glb-directory-links");const index=create("a","",tr("GLB manifest ↓","Manifest GLB ↓","Manifiesto GLB ↓"));index.href="models3d.json";index.download="atlante-models3d.json";const guide=create("a","",tr("3D integration ↗","Integrazione 3D ↗","Integración 3D ↗"));guide.href=glbGuideUrl();links.append(index,guide);row.append(info,links);title.after(row)}
function showHeroGlbLink(){const container=document.querySelector(".hero-actions");if(!container||container.querySelector(".atlante-glb-hero"))return;const link=create("a","button secondary atlante-glb-hero",tr("Download GLB manifest ↓","Scarica il manifest GLB ↓","Descarga el manifiesto GLB ↓"));link.href="models3d.json";link.download="atlante-models3d.json";container.insertBefore(link,container.querySelector(".hero-secondary")||null)}
async function openModel(card,button){
 const item=manifest?.models?.[card.dataset.id];if(!item)return;
 cleanup();const token=generation;launcher=button;downloadModel={...item,id:String(card.dataset.id)};glbDownload.disabled=false;glbDownload.textContent=glbDownloadLabel();glbDirect.href=item.url;glbGuide.href=glbGuideUrl();glbMeta.textContent=modelDetails(downloadModel);
 el("#atlante-3d-title").textContent=card.querySelector("h3,h4")?.textContent||label;
 for(const v of document.querySelectorAll("video"))v.pause();
 setPlay(true);speed.value="1";seek.value="0";timeOut.textContent="0:00 / "+timeText(item.duration);
 status(tr("Loading model…","Caricamento modello…","Cargando modelo…"),tr("Preparing the interactive animation","Preparazione dell'animazione interattiva","Preparando la animación interactiva"));
 if(!dialog.open)dialog.showModal();document.body.classList.add("atlante-3d-open");
 try{
  const {createViewer}=await import("./viewer3d.js?v=2");if(token!==generation||!dialog.open)return;
  const viewer=await createViewer(stage,item.url,{onTime:(time,duration)=>{if(token!==generation)return;if(!scrubbing)seek.value=String(time/duration);const display=timeText(time)+" / "+timeText(duration);if(timeOut.textContent!==display)timeOut.textContent=display},isCancelled:()=>token!==generation||!dialog.open});
  if(token!==generation||!dialog.open){viewer.dispose();return}
  current=viewer;state.hidden=true;hint.hidden=false;setControls(true);setPlay(viewer.playing);
 }catch(e){if(token!==generation||!dialog.open)return;setControls(false);status(tr("3D unavailable","3D non disponibile","3D no disponible"),tr("The model could not be loaded. Close this viewer and try again. The video stays available if published.","Impossibile caricare il modello. Chiudi il visore e riprova. Il video resta disponibile, se pubblicato.","No se pudo cargar el modelo. Cierra el visor y vuelve a intentarlo. El vídeo sigue disponible, si está publicado."));console.warn("Atlante 3D load",e?.message)}
}
function decorate(card){
 if(!manifest?.models?.[card.dataset.id]||card.querySelector(".atlante-3d-button"))return;
 const b=create("button","atlante-3d-button");b.type="button";b.innerHTML=svg;b.append(create("span","",label));b.addEventListener("click",()=>openModel(card,b));
 if(card.classList.contains("preview-card")){const badge=card.querySelector(".preview-status");if(badge){badge.textContent=card.dataset.mediaAvailable==="true"?tr("3D ready · free video","3D pronto · video gratuito","3D listo · vídeo gratuito"):tr("3D ready · video pending","3D pronto · video in preparazione","3D listo · vídeo en preparación");badge.classList.add("atlante-3d-ready")}card.querySelector(".preview-name")?.after(b)}
 else{(card.querySelector(".card-actions")||card.querySelector(".card-body"))?.after(b)}
}
function refresh(){document.querySelectorAll(".card[data-id],.preview-card[data-id]").forEach(decorate)}
fetch("./models3d.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("3D manifest");return r.json()}).then(data=>{if(!data.models||typeof data.models!=="object")throw Error("3D manifest format");manifest=data;refresh();showHeroGlbLink();showGlbDirectory();const n=Object.keys(data.models).length;const hero=document.querySelector(".hero-copy p");if(hero)hero.textContent=tr(n+" interactive 3D models · 938 free Full HD videos. Editable Blender files are sold separately for selected exercises.",n+" modelli 3D interattivi · 938 video gratuiti in Full HD. I file Blender modificabili sono venduti separatamente per gli esercizi selezionati.",n+" modelos 3D interactivos · 938 vídeos gratuitos Full HD. Los archivos Blender editables se venden por separado para ejercicios seleccionados.");const grid=document.getElementById("cards");if(grid)new MutationObserver(refresh).observe(grid,{childList:true})}).catch(e=>console.warn("Atlante 3D index unavailable",e?.message));

