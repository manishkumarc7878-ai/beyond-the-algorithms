import {useEffect} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {journey} from './journey'
gsap.registerPlugin(ScrollTrigger)
export default function useJourney(root){
 useEffect(()=>{
  const all=s=>gsap.utils.toArray(s,root.current)
  const anchor=e=>{
   const a=e.target.closest('a[href^="#"]'),el=a&&document.querySelector(a.hash)
   if(!el)return
   e.preventDefault()
   const box=el.parentElement.classList.contains('pin-spacer')?el.parentElement:el
   scrollTo({top:box.getBoundingClientRect().top+scrollY,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})
   history.pushState(null,'',a.hash)
  }
  document.addEventListener('click',anchor)
  const mm=gsap.matchMedia(root)
  mm.add({ok:'(prefers-reduced-motion: no-preference)',tall:'(min-height: 640px)'},({conditions:{ok,tall}})=>{
   if(!ok)return
   const scrub=(trigger,start='top 90%',end='top 35%')=>({trigger,start,end,scrub:1})
   // hero: intro, then pinned zoom-out
   gsap.from('#top .char',{yPercent:110,rotate:8,stagger:.03,duration:.9,ease:'power4.out'})
   gsap.from('.intro',{opacity:0,y:20,filter:'blur(10px)',delay:.5,stagger:.12})
   gsap.timeline({scrollTrigger:{trigger:'#top',start:'top top',end:'+=90%',pin:true,scrub:1}})
    .fromTo('.hero-content',{scale:1,autoAlpha:1},{scale:.72,autoAlpha:0},0)
    .fromTo('.shard',{scale:.4,opacity:.7},{scale:3.5,opacity:0,stagger:.05},0)
   // zoom into about
   gsap.fromTo('.portal',{clipPath:'circle(8% at 50% 30%)',scale:.82},{clipPath:'circle(150% at 50% 30%)',scale:1,ease:'none',scrollTrigger:scrub('#about','top bottom','top 15%')})
   all('[data-words]').forEach(el=>gsap.from(el.querySelectorAll('.word'),{yPercent:110,stagger:.08,scrollTrigger:scrub(el)}))
   all('.blur-in').forEach(el=>gsap.from(el,{opacity:0,filter:'blur(12px)',duration:1,scrollTrigger:{trigger:el,start:'top 85%'}}))
   all('.reveal').forEach((el,i)=>gsap.from(el,{opacity:0,x:i%2?70:-70,duration:.9,scrollTrigger:{trigger:el,start:'top 88%'}}))
   all('[data-speed]').forEach(el=>gsap.fromTo(el,{y:()=>80*el.dataset.speed},{y:()=>-80*el.dataset.speed,rotate:12*el.dataset.speed,ease:'none',scrollTrigger:{...scrub(el.closest('section'),'top bottom','bottom top'),invalidateOnRefresh:true}}))
   // horizontal showcase
   const track=root.current.querySelector('.track')
   const dist=()=>Math.max(0,track.scrollWidth-innerWidth)
   gsap.set('.track-view',{overflow:'visible'})
   const slide=gsap.to(track,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#work',start:'top top',end:()=>'+='+dist(),pin:true,scrub:1,invalidateOnRefresh:true,anticipatePin:1}})
   gsap.fromTo('.ghost-word',{xPercent:-40},{xPercent:10,ease:'none',scrollTrigger:{trigger:'#work',start:'top bottom',end:()=>'+='+(dist()+innerHeight),scrub:1}})
   const moves=[{y:90},{rotate:7},{scale:.7},{rotationY:-35,transformPerspective:900}]
   all('.card').forEach((el,i)=>gsap.from(el,{...moves[i],opacity:.2,scrollTrigger:{trigger:el,containerAnimation:slide,start:'left right',end:'left 55%',scrub:true}}))
   // process: pinned when the screen is tall enough
   const tl=gsap.timeline({scrollTrigger:tall?{trigger:'#process',start:'top top',end:'+=170%',pin:true,scrub:1}:scrub('.timeline','top 80%','bottom 70%')})
   tl.from('.timeline-fill',{scaleY:0,transformOrigin:'top',duration:4,ease:'none'},0)
   all('.step').forEach((el,i)=>tl.from(el,{opacity:.08,x:60,filter:'blur(8px)',duration:.8},i))
   // finale
   gsap.from('.finale',{scale:.5,opacity:0,ease:'none',scrollTrigger:scrub('#contact','top bottom','top 25%')})
   gsap.from('.cta',{y:40,opacity:0,stagger:.15,scrollTrigger:{trigger:'#contact',start:'top 45%'}})
   ScrollTrigger.create({start:0,end:'max',onUpdate:s=>{journey.p=s.progress}})
  })
  document.fonts.ready.then(()=>ScrollTrigger.refresh())
  return()=>{document.removeEventListener('click',anchor);mm.revert()}
 },[])
}
