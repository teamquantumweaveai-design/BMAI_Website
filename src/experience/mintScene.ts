import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

/** The same original sculpture powers the live hero and the rendered brand film. */
export function createMintScene(canvas: HTMLCanvasElement, film = false) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: film, powerPreference: 'low-power' });
  renderer.setPixelRatio(film ? 1 : Math.min(window.devicePixelRatio, 1.65));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.3;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, .1, 100);
  camera.position.set(6, 4.5, 9.8);
  camera.lookAt(0, 0, 0);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, .04);
  scene.environment = environment.texture;
  room.dispose();
  const key = new THREE.DirectionalLight(0xd6fff0, 5); key.position.set(3, 7, 5); scene.add(key);
  const rim = new THREE.DirectionalLight(0x56e8af, 4); rim.position.set(-5, 2, -2); scene.add(rim);
  scene.add(new THREE.AmbientLight(0xb4d5cc, 1.5));
  const mint = new THREE.MeshPhysicalMaterial({ color: 0x68e5b7, metalness: .23, roughness: .16, clearcoat: 1, clearcoatRoughness: .1, transmission: .32, thickness: 1.6, ior: 1.45 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xa1b4ae, metalness: .85, roughness: .24 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x142b27, metalness: .55, roughness: .3 });
  const white = new THREE.MeshStandardMaterial({ color: 0xe0fff4, emissive: 0x36b580, emissiveIntensity: .35, metalness: .3, roughness: .25 });
  const group = new THREE.Group(); scene.add(group);
  const parts: THREE.Mesh[] = [];
  function box(w:number,h:number,d:number,mat:THREE.Material,x:number,y:number,z:number) {
    const mesh = new THREE.Mesh(new RoundedBoxGeometry(w,h,d,3,.09), mat);
    mesh.position.set(x,y,z); group.add(mesh); return mesh;
  }
  // Machined foundation and separated intelligence layers.
  box(3.5,.22,3.1,chrome,0,-1.5,0);
  box(3.15,.09,2.8,dark,0,-1.34,0);
  for(let i=0;i<3;i++) {
    const slab = box(2.65,.2,2.45,i === 1 ? mint : chrome,0,-.95+i*.47,0);
    parts.push(slab);
    for(let j=0;j<6;j++) box(.045,.035,.32,white,-.9+j*.36,-.81+i*.47,1.04);
  }
  // A bespoke interlocking mint ribbon: a physical metaphor for connected systems.
  const ribbon = new THREE.Group(); group.add(ribbon); ribbon.position.y=.82;
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-.95,-.4,.15),new THREE.Vector3(-.95,.8,.15),new THREE.Vector3(-.35,1.05,.15),
    new THREE.Vector3(.52,.85,.15),new THREE.Vector3(.72,.3,.15),new THREE.Vector3(.05,.05,.15),
    new THREE.Vector3(.72,-.12,.15),new THREE.Vector3(.86,-.65,.15),new THREE.Vector3(.28,-.95,.15),
    new THREE.Vector3(-.95,-.8,.15),new THREE.Vector3(-.95,-.4,.15)
  ]);
  const tube = new THREE.Mesh(new THREE.TubeGeometry(curve,100,.24,12,false),mint); ribbon.add(tube);
  const echo = new THREE.Mesh(tube.geometry,chrome); echo.position.z=-.44; ribbon.add(echo);
  const satellite: THREE.Mesh[] = [];
  for (let i=0;i<7;i++) {
    const m = box(.48,.16,.64,i%2 ? mint : chrome,0,0,0); satellite.push(m);
  }
  const paths: THREE.CatmullRomCurve3[] = [];
  const particles: THREE.Mesh[] = [];
  for(let lane=0;lane<3;lane++) {
    const y = -.65+lane*.45;
    const path = new THREE.CatmullRomCurve3([new THREE.Vector3(-4,y,-1.6+lane*.8),new THREE.Vector3(-2.2,y,.1),new THREE.Vector3(0,y,.2),new THREE.Vector3(2.3,y,.1),new THREE.Vector3(4,y,-1.6+lane*.8)]);
    paths.push(path);
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(path.getPoints(70)), new THREE.LineBasicMaterial({color:0x73c7a8,transparent:true,opacity:.28})); group.add(line);
    for(let p=0;p<5;p++) { const m = new THREE.Mesh(new RoundedBoxGeometry(.11,.11,.11,2,.025),white); group.add(m); particles.push(m); }
  }
  const grid = new THREE.GridHelper(18,24,0x2b4a40,0x162721); grid.position.y=-1.68; scene.add(grid);
  let width=1,height=1;
  function resize(w:number,h:number) { width=w; height=h; renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix(); }
  function renderAt(seconds:number, pointerX=0, pointerY=0, chapter=-1) {
    const t=seconds;
    group.rotation.y=-.25+Math.sin(t*.16)*.12+pointerX*.12;
    group.rotation.x=pointerY*.045;
    group.position.y=Math.sin(t*.8)*.055;
    ribbon.rotation.y=Math.sin(t*.35)*.16;
    const spread=chapter===0?1.6:chapter===1?.9:chapter===2?.45:.25;
    parts.forEach((m,i)=> { m.position.y=-.95+i*.47 + Math.sin(t*.7+i)*.025 + (chapter===1?i*.18:0); });
    satellite.forEach((m,i)=>{
      const a=i/7*Math.PI*2+t*.12;
      const r=2.6+spread;
      m.position.set(Math.cos(a)*r,Math.sin(a*2+t*.3)*.35+.2,Math.sin(a)*2.1);
      m.rotation.set(.1, -a, Math.sin(a)*.15);
      if(chapter===3) { m.position.x=(i-3)*.57; m.position.y=-.1+Math.abs(i-3)*.18; m.position.z=2.2; }
    });
    particles.forEach((m,i)=> { const lane=Math.floor(i/5); const u=((t*.12+i*.2)%1); m.position.copy(paths[lane].getPoint(u)); m.rotation.y=t; });
    if(film) { camera.position.set(6+Math.sin(t*.18)*1.6,4.1+Math.sin(t*.12)*.6,10.5); camera.lookAt(0,.05,0); }
    renderer.render(scene,camera);
  }
  return {resize,renderAt,dispose() {
    const geometries=new Set<THREE.BufferGeometry>(); const materials=new Set<THREE.Material>();
    scene.traverse(o=>{if(o instanceof THREE.Mesh || o instanceof THREE.Line){geometries.add(o.geometry); const ms=Array.isArray(o.material)?o.material:[o.material]; ms.forEach(m=>materials.add(m));}});
    geometries.forEach(g=>g.dispose()); materials.forEach(m=>m.dispose()); mint.dispose(); chrome.dispose(); dark.dispose(); white.dispose(); environment.dispose(); pmrem.dispose(); renderer.dispose();
  }};
}
