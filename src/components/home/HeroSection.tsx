import { ArrowRight, MessageCircle, Globe, Layers, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const HeroSection = () => (
  <section id="hero-section" className="relative isolate overflow-hidden pt-36 pb-16 lg:pt-44 lg:pb-24">
    <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      <div>
        <p className="text-xs uppercase tracking-[.2em] font-semibold text-muted-foreground mb-6 flex items-center gap-3"><span className="w-8 h-px bg-primary"/> Independent digital studio · UK</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08]">Premium websites.<br/>Without the <span className="text-foreground underline decoration-primary decoration-4 underline-offset-8">premium price.</span></h1>
        <p className="mt-7 max-w-lg text-lg leading-relaxed text-muted-foreground">Affordable, professionally designed websites that help small businesses stand out, earn trust and turn visitors into customers.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link to="/get-a-quote" className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-6 py-4 font-semibold hover:opacity-90">View Website Packages <ArrowRight size={19}/></Link>
          <a href="https://wa.me/447570732244?text=Hi%20Web%20Woven%2C%20I%27d%20like%20to%20discuss%20a%20website%20for%20my%20business." target="_blank" rel="noopener noreferrer" className="inline-flex gap-2 items-center rounded-full border bg-card px-6 py-4 font-semibold hover:bg-muted"><MessageCircle size={18}/> Chat on WhatsApp</a>
        </div>
      </div>
      <div className="relative rounded-3xl border border-border bg-card shadow-xl p-6 sm:p-9">
        <div aria-hidden="true" className="absolute inset-x-8 top-0 h-1 rounded-full bg-gradient-to-r from-primary to-secondary"/>
        <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold">Introducing · Business Launch</p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-5">From your first idea to your first website.</h2>
        <p className="mt-4 text-muted-foreground leading-relaxed">Not sure where to start? Explore a practical plan for getting your business online.</p>
        <div className="mt-7 divide-y border-y">{[{Icon:Globe,label:"Your name & domain",sub:"Explore brand and domain concepts"},{Icon:Layers,label:"Your website",sub:"Identify the right type of website"},{Icon:Mail,label:"Your digital essentials",sub:"Plan hosting and professional email"}].map(({Icon,label,sub})=><div className="flex gap-4 items-center py-4" key={label}><div className="rounded-xl bg-primary/10 p-3"><Icon size={21}/></div><div><p className="font-semibold">{label}</p><p className="text-sm text-muted-foreground">{sub}</p></div></div>)}</div>
        <Link to="/business-launch" className="mt-6 flex items-center justify-between rounded-xl bg-primary/10 px-4 py-4 font-semibold hover:bg-primary/20">Plan your business <ArrowRight size={20}/></Link>
        <p className="mt-3 text-xs text-muted-foreground">Free planning preview · Live domain checks coming later.</p>
      </div>
    </div>
  </section>
);
export default HeroSection;
