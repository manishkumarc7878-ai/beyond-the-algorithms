import {motion,useMotionValue,useSpring} from 'framer-motion'
import {SERVICES} from '../data'
import Split from './Split'
function Card({Icon,title,text,wide}){
 const x=useSpring(useMotionValue(0)),y=useSpring(useMotionValue(0))
 const move=e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect();y.set(((e.clientX-r.left)/r.width-.5)*10);x.set(-((e.clientY-r.top)/r.height-.5)*10)}
 return <div className={'reveal '+(wide?'sm:col-span-2':'')}>
  <motion.article style={{rotateX:x,rotateY:y,transformPerspective:900}} onPointerMove={move} onPointerLeave={()=>{x.set(0);y.set(0)}} className="group glass h-full rounded-3xl p-8 hover:border-violet/60 transition-colors">
   <Icon aria-hidden="true" size={36} strokeWidth={1.3} className="text-violet transition-transform group-hover:scale-125 group-hover:-rotate-6"/>
   <h3 className="mt-10 font-display text-2xl">{title}</h3><p className="mt-3 text-white/65">{text}</p>
  </motion.article></div>
}
export default function Services(){
 return <section id="services" className="section bg-deep/70"><div className="wrap grid gap-10 md:grid-cols-3">
  <div><h2 data-words className="h2 md:sticky md:top-32"><Split text="What we do"/></h2></div>
  <div className="grid gap-5 sm:grid-cols-2 md:col-span-2">{SERVICES.map(([I,t,d],i)=><Card key={t} Icon={I} title={t} text={d} wide={i===4}/>)}</div>
 </div></section>
}
