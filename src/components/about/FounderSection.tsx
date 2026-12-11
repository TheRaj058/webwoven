import { Button } from "@/components/ui/button";

const FounderSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="bg-card rounded-xl overflow-hidden ">
              <img 
                src="/lovable-uploads/0b45e1c2-a75d-46f8-9557-5d5db751e837.png" 
                alt="Sharad Raj Aryal, founder of Web Woven" 
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-semibold tracking-tight mb-6 text-foreground">Meet Our Founder</h2>
              <h3 className="text-xl font-semibold mb-2 text-foreground">Sharad Raj Aryal</h3>
              <p className="text-foreground/80 mb-6">
                Sharad is a web designer and developer with experience building business websites, online stores and digital platforms. He founded Web Woven to make professional websites more accessible.
              </p>
              <a
                href="https://www.linkedin.com/in/sharadraj-aryal-91531b167/"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="hover:bg-primary hover:text-foreground">
                  Connect on LinkedIn
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FounderSection;