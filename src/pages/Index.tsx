import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import FAQSection from "@/components/home/FAQSection";
import SEOHead from "@/components/seo/SEOHead";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const Index = () => {


  return (
    <div className="min-h-screen bg-background text-foreground">
      <SEOHead 
        title="Affordable Web Design Bilston & Wolverhampton | Web Woven"
        description="Professional small business websites from £149. Web Woven offers responsive web design, e-commerce and bespoke development across the West Midlands and UK."
        keywords="web development Wolverhampton, affordable website design UK, custom website development, small business web design, responsive websites UK, e-commerce development Wolverhampton, SEO-friendly websites, professional web designers West Midlands, local web developers UK, business website creation"
        canonical="https://webwoven.co.uk/"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "name": "Web Woven",
          "url": "https://webwoven.co.uk",
          "logo": "https://webwoven.co.uk/lovable-uploads/a1f0e7a0-926a-4724-80d3-4f73fac77153.png",
          "description": "Affordable web design and development for UK small businesses, based in Bilston, West Midlands",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "4 Ketley Drive",
            "addressLocality": "Bilston",
            "postalCode": "WV14 6AB",
            "addressRegion": "West Midlands",
            "addressCountry": "GB"
          },
          "telephone": "+447570732244",
          "contactPoint": {"@type":"ContactPoint","telephone":"+447570732244","contactType":"sales","url":"https://wa.me/447570732244","availableLanguage":"English"},
          "email": "sharad@sharadrajaryal.com",
          "priceRange": "££",
          "openingHours": "Mo-Fr 09:00-18:00",
          "areaServed": ["Bilston", "Wolverhampton", "West Midlands", "Birmingham", "United Kingdom"],
          "sameAs": ["https://sharadrajaryal.com", "https://www.linkedin.com/in/sharadraj-aryal-91531b167/"]
        }}
      />
      <HeroSection />
      <ProjectsSection />
      <ServicesSection />
      <FAQSection />
      <section className="ww-wrap ww-section"><div className="ww-referral"><div><span className="ww-tag">REFERRAL PROGRAMME</span><h2>Good work travels.</h2><p>Introduce a business to Web Woven and earn 10% on eligible completed projects.</p></div><Link className="ww-outline" to="/refer-and-earn">Explore the programme <ArrowUpRight size={17}/></Link></div></section>
      <section className="ww-wrap ww-section ww-closing"><span className="ww-tag">LET'S BUILD SOMETHING</span><h2>Your business.<br/><em>Its next chapter.</em></h2><p>Tell us what you need. We'll work with you to find the right solution.</p><Link className="ww-primary" to="/contact">Discuss your project <ArrowUpRight size={18}/></Link></section>
    </div>
  );
};
export default Index;
