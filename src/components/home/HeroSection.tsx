import { useState } from "react";
import { ArrowRight, ArrowUpRight, MessageCircle, Check, Globe, ShoppingBag, CalendarDays, LayoutGrid } from "lucide-react";
import { Link } from "react-router-dom";

const options=[
 {name:"Business website",icon:Globe,headline:"Make a brilliant first impression.",description:"A professional home for your business, designed to turn interest into enquiries.",features:["Custom design","Mobile-friendly","Enquiry forms"],plan:"Starter",price:"£149",path:"/get-a-quote",style:"business"},
 {name:"Online store",icon:ShoppingBag,headline:"Turn browsers into buyers.",description:"Give your products a beautifully designed storefront and a straightforward buying journey.",features:["Product catalogue","Checkout planning","Mobile shopping"],plan:"Premium",price:"£499+",path:"/get-a-quote",style:"store"},
 {name:"Booking website",icon:CalendarDays,headline:"Make it easier to book you.",description:"A clear, professional website with a booking journey tailored to your services.",features:["Service pages","Booking integration","Customer enquiries"],plan:"Bespoke",price:"Let's talk",path:"/contact",style:"booking"},
 {name:"Custom platform",icon:LayoutGrid,headline:"Build the way you work.",description:"A tailored digital solution for processes that don't fit an off-the-shelf website.",features:["Custom workflows","API integrations","Scalable architecture"],plan:"Bespoke",price:"Let's talk",path:"/contact",style:"platform"}
];
export default function HeroSection(){
 const [selected,setSelected]=useState(0);
 const item=options[selected];const Icon=item.icon;
 return <section className="ww-home-hero ww-brief-hero" id="hero-section"><div className="ww-orbit" aria-hidden="true"/><div className="ww-wrap">
 <div className="ww-brief-intro"><p className="ww-tag"><i/> INDEPENDENT DIGITAL STUDIO · UK</p><h1>Better websites.<br/><em>Better business.</em></h1><p className="ww-lead">From your first website to your next big idea. We design and develop digital experiences that make your business easier to find, trust and choose.</p><div className="ww-actions"><Link className="ww-primary" to="/get-a-quote">Explore our packages <ArrowRight size={18}/></Link><a className="ww-outline" href="https://wa.me/447570732244" target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/> Let's talk</a></div></div>
 <div className="ww-brief-tool"><div className="ww-brief-toolbar"><div><span className="ww-tag">YOUR NEXT PROJECT</span><h2>What would you like to build?</h2></div><span className="ww-brief-step">01 — Explore</span></div>
 <div className="ww-brief-options" role="group" aria-label="Choose the type of website">{options.map((o,i)=><button key={o.name} aria-pressed={selected===i} onClick={()=>setSelected(i)}><o.icon size={19}/><span>{o.name}</span><ArrowUpRight size={14}/></button>)}</div>
 <div className="ww-brief-result" aria-live="polite"><div className="ww-brief-copy" key={item.name}><div className="ww-brief-icon"><Icon size={25}/></div><h3>{item.headline}</h3><p>{item.description}</p><ul>{item.features.map(feature=><li key={feature}><Check size={15}/>{feature}</li>)}</ul></div><div className="ww-brief-price"><span className="ww-tag">{item.plan.toUpperCase()} PACKAGE</span><strong>{item.price}</strong><p>{item.plan==="Bespoke"?"Tailored quotation based on your requirements.":"Development from the amount shown. Hosting and domain separate."}</p><Link className="ww-primary" to={item.path}>{item.plan==="Bespoke"?"Discuss your project":"View package details"} <ArrowRight size={16}/></Link></div></div></div>
 <div className="ww-brief-foot"><span>Clear pricing. Direct communication. Pay after completion and approval.</span><Link to="/business-launch">Starting a new business? <span>Plan your launch <ArrowUpRight size={15}/></span></Link></div>
 </div></section>
}