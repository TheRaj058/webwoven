import { Paintbrush, Code, Search, LineChart, Globe, Rocket, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Web Design",
    description: "Custom-designed websites that capture your brand's essence and engage your audience. Our responsive and user-friendly designs ensure optimal viewing across all devices.",
    icon: <Paintbrush className="w-8 h-8 text-primary group-hover:text-secondary transition-colors duration-300" />,
    gradient: "from-primary/20 via-secondary/10 to-primary/5",
    alt: "Minimalist web design layout with responsive features",
  },
  {
    title: "Web Development",
    description: "Powerful, scalable web applications built with modern technologies. We create SEO-friendly websites that drive results for businesses in Wolverhampton and beyond.",
    icon: <Code className="w-8 h-8 text-primary group-hover:text-secondary transition-colors duration-300" />,
    gradient: "from-secondary/20 via-primary/10 to-secondary/5",
    alt: "Code editor showcasing advanced development tools",
  },
  {
    title: "SEO Optimization",
    description: "Boost your visibility and reach more customers with our expert SEO services. We improve site structure, content and technical foundations to support search visibility.",
    icon: <Search className="w-8 h-8 text-primary group-hover:text-secondary transition-colors duration-300" />,
    gradient: "from-primary/20 via-secondary/10 to-primary/5",
    alt: "Analytics graph representing SEO growth trends",
  },
  {
    title: "Digital Marketing",
    description: "Strategic digital marketing solutions to grow your online presence. Our team crafts tailored strategies to enhance your brand's visibility.",
    icon: <LineChart className="w-8 h-8 text-primary group-hover:text-secondary transition-colors duration-300" />,
    gradient: "from-secondary/20 via-primary/10 to-secondary/5",
    alt: "Marketing analytics dashboard showcasing growth metrics",
  },
  {
    title: "Global Reach",
    description: "Expand your business globally with our international digital solutions. We help you connect with audiences around the world.",
    icon: <Globe className="w-8 h-8 text-primary group-hover:text-secondary transition-colors duration-300" />,
    gradient: "from-primary/20 via-secondary/10 to-primary/5",
    alt: "World map highlighting global connectivity",
  },
  {
    title: "Fast Deployment",
    description: "Quick and efficient deployment of your digital solutions. We plan the launch and handover around your requirements.",
    icon: <Rocket className="w-8 h-8 text-primary group-hover:text-secondary transition-colors duration-300" />,
    gradient: "from-secondary/20 via-primary/10 to-secondary/5",
    alt: "Rocket launching symbolizing fast deployment",
  },
];

const ServicesSection = () => <section id="services" className="ww-wrap ww-section"><div className="ww-section-head"><div><span className="ww-tag">02 / WHAT WE DO</span><h2>Everything your website needs.</h2></div><p>Practical digital services for businesses in Wolverhampton, Bilston and across the UK.</p></div><div className="ww-service-rows">{services.map((service,i)=><Link to="/services" key={service.title}><span className="ww-tag">0{i+1}</span><div><h3>{service.title}</h3><p>{service.description}</p></div><ArrowRight size={22}/></Link>)}</div></section>;
export default ServicesSection;
