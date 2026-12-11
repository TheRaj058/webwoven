import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "react-router-dom";

const chapters = [
 {title:"Design",copy:"A distinctive identity that feels like your business.",shape:0},
 {title:"Develop",copy:"Thoughtful engineering behind every interaction.",shape:1},
 {title:"Deliver",copy:"A complete website, ready for the real world.",shape:2}
];

function WovenArtwork({chapter}:{chapter:number}){
 const canvas=useRef<HTMLCanvasElement>(null);
 const phase=useRef(0);
 const desired=useRef(chapter);
 useEffect(()=>{desired.current=chapter},[chapter]);
 useEffect(()=>{
  const el=canvas.current;if(!el)return;
  const ctx=el.getContext("2d");if(!ctx)return;
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)");
  let width=1,height=1,frame=0,visible=true,clock=0,last=0,dirty=true;
  let pointer={x:0,y:0},eased={x:0,y:0};
  const resize=()=>{const b=el.getBoundingClientRect();width=b.width;height=b.height;const dpr=Math.min(window.devicePixelRatio||1,2);el.width=Math.round(width*dpr);el.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);dirty=true;};
  const observer=new ResizeObserver(resize);observer.observe(el);resize();
  const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;dirty=true;});intersection.observe(el);
  const move=(e:PointerEvent)=>{const b=el.getBoundingClientRect();pointer={x:(e.clientX-b.left)/b.width-.5,y:(e.clientY-b.top)/b.height-.5}};
  const leave=()=>{pointer={x:0,y:0}};
  el.addEventListener("pointermove",move);el.addEventListener("pointerleave",leave);
  const draw=(now:number)=>{
   frame=requestAnimationFrame(draw);
   const dt=Math.min((now-last)/1000||0,.05);last=now;
   if(!visible||document.hidden)return;
   const target=desired.current;
   if(reduced.matches&&!dirty&&phase.current===target)return;
   phase.current=reduced.matches?target:phase.current+(target-phase.current)*Math.min(1,dt*3.8);
   if(Math.abs(phase.current-target)<.002)phase.current=target;
   if(!reduced.matches){clock+=dt;eased.x+=(pointer.x-eased.x)*.045;eased.y+=(pointer.y-eased.y)*.045;}
   const t=reduced.matches?0:clock, p=phase.current;
   ctx.clearRect(0,0,width,height);
   const scale=Math.min(width/560,height/510),cx=width*.5,cy=height*.49;
   ctx.save();ctx.translate(cx,cy);ctx.scale(scale,scale);
   const halo=ctx.createRadialGradient(0,0,15,0,0,245);halo.addColorStop(0,"rgba(0,191,166,.085)");halo.addColorStop(1,"rgba(0,191,166,0)");ctx.fillStyle=halo;ctx.fillRect(-280,-255,560,510);
   const yaw=.38+Math.sin(t*.22)*.17+eased.x*.55,pitch=-.28+eased.y*.4;
   const project=(x:number,y:number,z:number)=>{
    const xx=x*Math.cos(yaw)+z*Math.sin(yaw),zz=z*Math.cos(yaw)-x*Math.sin(yaw);
    const yy=y*Math.cos(pitch)-zz*Math.sin(pitch),depth=y*Math.sin(pitch)+zz*Math.cos(pitch);
    const k=660/(660+depth);return {x:xx*k,y:yy*k,z:depth};
   };
   type Segment={a:{x:number,y:number,z:number},b:{x:number,y:number,z:number},depth:number,thread:number};
   const segments:Segment[]=[];
   const count=52,steps=94;
   for(let j=0;j<count;j++){
    const u=j/(count-1),offset=(u-.5)*118;
    let prev:{x:number,y:number,z:number}|null=null;
    for(let i=0;i<=steps;i++){
     const v=i/steps,a=v*Math.PI*2;
     // Each continuous filament traces a twisted ribbon around a sculptural loop.
     const twist=a*1.5+t*.12+p*.85;
     const radius=137+offset*Math.cos(twist)+p*6*Math.sin(a*3);
     const x=(radius*Math.cos(a))*(1+p*.045);
     const y=radius*Math.sin(a)*(.86+p*.055);
     const z=offset*Math.sin(twist)+24*Math.sin(a*2+t*.18+p);
     const point=project(x,y,z);
     if(prev)segments.push({a:prev,b:point,depth:(prev.z+point.z)/2,thread:j});
     prev=point;
    }
   }
   segments.sort((a,b)=>b.depth-a.depth);
   ctx.lineCap="round";
   for(const s of segments){
    const light=Math.max(.18,Math.min(1,.62-s.depth/310));
    const gold=s.thread>45;
    const hue=gold?31:169+Math.sin(s.thread*.17)*8;
    ctx.strokeStyle="hsla("+hue+", "+(gold?83:60)+"%, "+(gold?57:48+light*20)+"%, "+(.22+light*.65)+")";
    ctx.lineWidth=.7+light*.75;
    ctx.beginPath();ctx.moveTo(s.a.x,s.a.y);ctx.lineTo(s.b.x,s.b.y);ctx.stroke();
   }
   ctx.restore();dirty=false;
  };
  frame=requestAnimationFrame(draw);
  return()=>{cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();el.removeEventListener("pointermove",move);el.removeEventListener("pointerleave",leave);};
 },[]);
 return <canvas ref={canvas} className="ww-sculpture" aria-hidden="true"/>;
}
export default function HeroSection(){
 const [chapter,setChapter]=useState(0);
 return <section className="ww-home-hero ww-craft-hero" id="hero-section"><div className="ww-orbit" aria-hidden="true"/><div className="ww-wrap"><div className="ww-craft-grid"><div className="ww-hero-copy"><p className="ww-tag"><i/> INDEPENDENT DIGITAL STUDIO · UK</p><h1>Good design.<br/><em>Real business.</em></h1><p className="ww-lead">Beautiful websites, built around your business. From your first idea to a digital experience you can be proud of.</p><div className="ww-actions"><Link className="ww-primary" to="/get-a-quote">Explore packages <ArrowRight size={18}/></Link><a className="ww-outline" href="https://wa.me/447570732244" target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/> Let's talk</a></div><p className="ww-price-note">From £149 <span/> One-off development fee <span/> Pay after approval</p></div><div className="ww-artwork"><div className="ww-art-word" aria-hidden="true">woven.</div><WovenArtwork chapter={chapter}/><div className="ww-art-caption"><span className="ww-tag">THE ART OF BUILDING</span><span className="ww-tag">0{chapter+1} / 03</span></div><div className="ww-art-controls"><div role="group" aria-label="Explore our approach">{chapters.map((c,i)=><button key={c.title} aria-pressed={chapter===i} onClick={()=>setChapter(i)}>{c.title}</button>)}</div><p aria-live="polite">{chapters[chapter].copy}</p></div></div></div><Link className="ww-launch-banner" to="/business-launch"><div><span className="ww-tag">BUSINESS LAUNCH ASSISTANT</span><h2>Starting something new?</h2><p>Find a name, plan your website and discover what you need to get online.</p></div><span className="ww-banner-link">Create your plan <ArrowUpRight size={21}/></span></Link></div></section>
}