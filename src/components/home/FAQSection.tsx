import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { question: "How can I discuss my website?", answer: "Message us on WhatsApp at 07570 732244 for a free, no-obligation discussion about your business and website requirements. You can also email us or use the enquiry form." },
  { question: "When do I pay for my website?", answer: "We agree the price and scope before development begins. Once your website is complete, you can review it privately. The agreed development fee is payable after completion and approval, before public launch or handover." },
  { question: "Are domain registration and hosting included?", answer: "No. To keep our development prices affordable, customers pay for their own domain registration, renewals and hosting separately. We can help you choose and set up suitable services in your own account." },
  { question: "Do I have to pay monthly for my website?", answer: "There is no monthly development payment. Optional maintenance packages start at £9.99 per month and do not include domain or hosting fees. You can choose whether you need ongoing maintenance." },
  {
    question: "What services does Web Woven offer?",
    answer: "Web Woven specializes in web design services, web development services, and SEO optimization services. We create responsive, user-friendly, and mobile-friendly websites tailored to your business needs.",
  },
  {
    question: "How long does it take to complete a website project?",
    answer: "The timeline varies based on the complexity of the project. Most projects are completed within 1–4 weeks, depending on whether the website is simple or complex.",
  },
  {
    question: "Do you provide ongoing support after the website is live?",
    answer: "Yes. Optional maintenance is available from £9.99/month for Starter, £14.99/month for Business and £24.99/month for Premium. Hosting and domain costs are separate; maintenance scope is agreed before you subscribe.",
  },
  {
    question: "Can I request custom features for my website?",
    answer: "Absolutely! We specialize in custom web development to integrate unique features aligned with your business goals.",
  },
  {
    question: "What is the cost of your services?",
    answer: "Our one-off development packages start at £149 for Starter, £299 for Business and £499 for Premium. Domain, hosting and paid third-party services are separate. Optional maintenance starts at £9.99/month.",
  },
  {
    question: "Is the website optimized for mobile devices?",
    answer: "Yes, every website we create is fully responsive and optimized for mobile, tablet, and desktop.",
  },
];

const FAQSection = () => {
  return (
    <section className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-dot-pattern opacity-5" />
      <div className="container mx-auto px-4 relative">
        <h2 className="text-4xl font-bold text-center mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-xl text-muted text-center mb-12 max-w-2xl mx-auto">
          Find answers to common questions about our services
        </p>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card rounded-lg px-6 py-2 shadow-sm hover:shadow-md transition-shadow"
              >
                <AccordionTrigger className="text-lg font-semibold hover:text-primary transition-colors">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;