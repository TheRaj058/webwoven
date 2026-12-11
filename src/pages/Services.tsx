import { Check, Code, Paintbrush, Search, Globe, Rocket, LineChart } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SEOHead from "@/components/seo/SEOHead";

const Services = () => {
  const services = [
    {
      title: "Web Design",
      icon: Paintbrush,
      description: "Custom-designed websites that are both beautiful and functional.",
      features: [
        "Responsive Design",
        "Custom Development",
        "UI/UX Design",
        "Performance Optimization",
      ],
    },
    {
      title: "Web Development",
      icon: Code,
      description: "Powerful, scalable web applications built with modern technologies.",
      features: [
        "Full-Stack Development",
        "API Integration",
        "Database Design",
        "Security Implementation",
      ],
    },
    {
      title: "SEO Optimization",
      icon: Search,
      description: "Help search engines understand your website and make it easier for customers to find you.",
      features: [
        "Keyword Research",
        "On-Page SEO",
        "Technical SEO",
        "Performance Tracking",
      ],
    },
    {
      title: "Digital Marketing",
      icon: LineChart,
      description: "Strategic digital marketing solutions to grow your online presence.",
      features: [
        "Social Media Marketing",
        "Content Strategy",
        "Email Campaigns",
        "Analytics & Reporting",
      ],
    },
    {
      title: "Global Reach",
      icon: Globe,
      description: "Expand your business globally with our international digital solutions.",
      features: [
        "Multi-language Support",
        "International SEO",
        "Global Market Analysis",
        "Cultural Adaptation",
      ],
    },
    {
      title: "Fast Deployment",
      icon: Rocket,
      description: "Launch your website with a clear handover and a hosting setup that suits your business.",
      features: [
        "Continuous Integration",
        "Automated Testing",
        "Cloud Deployment",
        "Performance Monitoring",
      ],
    },
  ];

  return (
    <div className="ww-subpage min-h-screen pt-20 bg-background">
      <SEOHead 
        title="Web Design & Development Services | Web Woven"
        description="Explore affordable website design, e-commerce, SEO and bespoke web development in Bilston, Wolverhampton and across the UK. View our website packages."
        keywords="web design services Wolverhampton, full-stack web development UK, SEO services West Midlands, digital marketing agency, responsive web design, e-commerce development, website maintenance UK, custom web applications, API integration services, mobile-friendly website design"
        canonical="https://webwoven.co.uk/services"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "Service",
          "serviceType": "Web Development Services",
          "provider": {
            "@type": "ProfessionalService",
            "name": "Web Woven",
            "url": "https://webwoven.co.uk"
          },
          "areaServed": "United Kingdom",
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Web Development Services",
            "itemListElement": [
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Web Design"}},
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Web Development"}},
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "SEO Optimization"}},
              {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Digital Marketing"}}
            ]
          }
        }}
      />
      <section className="ww-page-hero"><div className="ww-wrap"><span className="ww-tag">OUR SERVICES</span><h1>Services built around your business.</h1><p>Practical digital solutions for small businesses, from a first website to a bespoke online platform.</p></div></section>
      <section className="ww-wrap ww-section"><div className="ww-capability-list">{services.map((service,index)=><article key={service.title} className="ww-capability"><div className="ww-capability-icon"><service.icon size={25}/><span className="ww-tag">0{index+1}</span></div><div><h2>{service.title}</h2><p>{service.description}</p></div><ul>{service.features.map(feature=><li key={feature}><Check size={15}/>{feature}</li>)}</ul><Link to={"/contact?plan="+encodeURIComponent(service.title)} className="ww-capability-link">Discuss this service <span aria-hidden="true">↗</span></Link></article>)}</div></section>
      {/* CTA Section */}
      <section className="py-20 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-10" />
        <div className="container mx-auto px-4 text-center relative">
          <h2 className="text-3xl font-bold mb-6 text-primary ">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-white/90">
            Find the right website package for your goals and budget.
          </p>
          <Button asChild size="lg"><Link to="/get-a-quote">View Website Packages</Link></Button>
        </div>
      </section>
    </div>
  );
};

export default Services;
