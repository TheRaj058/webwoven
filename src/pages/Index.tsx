import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import TestimonialCarousel from "@/components/home/TestimonialCarousel";
import ProjectsSection from "@/components/home/ProjectsSection";
import FAQSection from "@/components/home/FAQSection";
import SEOHead from "@/components/seo/SEOHead";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { DollarSign, Target, Briefcase, ArrowRight } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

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
      <ServicesSection />
      <TestimonialCarousel />
      
      {/* Refer & Earn Promo Section */}
      <section className="py-20 bg-card/50 backdrop-blur-sm relative overflow-hidden border-y border-border/50">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-secondary/5" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-primary">
              💸 Want to Earn Money by Referring Clients?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Know someone who needs a website? Refer them to us and earn 10% of what we make if they become our client. 
              <span className="font-semibold text-primary"> Simple, transparent, and rewarding.</span>
            </p>
            
            {/* Feature highlights */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="flex flex-col items-center p-4">
                <Briefcase className="h-12 w-12 text-primary mb-3" />
                <h3 className="font-semibold text-lg mb-2">Professional Network</h3>
                <p className="text-muted-foreground text-sm">Leverage your business connections</p>
              </div>
              <div className="flex flex-col items-center p-4">
                <DollarSign className="h-12 w-12 text-secondary mb-3" />
                <h3 className="font-semibold text-lg mb-2">10% Commission</h3>
                <p className="text-muted-foreground text-sm">Earn from every successful referral</p>
              </div>
              <div className="flex flex-col items-center p-4">
                <Target className="h-12 w-12 text-primary mb-3" />
                <h3 className="font-semibold text-lg mb-2 text-foreground">Easy Process</h3>
                <p className="text-muted-foreground text-sm">Simple form, quick approval</p>
              </div>
            </div>
            
            <Button 
              size="lg"
              onClick={() => navigate('/refer-and-earn')}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              🔗 Refer Now & Start Earning!
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
      
      <ProjectsSection />
      <FAQSection />
      
      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-5" />
        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Ready to Build Your Website?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Tell us what you need. Message us directly to discuss the right website for your business.
            </p>
            <Button 
              size="lg"
              onClick={() => window.open("https://wa.me/447570732244?text=Hi%20Web%20Woven%2C%20I%27d%20like%20to%20discuss%20a%20website%20for%20my%20business.", "_blank", "noopener,noreferrer")}
              className="bg-primary hover:bg-primary-hover text-white px-8 py-6 text-lg animate-[pulse_3s_ease-in-out_infinite]"
            >
              Discuss your website on WhatsApp
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;