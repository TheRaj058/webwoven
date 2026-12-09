import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, ArrowRight } from "lucide-react";
import SEOHead from "@/components/seo/SEOHead";

const plans = [
  { name: "Starter", build: 149, care: "9.99", monthly: "24.99", total: "299.88", description: "For local shops, trades and independent businesses.", features: ["Up to 3 pages", "Mobile-friendly design", "Contact form", "Basic on-page SEO", "Google Maps integration"] },
  { name: "Business", build: 299, care: "14.99", monthly: "44.99", total: "539.88", description: "For growing businesses that need more room.", features: ["Up to 7 pages", "Custom design", "Content assistance", "On-page SEO", "Analytics integration"] },
  { name: "Premium", build: 499, care: "24.99", monthly: "74.99", total: "899.88", description: "For established businesses with more complex needs.", features: ["Up to 15 pages", "Advanced custom design", "E-commerce or booking options", "Integration planning", "Priority support"] },
];

export default function GetAQuote() {
  const [monthly, setMonthly] = useState(false);
  return (
    <main className="min-h-screen pt-24 bg-background">
      <SEOHead title="Affordable Website Pricing from £149 | Web Woven" description="Professional websites from £149 or £24.99 per month with no upfront design fee. Compare Starter, Business and Premium packages." canonical="https://webwoven.co.uk/get-a-quote" />
      <section className="container mx-auto px-4 py-12 md:py-20">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-primary font-semibold mb-3">Simple, transparent pricing</p>
          <h1 className="text-4xl md:text-6xl font-bold mb-5">Premium websites. Without the premium price.</h1>
          <p className="text-lg text-muted-foreground">Choose a one-off development fee or spread the cost with a managed monthly website.</p>
          <div className="inline-flex flex-wrap justify-center gap-2 p-1 mt-8 rounded-xl border bg-card" aria-label="Payment options">
            <Button variant={monthly ? "ghost" : "default"} aria-pressed={!monthly} onClick={() => setMonthly(false)}>Pay upfront</Button>
            <Button variant={monthly ? "default" : "ghost"} aria-pressed={monthly} onClick={() => setMonthly(true)}>Pay monthly</Button>
          </div>
          <p className="text-sm text-muted-foreground mt-4">{monthly ? "No upfront design fee. First monthly payment before work starts. 12-month minimum term." : "One-off development fee. Optional managed hosting and care billed separately."}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto mt-10">
          {plans.map((plan) => (
            <article key={plan.name} className={`flex flex-col rounded-2xl border bg-card p-6 ${plan.name === "Business" ? "border-primary shadow-lg" : "border-border"}`}>
              <h2 className="text-2xl font-bold">{plan.name}</h2>
              <p className="text-sm text-muted-foreground mt-2 min-h-[3rem]">{plan.description}</p>
              <p className="text-4xl font-bold mt-5">{plan.name === "Premium" && <span className="text-base font-normal">From </span>}£{monthly ? plan.monthly : plan.build}{monthly && <span className="text-base font-normal">/mo</span>}</p>
              <p className="text-sm text-muted-foreground mt-2">{monthly ? `£${plan.total} minimum over 12 months${plan.name === "Premium" ? " at starting price" : ""}; hosting and care included.` : `Optional hosting and care: £${plan.care}/month.`}</p>
              <ul className="space-y-3 my-7 flex-1">{plan.features.map(feature => <li key={feature} className="flex gap-2 items-start"><Check className="w-5 h-5 shrink-0 text-primary" />{feature}</li>)}</ul>
              <Button asChild className="w-full"><Link to={`/contact?plan=${encodeURIComponent(plan.name + (monthly ? " monthly" : " upfront"))}`}>Enquire about {plan.name}<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
            </article>
          ))}
        </div>
        <div className="max-w-5xl mx-auto mt-8 text-sm text-muted-foreground space-y-3">
          <p>Domain registration, paid third-party services and out-of-scope changes are separate and agreed before work begins. Final scope and applicable taxes are confirmed in your quote.</p>
          <p>Monthly plans are managed services: hosting and deployment remain managed by Web Woven. Source-code transfer and early exit arrangements are agreed in writing before work begins. After the minimum term, the service continues monthly until cancelled under the agreed notice terms.</p>
        </div>
        <section className="max-w-5xl mx-auto mt-12 rounded-2xl border bg-card p-6 md:p-10">
          <h2 className="text-2xl font-bold">Need something more bespoke?</h2>
          <p className="text-muted-foreground my-4">Customer portals, dashboards, business management systems and complex online stores are individually quoted. Tell us about your requirements in a free, no-obligation consultation.</p>
          <Button asChild variant="outline"><Link to="/contact">Discuss your project <ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
        </section>
        <section className="max-w-5xl mx-auto mt-12">
          <h2 className="text-2xl font-bold mb-5">Built for your business</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">{["Restaurants & takeaways", "Retailers & shops", "Local services & trades", "Startups & growing teams"].map(name => <Link key={name} to={`/contact?plan=${encodeURIComponent(name)}`} className="rounded-xl border p-4 hover:border-primary">{name} <ArrowRight className="inline h-4 w-4" /></Link>)}</div>
        </section>
      </section>
    </main>
  );
}
