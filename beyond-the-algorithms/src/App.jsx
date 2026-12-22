import {useRef,useState,lazy,Suspense,Component} from 'react'
import useJourney from './useJourney'
import Split from './components/Split'
import {MotionConfig} from 'framer-motion'
import Nav from './components/Nav'
import Services from './components/Services'
import Work from './components/Work'
import {About,Process,Contact} from './components/Sections'
const Scene=lazy(()=>import('./components/Scene'))
const Fallback=()=><div className="orb absolute right-[-20%] top-[12%] md:right-[8%] md:top-[22%] w-72 md:w-96 aspect-square rounded-full opacity-70"/>
class Safe extends Component{state={bad:false};static getDerivedStateFromError(){return{bad:true}}render(){return this.state.bad?<Fallback/>:this.props.children}}
function canRender3D(){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||(navigator.hardwareConcurrency||4)<4)return false
 try{return !!document.createElement('canvas').getContext('webgl2')}catch{return false}
}
export default function App(){
 const root=useRef(),[three]=useState(canRender3D)
 useJourney(root)
 return <MotionConfig reducedMotion="user"><div ref={root}>
  <Nav/>
  <div className="fixed inset-0 -z-10 pointer-events-none" aria-hidden="true">{three?<Safe><Suspense fallback={<Fallback/>}><Scene/></Suspense></Safe>:<Fallback/>}</div>
  <main>
   <section id="top" className="relative min-h-svh flex items-end md:items-center overflow-hidden">
    {['left-[12%] top-[22%]','right-[18%] top-[65%]','left-[55%] top-[18%]'].map(p=><span key={p} aria-hidden="true" className={'shard glass absolute h-12 w-12 rotate-45 rounded-lg opacity-0 '+p}/>)}
    <div className="hero-content wrap relative w-full pb-16 pt-32 pointer-events-none">
     <h1 className="font-display font-extrabold text-[clamp(1.9rem,7.2vw,5.5rem)] leading-[1.05]">
      {['WE GO BEYOND','THE ALGORITHM.'].map(t=><span key={t} className="block"><Split text={t} chars/></span>)}
     </h1>
     <p className="intro mt-6 max-w-lg text-lg text-white/70">We combine creativity, strategy and audience psychology to help brands build meaningful digital experiences.</p>
     <div className="intro mt-8 flex flex-wrap gap-3 pointer-events-auto">
      <a href="#work" className="primary">Explore Our Work</a><a href="#contact" className="ghost">Let’s Collaborate</a>
     </div>
    </div>
   </section>
   <About/><Services/><Work/><Process/>
  </main>
  <Contact/>
 </div></MotionConfig>
}
