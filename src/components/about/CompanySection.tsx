import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CompanySection = () => {
  return (
    <section className="py-20 bg-accent">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-semibold tracking-tight mb-6 text-foreground">Who We Are</h2>
              <p className="text-foreground/80 mb-4">
                Web Woven helps small businesses establish a professional online presence with clear pricing, responsive design and practical functionality.
              </p>
              <p className="text-foreground/80 mb-6">
                We work with you directly, from the initial brief to launch, so your website reflects your business and its goals.
              </p>
              <Link to="/about-web-woven">
                <Button className="bg-primary hover:bg-primary-hover">
                  Learn More About Us
                </Button>
              </Link>
            </div>
            <div className="bg-card rounded-xl overflow-hidden ">
              <img 
                src="/lovable-uploads/2721ffb5-109b-4d80-9419-841f6f5004c4.png" 
                alt="Web Woven Logo" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanySection;