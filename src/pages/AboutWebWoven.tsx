import SEOHead from "@/components/seo/SEOHead";
const AboutWebWoven = () => {
  return (
    <div className="min-h-screen pt-20 bg-background">
      <SEOHead title="Our Approach to Affordable Web Design | Web Woven" description="Discover how Web Woven makes professional websites accessible through clear pricing, responsive design and direct collaboration with small businesses." canonical="https://webwoven.co.uk/about-web-woven" />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-8 text-[#B3FFF0] animate-fade-down">About Web Woven</h1>
          
          <div className="space-y-8 text-foreground/90">
            <p>
              Web Woven was founded by Sharad Raj Aryal to make professional web design accessible to businesses of all sizes. We focus on practical, attractive websites with clear pricing and direct communication.
            </p>

            <p>
              A professional website need not come with a large agency bill. Our one-off development packages start at £149, with domain and hosting costs paid separately by the customer.
            </p>

            <section className="py-8">
              <h2 className="text-2xl font-bold mb-6 text-[#B3FFF0]">Why Your Business Needs a Website</h2>
              <p className="mb-6">
                In today's digital-first world, having a website is no longer optional—it's essential. A well-designed website acts as a 24/7 storefront, giving your business an online presence that can attract and engage customers around the clock. Here's how a professional website can transform your business:
              </p>
              <ul className="space-y-4 text-left list-disc list-inside">
                <li>Boost Your Credibility: A sleek, modern website instantly makes your business look more professional and trustworthy.</li>
                <li>A central marketing platform: Give customers a place to explore your products and services.</li>
                <li>Reach New Customers: With an online presence, you can tap into customer bases that were previously out of reach.</li>
                <li>Understand Your Customers: By integrating analytics, your website can help you learn more about your audience's preferences and behavior.</li>
              </ul>
            </section>

            <section className="py-8">
              <h2 className="text-2xl font-bold mb-6 text-[#B3FFF0]">What We Offer</h2>
              <p className="mb-6">
                At Web Woven, we specialize in creating websites that are tailored to your unique business needs. Whether you need a simple informational site or a more complex e-commerce platform, we've got you covered. Our services include:
              </p>
              <ul className="space-y-4 text-left list-disc list-inside">
                <li>Custom Web Development: Websites designed to reflect your brand identity and business goals.</li>
                <li>E-commerce Solutions: Sell your products online with secure and user-friendly platforms.</li>
                <li>Mobile Optimization: Ensure your website is designed to work across mobile, tablet and desktop.</li>
                <li>Search Engine Optimization (SEO): Build a stronger foundation for search visibility.</li>
                <li>Ongoing Support: From minor updates to major changes, we're here to help your website evolve as your business grows.</li>
              </ul>
            </section>

            <section className="py-8">
              <h2 className="text-2xl font-bold mb-6 text-[#B3FFF0]">Why Choose Web Woven?</h2>
              <p>
                Our approach is simple: we combine affordability with quality. We know that a professionally built website can be a game-changer for your business, so we've structured our pricing to make it accessible without compromising on excellence. When you work with us, you're not just getting a website—you're getting a partner dedicated to your success.
              </p>
              <p className="mt-4">
                Web Woven is proud to have helped numerous businesses create impactful websites that drive results. With us, you're not just another client—you're part of our story.
              </p>
            </section>

            <p className="text-xl font-semibold text-[#B3FFF0]">
              Ready to build your website? Get in touch for a free consultation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutWebWoven;