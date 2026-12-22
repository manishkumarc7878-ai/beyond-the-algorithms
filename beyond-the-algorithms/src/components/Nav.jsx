import {useState} from 'react'
import {Menu,X} from 'lucide-react'
import {AnimatePresence,motion} from 'framer-motion'
import {NAV} from '../data'
export default function Nav(){
 const [open,setOpen]=useState(false)
 const links=NAV.map(n=><a key={n} href={'#'+n} onClick={()=>setOpen(false)} className="capitalize text-white/75 hover:text-white">{n}</a>)
 return <header className="fixed inset-x-0 top-0 z-50 p-3"><nav aria-label="Main" className="wrap glass rounded-2xl py-3">
  <div className="flex items-center justify-between">
   <a href="#top" className="font-display font-semibold">Beyond the Algorithms</a>
   <div className="hidden md:flex gap-7 text-sm">{links}</div>
   <button className="md:hidden p-1" onClick={()=>setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
  </div>
  <AnimatePresence>{open&&<motion.div initial={{height:0}} animate={{height:'auto'}} exit={{height:0}} className="md:hidden overflow-hidden"><div className="flex flex-col gap-4 pt-5 pb-2">{links}</div></motion.div>}</AnimatePresence>
 </nav></header>
}
