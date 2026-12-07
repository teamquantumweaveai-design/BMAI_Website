import {useEffect,useRef,useState} from 'react';

/** Original realtime 3D data current; all movement responds to the visitor, not a video recording. */
export default function LivingCurrent({paused=false}:{paused?:boolean}){
 const canvas=useRef<HTMLCanvasElement>(null);
 const [motionEnabled,setMotionEnabled]=useState(()=>typeof window!=='undefined'&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 useEffect(()=>{const preference=window.matchMedia('(prefers-reduced-motion: reduce)');const change=()=>setMotionEnabled(!preference.matches);preference.addEventListener('change',change);return()=>preference.removeEventListener('change',change);},[]);
 useEffect(()=>{
  let disposed=false,frame=0,visible=false,cleanup:(()=>void)|undefined;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');if(!motionEnabled||paused)return;
  import('three').then(THREE=>{
   if(disposed||!canvas.current)return;
   try{
    const element=canvas.current,renderer=new THREE.WebGLRenderer({canvas:element,alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.25));
    const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(40,1,.1,60);camera.position.set(0,0,12);
    const group=new THREE.Group();scene.add(group);
    const material=new THREE.MeshBasicMaterial({color:0x92efc4,transparent:true,opacity:.18});
    const pointMaterial=new THREE.MeshBasicMaterial({color:0xc0ffe0,transparent:true,opacity:.65});
    const paths=[-1,0,1].map(lane=>new THREE.CatmullRomCurve3([
     new THREE.Vector3(-8,-1.7+lane*.15,-1),new THREE.Vector3(-3.5,-.5+lane*.3,0),new THREE.Vector3(.3,-1+lane*.25,1.5),new THREE.Vector3(3.3,.3+lane*.4,0),new THREE.Vector3(5.5,1.2+lane*.2,-1),new THREE.Vector3(8,-.6+lane*.15,0)
    ]));
    const geometries:import('three').BufferGeometry[]=[];
    paths.forEach(path=>{const g=new THREE.TubeGeometry(path,100,.012,5,false);geometries.push(g);group.add(new THREE.Mesh(g,material));});
    const cube=new THREE.BoxGeometry(.035,.035,.035);geometries.push(cube);
    const packets=new THREE.InstancedMesh(cube,pointMaterial,120);group.add(packets);
    const marker=new THREE.Object3D();let px=0,py=0,last=0;
    const resize=()=>{const rect=element.getBoundingClientRect();renderer.setSize(rect.width,rect.height,false);camera.aspect=rect.width/Math.max(1,rect.height);camera.updateProjectionMatrix();};
    const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(element);resize();
    const pointer=(e:PointerEvent)=>{if(e.pointerType==='mouse'){px=(e.clientX/window.innerWidth-.5);py=e.clientY/window.innerHeight-.5;}};
    const tick=(now:number)=>{frame=0;if(!visible||disposed||document.hidden||reduced.matches)return;if(now-last>30){last=now;const t=now/1000;group.rotation.y+=(px*.12-group.rotation.y)*.035;group.rotation.x+=(-py*.08-group.rotation.x)*.035;group.position.y=Math.sin(t*.15)*.08;group.rotation.z=Math.min(window.scrollY/window.innerHeight,.8)*-.08;for(let i=0;i<120;i++){const lane=i%3;marker.position.copy(paths[lane].getPoint((i/40+t*.045)%1));marker.rotation.set(t*.4,i,t*.2);const size=.7+Math.sin(i+t)*.25;marker.scale.setScalar(size);marker.updateMatrix();packets.setMatrixAt(i,marker.matrix);}packets.instanceMatrix.needsUpdate=true;renderer.render(scene,camera);}frame=requestAnimationFrame(tick);};
    const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;cancelAnimationFrame(frame);if(visible)frame=requestAnimationFrame(tick);},{threshold:.02});observer.observe(element);
    const visibility=()=>{cancelAnimationFrame(frame);if(visible&&!document.hidden)frame=requestAnimationFrame(tick);};
    window.addEventListener('pointermove',pointer,{passive:true});document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',visibility);
    cleanup=()=>{cancelAnimationFrame(frame);observer.disconnect();resizeObserver.disconnect();window.removeEventListener('pointermove',pointer);document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',visibility);geometries.forEach(g=>g.dispose());material.dispose();pointMaterial.dispose();packets.dispose();renderer.dispose();};
   }catch{/* The films and artwork remain complete without WebGL. */}
  }).catch(()=>{});
  return()=>{disposed=true;cancelAnimationFrame(frame);cleanup?.();};
 },[paused,motionEnabled]);
 return <canvas ref={canvas} className="living-current" aria-hidden="true"/>;
}
