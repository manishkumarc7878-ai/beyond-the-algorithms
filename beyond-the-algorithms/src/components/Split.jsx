export default function Split({text,chars}){
 return <><span className="sr-only">{text}</span><span aria-hidden="true">{text.split(' ').map((w,i)=>
  <span key={i}><span className="inline-block overflow-hidden align-bottom pb-1">{chars?[...w].map((c,j)=><span key={j} className="char inline-block">{c}</span>):<span className="word inline-block">{w}</span>}</span>{' '}</span>)}</span></>
}
