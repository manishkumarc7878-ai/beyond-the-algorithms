import {useState} from 'react'
import {AnimatePresence,motion} from 'framer-motion'
import Split from './Split'
const SLIDES=['5 reasons your regulars come back','Reason 1: you remember their order','Save this for your next team huddle']
function Project({title,type,children,className=''}){
 return <figure className={'card shrink-0 w-[82vw] md:w-[34rem] '+className}><div className="relative h-[44svh] min-h-72 overflow-hidden rounded-3xl border border-white/10">{children}</div>
  <figcaption className="mt-4"><h3 className="font-display text-xl">{title}</h3><p className="text-sm text-white/60">Concept project · {type}</p></figcaption></figure>
}
export default function Work(){
 const [i,setI]=useState(0)
 return <section id="work" className="relative min-h-svh flex flex-col justify-center overflow-hidden py-24">
  <span aria-hidden="true" className="ghost-word absolute top-1/3 -z-10 whitespace-nowrap font-display text-[24vw] text-white/[.04]">Ideas in motion</span><div className="wrap w-full">
  <h2 data-words className="h2"><Split text="Ideas Into Experiences."/></h2>
  <p className="reveal mt-4 text-white/60">Self-initiated concepts with placeholder brands, not client work.</p>
  </div><div className="track-view mt-8 overflow-x-auto"><div className="track flex w-max gap-6 px-[7vw]">
   <Project title="Slow Morning Café" type="Instagram post design">
    <div className="grid h-full place-items-center bg-[#e9d5ff] text-deep p-8"><div className="absolute -bottom-24 -right-16 w-72 h-72 rounded-full border-[48px] border-electric"/><p className="relative font-display font-extrabold text-5xl md:text-7xl leading-none">Stay for<br/>a second<br/>cup.</p></div>
   </Project>
   <Project title="Regulars" type="Carousel, tap to swipe">
    <button onClick={()=>setI((i+1)%SLIDES.length)} className="h-full w-full bg-electric p-8 text-left" aria-label="Next slide">
     <AnimatePresence mode="wait"><motion.span key={i} initial={{x:60,opacity:0}} animate={{x:0,opacity:1}} exit={{x:-60,opacity:0}} className="block font-display text-3xl">{SLIDES[i]}</motion.span></AnimatePresence>
     <span className="absolute bottom-6 left-8">{i+1} of {SLIDES.length}</span></button>
   </Project>
   <Project title="Ember & Oak Kitchen" type="Brand identity">
    <div className="flex h-full flex-col bg-[#231018]"><div className="grid flex-1 place-items-center font-display text-4xl text-[#ffb38a]">ember&amp;oak</div><div className="grid h-24 grid-cols-4">{['#ffb38a','#d9573f','#6b2737','#f7ede2'].map(c=><div key={c} style={{background:c}}/>)}</div></div>
   </Project>
   <Project title="Launch Week" type="Campaign mockup">
    <div className="flex h-full items-center justify-center gap-4 bg-[linear-gradient(135deg,#10051F,#4c1d95)]">{['Something’s brewing','3 days to go','We’re open'].map((t,n)=><div key={t} className={'w-[28%] max-w-40 h-64 rounded-[1.6rem] border-4 border-white/20 bg-ink p-3 flex items-end font-display text-sm md:text-xl '+(n===1?'-translate-y-6':'translate-y-4')}>{t}</div>)}</div>
   </Project>
  </div></div></section>
}
