import { useState } from "react";
import { ArrowRight, ArrowUpRight, MessageCircle, Plus, Minus } from "lucide-react";
import { Link } from "react-router-dom";

const chapters=[
 {label:"Make it yours",heading:"Identity, not a template.",copy:"A website that reflects what makes your business different.",mark:"Aa",kind:"identity"},
 {label:"Make it work",heading:"Built for real people.",copy:"Every interaction has a purpose, from the first visit to the next enquiry.",mark:"",kind:"experience"},
 {label:"Make it grow",heading:"Ready for what comes next.",copy:"A strong digital foundation that can evolve alongside your business.",mark:"",kind:"growth"}
];

export default function HeroSection(){
 const [active,setActive]=useState(0);
 return <section className="ww-home-hero ww-editorial-hero" id="hero-section">
 <div className="ww-wrap">
  <div className="ww-ed-top"><p className="ww-tag"><i/> WEB DESIGN &amp; DEVELOPMENT STUDIO</p><span className="ww-tag ww-ed-location">WEST MIDLANDS · UNITED KINGDOM</span></div>
  <div className="ww-ed-main"><div className="ww-ed-heading"><h1>The internet is<br className="ww-desktop-break"/> your <em>shop window.</em></h1><p>Make it worth looking through.</p></div><div className="ww-ed-aside"><p>We build thoughtful, distinctive websites for ambitious small businesses. From the first conversation to launch, we make the complicated parts simple.</p><Link to="/get-a-quote" className="ww-primary">Let's build your website <ArrowUpRight size={18}/></Link><a href="https://wa.me/447570732244" target="_blank" rel="noopener noreferrer" className="ww-ed-chat"><MessageCircle size={16}/> Talk to us on WhatsApp</a></div></div>
  <div className="ww-ed-canvas"><div className="ww-ed-art" aria-hidden="true">
  <svg viewBox="0 0 900 360" preserveAspectRatio="xMidYMid slice" className="ww-ed-svg"><defs><linearGradient id="ww-plane" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#164e43"/><stop offset="1" stopColor="#0b211d"/></linearGradient><linearGradient id="ww-edge" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#9fffe6"/><stop offset="1" stopColor="#126658"/></linearGradient><pattern id="ww-grid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#ffffff" strokeOpacity=".055"/></pattern></defs><rect width="900" height="360" fill="#202b28"/><rect width="900" height="360" fill="url(#ww-grid)"/><g className={"ww-ed-diagram "+chapters[active].kind}>
  <g className="ww-ed-plane plane-back"><path d="M255 85L590 35 760 160 425 215Z" fill="#18332c" stroke="#49796a"/><path d="M255 85V100L425 230 760 175V160" fill="#101f1b" stroke="#49796a"/><path d="M290 98L587 54 725 158 429 203Z" fill="none" stroke="#00bfa6" strokeOpacity=".45"/></g>
  <g className="ww-ed-plane plane-mid"><path d="M208 145L543 95 713 220 378 275Z" fill="url(#ww-plane)" stroke="url(#ww-edge)"/><path d="M208 145V160L378 290 713 235V220" fill="#112c25" stroke="#398573"/><path d="M255 151L533 109 667 210 389 253Z" fill="none" stroke="#74cfb3" strokeOpacity=".5"/><path d="M285 167L560 126M310 187L585 146M335 207L610 166M360 227L635 186" stroke="#74cfb3" strokeOpacity=".32"/></g>
  <g className="ww-ed-plane plane-front"><path d="M160 205L495 155 665 280 330 335Z" fill="#17473b" stroke="url(#ww-edge)"/><path d="M160 205V220L330 350 665 295V280" fill="#0b2921" stroke="#398573"/><path d="M199 210L488 167 626 270 337 315Z" fill="#12392e" stroke="#2d8a72"/><path d="M227 228L407 201M247 243L378 223M269 259L356 246" stroke="#9ad7c3" strokeWidth="3" strokeLinecap="round"/><path d="M435 218L488 210 553 258 500 266Z" fill="#ff9f43" fillOpacity=".85"/></g>
  <path className="ww-ed-connection" d="M92 136H155L245 166M722 70H792V125M729 298H813" fill="none" stroke="#7ccdb2" strokeDasharray="4 7" opacity=".7"/><circle cx="92" cy="136" r="3" fill="#ff9f43"/><circle cx="792" cy="125" r="3" fill="#ff9f43"/><circle cx="813" cy="298" r="3" fill="#ff9f43"/>
  </g></svg>
  <div className="ww-ed-art-index"><span>THE DIGITAL<br/>FOUNDATION</span><span>0{active+1} — 03</span></div>
  </div><div className="ww-ed-steps"><p className="ww-tag">THREE THINGS WE BELIEVE IN</p>{chapters.map((c,i)=><div key={c.label} className={"ww-ed-step "+(active===i?"active":"")}><button type="button" aria-expanded={active===i} onClick={()=>setActive(i)}><span className="ww-ed-number">0{i+1}</span><strong>{c.label}</strong>{active===i?<Minus size={17}/>:<Plus size={17}/>}</button>{active===i&&<div className="ww-ed-detail"><h3>{c.heading}</h3><p>{c.copy}</p></div>}</div>)}</div></div>
 <div className="ww-ed-bottom"><span>From £149 <i/> Clear, one-off development fees <i/> Pay after approval</span><Link to="/business-launch">Starting from scratch? <b>Plan your business <ArrowRight size={15}/></b></Link></div>
 </div></section>;
}