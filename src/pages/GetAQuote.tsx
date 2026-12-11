import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight, MessageCircle } from "lucide-react";
import SEOHead from "@/components/seo/SEOHead";

const plans = [
  { name: "Starter", build: 149, care: "9.99", description: "For local shops, trades and independent businesses.", features: ["Up to 3 pages", "Mobile-friendly design", "Contact form", "Basic on-page SEO", "Google Maps integration"] },
  { name: "Business", build: 299, care: "14.99", description: "For growing businesses that need more room.", features: ["Up to 7 pages", "Custom design", "Content assistance", "On-page SEO", "Analytics integration"] },
  { name: "Premium", build: 499, care: "24.99", description: "For established businesses with more complex needs.", features: ["Up to 15 pages", "Advanced custom design", "E-commerce or booking options", "Integration planning", "Priority support"] },
];

export default function GetAQuote() {
  return (
    <div className="ww-subpage min-h-screen pt-24 bg-background">
      <SEOHead structuredData={{"@context":"https://schema.org","@type":"Service","name":"Website design and development","provider":{"@type":"ProfessionalService","name":"Web Woven","url":"https://webwoven.co.uk/"},"areaServed":"United Kingdom","hasOfferCatalog":{"@type":"OfferCatalog","name":"Website development packages","itemListElement":plans.map(plan=>({"@type":"Offer","name":plan.name,"priceSpecification":{"@type":"PriceSpecification","priceCurrency":"GBP",...(plan.name==="Premium"?{minPrice:plan.build}:{price:plan.build})},"description":"One-off development fee; domain and hosting separate."}))}}} title="Website Design Prices from £149 | Web Woven" description="Compare Web Woven’s £149, £299 and £499+ website packages. One-off development fees, optional maintenance, and separately paid domain and hosting." canonical="https://webwoven.co.uk/get-a-quote" />
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-primary font-semibold mb-3">Simple, transparent pricing</p>
          <h1 className="ww-page-title mb-5">Premium websites. Without the premium price.</h1>
          <p className="text-lg text-muted-foreground">One simple development fee. Pay when your website is complete and approved, before launch or handover.</p>
          <p className="text-sm text-muted-foreground mt-4">Domain and hosting are paid separately by you. Monthly maintenance is entirely optional.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto mt-10">
          {plans.map((plan) => (
            <article key={plan.name} className={`flex flex-col rounded-xl border bg-card p-7 ${plan.name === "Business" ? "border-primary" : "border-border"}`}>
              <h2 className="text-2xl font-bold">{plan.name}</h2>
              <p className="text-sm text-muted-foreground mt-2 min-h-[3rem]">{plan.description}</p>
              <p className="text-5xl font-semibold tracking-tight mt-5">{plan.name === "Premium" && <span className="text-base font-normal">From </span>}£{plan.build}</p>
              <p className="text-sm text-muted-foreground mt-2">One-off development fee. Optional maintenance: £{plan.care}/month.</p>
              <ul className="space-y-3 my-7 flex-1">{plan.features.map(feature => <li key={feature} className="flex gap-2 items-start"><Check className="w-5 h-5 shrink-0 text-primary" />{feature}</li>)}</ul>
              <Button asChild className="w-full"><a href={`https://wa.me/447570732244?text=${encodeURIComponent("Hi Web Woven, I am interested in the " + plan.name + " website package. Could we discuss my business requirements?")}`} target="_blank" rel="noopener noreferrer"><MessageCircle className="mr-2 h-4 w-4" /> Discuss {plan.name}</a></Button>
              <Link className="text-sm text-center text-muted-foreground hover:text-primary mt-3" to={`/contact?plan=${encodeURIComponent(plan.name)}`}>Prefer an enquiry form?</Link>
            </article>
          ))}
        </div>
        <div className="max-w-5xl mx-auto mt-8 text-sm text-muted-foreground space-y-3">
          <p>Domain registration, hosting and any paid third-party services are not included in the development fee and are paid by the customer. We agree the scope, additional costs and applicable taxes before work begins.</p>
          <p>We build your website and share a private preview for approval. The agreed development fee is due on completion, before public launch or handover. Monthly maintenance is optional and separate from hosting; its scope is agreed before you subscribe.</p>
        </div>
        <section className="max-w-5xl mx-auto mt-12 rounded-2xl border bg-card p-6 md:p-10">
          <h2 className="text-2xl font-bold">Need something more bespoke?</h2>
          <p className="text-muted-foreground my-4">Customer portals, dashboards, business management systems and complex online stores are individually quoted. Tell us about your requirements in a free, no-obligation consultation.</p>
          <Button asChild variant="outline"><a href="https://wa.me/447570732244?text=Hi%20Web%20Woven%2C%20I%27d%20like%20to%20discuss%20a%20website%20for%20my%20business." target="_blank" rel="noopener noreferrer"><MessageCircle className="mr-2 h-4 w-4" /> Discuss your project on WhatsApp</a></Button>
        </section>
        <section className="max-w-5xl mx-auto mt-12">
          <h2 className="text-2xl font-bold mb-5">Built for your business</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{["Restaurants & takeaways", "Retailers & shops", "Local services & trades", "Startups & growing teams"].map(name => <Link key={name} to={`/contact?plan=${encodeURIComponent(name)}`} className="rounded-xl border p-4 hover:border-primary">{name} <ArrowRight className="inline h-4 w-4" /></Link>)}</div>
        </section>
      </section>
    </div>
  );
}
