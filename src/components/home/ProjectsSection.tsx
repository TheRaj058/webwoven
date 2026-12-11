import { ExternalLink } from "lucide-react";
import LazyImage from "@/components/ui/lazy-image";

const ProjectsSection = () => {
  const projects = [
    {
      id: 1,
      title: "Authentic Bite",
      description: "A ready-to-eat meals online platform featuring intuitive ordering, secure payments, and responsive design for seamless mobile experience.",
      image: "/lovable-uploads/0561f373-d560-4b89-93e9-52eda0a2d33b.png",
      url: "https://www.authenticbite.shop/",
      alt: "Web development project – Authentic Bite website ready-to-eat meals platform"
    },
    {
      id: 2,
      title: "AJ Detailing",
      description: "A car detailing and protection services website with booking system, service showcase, and mobile-optimized design for local customers.",
      image: "/lovable-uploads/6deea71f-df36-4882-89d9-e3dcfaba772a.png", 
      url: "https://www.ajdetailingg.com/",
      alt: "Web development project – AJ Detailing car detailing services website"
    },
    ...[
      ["Pack Your Joy", "Travel comparison platform for flights, hotels and car hire.", "pack-your-joy", "https://packyourjoy.com"],
      ["Authentic Hub", "Services marketplace connecting households with tradespeople.", "authentic-hub", "https://authentichub.co.uk"],
      ["Adil Food Safety", "Website for a food safety training and consultancy business.", "adil-food-safety", "https://www.adilfoodsafety.co.uk"],
      ["Khalsa Crypto", "Brand website for a blockchain token project.", "khalsa-crypto", "https://khalsacrypto.com"]
    ].map(([title, description, slug, url], index) => ({
      id: index + 3, title, description, image: "https://sharadrajaryal.com/work/" + slug + ".webp", url, alt: title + " website project"
    }))
  ];

  return <section id="selected-work" className="ww-wrap ww-section"><div className="ww-section-head"><div><span className="ww-tag">01 / SELECTED WORK</span><h2>Built for real businesses.</h2></div><p>Explore selected projects from our founder's portfolio, from online shops to service websites and digital platforms.</p></div><div className="ww-project-grid">{projects.map((p,i)=><article className="ww-project" key={p.id}><a href={p.url} target="_blank" rel="noopener noreferrer" className="ww-project-image" aria-label={`Visit ${p.title}`}><LazyImage src={p.image} alt={p.alt} className="w-full h-full object-cover object-top" fallback="/placeholder.svg"/><span><ExternalLink size={20}/></span></a><div className="ww-project-info"><span className="ww-tag">{String(i+1).padStart(2,'0')} / PROJECT</span><h3>{p.title}</h3><p>{p.description}</p></div></article>)}</div></section>;
};
export default ProjectsSection;
