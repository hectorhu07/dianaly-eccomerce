import React,{useEffect,useRef,useState} from 'react';
import {brands} from './brands.js';

export default function BrandCarousel(){
 const track=useRef(null),[visible,setVisible]=useState(4),[index,setIndex]=useState(0),[paused,setPaused]=useState(false);
 const last=Math.max(0,brands.length-visible);
 useEffect(()=>{const resize=()=>setVisible(innerWidth<600?2:innerWidth<1000?3:4);resize();window.addEventListener('resize',resize);return()=>window.removeEventListener('resize',resize)},[]);
 const go=next=>{const el=track.current;if(!el)return;const target=next>last?0:next<0?last:next;el.scrollTo({left:target*(el.clientWidth/visible),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})};
 const step=delta=>{const el=track.current;if(el)go(Math.round(el.scrollLeft/(el.clientWidth/visible))+delta)};
 useEffect(()=>{setIndex(0);track.current?.scrollTo({left:0,behavior:'instant'})},[visible]);
 useEffect(()=>{if(paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timer=setInterval(()=>{if(!document.hidden)step(1)},5000);return()=>clearInterval(timer)},[paused,index,visible]);
 return <section className="partner-brands" aria-labelledby="partner-brands-title" aria-roledescription="carrusel" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setPaused(false)}}>
  <div className="brand-carousel-inner"><div className="brand-carousel-heading"><div><span className="eyebrow">TU BEAUTY COLLECTIVE</span><h2 id="partner-brands-title">Marcas con las que trabajamos.</h2></div><div className="brand-carousel-aside"><p>Esas que conoces. Y las que te van a enamorar.</p></div></div>
   <div id="brand-carousel-track" className="brand-carousel-track" ref={track} style={{'--visible-brands':visible}} tabIndex={0} aria-label="Logotipos de nuestras marcas; usa las flechas para recorrerlos" onScroll={e=>setIndex(Math.min(last,Math.max(0,Math.round(e.currentTarget.scrollLeft/(e.currentTarget.clientWidth/visible)))))} onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}}}>
    {brands.map((b,i)=><figure className={'partner-brand '+b.id} key={b.id} role="group" aria-roledescription="diapositiva" aria-label={`${i+1} de ${brands.length}: ${b.name}`}><img src={b.logo} alt={b.name} loading="lazy" width="190" height="110"/></figure>)}
   </div><div className="brand-carousel-pagination" aria-label="Posiciones del carrusel">{Array.from({length:last+1},(_,i)=><button key={i} className={i===index?'current':''} aria-label={`Mostrar grupo de marcas ${i+1}`} aria-current={i===index?'true':undefined} onClick={()=>go(i)}/>)}</div>
  </div>
 </section>
}
