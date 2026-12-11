import { ArrowUpRight, ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./studio.css";

const strands = Array.from({length:36},(_,i)=> {
 const y=55+i*13;
 return {d:`M -90 ${y} C 160 ${y-200} 230 ${y+210} 470 ${310+Math.sin(i*.19)*170} S 810 ${y-120} 1060 ${y+40}`, color:i%9===0?"#f59b60":i%3===0?"#8ef5db":"#00bdae", opacity:.28+(i%5)*.13};
});
export default function HeroSection(){
 return <section className="ww-studio" id="hero-section">
  <div className="ww-stage">
    <svg className="ww-weave" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><radialGradient id="ww-halo"><stop stopColor="#123d3c"/><stop offset="1" stopColor="#071b22"/></radialGradient></defs>
      <rect width="1000" height="620" fill="url(#ww-halo)"/>
      <g fill="none" strokeWidth="1.5">{strands.map((s,i)=><path key={i} d={s.d} stroke={s.color} opacity={s.opacity} style={{animationDelay:(i*24)+"ms"}}/>)}</g>
      <g fill="none" stroke="#89f3db" strokeWidth=".6" opacity=".3">{Array.from({length:19},(_,i)=><ellipse key={i} cx="665" cy="310" rx={30+i*13} ry={18+i*9} transform="rotate(-32 665 310)"/>)}</g>
    </svg>
    <div className="ww-ghost" aria-hidden="true">WOVEN</div>
    <div className="ww-stage-inner">
      <div className="ww-overline"><span/> INDEPENDENT DIGITAL STUDIO <span className="ww-coordinate">WEST MIDLANDS / UK</span></div>
      <h1>Good design.<br/><em>Real business.</em></h1>
      <div className="ww-hero-bottom"><p>Premium websites, without the premium price. Built with care for businesses that have something worth sharing.</p><Link className="ww-round" to="/get-a-quote" aria-label="Explore website packages"><ArrowUpRight size={34}/></Link></div>
    </div>
    <div className="ww-stage-caption"><span>01 — DIGITAL CRAFT</span><span>DESIGN / DEVELOPMENT / LAUNCH</span></div>
  </div>
  <div className="ww-intro">
    <div><span className="ww-kicker">01 / MAKE YOUR MARK</span><h2>Make the web<br/>work for you.</h2></div>
    <div><p>From a first idea to an established business, we create digital experiences that feel right, work beautifully and help customers find you.</p><div className="ww-actions"><Link to="/get-a-quote" className="ww-primary">Explore packages <ArrowRight size={18}/></Link><a href="https://wa.me/447570732244" target="_blank" rel="noopener noreferrer">Talk to us <ArrowUpRight size={16}/></a></div></div>
  </div>
  <div className="ww-launch"><span className="ww-kicker">NEW / BUSINESS LAUNCH</span><div><h3>It starts with an idea.</h3><p>Find your name. Plan your website. Discover what you need to get online.</p></div><Link to="/business-launch" className="ww-launch-link">Start planning <ArrowUpRight size={23}/></Link></div>
  <a href="#selected-work" className="ww-scroll">Explore selected work <ArrowDown size={14}/></a>
 </section>
}