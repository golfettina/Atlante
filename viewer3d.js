import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
function disposeObject(obj){
 const geometries=new Set(),materials=new Set(),textures=new Set();
 obj.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)for(const m of Array.isArray(o.material)?o.material:[o.material]){materials.add(m);for(const v of Object.values(m))if(v?.isTexture)textures.add(v)}});
 for(const t of textures)t.dispose();for(const m of materials)m.dispose();for(const g of geometries)g.dispose();
}
export async function createViewer(container,url,{onTime=()=>{},isCancelled=()=>false}={}){
 const gltf=await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(url);
 if(isCancelled()){disposeObject(gltf.scene);throw new Error("cancelled")}
 const clip=gltf.animations[0];if(!clip||clip.duration<=0){disposeObject(gltf.scene);throw Error("animation missing")}
 let renderer,controls,mixer,observer,raf=0,disposed=false,playing=true,speed=1,last=null,time=0;
 const scene=new THREE.Scene();scene.background=new THREE.Color(0xe8e9eb);
 const model=gltf.scene;scene.add(model);
 let camera=new THREE.PerspectiveCamera(36,1,.01,100);
 function cleanup(){if(disposed)return;disposed=true;cancelAnimationFrame(raf);observer?.disconnect();controls?.dispose();mixer?.stopAllAction();mixer?.uncacheRoot(model);disposeObject(model);renderer?.dispose();renderer?.forceContextLoss();renderer?.domElement.remove()}
 try{
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:"high-performance"});renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5));container.prepend(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xffffff,0x8290a3,2.4));
  const light=new THREE.DirectionalLight(0xffffff,3);light.position.set(3,5,4);scene.add(light);
  const fill=new THREE.DirectionalLight(0xffffff,1);fill.position.set(-2,3,-4);scene.add(fill);
  mixer=new THREE.AnimationMixer(model);const action=mixer.clipAction(clip);action.play();
  const box=new THREE.Box3();
  // Fit across the full exercise so equipment/body do not clip mid-motion.
  for(const sample of [0,.2,.4,.6,.8,.99]){mixer.setTime(clip.duration*sample);model.updateMatrixWorld(true);box.union(new THREE.Box3().setFromObject(model,true))}
  mixer.setTime(0);model.updateMatrixWorld(true);
  if(box.isEmpty())throw Error("empty model");
  const center=box.getCenter(new THREE.Vector3()),dims=box.getSize(new THREE.Vector3()),span=Math.max(dims.x,dims.y,dims.z),radius=box.getBoundingSphere(new THREE.Sphere()).radius;
  if(!Number.isFinite(radius)||radius<=0)throw Error("invalid model bounds");
  controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.075;controls.enablePan=false;controls.minDistance=Math.max(.15,radius*.65);controls.maxDistance=radius*8;controls.target.copy(center);
  function fit(){const aspect=Math.max(.3,container.clientWidth/Math.max(1,container.clientHeight));camera.aspect=aspect;const fov=THREE.MathUtils.degToRad(camera.fov);const minFov=Math.min(fov,2*Math.atan(Math.tan(fov/2)*aspect));const distance=radius/Math.sin(minFov/2)*.92;camera.position.copy(center).add(new THREE.Vector3(1,.52,1.35).normalize().multiplyScalar(distance));camera.near=Math.max(.005,span*.005);camera.far=Math.max(60,distance+radius*10);camera.updateProjectionMatrix();controls.target.copy(center);controls.maxDistance=Math.max(radius*8,distance*1.5);controls.update()}
  function resize(){const w=Math.max(container.clientWidth,1),h=Math.max(container.clientHeight,1);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  resize();fit();observer=new ResizeObserver(resize);observer.observe(container);
  function tick(now){if(disposed)return;const delta=last===null?0:Math.min(Math.max(0,(now-last)/1000),.75);last=now;if(playing&&!document.hidden){time=(time+delta*speed)%clip.duration;mixer.setTime(time);onTime(time,clip.duration)}controls.update();renderer.render(scene,camera);raf=requestAnimationFrame(tick)}
  raf=requestAnimationFrame(tick);return {get playing(){return playing},toggle(){playing=!playing;last=null;return playing},setPlaying(value){playing=Boolean(value);last=null;return playing},setSpeed(v){speed=v},seek(v){time=Math.max(0,Math.min(.999999,v))*clip.duration;mixer.setTime(time);last=null;onTime(time,clip.duration)},resetView:fit,dispose:cleanup};
 }catch(e){cleanup();throw e}
}

