import {Mail,AtSign} from 'lucide-react'
import Split from './Split'
import {STEPS,EMAIL,INSTAGRAM,NAV} from '../data'
export function About(){
 return <section id="about" className="section"><div className="portal wrap grid items-center gap-16 md:grid-cols-2">
  <div><h2 data-words className="h2"><Split text="Creativity Meets Strategy."/></h2>
   <p className="blur-in mt-6 text-lg text-white/70">Beyond the Algorithms starts with people. We pair creative thinking with content strategy, so every idea has a job to do.</p>
   <p className="blur-in mt-4 text-lg text-white/70">Brand storytelling gives your business a voice. Audience psychology tells us how to make it matter to the people listening.</p></div>
  <div className="relative h-80" aria-hidden="true">
   <div className="orb absolute inset-0 m-auto h-44 w-44 rounded-full"/>
   {[['Story','left-0 top-6',1],['Strategy','right-0 top-20',2],['Psychology','left-6 bottom-6',1.5],['Craft','right-10 bottom-0',.6]].map(([t,p,s])=><div key={t} data-speed={s} className={'glass absolute rounded-2xl px-6 py-4 font-display hover:border-violet '+p}>{t}</div>)}
  </div></div></section>
}
export function Process(){
 return <section id="process" className="min-h-svh flex items-center py-24 bg-deep/70"><div className="wrap w-full max-w-3xl">
  <h2 data-words className="h2"><Split text="How we work"/></h2>
  <div className="timeline relative mt-8"><div className="absolute left-0 top-0 h-full w-px bg-white/15"/><div className="timeline-fill absolute left-0 top-0 h-full w-0.5 bg-violet"/>
   <ol className="space-y-6 md:space-y-10 pl-8">{STEPS.map(([t,d],i)=><li key={t} className="step"><h3 className="font-display text-2xl md:text-3xl">0{i+1} — {t}</h3><p className="mt-2 text-white/65">{d}</p></li>)}</ol>
  </div></div></section>
}
export function Contact(){
 return <footer id="contact" className="section pb-8 bg-[radial-gradient(ellipse_at_50%_0,#3b1680,transparent_65%)] overflow-hidden"><div className="finale wrap text-center">
  <h2 className="glow font-display font-extrabold text-4xl md:text-7xl">READY TO GO BEYOND?</h2>
  <p className="blur-in mt-5 text-lg text-white/70">Let’s create something worth remembering.</p>
  <a className="cta primary mt-9" href={`mailto:${EMAIL}?subject=Project%20enquiry`}>Start a conversation</a>
  <div className="cta mt-8 flex flex-wrap justify-center gap-6">
   <a className="flex gap-2" href={`mailto:${EMAIL}`}><Mail aria-hidden="true"/>{EMAIL}</a>
   <a className="flex gap-2" aria-label="Instagram: manish26_04" href={INSTAGRAM} target="_blank" rel="noreferrer"><AtSign aria-hidden="true"/>@manish26_04</a>
  </div>
  <nav aria-label="Footer" className="mt-20 flex flex-wrap justify-center gap-6 border-t border-white/10 pt-8 capitalize text-white/60">{['top',...NAV].map(n=><a key={n} href={'#'+n}>{n}</a>)}</nav>
  <p className="mt-6 text-sm text-white/40">© {new Date().getFullYear()} Beyond the Algorithms</p>
 </div></footer>
}
