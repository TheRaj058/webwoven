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

  return (
    <section id="selected-work" className="ww-work">
      <div className="ww-work-head"><div><span className="ww-kicker">02 / SELECTED WORK</span><h2>Different businesses.<br/>One standard.</h2></div><p>A selection of digital experiences from our founder's portfolio, built around the needs of each business.</p></div>
      <div className="ww-work-grid">{projects.map((project,i)=>(
        <article key={project.id} className="ww-project">
          <a className="ww-project-image" href={project.url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title}`}>
            <LazyImage src={project.image} alt={project.alt} className="w-full h-full object-cover object-top" fallback="/placeholder.svg" />
            <span className="ww-project-open"><ExternalLink size={21}/></span>
          </a>
          <div className="ww-project-info"><span className="ww-kicker">{String(i+1).padStart(2,'0')} / PROJECT</span><h3>{project.title}</h3><p>{project.description}</p></div>
        </article>
      ))}</div>
    </section>
  );
};
export default ProjectsSection;
