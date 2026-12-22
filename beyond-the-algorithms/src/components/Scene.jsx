import {useRef,useMemo,useEffect} from 'react'
import {Canvas,useFrame,useThree} from '@react-three/fiber'
import {Color,MathUtils} from 'three'
import {journey} from '../journey'
const violet=new Color('#A855F7'),blue=new Color('#3b82f6')
function World({pointer}){
 const group=useRef(),core=useRef(),rings=useRef(),light=useRef(),stars=useRef(),s=useRef(0)
 const {width}=useThree(s=>s.viewport)
 const mobile=width<6
 const dots=useMemo(()=>Float32Array.from({length:1500},()=>(Math.random()-.5)*14),[])
 useFrame(({camera,clock},d)=>{
  const t=clock.elapsedTime,p=pointer.current,k=Math.min(d*2,1)
  s.current=MathUtils.damp(s.current,journey.p,4,d)
  const q=s.current,away=MathUtils.smoothstep(q,0,.18),end=MathUtils.smoothstep(q,.82,1)
  core.current.rotation.y+=d*.18;core.current.rotation.x=Math.sin(t*.3)*.3+q*Math.PI*4
  group.current.position.x=(mobile?.6:width*.23)*Math.cos(q*Math.PI*3)*(1-end)
  group.current.position.z=-4*away+Math.sin(q*Math.PI*5)*away+4*end
  light.current.color.lerpColors(violet,blue,.5-.5*Math.cos(q*Math.PI*4))
  light.current.intensity=60+end*80
  stars.current.position.z=(t*.12+q*14)%7
  stars.current.rotation.z=q*1.5
  camera.position.y=Math.sin(q*Math.PI*2)*.6
  rings.current.children.forEach((r,i)=>{r.rotation.z+=d*(.12+i*.07)})
  group.current.rotation.y+=(p.x*.4-group.current.rotation.y)*k
  group.current.rotation.x+=(p.y*.25-group.current.rotation.x)*k
  camera.position.x+=(p.x*.5+Math.sin(t*.2)*.2-camera.position.x)*k
  camera.lookAt(0,0,0)
 })
 return <>
  <ambientLight intensity={.3}/>
  <pointLight ref={light} position={[4,3,3]} color="#A855F7" intensity={60}/>
  <pointLight position={[-3,-2,2]} color="#7C3AED" intensity={40}/>
  <group ref={group} position-y={mobile?1.3:0} scale={mobile?.65:1}>
   <group ref={core}>
    <mesh><icosahedronGeometry args={[1.35,1]}/><meshStandardMaterial color="#3b1680" metalness={.7} roughness={.25} flatShading/></mesh>
    <mesh scale={1.22}><icosahedronGeometry args={[1.35,1]}/><meshBasicMaterial color="#A855F7" wireframe transparent opacity={.22}/></mesh>
   </group>
   <group ref={rings}>{[[2.1,1.2,.2],[2.5,1.8,-.5],[2.9,.9,.7]].map(([r,x,y])=>
    <mesh key={r} rotation={[x,y,0]}><torusGeometry args={[r,.008,8,160,Math.PI*1.75]}/><meshBasicMaterial color="#c084fc" transparent opacity={.65}/></mesh>)}
   </group>
  </group>
  <points ref={stars}><bufferGeometry><bufferAttribute attach="attributes-position" array={dots} count={500} itemSize={3}/></bufferGeometry><pointsMaterial size={.022} color="#d8b4fe" transparent opacity={.6}/></points>
 </>
}
export default function Scene(){
 const pointer=useRef({x:0,y:0})
 useEffect(()=>{
  const move=e=>{pointer.current={x:e.clientX/innerWidth*2-1,y:e.clientY/innerHeight*2-1}}
  addEventListener('pointermove',move)
  return()=>{removeEventListener('pointermove',move)}
 },[])
 return <div className="h-full"><Canvas dpr={[1,1.5]} camera={{position:[0,0,7],fov:45}}><World pointer={pointer}/></Canvas></div>
}
